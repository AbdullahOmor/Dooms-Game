export type FighterId =
  | 'doctor-doom'
  | 'hulk'
  | 'wanda'
  | 'doctor-strange'
  | 'thor'
  | 'captain-america'
  | 'yelena'
  | 'sentry'
  | 'reed-richards'
  | 'invisible-woman'
  | 'cyclops'
  | 'magneto'
  | 'ant-man'
  | 'shang-chi'
  | 'gambler'
  | (string & {});

export type FighterRole = 'balanced' | 'heavy' | 'ranged' | 'technical' | 'agile';

export type AbilitySlot =
  | 'light'
  | 'heavy'
  | 'special1'
  | 'special2'
  | 'special3'
  | 'ultimate';

export type AbilityType =
  | 'projectile'
  | 'melee'
  | 'area'
  | 'defense'
  | 'movement'
  | 'ultimate';

export type StatusEffectType =
  | 'shield'
  | 'rage'
  | 'telekinesis'
  | 'bind'
  | 'counter'
  | 'stun';

export interface AbilityDefinition {
  id: string;
  slot: AbilitySlot;
  name: string;
  type: AbilityType;
  damage: number;
  energyCost: number;
  cooldownMs: number;
  startupMs: number;
  activeMs: number;
  recoveryMs: number;
  range: number;
  knockbackX: number;
  knockbackY: number;
  hitstunMs: number;
  description: string;
  projectileSpeed?: number;
  projectileRadius?: number;
  areaRadius?: number;
  multiHit?: boolean;
  teleportDistance?: number;
  leapVx?: number;
  leapVy?: number;
  buffType?: StatusEffectType;
  buffDurationMs?: number;
  inflictStatus?: StatusEffectType;
  inflictDurationMs?: number;
  effectColor?: string;
}

export interface CharacterVisualConfig {
  primaryColor: string;
  secondaryColor: string;
  energyColor: string;
  glowColor: string;
  capeColor?: string;
  scale: number;
  limbThickness: number;
  shoulderWidth: number;
  headgear:
    | 'doom-hood'
    | 'hulk-brow'
    | 'wanda-tiara'
    | 'strange-collar'
    | 'thor-helm'
    | 'cap-helm'
    | 'visor'
    | 'cowl'
    | 'ant-helm'
    | 'headband'
    | 'fedora'
    | 'none';
  weapon:
    | 'none'
    | 'mjolnir'
    | 'cap-shield'
    | 'batons'
    | 'claws'
    | 'ten-rings'
    | 'cards';
  hasCape: boolean;
  hasMandala?: boolean;
  hasBeltAccent?: boolean;
  shortsColor?: string;
}

export type ArrivalStyle =
  | 'emerald-portal'
  | 'meteor-slam'
  | 'chaos-levitate'
  | 'sling-ring'
  | 'bifrost-thunder'
  | 'shield-drop'
  | 'grapnel-drop'
  | 'solar-descent'
  | 'elastic-bounce'
  | 'psionic-uncloak'
  | 'optic-flash'
  | 'magnetic-levitation'
  | 'pym-grow'
  | 'ring-spiral'
  | 'card-scatter';

export interface FighterArrivalConfig {
  style: ArrivalStyle;
  durationMs: number;
  dialogue: string;
  audioUrl?: string;
  sfxCue:
    | 'teleport'
    | 'heavy-hit'
    | 'energy-blast'
    | 'shield'
    | 'ultimate'
    | 'ko'
    | 'switch';
}

export interface FighterDefinition {
  id: FighterId;
  displayName: string;
  title: string;
  role: FighterRole;
  maxHealth: number;
  baseDamage: number;
  defense: number;
  moveSpeed: number;
  jumpStrength: number;
  maxEnergy: number;
  weight: number;
  hitboxWidth: number;
  hitboxHeight: number;
  playable: boolean;
  faction: 'doom' | 'avengers' | 'thunderbolts' | 'fantastic-four' | 'x-men' | 'minions';
  lore: string;
  preferredRange: 'close' | 'mid' | 'long';
  abilities: AbilityDefinition[];
  visual: CharacterVisualConfig;
  arrival: FighterArrivalConfig;
}

