import { CharacterProgression, FighterId } from '../game/types';

export const MAX_HERO_LEVEL = 20;

export function getXpRequiredForLevel(level: number): number {
  const safeLevel = Math.max(1, Math.floor(level));
  return Math.round(120 * Math.pow(1.25, safeLevel - 1));
}

export function createInitialProgression(fighterId: FighterId): CharacterProgression {
  return {
    fighterId,
    level: 1,
    xp: 0,
    upgradePoints: 1,
    powerLevel: 0,
    defenseLevel: 0,
    specialLevel: 0,
  };
}

export interface XpAwardResult {
  fighterId: FighterId;
  xpGained: number;
  previousLevel: number;
  newLevel: number;
  levelsGained: number;
  pointsGained: number;
  updated: CharacterProgression;
}

export function awardXpToCharacter(
  prog: CharacterProgression,
  xpAmount: number
): XpAwardResult {
  const safeXp = Math.max(0, Math.round(xpAmount));
  let level = prog.level;
  let xp = prog.xp + safeXp;
  let pointsGained = 0;

  while (level < MAX_HERO_LEVEL) {
    const needed = getXpRequiredForLevel(level);
    if (xp >= needed) {
      xp -= needed;
      level += 1;
      pointsGained += 1;
    } else {
      break;
    }
  }

  if (level >= MAX_HERO_LEVEL) {
    xp = Math.min(xp, getXpRequiredForLevel(MAX_HERO_LEVEL));
  }

  const updated: CharacterProgression = {
    ...prog,
    level,
    xp,
    upgradePoints: prog.upgradePoints + pointsGained,
  };

  return {
    fighterId: prog.fighterId,
    xpGained: safeXp,
    previousLevel: prog.level,
    newLevel: level,
    levelsGained: level - prog.level,
    pointsGained,
    updated,
  };
}
