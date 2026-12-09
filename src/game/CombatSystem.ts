import { getFighterDef } from '../data/characters';
import {
  aabbIntersects,
  circleIntersectsAABB,
  getFighterHurtbox,
  getMeleeHitbox,
} from './CollisionSystem';
import { ARENA_LEFT, ARENA_RIGHT } from './PhysicsSystem';
import {
  AbilityDefinition,
  AbilitySlot,
  ActiveFighterBody,
  AreaEffectEntity,
  FighterBattleState,
  ProjectileEntity,
} from './types';

let attackCounter = 1;
export function nextAttackInstanceId(prefix = 'atk'): string {
  attackCounter += 1;
  return `${prefix}-${attackCounter}`;
}

export function getAbilityBySlot(
  fighterId: string,
  slot: AbilitySlot
): AbilityDefinition | null {
  const def = getFighterDef(fighterId);
  return def.abilities.find((a) => a.slot === slot) ?? null;
}

export function canUseAbility(
  body: ActiveFighterBody,
  state: FighterBattleState,
  ability: AbilityDefinition
): { ok: boolean; reason?: string } {
  if (state.isDefeated) return { ok: false, reason: 'Defeated' };
  if (body.hitstunMs > 0 || state.buffs.stunMs > 0 || state.buffs.telekinesisMs > 0) {
    return { ok: false, reason: 'In hitstun' };
  }
  if (body.attackPhase !== 'none') return { ok: false, reason: 'Busy attacking' };
  const cd = state.cooldowns[ability.id] ?? 0;
  if (cd > 0) return { ok: false, reason: 'On cooldown' };
  const effectiveCost = Math.round(ability.energyCost * state.energyCostMultiplier);
  if (state.currentEnergy < effectiveCost) return { ok: false, reason: 'Not enough energy' };
  return { ok: true };
}

export function startAbility(
  body: ActiveFighterBody,
  state: FighterBattleState,
  ability: AbilityDefinition
): boolean {
  const check = canUseAbility(body, state, ability);
  if (!check.ok) return false;

  const effectiveCost = Math.round(ability.energyCost * state.energyCostMultiplier);
  state.currentEnergy = Math.max(0, state.currentEnergy - effectiveCost);
  state.cooldowns[ability.id] = Math.round(ability.cooldownMs * state.cooldownMultiplier);

  body.currentAbility = ability;
  body.currentAttackInstanceId = nextAttackInstanceId(ability.id);
  body.hitTargetsInAttack.clear();
  body.attackPhase = 'startup';
  body.attackTimerMs = ability.startupMs;
  body.blocking = false;
  body.crouching = false;

  if (ability.slot === 'light') body.animState = 'lightAttack';
  else if (ability.slot === 'heavy') body.animState = 'heavyAttack';
  else if (ability.slot === 'ultimate') body.animState = 'ultimate';
  else body.animState = 'specialAttack';
  body.animTimerMs = 0;

  return true;
}

export interface CombatHitEvent {
  attackerId: string;
  attackerTeam: 'player' | 'enemy';
  defenderId: string;
  defenderTeam: 'player' | 'enemy';
  abilityName: string;
  damageApplied: number;
  wasBlocked: boolean;
  wasCountered: boolean;
  knockout: boolean;
  isHeavy: boolean;
  hitX: number;
  hitY: number;
  color: string;
}

export interface CombatStepEvents {
  hits: CombatHitEvent[];
  spawnedProjectiles: ProjectileEntity[];
  spawnedAreas: AreaEffectEntity[];
  executedAbility: AbilityDefinition | null;
}

