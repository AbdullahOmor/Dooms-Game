import { getFighterDef } from '../data/characters';
import {
  CharacterProgression,
  FighterBattleState,
  FighterId,
  TeamBattleState,
} from '../game/types';
import { computeFighterStatsWithProgression } from '../progression/UpgradeSystem';

export const TEAM_SWITCH_COOLDOWN_MS = 1100;

export function createFighterBattleState(
  fighterId: FighterId,
  progression?: CharacterProgression,
  statScale = 1.0,
  isActive = false
): FighterBattleState {
  const def = getFighterDef(fighterId);
  const stats = computeFighterStatsWithProgression(def, progression);
  const scaledMaxHp = Math.round(stats.maxHealth * statScale);

  const cooldowns: Record<string, number> = {};
  for (const ability of def.abilities) {
    cooldowns[ability.id] = 0;
  }

  return {
    fighterId: def.id,
    displayName: def.displayName,
    currentHealth: scaledMaxHp,
    maxHealth: scaledMaxHp,
    currentEnergy: Math.round(def.maxEnergy * 0.5),
    maxEnergy: def.maxEnergy,
    cooldowns,
    isDefeated: false,
    status: isActive ? 'active' : 'available',
    buffs: {
      shieldMs: 0,
      rageMs: 0,
      counterMs: 0,
      telekinesisMs: 0,
      bindMs: 0,
      stunMs: 0,
    },
    damageMultiplier: stats.damageMultiplier * statScale,
    defenseMultiplier: stats.defenseMultiplier,
    specialDamageMultiplier: stats.specialDamageMultiplier,
    cooldownMultiplier: stats.cooldownMultiplier,
    energyCostMultiplier: stats.energyCostMultiplier,
  };
}

export function createTeamBattleState(
  teamId: 'player' | 'enemy',
  roster: FighterId[],
  progressionMap?: Record<string, CharacterProgression>,
  statScale = 1.0
): TeamBattleState {
  const uniqueRoster: FighterId[] = [];
  for (const id of roster) {
    if (!uniqueRoster.includes(id)) {
      uniqueRoster.push(id);
    }
  }
  if (uniqueRoster.length === 0) {
    uniqueRoster.push('doctor-doom');
  }

  const fighters = uniqueRoster.map((fighterId, index) =>
    createFighterBattleState(
      fighterId,
      progressionMap?.[fighterId],
      statScale,
      index === 0
    )
  );

  return {
    teamId,
    fighters,
    activeFighterId: fighters[0]?.fighterId ?? null,
    switchCooldownMs: 0,
  };
}

export function getActiveFighterState(team: TeamBattleState): FighterBattleState | null {
  if (!team.activeFighterId) return null;
  return team.fighters.find((f) => f.fighterId === team.activeFighterId) ?? null;
}

export function getLivingFighters(team: TeamBattleState): FighterBattleState[] {
  return team.fighters.filter((f) => !f.isDefeated && f.currentHealth > 0);
}

export function hasLivingFighters(team: TeamBattleState): boolean {
  return getLivingFighters(team).length > 0;
}

export interface SwitchResult {
  switched: boolean;
  reason?: string;
  previousFighterId: FighterId | null;
  newFighterId: FighterId | null;
}

/**
 * Atomically switches the active fighter to a living teammate.
 * Never restores HP, energy, or cooldowns. Rejects defeated or non-existent targets.
 */
export function switchToFighter(
  team: TeamBattleState,
  targetFighterId: FighterId,
  options?: { ignoreCooldown?: boolean }
): SwitchResult {
  if (!options?.ignoreCooldown && team.switchCooldownMs > 0) {
    return {
      switched: false,
      reason: 'Switch on cooldown',
      previousFighterId: team.activeFighterId,
      newFighterId: team.activeFighterId,
    };
  }

  const target = team.fighters.find((f) => f.fighterId === targetFighterId);
  if (!target) {
    return {
      switched: false,
      reason: 'Fighter not in roster',
      previousFighterId: team.activeFighterId,
      newFighterId: team.activeFighterId,
    };
  }

  if (target.isDefeated || target.currentHealth <= 0) {
    return {
      switched: false,
      reason: 'Target fighter is defeated',
      previousFighterId: team.activeFighterId,
      newFighterId: team.activeFighterId,
    };
  }

  if (team.activeFighterId === targetFighterId) {
    return {
      switched: false,
      reason: 'Target fighter is already active',
      previousFighterId: team.activeFighterId,
      newFighterId: team.activeFighterId,
    };
  }

  const previousId = team.activeFighterId;
  for (const f of team.fighters) {
    if (f.isDefeated) {
      f.status = 'defeated';
    } else if (f.fighterId === targetFighterId) {
      f.status = 'active';
    } else {
      f.status = 'available';
    }
  }

  team.activeFighterId = targetFighterId;
  team.switchCooldownMs = TEAM_SWITCH_COOLDOWN_MS;

  return {
    switched: true,
    previousFighterId: previousId,
    newFighterId: targetFighterId,
  };
}

