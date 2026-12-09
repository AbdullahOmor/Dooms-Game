import { AudioManager } from '../audio/AudioManager';
import { getFighterDef } from '../data/characters';
import { getAbilityBySlot, startAbility, stepFighterAttackState, stepProjectilesAndAreas } from './CombatSystem';
import { EnemyAI } from './EnemyAI';
import { GameRenderer } from './GameRenderer';
import { InputManager } from './InputManager';
import {
  ARENA_LEFT,
  ARENA_RIGHT,
  createActiveFighterBody,
  resolveArrivalVoiceTiming,
  stepFighterPhysics,
} from './PhysicsSystem';
import {
  createTeamBattleState,
  cycleLivingFighter,
  getActiveFighterState,
  markFighterDefeated,
  switchToFighter,
  tickTeamCooldownsAndBuffs,
} from './TeamManager';
import {
  ActiveFighterBody,
  AreaEffectEntity,
  ArenaTheme,
  ArrivalCalloutSnapshot,
  BattleIntroStage,
  BattleSnapshot,
  BattleStatus,
  CharacterProgression,
  FighterId,
  FloatingDamageCue,
  GameSettings,
  MissionDefinition,
  PooledParticle,
  ProjectileEntity,
  TeamBattleState,
  VersusMatchSnapshot,
} from './types';
import {
  advanceVersusNextRound,
  createVersusMatchState,
  MATCH_KO_END_TOTAL_MS,
  recordVersusRoundWin,
  resolveKoBannerText,
  resolveRoundFightBanner,
  VERSUS_ROUND_END_TOTAL_MS,
} from './VersusRules';

const PARTICLE_POOL_SIZE = 220;