export function applyDamageAndEffects(params: {
  attackerState: FighterBattleState | null;
  attackerBody: ActiveFighterBody | null;
  defenderState: FighterBattleState;
  defenderBody: ActiveFighterBody;
  rawDamage: number;
  knockbackX: number;
  knockbackY: number;
  hitstunMs: number;
  abilityName: string;
  isSpecialOrUltimate: boolean;
  isMelee: boolean;
  facingDir: 1 | -1;
  color: string;
  inflictStatus?: AbilityDefinition['inflictStatus'];
  inflictDurationMs?: number;
}): CombatHitEvent {
  const {
    attackerState,
    attackerBody,
    defenderState,
    defenderBody,
    rawDamage,
    knockbackX,
    knockbackY,
    hitstunMs,
    abilityName,
    isSpecialOrUltimate,
    isMelee,
    facingDir,
    color,
    inflictStatus,
    inflictDurationMs,
  } = params;

  const defWeight = getFighterDef(defenderBody.fighterId).weight;
  const attackerDamageMult = attackerState
    ? attackerState.damageMultiplier *
      (attackerState.buffs.rageMs > 0 ? 1.35 : 1.0) *
      (isSpecialOrUltimate ? attackerState.specialDamageMultiplier : 1.0)
    : 1.0;

  let computed = rawDamage * attackerDamageMult;

  // Defender defense & shield mitigation
  let mitigation = defenderState.defenseMultiplier;
  if (defenderState.buffs.shieldMs > 0) {
    mitigation = Math.min(0.75, mitigation + 0.42);
  }

  // Blocking reduces eligible incoming damage significantly when facing incoming direction
  const isFacingIncoming =
    (facingDir === 1 && defenderBody.facing === -1) ||
    (facingDir === -1 && defenderBody.facing === 1);
  const wasBlocked = defenderBody.blocking && isFacingIncoming && !defenderState.isDefeated;
  const wasCountered = defenderState.buffs.counterMs > 0 && isMelee;

  if (wasCountered) {
    computed *= 0.45;
  } else if (wasBlocked) {
    computed *= 0.28; // 72% block damage reduction
  } else if (defenderBody.crouching && Math.abs(knockbackY) < 120) {
    computed *= 0.85;
  }

  computed *= 1 - mitigation;
  const finalDamage = Math.max(1, Math.round(computed));

  defenderState.currentHealth = Math.max(0, defenderState.currentHealth - finalDamage);

  // Energy gain on hit / taking hit
  if (attackerState) {
    attackerState.currentEnergy = Math.min(
      attackerState.maxEnergy,
      attackerState.currentEnergy + (wasBlocked ? 5 : 9)
    );
  }
  defenderState.currentEnergy = Math.min(
    defenderState.maxEnergy,
    defenderState.currentEnergy + 6
  );

  // Counter reflection damage on melee
  if (wasCountered && attackerState && attackerBody && !attackerState.isDefeated) {
    const reflectDmg = Math.max(8, Math.round(finalDamage * 0.6));
    attackerState.currentHealth = Math.max(0, attackerState.currentHealth - reflectDmg);
    attackerBody.vx = -facingDir * 240;
    attackerBody.vy = -120;
    attackerBody.grounded = false;
    attackerBody.hitstunMs = 220;
    attackerBody.flashMs = 90;
  }

  // Apply knockback and hitstun
  const kbScale = (wasBlocked ? 0.35 : 1.0) / Math.max(0.7, defWeight);
  defenderBody.vx = facingDir * knockbackX * kbScale;
  if (!wasBlocked && knockbackY < 0) {
    defenderBody.vy = knockbackY * kbScale;
    if (defenderBody.vy < -60) defenderBody.grounded = false;
  }

  if (!wasBlocked) {
    defenderBody.hitstunMs = Math.max(defenderBody.hitstunMs, hitstunMs);
    defenderBody.flashMs = 85;
    // Interrupt startup/active attack unless armor/unflinching (not during recovery if already fired)
    if (defenderBody.attackPhase === 'startup') {
      defenderBody.attackPhase = 'none';
      defenderBody.currentAbility = null;
      defenderBody.currentAttackInstanceId = null;
    }

    if (inflictStatus && inflictDurationMs) {
      if (inflictStatus === 'telekinesis') {
        defenderState.buffs.telekinesisMs = inflictDurationMs;
        defenderBody.y = Math.min(defenderBody.y, -58);
        defenderBody.grounded = false;
      } else if (inflictStatus === 'bind') {
        defenderState.buffs.bindMs = inflictDurationMs;
      } else if (inflictStatus === 'stun') {
        defenderState.buffs.stunMs = inflictDurationMs;
      }
    }
  }

  const knockout = defenderState.currentHealth <= 0;
  if (knockout) {
    defenderBody.animState = 'defeated';
    defenderBody.vx = facingDir * 260;
    defenderBody.vy = -220;
    defenderBody.grounded = false;
  }

  return {
    attackerId: attackerBody?.fighterId ?? 'effect',
    attackerTeam: attackerBody?.teamId ?? (defenderBody.teamId === 'player' ? 'enemy' : 'player'),
    defenderId: defenderBody.fighterId,
    defenderTeam: defenderBody.teamId,
    abilityName,
    damageApplied: finalDamage,
    wasBlocked,
    wasCountered,
    knockout,
    isHeavy: rawDamage >= 85 || knockout,
    hitX: defenderBody.x,
    hitY: defenderBody.y - 60,
    color,
  };
}

