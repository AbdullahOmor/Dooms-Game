import { CharacterProgression, FighterDefinition } from '../game/types';

export type UpgradeCategory = 'power' | 'defense' | 'special';

export interface UpgradeCategoryConfig {
  category: UpgradeCategory;
  label: string;
  description: string;
  maxLevel: number;
  baseCost: number;
  costPerTier: number;
  bonusPerLevelLabel: string;
}

export const UPGRADE_CONFIGS: Record<UpgradeCategory, UpgradeCategoryConfig> = {
  power: {
    category: 'power',
    label: 'Power',
    description: 'Increases base attack damage and melee/projectile impact.',
    maxLevel: 5,
    baseCost: 1,
    costPerTier: 1,
    bonusPerLevelLabel: '+8% Base Damage',
  },
  defense: {
    category: 'defense',
    label: 'Defense',
    description: 'Increases maximum HP and improves incoming damage mitigation.',
    maxLevel: 5,
    baseCost: 1,
    costPerTier: 1,
    bonusPerLevelLabel: '+8% Max HP & +2.5% Defense',
  },
  special: {
    category: 'special',
    label: 'Special Mastery',
    description: 'Boosts special & ultimate power while trimming cooldowns and energy cost.',
    maxLevel: 5,
    baseCost: 1,
    costPerTier: 1,
    bonusPerLevelLabel: '+9% Special Power & -5% Cooldown',
  },
};

export function getUpgradeLevel(prog: CharacterProgression, category: UpgradeCategory): number {
  if (category === 'power') return prog.powerLevel;
  if (category === 'defense') return prog.defenseLevel;
  return prog.specialLevel;
}

export function getUpgradeCost(currentTier: number, category: UpgradeCategory): number {
  const cfg = UPGRADE_CONFIGS[category];
  if (currentTier >= cfg.maxLevel) return Infinity;
  // Tier 0 -> 1 costs 1, Tier 1 -> 2 costs 1, Tier 2 -> 3 costs 2, etc.
  return cfg.baseCost + Math.floor(currentTier / 2) * cfg.costPerTier;
}

export function canPurchaseUpgrade(
  prog: CharacterProgression,
  category: UpgradeCategory
): { ok: boolean; reason?: string; cost: number } {
  const cfg = UPGRADE_CONFIGS[category];
  const currentTier = getUpgradeLevel(prog, category);
  if (currentTier >= cfg.maxLevel) {
    return { ok: false, reason: 'Maximum tier reached', cost: Infinity };
  }
  const cost = getUpgradeCost(currentTier, category);
  if (prog.upgradePoints < cost) {
    return { ok: false, reason: 'Not enough upgrade points', cost };
  }
  return { ok: true, cost };
}

export function purchaseUpgrade(
  prog: CharacterProgression,
  category: UpgradeCategory
): { success: boolean; updated: CharacterProgression; error?: string } {
  const check = canPurchaseUpgrade(prog, category);
  if (!check.ok) {
    return { success: false, updated: prog, error: check.reason };
  }

  const updated: CharacterProgression = {
    ...prog,
    upgradePoints: prog.upgradePoints - check.cost,
    powerLevel: category === 'power' ? prog.powerLevel + 1 : prog.powerLevel,
    defenseLevel: category === 'defense' ? prog.defenseLevel + 1 : prog.defenseLevel,
    specialLevel: category === 'special' ? prog.specialLevel + 1 : prog.specialLevel,
  };

  return { success: true, updated };
}

export interface ComputedFighterStats {
  maxHealth: number;
  damageMultiplier: number;
  defenseMultiplier: number;
  specialDamageMultiplier: number;
  cooldownMultiplier: number;
  energyCostMultiplier: number;
}

export function computeFighterStatsWithProgression(
  def: FighterDefinition,
  prog?: CharacterProgression
): ComputedFighterStats {
  const p = prog?.powerLevel ?? 0;
  const d = prog?.defenseLevel ?? 0;
  const s = prog?.specialLevel ?? 0;
  const levelBonus = Math.max(0, (prog?.level ?? 1) - 1) * 0.02;

  const maxHealth = Math.round(def.maxHealth * (1 + d * 0.08 + levelBonus));
  const damageMultiplier = def.baseDamage * (1 + p * 0.08 + levelBonus);
  const defenseMultiplier = Math.min(0.48, def.defense + d * 0.025);
  const specialDamageMultiplier = 1 + s * 0.09;
  const cooldownMultiplier = Math.max(0.7, 1 - s * 0.05);
  const energyCostMultiplier = Math.max(0.75, 1 - s * 0.04);

  return {
    maxHealth,
    damageMultiplier,
    defenseMultiplier,
    specialDamageMultiplier,
    cooldownMultiplier,
    energyCostMultiplier,
  };
}