export class GameEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private renderer = new GameRenderer();
  private rafId: number | null = null;
  private lastTimestamp = 0;
  private mode: 'showcase' | 'battle' = 'showcase';

  // Showcase state
  private showcaseBody: ActiveFighterBody = createActiveFighterBody('player', 'doctor-doom', 0, 1);
  private showcaseTeam: TeamBattleState = createTeamBattleState('player', ['doctor-doom']);
  private showcaseTimeSec = 0;

  // Battle simulation state (authoritative single source of truth)
  private mission: MissionDefinition | null = null;
  private battleStatus: BattleStatus = 'playing';
  private elapsedMs = 0;
  private hitstopSec = 0;
  private trauma = 0;
  private cameraX = 0;
  private playerTeam!: TeamBattleState;
  private enemyTeam!: TeamBattleState;
  private playerBody!: ActiveFighterBody;
  private enemyBody!: ActiveFighterBody;
  private ai: EnemyAI;
  private projectiles: ProjectileEntity[] = [];
  private areas: AreaEffectEntity[] = [];
  private floatingCues: FloatingDamageCue[] = [];
  private particlePool: PooledParticle[] = [];
  private particleCursor = 0;

  private playerComboCount = 0;
  private playerComboTimerMs = 0;
  private enemyComboCount = 0;
  private enemyComboTimerMs = 0;
  private damageDealt = 0;
  private damageTaken = 0;
  private knockoutsScored = 0;
  private switchBannerText: string | null = null;
  private switchBannerTimerMs = 0;
  private telegraphBannerText: string | null = null;
  private telegraphBannerTimerMs = 0;
  private centerCalloutText: string | null = null;
  private pendingEndTimerMs = 0;
  private pendingOutcome: 'victory' | 'defeat' | null = null;
  private pendingNextRoundTimerMs = 0;
  private pendingKoTotalMs = 0;
  private pendingKoWinnerName: string | null = null;
  private pendingKoFinishedRound: number | null = null;
  private fightBannerPlayedCue = false;
  private versusState: VersusMatchSnapshot | null = null;
  private versusFighterPair: { playerId: FighterId; enemyId: FighterId } | null = null;

  private introStage: BattleIntroStage = 'done';
  private introStageTimerMs = 0;
  private introStageElapsedMs = 0;
  private introTimeSec = 0;
  private introVoiceActive = false;
  private introVoicePendingEnd = false;
  private introPostVoiceMs = 0;
  private arrivalCallout: ArrivalCalloutSnapshot | null = null;
  private arrivalCalloutTimerMs = 0;

  private lastHudPushMs = 0;
  private pausedFrameRendered = false;
  private showcaseAccumSec = 1;
  private onSnapshot: (snap: BattleSnapshot) => void;
  private onBattleComplete: (result: {
    outcome: 'victory' | 'defeat';
    snapshot: BattleSnapshot;
  }) => void;

  constructor(
    canvas: HTMLCanvasElement,
    private inputManager: InputManager,
    private audio: AudioManager,
    private settings: GameSettings,
    callbacks: {
      onSnapshot: (snap: BattleSnapshot) => void;
      onBattleComplete: (result: { outcome: 'victory' | 'defeat'; snapshot: BattleSnapshot }) => void;
    }
  ) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Could not acquire 2D canvas rendering context');
    }
    this.ctx = context;
    this.ai = new EnemyAI(settings.difficulty);
    this.onSnapshot = callbacks.onSnapshot;
    this.onBattleComplete = callbacks.onBattleComplete;

    // Pre-allocate pooled particle ring buffer (zero GC during gameplay)
    for (let i = 0; i < PARTICLE_POOL_SIZE; i++) {
      this.particlePool.push({
        active: false,
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        size: 3,
        color: '#ffffff',
        alpha: 1,
        lifeMs: 0,
        maxLifeMs: 300,
        gravity: 300,
      });
    }

    this.playerTeam = createTeamBattleState('player', ['doctor-doom']);
    this.enemyTeam = createTeamBattleState('enemy', ['ant-man']);
    this.playerBody = createActiveFighterBody('player', 'doctor-doom', -220, 1);
    this.enemyBody = createActiveFighterBody('enemy', 'ant-man', 220, -1);
  }

  public updateSettings(settings: GameSettings): void {
    this.settings = settings;
    this.ai.setDifficulty(settings.difficulty);
  }

  public resize(width: number, height: number): void {
    this.renderer.resize(this.canvas, width, height);
  }

  public startLoop(): void {
    if (this.rafId !== null) return;
    this.lastTimestamp = performance.now();
    const loop = (now: number) => {
      const rawDt = (now - this.lastTimestamp) / 1000;
      this.lastTimestamp = now;
      const dtSec = Math.min(0.05, Math.max(0.001, rawDt));

      this.tick(dtSec);
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  public stopLoop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  public enterShowcaseMode(): void {
    this.audio.stopVoice();
    this.mode = 'showcase';
    this.introStage = 'done';
    this.arrivalCallout = null;
    this.showcaseBody = createActiveFighterBody('player', 'doctor-doom', 0, -1);
    this.showcaseBody.entranceTimerMs = 0;
    this.showcaseTeam = createTeamBattleState('player', ['doctor-doom']);
    this.showcaseAccumSec = 1;
    this.inputManager.clear();
  }

  public startBattle(
    mission: MissionDefinition,
    progression: Record<string, CharacterProgression>,
    options?: {
      versusMode?: { winsRequired?: number; maxRounds?: number };
    }
  ): void {
    this.audio.stopVoice();
    this.mode = 'battle';
    this.mission = mission;
    this.battleStatus = 'playing';
    this.elapsedMs = 0;
    this.hitstopSec = 0;
    this.trauma = 0;
    this.cameraX = -105;

    this.playerTeam = createTeamBattleState('player', mission.playerRoster, progression, 1.0);
    this.enemyTeam = createTeamBattleState(
      'enemy',
      mission.enemyRoster,
      undefined,
      mission.enemyStatScale ?? 1.0
    );

    const firstPlayerId = this.playerTeam.activeFighterId ?? mission.playerRoster[0] ?? 'doctor-doom';
    const firstEnemyId = this.enemyTeam.activeFighterId ?? mission.enemyRoster[0] ?? 'ant-man';
    this.renderer.preloadFighters([firstPlayerId, firstEnemyId]);

    if (options?.versusMode) {
      this.versusState = createVersusMatchState(
        options.versusMode.winsRequired ?? 3,
        options.versusMode.maxRounds ?? 5
      );
      this.versusFighterPair = {
        playerId: firstPlayerId,
        enemyId: firstEnemyId,
      };
    } else {
      this.versusState = null;
      this.versusFighterPair = null;
    }

    this.playerBody = createActiveFighterBody('player', firstPlayerId, -210, 1);
    this.enemyBody = createActiveFighterBody('enemy', firstEnemyId, 210, -1);

    this.ai.reset();
    this.ai.setDifficulty(this.settings.difficulty);
    this.projectiles = [];
    this.areas = [];
    this.floatingCues = [];
    for (let i = 0; i < this.particlePool.length; i++) {
      this.particlePool[i].active = false;
    }

    this.playerComboCount = 0;
    this.playerComboTimerMs = 0;
    this.enemyComboCount = 0;
    this.enemyComboTimerMs = 0;
    this.damageDealt = 0;
    this.damageTaken = 0;
    this.knockoutsScored = 0;
    this.switchBannerText = null;
    this.switchBannerTimerMs = 0;
    this.telegraphBannerText = null;
    this.telegraphBannerTimerMs = 0;
    this.centerCalloutText = null;
    this.pendingEndTimerMs = 0;
    this.pendingOutcome = null;
    this.pendingNextRoundTimerMs = 0;
    this.pendingKoTotalMs = 0;
    this.pendingKoWinnerName = null;
    this.pendingKoFinishedRound = null;
    this.fightBannerPlayedCue = false;
    this.lastHudPushMs = 0;
    this.introTimeSec = 0;
    this.arrivalCalloutTimerMs = 0;
    this.inputManager.clear();

    this.beginPreMatchArrival('player');
    this.pushSnapshot(true);
  }

  private beginFightCalloutStage(): void {
    const banner = resolveRoundFightBanner(0, this.versusState);
    this.introStage = 'fight';
    this.introStageTimerMs = banner.totalMs;
    this.introStageElapsedMs = 0;
    this.arrivalCallout = null;
    this.centerCalloutText = banner.text;
    this.fightBannerPlayedCue = banner.phase === 'fight';
    if (this.mission) {
      this.renderer.preloadFighters([...this.mission.playerRoster, ...this.mission.enemyRoster]);
    }
    this.audio.play(banner.phase === 'fight' ? 'heavy-hit' : 'switch');
  }

  public skipIntro(): void {
    if (this.mode !== 'battle' || this.battleStatus !== 'playing') return;
    if (this.introStage === 'done' || this.introStage === 'fight') return;

    this.audio.stopVoice();
    this.introVoiceActive = false;
    this.introVoicePendingEnd = false;
    this.playerBody.entranceTimerMs = 0;
    this.enemyBody.entranceTimerMs = 0;
    this.arrivalCallout = null;
    this.arrivalCalloutTimerMs = 0;
    this.inputManager.clear();

    if (this.introStage === 'switch-player' || this.introStage === 'switch-enemy') {
      this.introStage = 'done';
      this.introStageTimerMs = 0;
      this.introStageElapsedMs = 0;
      this.pushSnapshot(true);
      return;
    }

    this.beginFightCalloutStage();
    this.pushSnapshot(true);
  }

  private beginPreMatchArrival(stage: 'player' | 'enemy'): void {
    const body = stage === 'player' ? this.playerBody : this.enemyBody;
    this.startArrivalSequence(stage, stage, body);
  }

  private startArrivalSequence(
    expectedStage: 'player' | 'enemy' | 'switch-player' | 'switch-enemy',
    teamId: 'player' | 'enemy',
    body: ActiveFighterBody
  ): void {
    this.introStage = expectedStage;
    this.introStageElapsedMs = 0;
    this.introVoiceActive = false;
    this.introVoicePendingEnd = false;
    this.introPostVoiceMs = 0;
    this.arrivalCalloutTimerMs = 0;

    const def = getFighterDef(body.fighterId);
    const hasAudio = Boolean(def.arrival.audioUrl);
    const initialEntryMs = hasAudio
      ? Math.max(def.arrival.durationMs, 1500)
      : Math.max(def.arrival.durationMs + 950, 2200);

    body.entranceTimerMs = initialEntryMs;
    body.entranceDurationMs = initialEntryMs;
    body.entranceStyle = def.arrival.style;

    this.arrivalCallout = {
      teamId,
      fighterId: def.id,
      fighterName: def.displayName,
      title: def.title,
      dialogue: hasAudio ? '' : def.arrival.dialogue,
      accentColor: def.visual.energyColor,
      hasVoiceAudio: hasAudio,
    };

    this.spawnArrivalParticles(body.x, body.y, def.arrival.style, def.visual.energyColor);
    if (def.arrival.style === 'meteor-slam' || def.arrival.style === 'bifrost-thunder') {
      this.trauma = Math.min(1, this.trauma + 0.35);
    }

    if (def.arrival.audioUrl) {
      this.introVoiceActive = true;
      this.introStageTimerMs = Math.max(initialEntryMs + 1500, 30000);
      this.audio.playVoice(def.arrival.audioUrl, {
        onMetadata: (audioDurationMs) => {
          if (this.introStage !== expectedStage) return;
          const { entryMs, stageBufferMs } = resolveArrivalVoiceTiming(
            def.arrival.durationMs,
            audioDurationMs
          );
          body.entranceDurationMs = entryMs;
          body.entranceTimerMs = Math.max(0, entryMs - this.introStageElapsedMs);
          this.introStageTimerMs = Math.max(
            250,
            entryMs - this.introStageElapsedMs + stageBufferMs
          );
        },
        onEnded: () => {
          if (this.introStage !== expectedStage) return;
          this.introVoiceActive = false;
          this.introVoicePendingEnd = true;
          this.introPostVoiceMs = 150;
          body.entranceTimerMs = Math.min(body.entranceTimerMs, 150);
        },
        onUnavailable: () => {
          if (this.introStage !== expectedStage) return;
          this.introVoiceActive = false;
          const fallbackMs = Math.min(Math.max(def.arrival.durationMs, 2000), 3000);
          body.entranceDurationMs = fallbackMs;
          body.entranceTimerMs = Math.max(0, fallbackMs - this.introStageElapsedMs);
          this.introStageTimerMs = Math.max(200, fallbackMs - this.introStageElapsedMs);
          this.audio.play(def.arrival.sfxCue);
        },
      });
    } else {
      this.introStageTimerMs = initialEntryMs;
      this.audio.play(def.arrival.sfxCue);
    }
  }

  private spawnArrivalParticles(
    x: number,
    y: number,
    style: string,
    color: string
  ): void {
    const count = style === 'bifrost-thunder' || style === 'meteor-slam' ? 24 : 16;
    this.spawnParticles(x, y - 48, color, count, 260);
  }

  public setPaused(paused: boolean): void {
    if (this.mode !== 'battle') return;
    if (this.battleStatus === 'victory' || this.battleStatus === 'defeat') return;
    this.battleStatus = paused ? 'paused' : 'playing';
    this.pausedFrameRendered = false;
    this.audio.setVoicePaused(paused);
    this.inputManager.clear();
    this.pushSnapshot(true);
  }

  public requestPlayerSwitch(targetFighterId: FighterId): boolean {
    if (
      this.mode !== 'battle' ||
      this.battleStatus !== 'playing' ||
      this.pendingOutcome ||
      this.introStage !== 'done'
    ) {
      return false;
    }
    const currentState = getActiveFighterState(this.playerTeam);
    if (!currentState || currentState.isDefeated) return false;

    const res = switchToFighter(this.playerTeam, targetFighterId);
    if (!res.switched || !res.newFighterId) return false;

    this.applyBodySwitch('player', res.newFighterId);
    this.audio.play('switch');
    this.showSwitchBanner(`${getFighterDef(res.newFighterId).displayName} enters!`);
    this.pushSnapshot(true);
    return true;
  }

  private applyBodySwitch(teamId: 'player' | 'enemy', newFighterId: FighterId): void {
    const oldBody = teamId === 'player' ? this.playerBody : this.enemyBody;
    const otherBody = teamId === 'player' ? this.enemyBody : this.playerBody;
    const facingTowardOpponent: 1 | -1 = otherBody.x >= oldBody.x ? 1 : -1;
    const nextBody = createActiveFighterBody(
      teamId,
      newFighterId,
      oldBody.x,
      facingTowardOpponent
    );
    nextBody.y = 0;
    nextBody.grounded = true;

    // Reset any in-progress strike on the opposing fighter while switch arrival plays out
    otherBody.attackPhase = 'none';
    otherBody.attackTimerMs = 0;
    otherBody.currentAbility = null;
    otherBody.vx = 0;
    if (otherBody.grounded) {
      otherBody.animState = 'idle';
    }

    if (teamId === 'player') {
      this.playerBody = nextBody;
    } else {
      this.enemyBody = nextBody;
    }

    this.renderer.preloadFighters([newFighterId]);
    const nextStage = teamId === 'player' ? 'switch-player' : 'switch-enemy';
    this.inputManager.clear();
    this.startArrivalSequence(nextStage, teamId, nextBody);
  }

  private showSwitchBanner(text: string): void {
    this.switchBannerText = text;
    this.switchBannerTimerMs = 1500;
  }

  private tick(dtSec: number): void {
    if (this.mode === 'showcase') {
      this.showcaseTimeSec += dtSec;
      this.showcaseBody.animTimerMs += dtSec * 1000;
      const pState = getActiveFighterState(this.showcaseTeam)!;
      this.renderer.render(this.ctx, {
        theme: 'latveria',
        timeSec: this.showcaseTimeSec,
        cameraX: -150,
        shakeX: 0,
        shakeY: 0,
        playerBody: this.showcaseBody,
        playerState: pState,
        enemyBody: null,
        enemyState: null,
        projectiles: [],
        areas: [],
        particles: this.particlePool,
        floatingCues: [],
        reducedVfx: this.settings.reducedVfx,
      });
      return;
    }

    if (this.battleStatus === 'paused' && this.pausedFrameRendered) {
      return;
    }

    const dtMs = dtSec * 1000;

    // Update camera shake & visual particles even during brief hitstop
    this.trauma = Math.max(0, this.trauma - dtSec * 2.6);
    const shakeMag = this.settings.screenShake ? this.trauma * this.trauma * 15 : 0;
    const shakeX = shakeMag > 0.2 ? (Math.random() * 2 - 1) * shakeMag : 0;
    const shakeY = shakeMag > 0.2 ? (Math.random() * 2 - 1) * shakeMag : 0;

    if (this.battleStatus === 'playing') {
      this.pausedFrameRendered = false;
      if (this.introStage !== 'done') {
        this.stepIntroSequence(dtSec, dtMs);
      } else if (this.hitstopSec > 0) {
        this.hitstopSec = Math.max(0, this.hitstopSec - dtSec);
      } else {
        this.stepBattleSimulation(dtSec, dtMs);
      }
    } else if (this.battleStatus === 'paused') {
      this.pausedFrameRendered = true;
    }

    // Step visual-only particles & floating cues smoothly
    this.stepParticlesAndCues(dtSec, dtMs);

    // Camera frames arriving fighter during intro or midpoint between active fighters during battle
    let targetCameraX = (this.playerBody.x + this.enemyBody.x) * 0.5;
    if (this.introStage === 'player') {
      targetCameraX = -105;
    } else if (this.introStage === 'enemy') {
      targetCameraX = 105;
    } else if (this.introStage === 'switch-player') {
      targetCameraX = this.playerBody.x * 0.65;
    } else if (this.introStage === 'switch-enemy') {
      targetCameraX = this.enemyBody.x * 0.65;
    }
    const clampedTargetX = Math.max(ARENA_LEFT * 0.45, Math.min(ARENA_RIGHT * 0.45, targetCameraX));
    this.cameraX += (clampedTargetX - this.cameraX) * Math.min(1, dtSec * 8);

    const playerState = getActiveFighterState(this.playerTeam) ?? this.playerTeam.fighters[0];
    const enemyState = getActiveFighterState(this.enemyTeam) ?? this.enemyTeam.fighters[0];

    this.renderer.render(this.ctx, {
      theme: (this.mission?.arenaTheme ?? 'latveria') as ArenaTheme,
      timeSec: this.introStage !== 'done' ? this.introTimeSec : this.elapsedMs / 1000,
      cameraX: this.cameraX,
      shakeX,
      shakeY,
      playerBody: this.playerBody,
      playerState,
      enemyBody: this.introStage === 'player' ? null : this.enemyBody,
      enemyState: this.introStage === 'player' ? null : enemyState,
      projectiles: this.projectiles,
      areas: this.areas,
      particles: this.particlePool,
      floatingCues: this.floatingCues,
      reducedVfx: this.settings.reducedVfx,
    });

    if (this.battleStatus === 'playing' && this.introStage === 'done' && this.elapsedMs - this.lastHudPushMs >= 55) {
      this.pushSnapshot(false);
    }
  }

  private stepIntroSequence(dtSec: number, dtMs: number): void {
    this.introTimeSec += dtSec;
    this.introStageElapsedMs += dtMs;
    this.playerBody.animTimerMs += dtMs;
    this.enemyBody.animTimerMs += dtMs;
    this.introStageTimerMs = Math.max(0, this.introStageTimerMs - dtMs);
    if (this.introVoicePendingEnd && this.introPostVoiceMs > 0) {
      this.introPostVoiceMs = Math.max(0, this.introPostVoiceMs - dtMs);
    }

    // Clear any stray combat inputs buffered during arrival
    this.inputManager.consumeSnapshot();

    if (this.introStage === 'player') {
      if (this.playerBody.entranceTimerMs > 0) {
        this.playerBody.entranceTimerMs = Math.max(0, this.playerBody.entranceTimerMs - dtMs);
      }
      const readyToAdvance =
        this.introVoicePendingEnd &&
        this.introPostVoiceMs <= 0 &&
        this.playerBody.entranceTimerMs <= 0;
      if (this.introStageTimerMs <= 0 || readyToAdvance) {
        this.audio.stopVoice();
        this.beginPreMatchArrival('enemy');
        this.pushSnapshot(true);
      }
    } else if (this.introStage === 'enemy') {
      if (this.enemyBody.entranceTimerMs > 0) {
        this.enemyBody.entranceTimerMs = Math.max(0, this.enemyBody.entranceTimerMs - dtMs);
      }
      const readyToAdvance =
        this.introVoicePendingEnd &&
        this.introPostVoiceMs <= 0 &&
        this.enemyBody.entranceTimerMs <= 0;
      if (this.introStageTimerMs <= 0 || readyToAdvance) {
        this.audio.stopVoice();
        this.beginFightCalloutStage();
        this.pushSnapshot(true);
      }
    } else if (this.introStage === 'switch-player') {
      if (this.playerBody.entranceTimerMs > 0) {
        this.playerBody.entranceTimerMs = Math.max(0, this.playerBody.entranceTimerMs - dtMs);
      }
      const readyToAdvance =
        this.introVoicePendingEnd &&
        this.introPostVoiceMs <= 0 &&
        this.playerBody.entranceTimerMs <= 0;
      if (this.introStageTimerMs <= 0 || readyToAdvance) {
        this.audio.stopVoice();
        this.introStage = 'done';
        this.introStageTimerMs = 0;
        this.arrivalCallout = null;
        this.inputManager.clear();
        this.pushSnapshot(true);
      }
    } else if (this.introStage === 'switch-enemy') {
      if (this.enemyBody.entranceTimerMs > 0) {
        this.enemyBody.entranceTimerMs = Math.max(0, this.enemyBody.entranceTimerMs - dtMs);
      }
      const readyToAdvance =
        this.introVoicePendingEnd &&
        this.introPostVoiceMs <= 0 &&
        this.enemyBody.entranceTimerMs <= 0;
      if (this.introStageTimerMs <= 0 || readyToAdvance) {
        this.audio.stopVoice();
        this.introStage = 'done';
        this.introStageTimerMs = 0;
        this.arrivalCallout = null;
        this.inputManager.clear();
        this.pushSnapshot(true);
      }
    } else if (this.introStage === 'fight') {
      const banner = resolveRoundFightBanner(this.introStageElapsedMs, this.versusState);
      if (banner.text !== this.centerCalloutText) {
        this.centerCalloutText = banner.text;
        if (banner.phase === 'fight' && !this.fightBannerPlayedCue) {
          this.fightBannerPlayedCue = true;
          this.audio.play('heavy-hit');
        }
        this.pushSnapshot(true);
      }
      if (this.introStageTimerMs <= 0) {
        this.introStage = 'done';
        this.centerCalloutText = null;
        this.inputManager.clear();
        this.pushSnapshot(true);
      }
    }
  }

  private stepBattleSimulation(dtSec: number, dtMs: number): void {
    this.elapsedMs += dtMs;

    if (this.switchBannerTimerMs > 0) {
      this.switchBannerTimerMs = Math.max(0, this.switchBannerTimerMs - dtMs);
      if (this.switchBannerTimerMs === 0) this.switchBannerText = null;
    }
    if (this.telegraphBannerTimerMs > 0) {
      this.telegraphBannerTimerMs = Math.max(0, this.telegraphBannerTimerMs - dtMs);
      if (this.telegraphBannerTimerMs === 0) this.telegraphBannerText = null;
    }
    if (this.arrivalCalloutTimerMs > 0) {
      this.arrivalCalloutTimerMs = Math.max(0, this.arrivalCalloutTimerMs - dtMs);
      if (this.arrivalCalloutTimerMs === 0) {
        this.arrivalCallout = null;
        this.pushSnapshot(true);
      }
    }
    if (this.playerComboTimerMs > 0) {
      this.playerComboTimerMs = Math.max(0, this.playerComboTimerMs - dtMs);
      if (this.playerComboTimerMs === 0) this.playerComboCount = 0;
    }
    if (this.enemyComboTimerMs > 0) {
      this.enemyComboTimerMs = Math.max(0, this.enemyComboTimerMs - dtMs);
      if (this.enemyComboTimerMs === 0) this.enemyComboCount = 0;
    }

    // Pending inter-round transition beat in Best-of-5 1v1 Versus mode
    if (this.pendingNextRoundTimerMs > 0 && this.versusState) {
      this.pendingNextRoundTimerMs -= dtMs;
      const nextCallout = resolveKoBannerText(
        this.pendingNextRoundTimerMs,
        this.pendingKoTotalMs,
        this.pendingKoWinnerName,
        this.pendingKoFinishedRound,
        false
      );
      if (nextCallout !== this.centerCalloutText) {
        this.centerCalloutText = nextCallout;
        this.pushSnapshot(true);
      }
      const pState = getActiveFighterState(this.playerTeam) ?? this.playerTeam.fighters[0];
      const eState = getActiveFighterState(this.enemyTeam) ?? this.enemyTeam.fighters[0];
      const emptyInput = {
        moveLeft: false, moveRight: false, jumpHeld: false, jumpJustPressed: false,
        crouchHeld: false, blockHeld: false, lightJustPressed: false, heavyJustPressed: false,
        special1JustPressed: false, special2JustPressed: false, special3JustPressed: false,
        ultimateJustPressed: false, prevTeammateJustPressed: false, nextTeammateJustPressed: false,
      };
      stepFighterPhysics(this.playerBody, pState, this.enemyBody, emptyInput, dtSec);
      stepFighterPhysics(this.enemyBody, eState, this.playerBody, emptyInput, dtSec);
      if (this.versusState.lastRoundWinner === 'player') {
        if (this.playerBody.grounded && this.playerBody.attackPhase === 'none' && this.playerBody.animState !== 'victory') {
          this.playerBody.animState = 'victory';
          this.playerBody.animTimerMs = 0;
        }
      } else if (this.versusState.lastRoundWinner === 'enemy') {
        if (this.enemyBody.grounded && this.enemyBody.attackPhase === 'none' && this.enemyBody.animState !== 'victory') {
          this.enemyBody.animState = 'victory';
          this.enemyBody.animTimerMs = 0;
        }
      }
      if (this.pendingNextRoundTimerMs <= 0) {
        this.pendingNextRoundTimerMs = 0;
        this.startNextVersusRound();
      }
      return;
    }

    // Pending victory/defeat beat (dramatic K.O.! finish before modal opens)
    if (this.pendingOutcome) {
      this.pendingEndTimerMs -= dtMs;
      const nextCallout = resolveKoBannerText(
        this.pendingEndTimerMs,
        this.pendingKoTotalMs,
        this.pendingKoWinnerName,
        this.pendingKoFinishedRound,
        true
      );
      if (nextCallout !== this.centerCalloutText) {
        this.centerCalloutText = nextCallout;
        this.pushSnapshot(true);
      }
      const pState = getActiveFighterState(this.playerTeam) ?? this.playerTeam.fighters[0];
      const eState = getActiveFighterState(this.enemyTeam) ?? this.enemyTeam.fighters[0];
      stepFighterPhysics(this.playerBody, pState, this.enemyBody, this.inputManager.consumeSnapshot(), dtSec);
      if (this.pendingOutcome === 'victory' && this.playerBody.grounded && this.playerBody.attackPhase === 'none') {
        if (this.playerBody.animState !== 'victory') {
          this.playerBody.animState = 'victory';
          this.playerBody.animTimerMs = 0;
        }
      } else if (this.pendingOutcome === 'defeat' && this.enemyBody.grounded && this.enemyBody.attackPhase === 'none') {
        if (this.enemyBody.animState !== 'victory') {
          this.enemyBody.animState = 'victory';
          this.enemyBody.animTimerMs = 0;
        }
      }
      stepFighterPhysics(this.enemyBody, eState, this.playerBody, {
        moveLeft: false, moveRight: false, jumpHeld: false, jumpJustPressed: false,
        crouchHeld: false, blockHeld: false, lightJustPressed: false, heavyJustPressed: false,
        special1JustPressed: false, special2JustPressed: false, special3JustPressed: false,
        ultimateJustPressed: false, prevTeammateJustPressed: false, nextTeammateJustPressed: false,
      }, dtSec);

      if (this.pendingEndTimerMs <= 0) {
        const finalOutcome = this.pendingOutcome;
        this.pendingOutcome = null;
        this.centerCalloutText = null;
        this.battleStatus = finalOutcome;
        this.audio.play(finalOutcome === 'victory' ? 'victory' : 'defeat');
        const snap = this.buildSnapshot();
        this.onSnapshot(snap);
        this.onBattleComplete({ outcome: finalOutcome, snapshot: snap });
      }
      return;
    }

    tickTeamCooldownsAndBuffs(this.playerTeam, dtMs);
    tickTeamCooldownsAndBuffs(this.enemyTeam, dtMs);

    const pState = getActiveFighterState(this.playerTeam);
    const eState = getActiveFighterState(this.enemyTeam);
    if (!pState || !eState) return;

    const pInput = this.inputManager.consumeSnapshot();

    // Handle Q / E real-time teammate cycling
    if (pInput.prevTeammateJustPressed || pInput.nextTeammateJustPressed) {
      const dir = pInput.nextTeammateJustPressed ? 1 : -1;
      const sw = cycleLivingFighter(this.playerTeam, dir);
      if (sw.switched && sw.newFighterId) {
        this.applyBodySwitch('player', sw.newFighterId);
        this.audio.play('switch');
        this.showSwitchBanner(`${getFighterDef(sw.newFighterId).displayName} enters!`);
        this.pushSnapshot(true);
        return;
      }
    }

    const activePlayerState = getActiveFighterState(this.playerTeam)!;

    // Step AI decision before executing player actions so tactical switches pause cleanly
    const aiOut = this.ai.update({
      enemyTeam: this.enemyTeam,
      enemyBody: this.enemyBody,
      enemyState: eState,
      playerBody: this.playerBody,
      playerState: activePlayerState,
      dtMs,
      projectiles: this.projectiles,
      areas: this.areas,
    });

    if (aiOut.switchTargetId) {
      const sw = switchToFighter(this.enemyTeam, aiOut.switchTargetId);
      if (sw.switched && sw.newFighterId) {
        this.applyBodySwitch('enemy', sw.newFighterId);
        this.audio.play('switch');
        this.showSwitchBanner(`Enemy deploys ${getFighterDef(sw.newFighterId).displayName}`);
        this.pushSnapshot(true);
        return;
      }
    }

    // Trigger player abilities
    this.tryTriggerInputAbilities(this.playerBody, activePlayerState, pInput);

    const activeEnemyState = getActiveFighterState(this.enemyTeam)!;
    this.tryTriggerInputAbilities(this.enemyBody, activeEnemyState, aiOut.input);

    // Step physics
    const pPhys = stepFighterPhysics(this.playerBody, activePlayerState, this.enemyBody, pInput, dtSec);
    if (pPhys.jumped) this.audio.play('jump');
    if (pPhys.landed) this.audio.play('land');

    stepFighterPhysics(this.enemyBody, activeEnemyState, this.playerBody, aiOut.input, dtSec);

    // Step attack state machines
    const pAtk = stepFighterAttackState({
      attackerBody: this.playerBody,
      attackerState: activePlayerState,
      defenderBody: this.enemyBody,
      defenderState: activeEnemyState,
      dtMs,
    });
    const eAtk = stepFighterAttackState({
      attackerBody: this.enemyBody,
      attackerState: activeEnemyState,
      defenderBody: this.playerBody,
      defenderState: activePlayerState,
      dtMs,
    });

    if (pAtk.executedAbility) this.playAbilityCue(pAtk.executedAbility.type, pAtk.executedAbility.slot);
    if (eAtk.executedAbility) {
      this.playAbilityCue(eAtk.executedAbility.type, eAtk.executedAbility.slot);
      if (eAtk.executedAbility.damage >= 95) {
        this.telegraphBannerText = `${activeEnemyState.displayName}: ${eAtk.executedAbility.name}`;
        this.telegraphBannerTimerMs = 1100;
      }
    }

    this.projectiles.push(...pAtk.spawnedProjectiles, ...eAtk.spawnedProjectiles);
    this.areas.push(...pAtk.spawnedAreas, ...eAtk.spawnedAreas);

    const projHits = stepProjectilesAndAreas({
      projectiles: this.projectiles,
      areas: this.areas,
      playerBody: this.playerBody,
      playerState: activePlayerState,
      enemyBody: this.enemyBody,
      enemyState: activeEnemyState,
      dtSec,
    });

    const allHits = [...pAtk.hits, ...eAtk.hits, ...projHits.hits];
    for (const hit of allHits) {
      if (hit.attackerTeam === 'player') {
        this.damageDealt += hit.damageApplied;
        this.playerComboCount += 1;
        this.playerComboTimerMs = 1800;
      } else {
        this.damageTaken += hit.damageApplied;
        this.enemyComboCount += 1;
        this.enemyComboTimerMs = 1800;
      }

      if (hit.wasBlocked) {
        this.audio.play('block');
        this.spawnFloatingCue(hit.hitX, hit.hitY - 24, `BLOCKED -${hit.damageApplied}`, '#93c5fd', false);
        this.spawnParticles(hit.hitX, hit.hitY, '#93c5fd', 6, 170);
      } else if (hit.wasCountered) {
        this.audio.play('block');
        this.spawnFloatingCue(hit.hitX, hit.hitY - 24, `COUNTER!`, '#fcd34d', true);
        this.spawnParticles(hit.hitX, hit.hitY, '#fcd34d', 14, 240);
      } else {
        this.audio.play(hit.isHeavy ? 'heavy-hit' : 'light-hit');
        this.spawnFloatingCue(hit.hitX, hit.hitY - 22, `-${hit.damageApplied}`, hit.color, hit.isHeavy);
        this.spawnParticles(hit.hitX, hit.hitY, hit.color, hit.isHeavy ? 18 : 8, hit.isHeavy ? 290 : 180);
        if (hit.isHeavy) {
          this.hitstopSec = Math.max(this.hitstopSec, 0.045);
          this.trauma = Math.min(1, this.trauma + 0.42);
        }
      }
    }

    // Check permanent elimination transitions
    if (activeEnemyState.currentHealth <= 0 && !activeEnemyState.isDefeated) {
      this.knockoutsScored += 1;
      this.audio.play('ko');
      this.hitstopSec = 0.085;
      this.trauma = Math.min(1, this.trauma + 0.72);
      const ko = markFighterDefeated(this.enemyTeam, activeEnemyState.fighterId);
      if (this.versusState && ko.teamEliminated) {
        const finishedRound = this.versusState.currentRound;
        this.versusState = recordVersusRoundWin(this.versusState, 'player');
        this.pendingKoWinnerName = activePlayerState.displayName;
        this.pendingKoFinishedRound = finishedRound;
        this.centerCalloutText = 'K.O.!';
        if (this.versusState.matchWinner) {
          this.pendingOutcome = this.versusState.matchWinner === 'player' ? 'victory' : 'defeat';
          this.pendingKoTotalMs = MATCH_KO_END_TOTAL_MS;
          this.pendingEndTimerMs = MATCH_KO_END_TOTAL_MS;
        } else {
          this.pendingKoTotalMs = VERSUS_ROUND_END_TOTAL_MS;
          this.pendingNextRoundTimerMs = VERSUS_ROUND_END_TOTAL_MS;
        }
      } else if (ko.teamEliminated) {
        this.pendingKoWinnerName = activePlayerState.displayName;
        this.pendingKoFinishedRound = null;
        this.pendingKoTotalMs = MATCH_KO_END_TOTAL_MS;
        this.centerCalloutText = 'K.O.!';
        this.pendingOutcome = 'victory';
        this.pendingEndTimerMs = MATCH_KO_END_TOTAL_MS;
      } else if (ko.replacementId) {
        this.applyBodySwitch('enemy', ko.replacementId);
        this.showSwitchBanner(`${getFighterDef(ko.replacementId).displayName} enters!`);
      }
      this.pushSnapshot(true);
    }

    if (
      !this.pendingOutcome &&
      this.pendingNextRoundTimerMs <= 0 &&
      activePlayerState.currentHealth <= 0 &&
      !activePlayerState.isDefeated
    ) {
      this.audio.play('ko');
      this.hitstopSec = 0.085;
      this.trauma = Math.min(1, this.trauma + 0.72);
      const ko = markFighterDefeated(this.playerTeam, activePlayerState.fighterId);
      if (this.versusState && ko.teamEliminated) {
        const finishedRound = this.versusState.currentRound;
        this.versusState = recordVersusRoundWin(this.versusState, 'enemy');
        this.pendingKoWinnerName = activeEnemyState.displayName;
        this.pendingKoFinishedRound = finishedRound;
        this.centerCalloutText = 'K.O.!';
        if (this.versusState.matchWinner) {
          this.pendingOutcome = this.versusState.matchWinner === 'player' ? 'victory' : 'defeat';
          this.pendingKoTotalMs = MATCH_KO_END_TOTAL_MS;
          this.pendingEndTimerMs = MATCH_KO_END_TOTAL_MS;
        } else {
          this.pendingKoTotalMs = VERSUS_ROUND_END_TOTAL_MS;
          this.pendingNextRoundTimerMs = VERSUS_ROUND_END_TOTAL_MS;
        }
      } else if (ko.teamEliminated) {
        this.pendingKoWinnerName = activeEnemyState.displayName;
        this.pendingKoFinishedRound = null;
        this.pendingKoTotalMs = MATCH_KO_END_TOTAL_MS;
        this.centerCalloutText = 'K.O.!';
        this.pendingOutcome = 'defeat';
        this.pendingEndTimerMs = MATCH_KO_END_TOTAL_MS;
      } else if (ko.replacementId) {
        this.applyBodySwitch('player', ko.replacementId);
        this.showSwitchBanner(`${getFighterDef(ko.replacementId).displayName} takes over!`);
      }
      this.pushSnapshot(true);
    }
  }

  private startNextVersusRound(): void {
    if (!this.versusState || !this.versusFighterPair) return;
    this.versusState = advanceVersusNextRound(this.versusState);
    const { playerId, enemyId } = this.versusFighterPair;

    this.playerTeam = createTeamBattleState('player', [playerId], undefined, 1.0);
    this.enemyTeam = createTeamBattleState('enemy', [enemyId], undefined, 1.0);

    this.playerBody = createActiveFighterBody('player', playerId, -210, 1);
    this.playerBody.entranceTimerMs = 0;
    this.enemyBody = createActiveFighterBody('enemy', enemyId, 210, -1);
    this.enemyBody.entranceTimerMs = 0;

    this.ai.reset();
    this.ai.setDifficulty(this.settings.difficulty);
    this.projectiles = [];
    this.areas = [];
    this.floatingCues = [];
    for (let i = 0; i < this.particlePool.length; i++) {
      this.particlePool[i].active = false;
    }

    this.playerComboCount = 0;
    this.playerComboTimerMs = 0;
    this.enemyComboCount = 0;
    this.enemyComboTimerMs = 0;
    this.switchBannerText = null;
    this.switchBannerTimerMs = 0;
    this.telegraphBannerText = null;
    this.telegraphBannerTimerMs = 0;
    this.hitstopSec = 0;
    this.trauma = 0;
    this.cameraX = 0;
    this.inputManager.clear();

    this.beginFightCalloutStage();
    this.pushSnapshot(true);
  }

  private tryTriggerInputAbilities(
    body: ActiveFighterBody,
    state: ReturnType<typeof getActiveFighterState>,
    input: ReturnType<InputManager['consumeSnapshot']>
  ): void {
    if (!state || state.isDefeated) return;
    if (input.ultimateJustPressed) {
      const ab = getAbilityBySlot(body.fighterId, 'ultimate');
      if (ab) startAbility(body, state, ab);
    } else if (input.special1JustPressed) {
      const ab = getAbilityBySlot(body.fighterId, 'special1');
      if (ab) startAbility(body, state, ab);
    } else if (input.special2JustPressed) {
      const ab = getAbilityBySlot(body.fighterId, 'special2');
      if (ab) startAbility(body, state, ab);
    } else if (input.special3JustPressed) {
      const ab = getAbilityBySlot(body.fighterId, 'special3');
      if (ab) startAbility(body, state, ab);
    } else if (input.heavyJustPressed) {
      const ab = getAbilityBySlot(body.fighterId, 'heavy');
      if (ab) startAbility(body, state, ab);
    } else if (input.lightJustPressed) {
      const ab = getAbilityBySlot(body.fighterId, 'light');
      if (ab) startAbility(body, state, ab);
    }
  }

  private playAbilityCue(type: string, slot: string): void {
    if (slot === 'ultimate') this.audio.play('ultimate');
    else if (type === 'projectile') this.audio.play('energy-blast');
    else if (type === 'movement') this.audio.play('teleport');
    else if (type === 'defense') this.audio.play('shield');
  }

  private spawnParticles(
    x: number,
    y: number,
    color: string,
    count: number,
    speed: number
  ): void {
    if (this.settings.reducedVfx) return;
    for (let i = 0; i < count; i++) {
      const pt = this.particlePool[this.particleCursor];
      this.particleCursor = (this.particleCursor + 1) % PARTICLE_POOL_SIZE;
      const angle = Math.random() * Math.PI * 2;
      const spd = speed * (0.35 + Math.random() * 0.75);
      pt.active = true;
      pt.x = x;
      pt.y = y;
      pt.vx = Math.cos(angle) * spd;
      pt.vy = Math.sin(angle) * spd - 60;
      pt.size = 2.5 + Math.random() * 3.5;
      pt.color = color;
      pt.alpha = 0.95;
      pt.lifeMs = 0;
      pt.maxLifeMs = 260 + Math.random() * 240;
      pt.gravity = 420;
    }
  }

  private spawnFloatingCue(
    x: number,
    y: number,
    text: string,
    color: string,
    isCrit: boolean
  ): void {
    this.floatingCues.push({
      id: `${Date.now()}-${Math.random()}`,
      x: x + (Math.random() - 0.5) * 18,
      y,
      vy: -52,
      text,
      color,
      lifeMs: 0,
      maxLifeMs: 750,
      isCrit,
    });
    if (this.floatingCues.length > 24) {
      this.floatingCues.shift();
    }
  }

  private stepParticlesAndCues(dtSec: number, dtMs: number): void {
    for (let i = 0; i < this.particlePool.length; i++) {
      const pt = this.particlePool[i];
      if (!pt.active) continue;
      pt.lifeMs += dtMs;
      if (pt.lifeMs >= pt.maxLifeMs) {
        pt.active = false;
        continue;
      }
      pt.vy += pt.gravity * dtSec;
      pt.x += pt.vx * dtSec;
      pt.y += pt.vy * dtSec;
    }

    for (let i = this.floatingCues.length - 1; i >= 0; i--) {
      const cue = this.floatingCues[i];
      cue.lifeMs += dtMs;
      cue.y += cue.vy * dtSec;
      if (cue.lifeMs >= cue.maxLifeMs) {
        this.floatingCues.splice(i, 1);
      }
    }
  }

  private buildSnapshot(): BattleSnapshot {
    const pActive = getActiveFighterState(this.playerTeam);
    return {
      status: this.battleStatus,
      introStage: this.introStage,
      arrivalCallout: this.arrivalCallout,
      missionId: this.mission?.id ?? 'ch1-m1',
      missionTitle: this.mission?.title ?? 'Battle',
      arenaTheme: this.mission?.arenaTheme ?? 'latveria',
      elapsedMs: this.elapsedMs,
      playerTeam: {
        ...this.playerTeam,
        fighters: this.playerTeam.fighters.map((f) => ({
          ...f,
          cooldowns: { ...f.cooldowns },
          buffs: { ...f.buffs },
        })),
      },
      enemyTeam: {
        ...this.enemyTeam,
        fighters: this.enemyTeam.fighters.map((f) => ({
          ...f,
          cooldowns: { ...f.cooldowns },
          buffs: { ...f.buffs },
        })),
      },
      playerActiveCooldowns: pActive ? { ...pActive.cooldowns } : {},
      playerComboCount: this.playerComboCount,
      enemyComboCount: this.enemyComboCount,
      damageDealt: this.damageDealt,
      damageTaken: this.damageTaken,
      knockoutsScored: this.knockoutsScored,
      switchBannerText: this.switchBannerText,
      telegraphBannerText: this.telegraphBannerText,
      centerCalloutText: this.centerCalloutText,
      versus: this.versusState
        ? {
            ...this.versusState,
            roundHistory: [...this.versusState.roundHistory],
          }
        : null,
    };
  }

  private pushSnapshot(force: boolean): void {
    if (force || this.elapsedMs - this.lastHudPushMs >= 55) {
      this.lastHudPushMs = this.elapsedMs;
      this.onSnapshot(this.buildSnapshot());
    }
  }
}