export function stepFighterAttackState(params: {
  attackerBody: ActiveFighterBody;
  attackerState: FighterBattleState;
  defenderBody: ActiveFighterBody | null;
  defenderState: FighterBattleState | null;
  dtMs: number;
}): CombatStepEvents {
  const { attackerBody, attackerState, defenderBody, defenderState, dtMs } = params;
  const events: CombatStepEvents = {
    hits: [],
    spawnedProjectiles: [],
    spawnedAreas: [],
    executedAbility: null,
  };

  if (attackerState.isDefeated || attackerBody.attackPhase === 'none' || !attackerBody.currentAbility) {
    return events;
  }

  const ability = attackerBody.currentAbility;
  attackerBody.attackTimerMs -= dtMs;

  if (attackerBody.attackPhase === 'startup') {
    if (attackerBody.attackTimerMs <= 0) {
      attackerBody.attackPhase = 'active';
      attackerBody.attackTimerMs = ability.activeMs;
      events.executedAbility = ability;

      // Instant ability activations on entering active window
      if (ability.buffType && ability.buffDurationMs) {
        if (ability.buffType === 'shield') attackerState.buffs.shieldMs = ability.buffDurationMs;
        if (ability.buffType === 'rage') attackerState.buffs.rageMs = ability.buffDurationMs;
        if (ability.buffType === 'counter') attackerState.buffs.counterMs = ability.buffDurationMs;
      }

      if (ability.teleportDistance) {
        attackerBody.x = Math.max(
          ARENA_LEFT + 20,
          Math.min(ARENA_RIGHT - 20, attackerBody.x + attackerBody.facing * ability.teleportDistance)
        );
        attackerBody.flashMs = 70;
      }

      if (ability.leapVx && ability.leapVy) {
        attackerBody.vx = attackerBody.facing * ability.leapVx;
        attackerBody.vy = ability.leapVy;
        attackerBody.grounded = false;
      }

      if (ability.type === 'projectile' || (ability.type === 'ultimate' && ability.projectileSpeed)) {
        const proj: ProjectileEntity = {
          id: nextAttackInstanceId('proj'),
          attackInstanceId: attackerBody.currentAttackInstanceId ?? nextAttackInstanceId('atk'),
          ownerTeam: attackerBody.teamId,
          ownerId: attackerBody.fighterId,
          x: attackerBody.x + attackerBody.facing * 38,
          y: attackerBody.y - 62,
          vx: attackerBody.facing * (ability.projectileSpeed ?? 680),
          vy: 0,
          radius: ability.projectileRadius ?? 14,
          damage: ability.damage,
          knockbackX: ability.knockbackX,
          knockbackY: ability.knockbackY,
          hitstunMs: ability.hitstunMs,
          color: ability.effectColor ?? '#34d399',
          glowColor: ability.effectColor ?? '#34d399',
          lifeMs: 0,
          maxLifeMs: Math.round(((ability.range || 520) / (ability.projectileSpeed || 680)) * 1000) + 180,
          isUltimate: ability.type === 'ultimate',
          inflictStatus: ability.inflictStatus,
          inflictDurationMs: ability.inflictDurationMs,
          hitTargets: new Set<string>(),
        };
        events.spawnedProjectiles.push(proj);
      } else if (
        ability.type === 'area' ||
        (ability.type === 'ultimate' && ability.areaRadius) ||
        (ability.type === 'defense' && ability.areaRadius && ability.damage > 0)
      ) {
        const targetOffset =
          ability.id.includes('distortion') || ability.id.includes('lightning')
            ? attackerBody.facing * 170
            : 0;
        const areaX = Math.max(
          ARENA_LEFT + 40,
          Math.min(ARENA_RIGHT - 40, attackerBody.x + targetOffset)
        );
        const area: AreaEffectEntity = {
          id: nextAttackInstanceId('area'),
          attackInstanceId: attackerBody.currentAttackInstanceId ?? nextAttackInstanceId('atk'),
          ownerTeam: attackerBody.teamId,
          ownerId: attackerBody.fighterId,
          x: areaX,
          y: attackerBody.y,
          radius: ability.areaRadius ?? 140,
          damage: ability.damage,
          knockbackX: ability.knockbackX,
          knockbackY: ability.knockbackY,
          hitstunMs: ability.hitstunMs,
          color: ability.effectColor ?? '#4ade80',
          telegraphMs: ability.id.includes('distortion') ? 220 : 60,
          elapsedMs: 0,
          durationMs: 360,
          triggered: false,
          inflictStatus: ability.inflictStatus,
          inflictDurationMs: ability.inflictDurationMs,
          hitTargets: new Set<string>(),
        };
        events.spawnedAreas.push(area);
      }
    }
  } else if (attackerBody.attackPhase === 'active') {
    // Check melee / movement-leap hitboxes during active frames with one-hit-per-attack tracking
    if (
      (ability.type === 'melee' || ability.type === 'movement') &&
      ability.damage > 0 &&
      defenderBody &&
      defenderState &&
      !defenderState.isDefeated &&
      attackerBody.currentAttackInstanceId
    ) {
      const targetKey = `${defenderBody.teamId}:${defenderBody.fighterId}`;
      if (!attackerBody.hitTargetsInAttack.has(targetKey)) {
        const hitbox = getMeleeHitbox(attackerBody, ability.range);
        const hurtbox = getFighterHurtbox(defenderBody);
        if (aabbIntersects(hitbox, hurtbox)) {
          attackerBody.hitTargetsInAttack.add(targetKey);
          const hitEvent = applyDamageAndEffects({
            attackerState,
            attackerBody,
            defenderState,
            defenderBody,
            rawDamage: ability.damage,
            knockbackX: ability.knockbackX,
            knockbackY: ability.knockbackY,
            hitstunMs: ability.hitstunMs,
            abilityName: ability.name,
            isSpecialOrUltimate: ability.slot !== 'light' && ability.slot !== 'heavy',
            isMelee: true,
            facingDir: attackerBody.facing,
            color: ability.effectColor ?? '#34d399',
            inflictStatus: ability.inflictStatus,
            inflictDurationMs: ability.inflictDurationMs,
          });
          events.hits.push(hitEvent);
        }
      }
    }

    if (attackerBody.attackTimerMs <= 0) {
      attackerBody.attackPhase = 'recovery';
      attackerBody.attackTimerMs = ability.recoveryMs;
    }
  } else if (attackerBody.attackPhase === 'recovery') {
    if (attackerBody.attackTimerMs <= 0) {
      attackerBody.attackPhase = 'none';
      attackerBody.attackTimerMs = 0;
      attackerBody.currentAbility = null;
      attackerBody.currentAttackInstanceId = null;
      attackerBody.hitTargetsInAttack.clear();
    }
  }

  return events;
}

