import { getFighterDef } from '../data/characters';
import { getAbilityBySlot, canUseAbility } from './CombatSystem';
import { ARENA_LEFT, ARENA_RIGHT } from './PhysicsSystem';
import { getLivingFighters } from './TeamManager';
import {
  ActiveFighterBody,
  AIState,
  AreaEffectEntity,
  DifficultyLevel,
  FighterBattleState,
  FighterId,
  InputSnapshot,
  ProjectileEntity,
  TeamBattleState,
} from './types';

export interface AIDecisionOutput {
  state: AIState;
  input: InputSnapshot;
  switchTargetId: FighterId | null;
}

export class EnemyAI {
  public currentState: AIState = 'approach';
  private decisionTimerMs = 0;
  private attackIntervalMs = 0;
  private switchEvalCooldownMs = 4000;
  private blockTimerMs = 0;
  private evadeTimerMs = 0;
  private evadeJump = false;
  private evadeDir: 1 | -1 = -1;
  private comboFollowupsLeft = 0;
  private pendingPunish = false;
  private rngSeed = 1337;

  constructor(private difficulty: DifficultyLevel = 'normal') {}

  public setDifficulty(diff: DifficultyLevel): void {
    this.difficulty = diff;
  }

  public reset(): void {
    this.currentState = 'approach';
    this.decisionTimerMs = 90;
    this.attackIntervalMs = 180;
    this.switchEvalCooldownMs = 4000;
    this.blockTimerMs = 0;
    this.evadeTimerMs = 0;
    this.evadeJump = false;
    this.comboFollowupsLeft = 0;
    this.pendingPunish = false;
  }

  private nextRand(): number {
    this.rngSeed = (this.rngSeed * 1664525 + 1013904223) % 4294967296;
    return this.rngSeed / 4294967296;
  }

  private getConfig() {
    if (this.difficulty === 'easy') {
      return {
        decisionIntervalMs: 240,
        attackCooldownMs: 620,
        comboCooldownMs: 260,
        maxComboChain: 1,
        blockChance: 0.28,
        evadeChance: 0.2,
        projectileReactChance: 0.35,
        specialChance: 0.42,
        punishChance: 0.45,
        switchIntervalMs: 5800,
      };
    }
    if (this.difficulty === 'hard') {
      return {
        decisionIntervalMs: 75,
        attackCooldownMs: 260,
        comboCooldownMs: 110,
        maxComboChain: 2,
        blockChance: 0.68,
        evadeChance: 0.45,
        projectileReactChance: 0.82,
        specialChance: 0.78,
        punishChance: 0.92,
        switchIntervalMs: 3200,
      };
    }
    return {
      decisionIntervalMs: 125,
      attackCooldownMs: 390,
      comboCooldownMs: 150,
      maxComboChain: 2,
      blockChance: 0.48,
      evadeChance: 0.32,
      projectileReactChance: 0.65,
      specialChance: 0.62,
      punishChance: 0.75,
      switchIntervalMs: 4200,
    };
  }

  private detectIncomingProjectile(
    enemyBody: ActiveFighterBody,
    projectiles?: ProjectileEntity[]
  ): ProjectileEntity | null {
    if (!projectiles || projectiles.length === 0) return null;
    for (const p of projectiles) {
      if (p.ownerTeam === enemyBody.teamId) continue;
      const dx = enemyBody.x - p.x;
      const headingToward = (dx > 0 && p.vx > 0) || (dx < 0 && p.vx < 0);
      if (headingToward && Math.abs(dx) < 220 && Math.abs(p.y - (enemyBody.y - 55)) < 85) {
        return p;
      }
    }
    return null;
  }

  private detectAreaHazard(
    enemyBody: ActiveFighterBody,
    areas?: AreaEffectEntity[]
  ): AreaEffectEntity | null {
    if (!areas || areas.length === 0) return null;
    for (const a of areas) {
      if (a.ownerTeam === enemyBody.teamId || a.triggered) continue;
      if (Math.abs(enemyBody.x - a.x) <= a.radius + 16) {
        return a;
      }
    }
    return null;
  }