export function cycleLivingFighter(
  team: TeamBattleState,
  direction: 1 | -1
): SwitchResult {
  const living = getLivingFighters(team);
  if (living.length <= 1) {
    return {
      switched: false,
      reason: 'No living reserve teammates available',
      previousFighterId: team.activeFighterId,
      newFighterId: team.activeFighterId,
    };
  }

  const currentIdx = living.findIndex((f) => f.fighterId === team.activeFighterId);
  const startIdx = currentIdx === -1 ? 0 : currentIdx;
  const nextIdx = (startIdx + direction + living.length) % living.length;
  return switchToFighter(team, living[nextIdx].fighterId);
}

/**
 * Permanently eliminates a fighter for the remainder of the current battle.
 * If the eliminated fighter was active, automatically promotes the next living teammate if one exists.
 */
export function markFighterDefeated(
  team: TeamBattleState,
  fighterId: FighterId
): { replacementId: FighterId | null; teamEliminated: boolean } {
  const target = team.fighters.find((f) => f.fighterId === fighterId);
  if (target) {
    target.currentHealth = 0;
    target.isDefeated = true;
    target.status = 'defeated';
    target.buffs = {
      shieldMs: 0,
      rageMs: 0,
      counterMs: 0,
      telekinesisMs: 0,
      bindMs: 0,
      stunMs: 0,
    };
  }

  const living = getLivingFighters(team);
  if (living.length === 0) {
    team.activeFighterId = null;
    return { replacementId: null, teamEliminated: true };
  }

  if (team.activeFighterId === fighterId || team.activeFighterId === null) {
    const next = living[0];
    next.status = 'active';
    team.activeFighterId = next.fighterId;
    return { replacementId: next.fighterId, teamEliminated: false };
  }

  return { replacementId: team.activeFighterId, teamEliminated: false };
}

export function tickTeamCooldownsAndBuffs(team: TeamBattleState, dtMs: number): void {
  if (team.switchCooldownMs > 0) {
    team.switchCooldownMs = Math.max(0, team.switchCooldownMs - dtMs);
  }

  for (const fighter of team.fighters) {
    if (fighter.isDefeated) continue;

    // Cooldowns tick even while in reserve, without resetting on switch
    for (const abilityId of Object.keys(fighter.cooldowns)) {
      if (fighter.cooldowns[abilityId] > 0) {
        fighter.cooldowns[abilityId] = Math.max(0, fighter.cooldowns[abilityId] - dtMs);
      }
    }

    // Active fighter regenerates energy slightly faster than reserve
    const regenPerSec = fighter.status === 'active' ? 7.5 : 2.5;
    fighter.currentEnergy = Math.min(
      fighter.maxEnergy,
      fighter.currentEnergy + (regenPerSec * dtMs) / 1000
    );

    fighter.buffs.shieldMs = Math.max(0, fighter.buffs.shieldMs - dtMs);
    fighter.buffs.rageMs = Math.max(0, fighter.buffs.rageMs - dtMs);
    fighter.buffs.counterMs = Math.max(0, fighter.buffs.counterMs - dtMs);
    fighter.buffs.telekinesisMs = Math.max(0, fighter.buffs.telekinesisMs - dtMs);
    fighter.buffs.bindMs = Math.max(0, fighter.buffs.bindMs - dtMs);
    fighter.buffs.stunMs = Math.max(0, fighter.buffs.stunMs - dtMs);
  }
}