export function stepProjectilesAndAreas(params: {
  projectiles: ProjectileEntity[];
  areas: AreaEffectEntity[];
  playerBody: ActiveFighterBody;
  playerState: FighterBattleState;
  enemyBody: ActiveFighterBody;
  enemyState: FighterBattleState;
  dtSec: number;
}): { hits: CombatHitEvent[] } {
  const { projectiles, areas, playerBody, playerState, enemyBody, enemyState, dtSec } = params;
  const dtMs = dtSec * 1000;
  const hits: CombatHitEvent[] = [];

  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i];
    p.x += p.vx * dtSec;
    p.y += p.vy * dtSec;
    p.lifeMs += dtMs;

    const targetBody = p.ownerTeam === 'player' ? enemyBody : playerBody;
    const targetState = p.ownerTeam === 'player' ? enemyState : playerState;
    const ownerState = p.ownerTeam === 'player' ? playerState : enemyState;
    const ownerBody = p.ownerTeam === 'player' ? playerBody : enemyBody;

    if (!targetState.isDefeated) {
      const targetKey = `${targetBody.teamId}:${targetBody.fighterId}`;
      if (!p.hitTargets.has(targetKey)) {
        const hurtbox = getFighterHurtbox(targetBody);
        if (circleIntersectsAABB(p.x, p.y, p.radius, hurtbox)) {
          p.hitTargets.add(targetKey);
          const facingDir: 1 | -1 = p.vx >= 0 ? 1 : -1;
          hits.push(
            applyDamageAndEffects({
              attackerState: ownerState,
              attackerBody: ownerBody,
              defenderState: targetState,
              defenderBody: targetBody,
              rawDamage: p.damage,
              knockbackX: p.knockbackX,
              knockbackY: p.knockbackY,
              hitstunMs: p.hitstunMs,
              abilityName: p.isUltimate ? 'Ultimate' : 'Projectile',
              isSpecialOrUltimate: true,
              isMelee: false,
              facingDir,
              color: p.color,
              inflictStatus: p.inflictStatus,
              inflictDurationMs: p.inflictDurationMs,
            })
          );
          if (!p.isUltimate) {
            projectiles.splice(i, 1);
            continue;
          }
        }
      }
    }

    if (p.lifeMs >= p.maxLifeMs || p.x < ARENA_LEFT - 120 || p.x > ARENA_RIGHT + 120) {
      projectiles.splice(i, 1);
    }
  }

  for (let i = areas.length - 1; i >= 0; i--) {
    const area = areas[i];
    area.elapsedMs += dtMs;

    if (!area.triggered && area.elapsedMs >= area.telegraphMs) {
      area.triggered = true;
      const targetBody = area.ownerTeam === 'player' ? enemyBody : playerBody;
      const targetState = area.ownerTeam === 'player' ? enemyState : playerState;
      const ownerState = area.ownerTeam === 'player' ? playerState : enemyState;
      const ownerBody = area.ownerTeam === 'player' ? playerBody : enemyBody;

      if (!targetState.isDefeated) {
        const targetKey = `${targetBody.teamId}:${targetBody.fighterId}`;
        if (!area.hitTargets.has(targetKey)) {
          const dist = Math.abs(targetBody.x - area.x);
          const verticalDist = Math.abs(targetBody.y - area.y);
          if (dist <= area.radius && verticalDist <= 145) {
            area.hitTargets.add(targetKey);
            const dir: 1 | -1 = targetBody.x >= area.x ? 1 : -1;
            hits.push(
              applyDamageAndEffects({
                attackerState: ownerState,
                attackerBody: ownerBody,
                defenderState: targetState,
                defenderBody: targetBody,
                rawDamage: area.damage,
                knockbackX: area.knockbackX,
                knockbackY: area.knockbackY,
                hitstunMs: area.hitstunMs,
                abilityName: 'Area Surge',
                isSpecialOrUltimate: true,
                isMelee: false,
                facingDir: dir,
                color: area.color,
                inflictStatus: area.inflictStatus,
                inflictDurationMs: area.inflictDurationMs,
              })
            );
          }
        }
      }
    }

    if (area.elapsedMs >= area.durationMs) {
      areas.splice(i, 1);
    }
  }

  return { hits };
}