  public update(params: {
    enemyTeam: TeamBattleState;
    enemyBody: ActiveFighterBody;
    enemyState: FighterBattleState;
    playerBody: ActiveFighterBody;
    playerState: FighterBattleState;
    dtMs: number;
    projectiles?: ProjectileEntity[];
    areas?: AreaEffectEntity[];
  }): AIDecisionOutput {
    const {
      enemyTeam,
      enemyBody,
      enemyState,
      playerBody,
      playerState,
      dtMs,
      projectiles,
      areas,
    } = params;

    const emptyInput: InputSnapshot = {
      moveLeft: false,
      moveRight: false,
      jumpHeld: false,
      jumpJustPressed: false,
      crouchHeld: false,
      blockHeld: false,
      lightJustPressed: false,
      heavyJustPressed: false,
      special1JustPressed: false,
      special2JustPressed: false,
      special3JustPressed: false,
      ultimateJustPressed: false,
      prevTeammateJustPressed: false,
      nextTeammateJustPressed: false,
    };

    if (enemyState.isDefeated) {
      this.currentState = 'defeated';
      return { state: 'defeated', input: emptyInput, switchTargetId: null };
    }

    const cfg = this.getConfig();
    this.decisionTimerMs = Math.max(0, this.decisionTimerMs - dtMs);
    if (enemyBody.attackPhase === 'none') {
      this.attackIntervalMs = Math.max(0, this.attackIntervalMs - dtMs);
    }
    this.switchEvalCooldownMs = Math.max(0, this.switchEvalCooldownMs - dtMs);

    const wasBlocking = this.blockTimerMs > 0;
    this.blockTimerMs = Math.max(0, this.blockTimerMs - dtMs);
    this.evadeTimerMs = Math.max(0, this.evadeTimerMs - dtMs);

    // If block just finished while close to player, prepare a fast counter-punish
    if (wasBlocking && this.blockTimerMs === 0) {
      this.pendingPunish = true;
      this.attackIntervalMs = Math.min(this.attackIntervalMs, 80);
    }

    const def = getFighterDef(enemyBody.fighterId);
    const dx = playerBody.x - enemyBody.x;
    const absDx = Math.abs(dx);
    const desiredDist =
      def.preferredRange === 'long' ? 290 : def.preferredRange === 'mid' ? 125 : 74;

    let switchTargetId: FighterId | null = null;

    if (this.decisionTimerMs <= 0) {
      this.decisionTimerMs = cfg.decisionIntervalMs;

      // 1. Tactical switching evaluation
      const livingReserves = getLivingFighters(enemyTeam).filter(
        (f) => f.fighterId !== enemyState.fighterId
      );

      if (
        livingReserves.length > 0 &&
        this.switchEvalCooldownMs <= 0 &&
        enemyTeam.switchCooldownMs <= 0 &&
        enemyBody.attackPhase === 'none'
      ) {
        const hpRatio = enemyState.currentHealth / Math.max(1, enemyState.maxHealth);
        const lowHealthThreshold = hpRatio < 0.28;
        const unfavorableRange =
          def.preferredRange === 'long' &&
          absDx < 95 &&
          enemyState.currentEnergy < 18 &&
          hpRatio < 0.7;

        if (lowHealthThreshold || (unfavorableRange && this.nextRand() < 0.55)) {
          const bestReserve = [...livingReserves].sort(
            (a, b) => b.currentHealth / b.maxHealth - a.currentHealth / a.maxHealth
          )[0];
          if (bestReserve && bestReserve.currentHealth > enemyState.currentHealth * 1.15) {
            this.currentState = 'considerSwitch';
            this.switchEvalCooldownMs = cfg.switchIntervalMs;
            switchTargetId = bestReserve.fighterId;
            return { state: 'considerSwitch', input: emptyInput, switchTargetId };
          }
        }
        this.switchEvalCooldownMs = 1500;
      }

      // 2. Evade or block incoming hazards (projectiles / area telegraphs)
      const hazardArea = this.detectAreaHazard(enemyBody, areas);
      const incomingProj = this.detectIncomingProjectile(enemyBody, projectiles);

      if (hazardArea && enemyBody.attackPhase === 'none' && this.evadeTimerMs <= 0) {
        this.currentState = 'evade';
        this.evadeTimerMs = 300;
        this.evadeJump = enemyBody.grounded && this.nextRand() < 0.5;
        // Move away from hazard center, respecting arena walls
        const awayFromHazard: 1 | -1 = enemyBody.x >= hazardArea.x ? 1 : -1;
        this.evadeDir =
          enemyBody.x > ARENA_RIGHT - 110
            ? -1
            : enemyBody.x < ARENA_LEFT + 110
            ? 1
            : awayFromHazard;
      } else if (
        incomingProj &&
        enemyBody.attackPhase === 'none' &&
        this.blockTimerMs <= 0 &&
        this.evadeTimerMs <= 0 &&
        this.nextRand() < cfg.projectileReactChance
      ) {
        if (enemyBody.grounded && !incomingProj.isUltimate && this.nextRand() < 0.58) {
          this.currentState = 'evade';
          this.evadeTimerMs = 260;
          this.evadeJump = true;
          this.evadeDir = dx >= 0 ? 1 : -1; // Jump forward to close distance over projectile!
        } else {
          this.currentState = 'defend';
          this.blockTimerMs = 260;
        }
      } else if (
        (playerBody.attackPhase === 'startup' || playerBody.attackPhase === 'active') &&
        absDx < 145 &&
        enemyBody.attackPhase === 'none' &&
        this.blockTimerMs <= 0 &&
        this.evadeTimerMs <= 0
      ) {
        // 3. React to close-range melee attack telegraphs
        const roll = this.nextRand();
        if (roll < cfg.blockChance) {
          this.currentState = 'defend';
          this.blockTimerMs = 280;
        } else if (roll < cfg.blockChance + cfg.evadeChance) {
          this.currentState = 'evade';
          this.evadeTimerMs = 260;
          this.evadeJump = false;
          this.evadeDir = dx >= 0 ? -1 : 1;
        }
      } else if (enemyBody.hitstunMs > 0) {
        this.currentState = 'recover';
        this.comboFollowupsLeft = 0;
      } else if (this.blockTimerMs > 0) {
        this.currentState = 'defend';
      } else if (this.evadeTimerMs > 0) {
        this.currentState = 'evade';
      } else {
        // 4. Offensive decision: punish whiff/hitstun, chain combos, or close gap
        const heavy = getAbilityBySlot(enemyBody.fighterId, 'heavy');
        const light = getAbilityBySlot(enemyBody.fighterId, 'light');
        const sp1 = getAbilityBySlot(enemyBody.fighterId, 'special1');
        const sp2 = getAbilityBySlot(enemyBody.fighterId, 'special2');
        const sp3 = getAbilityBySlot(enemyBody.fighterId, 'special3');
        const ult = getAbilityBySlot(enemyBody.fighterId, 'ultimate');

        const maxMeleeReach = Math.max(
          light && light.type === 'melee' ? light.range : 0,
          heavy && heavy.type === 'melee' ? heavy.range : 0
        );

        const playerVulnerable =
          playerBody.attackPhase === 'recovery' ||
          playerBody.hitstunMs > 60 ||
          playerState.buffs.bindMs > 0 ||
          playerState.buffs.telekinesisMs > 0;

        const readyToStrike =
          this.attackIntervalMs <= 0 ||
          (this.pendingPunish && enemyBody.attackPhase === 'none') ||
          (playerVulnerable &&
            absDx <= Math.max(maxMeleeReach, 150) &&
            this.attackIntervalMs <= 160 &&
            this.nextRand() < cfg.punishChance);

        if (readyToStrike && enemyBody.attackPhase === 'none') {
          this.pendingPunish = false;

          // Priority A: Ultimate when in range and ready
          if (
            ult &&
            canUseAbility(enemyBody, enemyState, ult).ok &&
            absDx <= ult.range - 20 &&
            this.nextRand() < 0.72
          ) {
            this.currentState = 'useSpecial';
            emptyInput.ultimateJustPressed = true;
            this.attackIntervalMs = cfg.attackCooldownMs + 200;
            this.comboFollowupsLeft = 0;
          } else if (
            sp3 &&
            sp3.type === 'movement' &&
            absDx > 140 &&
            absDx <= sp3.range + 60 &&
            canUseAbility(enemyBody, enemyState, sp3).ok &&
            this.nextRand() < cfg.specialChance * 0.6
          ) {
            // Priority B: Gap closer / teleport / berserker leap
            this.currentState = 'useSpecial';
            emptyInput.special3JustPressed = true;
            this.attackIntervalMs = cfg.comboCooldownMs;
            this.comboFollowupsLeft = 1;
          } else if (
            sp2 &&
            canUseAbility(enemyBody, enemyState, sp2).ok &&
            ((sp2.type === 'defense' && absDx < 220) || absDx <= sp2.range + 20) &&
            this.nextRand() < cfg.specialChance * 0.55
          ) {
            this.currentState = 'useSpecial';
            emptyInput.special2JustPressed = true;
            this.attackIntervalMs = cfg.attackCooldownMs;
          } else if (
            sp1 &&
            canUseAbility(enemyBody, enemyState, sp1).ok &&
            (sp1.type === 'projectile'
              ? absDx > 105 && absDx <= sp1.range
              : absDx <= sp1.range + 15) &&
            this.nextRand() < cfg.specialChance
          ) {
            this.currentState = 'useSpecial';
            emptyInput.special1JustPressed = true;
            this.attackIntervalMs = cfg.attackCooldownMs;
          } else if (
            light &&
            light.type === 'projectile' &&
            canUseAbility(enemyBody, enemyState, light).ok &&
            absDx <= light.range
          ) {
            // Ranged fighters (e.g. Invisible Woman, Cyclops) use projectile light/heavy
            this.currentState = 'attack';
            if (
              heavy &&
              canUseAbility(enemyBody, enemyState, heavy).ok &&
              this.nextRand() < 0.42
            ) {
              emptyInput.heavyJustPressed = true;
              this.attackIntervalMs = cfg.attackCooldownMs;
            } else {
              emptyInput.lightJustPressed = true;
              this.attackIntervalMs = cfg.comboCooldownMs + 140;
            }
          } else if (absDx <= maxMeleeReach + 8) {
            // Close-range melee & combo chaining!
            this.currentState = 'attack';
            if (this.comboFollowupsLeft > 0) {
              // Follow up light jab with heavy finisher or special!
              if (
                sp1 &&
                sp1.type !== 'defense' &&
                canUseAbility(enemyBody, enemyState, sp1).ok &&
                this.nextRand() < 0.45
              ) {
                emptyInput.special1JustPressed = true;
                this.comboFollowupsLeft = 0;
                this.attackIntervalMs = cfg.attackCooldownMs;
              } else if (heavy && canUseAbility(enemyBody, enemyState, heavy).ok) {
                emptyInput.heavyJustPressed = true;
                this.comboFollowupsLeft = 0;
                this.attackIntervalMs = cfg.attackCooldownMs;
              } else if (light && canUseAbility(enemyBody, enemyState, light).ok) {
                emptyInput.lightJustPressed = true;
                this.comboFollowupsLeft -= 1;
                this.attackIntervalMs = cfg.comboCooldownMs;
              }
            } else if (
              heavy &&
              canUseAbility(enemyBody, enemyState, heavy).ok &&
              (playerVulnerable || this.nextRand() < 0.35)
            ) {
              emptyInput.heavyJustPressed = true;
              this.attackIntervalMs = cfg.attackCooldownMs;
            } else if (light && canUseAbility(enemyBody, enemyState, light).ok) {
              emptyInput.lightJustPressed = true;
              this.comboFollowupsLeft = cfg.maxComboChain;
              this.attackIntervalMs = cfg.comboCooldownMs;
            }
          } else {
            this.currentState = 'approach';
          }
        } else if (def.preferredRange === 'long' && absDx < 115) {
          this.currentState = 'maintainDistance';
        } else if (
          def.preferredRange !== 'long' &&
          absDx > Math.max(78, maxMeleeReach - 10)
        ) {
          // Close the gap so melee fighters never stall in mid-range deadzones
          this.currentState = 'approach';
        } else {
          this.currentState = absDx > desiredDist ? 'approach' : 'maintainDistance';
        }
      }
    }

    // Continuous movement / defense execution matching current AI state
    if (this.blockTimerMs > 0) {
      emptyInput.blockHeld = true;
    } else if (this.evadeTimerMs > 0) {
      if (this.evadeDir === -1) emptyInput.moveLeft = true;
      else emptyInput.moveRight = true;
      if (this.evadeJump && enemyBody.grounded) {
        emptyInput.jumpJustPressed = true;
        emptyInput.jumpHeld = true;
        this.evadeJump = false;
      }
    } else if (this.currentState === 'approach') {
      if (dx > 12) emptyInput.moveRight = true;
      else if (dx < -12) emptyInput.moveLeft = true;
      // Jump over low obstacles or approach aggressively if player is airborne
      if (playerBody.y < -95 && enemyBody.grounded && absDx < 160 && this.nextRand() < 0.12) {
        emptyInput.jumpJustPressed = true;
        emptyInput.jumpHeld = true;
      }
    } else if (this.currentState === 'maintainDistance') {
      if (absDx < desiredDist - 35) {
        // Back away unless cornered against arena wall—if cornered, jump over player!
        const backedToWall =
          (dx > 0 && enemyBody.x < ARENA_LEFT + 110) ||
          (dx < 0 && enemyBody.x > ARENA_RIGHT - 110);
        if (backedToWall && enemyBody.grounded) {
          if (dx > 0) emptyInput.moveRight = true;
          else emptyInput.moveLeft = true;
          emptyInput.jumpJustPressed = true;
          emptyInput.jumpHeld = true;
        } else {
          if (dx > 0) emptyInput.moveLeft = true;
          else emptyInput.moveRight = true;
        }
      } else if (absDx > desiredDist + 45) {
        if (dx > 0) emptyInput.moveRight = true;
        else emptyInput.moveLeft = true;
      }
    }

    return {
      state: this.currentState,
      input: emptyInput,
      switchTargetId,
    };
  }
}