export type AnimationState =
  | 'idle'
  | 'walk'
  | 'run'
  | 'crouch'
  | 'jump'
  | 'fall'
  | 'land'
  | 'lightAttack'
  | 'heavyAttack'
  | 'specialAttack'
  | 'ultimate'
  | 'block'
  | 'hit'
  | 'knockback'
  | 'defeated'
  | 'victory';

export interface FighterBuffs {
  shieldMs: number;
  rageMs: number;
  counterMs: number;
  telekinesisMs: number;
  bindMs: number;
  stunMs: number;
}

export interface FighterBattleState {
  fighterId: FighterId;
  displayName: string;
  currentHealth: number;
  maxHealth: number;
  currentEnergy: number;
  maxEnergy: number;
  cooldowns: Record<string, number>;
  isDefeated: boolean;
  status: 'available' | 'active' | 'defeated';
  buffs: FighterBuffs;
  // Computed combat multipliers from progression
  damageMultiplier: number;
  defenseMultiplier: number;
  specialDamageMultiplier: number;
  cooldownMultiplier: number;
  energyCostMultiplier: number;
}

export interface TeamBattleState {
  teamId: 'player' | 'enemy';
  fighters: FighterBattleState[];
  activeFighterId: FighterId | null;
  switchCooldownMs: number;
}

export type AttackPhase = 'none' | 'startup' | 'active' | 'recovery';

export interface ActiveFighterBody {
  teamId: 'player' | 'enemy';
  fighterId: FighterId;
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: 1 | -1;
  grounded: boolean;
  crouching: boolean;
  blocking: boolean;
  animState: AnimationState;
  animTimerMs: number;
  hitstunMs: number;
  knockbackLockMs: number;
  coyoteMs: number;
  jumpBufferMs: number;
  walkDistance: number;
  squashX: number;
  squashY: number;
  flashMs: number;
  attackPhase: AttackPhase;
  attackTimerMs: number;
  currentAbility: AbilityDefinition | null;
  currentAttackInstanceId: string | null;
  hitTargetsInAttack: Set<string>;
  comboStep: number;
  comboResetMs: number;
  entranceTimerMs: number;
  entranceDurationMs: number;
  entranceStyle: ArrivalStyle;
  landTimerMs?: number;
}

export interface ProjectileEntity {
  id: string;
  attackInstanceId: string;
  ownerTeam: 'player' | 'enemy';
  ownerId: FighterId;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  damage: number;
  knockbackX: number;
  knockbackY: number;
  hitstunMs: number;
  color: string;
  glowColor: string;
  lifeMs: number;
  maxLifeMs: number;
  isUltimate: boolean;
  inflictStatus?: StatusEffectType;
  inflictDurationMs?: number;
  hitTargets: Set<string>;
}

export interface AreaEffectEntity {
  id: string;
  attackInstanceId: string;
  ownerTeam: 'player' | 'enemy';
  ownerId: FighterId;
  x: number;
  y: number;
  radius: number;
  damage: number;
  knockbackX: number;
  knockbackY: number;
  hitstunMs: number;
  color: string;
  telegraphMs: number;
  elapsedMs: number;
  durationMs: number;
  triggered: boolean;
  inflictStatus?: StatusEffectType;
  inflictDurationMs?: number;
  hitTargets: Set<string>;
}

export interface PooledParticle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  lifeMs: number;
  maxLifeMs: number;
  gravity: number;
}

export interface FloatingDamageCue {
  id: string;
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  lifeMs: number;
  maxLifeMs: number;
  isCrit: boolean;
}

export type AIState =
  | 'approach'
  | 'maintainDistance'
  | 'attack'
  | 'defend'
  | 'evade'
  | 'recover'
  | 'useSpecial'
  | 'considerSwitch'
  | 'defeated';

export type DifficultyLevel = 'easy' | 'normal' | 'hard';

export interface DialogueLine {
  speaker: string;
  speakerId?: FighterId;
  text: string;
}

export type ArenaTheme =
  | 'latveria'
  | 'bifrost'
  | 'sokovia'
  | 'sanctum'
  | 'helicarrier'
  | 'battleworld';

export interface MissionDefinition {
  id: string;
  chapterId: string;
  orderInChapter: number;
  title: string;
  description: string;
  arenaTheme: ArenaTheme;
  playerRoster: FighterId[];
  enemyRoster: FighterId[];
  isBossMission: boolean;
  isFinalWar?: boolean;
  rewardXp: number;
  bonusBossXp?: number;
  unlocks?: FighterId[];
  prerequisites: string[];
  introDialogue: DialogueLine[];
  victoryDialogue: DialogueLine[];
  enemyStatScale?: number;
}

export interface ChapterDefinition {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  summary: string;
  accentColor: string;
  arenaTheme: ArenaTheme;
  recruitReward?: FighterId;
}

export interface CharacterProgression {
  fighterId: FighterId;
  level: number;
  xp: number;
  upgradePoints: number;
  powerLevel: number;
  defenseLevel: number;
  specialLevel: number;
}

export interface ControlBindings {
  moveLeft: string;
  moveRight: string;
  jump: string;
  crouch: string;
  lightAttack: string;
  heavyAttack: string;
  special1: string;
  special2: string;
  special3: string;
  ultimate: string;
  block: string;
  prevTeammate: string;
  nextTeammate: string;
  pause: string;
}

export interface GameSettings {
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  muted: boolean;
  screenShake: boolean;
  reducedVfx: boolean;
  difficulty: DifficultyLevel;
  bindings: ControlBindings;
}

export interface SaveData {
  version: number;
  completedMissionIds: string[];
  unlockedChapterIds: string[];
  recruitedFighters: FighterId[];
  progression: Record<string, CharacterProgression>;
  settings: GameSettings;
  lastMissionId: string | null;
  totalVictories: number;
  campaignCompleted: boolean;
}

export type AppScreen =
  | 'title'
  | 'story'
  | 'roster'
  | 'versus'
  | 'upgrades'
  | 'settings'
  | 'credits'
  | 'dialogue-intro'
  | 'battle'
  | 'dialogue-victory'
  | 'ending';

export type BattleStatus = 'playing' | 'paused' | 'victory' | 'defeat';

export type BattleIntroStage = 'player' | 'enemy' | 'fight' | 'switch-player' | 'switch-enemy' | 'done';

export interface ArrivalCalloutSnapshot {
  teamId: 'player' | 'enemy';
  fighterId: FighterId;
  fighterName: string;
  title: string;
  dialogue: string;
  accentColor: string;
  hasVoiceAudio: boolean;
}

export interface VersusMatchSnapshot {
  enabled: boolean;
  winsRequired: number;
  maxRounds: number;
  currentRound: number;
  playerWins: number;
  enemyWins: number;
  roundHistory: ('player' | 'enemy')[];
  lastRoundWinner: 'player' | 'enemy' | null;
  matchWinner: 'player' | 'enemy' | null;
}

export interface BattleSnapshot {
  status: BattleStatus;
  introStage: BattleIntroStage;
  arrivalCallout: ArrivalCalloutSnapshot | null;
  missionId: string;
  missionTitle: string;
  arenaTheme: ArenaTheme;
  elapsedMs: number;
  playerTeam: TeamBattleState;
  enemyTeam: TeamBattleState;
  playerActiveCooldowns: Record<string, number>;
  playerComboCount: number;
  enemyComboCount: number;
  damageDealt: number;
  damageTaken: number;
  knockoutsScored: number;
  switchBannerText: string | null;
  telegraphBannerText: string | null;
  centerCalloutText: string | null;
  versus: VersusMatchSnapshot | null;
}

export interface InputSnapshot {
  moveLeft: boolean;
  moveRight: boolean;
  jumpHeld: boolean;
  jumpJustPressed: boolean;
  crouchHeld: boolean;
  blockHeld: boolean;
  lightJustPressed: boolean;
  heavyJustPressed: boolean;
  special1JustPressed: boolean;
  special2JustPressed: boolean;
  special3JustPressed: boolean;
  ultimateJustPressed: boolean;
  prevTeammateJustPressed: boolean;
  nextTeammateJustPressed: boolean;
}
