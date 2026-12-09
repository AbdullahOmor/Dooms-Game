import React, { useState } from 'react';
import { ArrowLeft, Check, Lock, Shield, Sparkles, Swords } from 'lucide-react';
import { FIGHTERS, PLAYABLE_HERO_IDS } from '../data/characters';
import { FighterId, SaveData } from '../game/types';
import { getXpRequiredForLevel } from '../progression/ExperienceSystem';
import {
  canPurchaseUpgrade,
  computeFighterStatsWithProgression,
  getUpgradeLevel,
  UPGRADE_CONFIGS,
  UpgradeCategory,
} from '../progression/UpgradeSystem';
import { FighterPortrait } from './FighterPortrait';

interface UpgradeMenuProps {
  save: SaveData;
  onPurchaseUpgrade: (fighterId: FighterId, category: UpgradeCategory) => boolean;
  onBack: () => void;
}

export const UpgradeMenu: React.FC<UpgradeMenuProps> = ({
  save,
  onPurchaseUpgrade,
  onBack,
}) => {
  const [selectedHero, setSelectedHero] = useState<FighterId>('doctor-doom');
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const def = FIGHTERS[selectedHero];
  const isRecruited = save.recruitedFighters.includes(selectedHero);
  const prog = save.progression[selectedHero];
  const xpRequired = getXpRequiredForLevel(prog.level);
  const xpPct = Math.min(100, Math.round((prog.xp / xpRequired) * 100));

  const currentStats = computeFighterStatsWithProgression(def, prog);

  const handleBuy = (category: UpgradeCategory) => {
    const ok = onPurchaseUpgrade(selectedHero, category);
    if (ok) {
      setFeedbackMsg(`${UPGRADE_CONFIGS[category].label} upgraded!`);
      window.setTimeout(() => setFeedbackMsg(null), 2200);
    }
  };

  const getPreviewValues = (category: UpgradeCategory) => {
    const nextProg = {
      ...prog,
      powerLevel: category === 'power' ? Math.min(5, prog.powerLevel + 1) : prog.powerLevel,
      defenseLevel:
        category === 'defense' ? Math.min(5, prog.defenseLevel + 1) : prog.defenseLevel,
      specialLevel:
        category === 'special' ? Math.min(5, prog.specialLevel + 1) : prog.specialLevel,
    };
    const nextStats = computeFighterStatsWithProgression(def, nextProg);

    if (category === 'power') {
      return {
        current: `${Math.round(currentStats.damageMultiplier * 100)}% Damage`,
        next: `${Math.round(nextStats.damageMultiplier * 100)}% Damage`,
      };
    }
    if (category === 'defense') {
      return {
        current: `${currentStats.maxHealth} HP · ${Math.round(currentStats.defenseMultiplier * 100)}% Def`,
        next: `${nextStats.maxHealth} HP · ${Math.round(nextStats.defenseMultiplier * 100)}% Def`,
      };
    }
    return {
      current: `${Math.round(currentStats.specialDamageMultiplier * 100)}% Sp.Power · ${Math.round(currentStats.cooldownMultiplier * 100)}% CD`,
      next: `${Math.round(nextStats.specialDamageMultiplier * 100)}% Sp.Power · ${Math.round(nextStats.cooldownMultiplier * 100)}% CD`,
    };
  };

  return (
    <div className="arcade-bg arcade-grid-overlay min-h-full px-4 py-6 text-slate-100 sm:px-8 md:py-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <button
              type="button"
              onClick={onBack}
              className="mb-1.5 inline-flex min-h-[44px] items-center gap-2 pr-3 text-sm font-semibold text-slate-300 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Main Menu
            </button>
            <h1 className="font-display text-3xl font-bold tracking-wider text-white uppercase md:text-4xl">
              Fighter Power-Ups
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Spend upgrade points from mission victories and level-ups to boost your team.
            </p>
          </div>

          {feedbackMsg && (
            <div
              role="status"
              className="arcade-chamfer-sm inline-flex items-center gap-2 border border-emerald-400/60 bg-emerald-950/80 px-4 py-2 text-xs font-bold tracking-wider text-emerald-300 uppercase"
            >
              <Check className="h-4 w-4" />
              {feedbackMsg}
            </div>
          )}
        </div>

        {/* Hero Selector Tabs */}
        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {PLAYABLE_HERO_IDS.map((hid) => {
            const h = FIGHTERS[hid];
            const unlocked = save.recruitedFighters.includes(hid);
            const hProg = save.progression[hid];
            const active = selectedHero === hid;
            return (
              <button
                key={hid}
                type="button"
                onClick={() => setSelectedHero(hid)}
                className={`arcade-chamfer-sm flex min-h-[60px] items-center gap-3 border p-3 text-left transition-colors ${
                  active
                    ? 'border-emerald-400 bg-[#15222b]'
                    : 'border-slate-800 bg-[#0d121a] hover:border-slate-600'
                }`}
              >
                <FighterPortrait fighterId={hid} size={40} active={active} />
                <div className="min-w-0 flex-1">
                  <div className="truncate font-display text-base font-bold text-white uppercase">
                    {h.displayName}
                  </div>
                  <div className="font-mono-tabular text-xs text-slate-400">
                    {unlocked ? `Lv.${hProg.level} · ${hProg.upgradePoints} Pt` : 'Locked'}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Hero Progress Header */}
        <div className="arcade-chamfer arcade-panel mb-6 border border-slate-700/90 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <FighterPortrait fighterId={selectedHero} size={60} active={isRecruited} />
              <div>
                <h2 className="font-display text-2xl font-bold tracking-wide text-white uppercase">
                  {def.displayName}
                </h2>
                <div className="mt-1 flex items-center gap-3 text-xs font-semibold text-slate-300">
                  <span className="font-mono-tabular text-emerald-400">LV.{prog.level}</span>
                  <span className="text-slate-600">/</span>
                  <span className="font-mono-tabular">
                    XP {prog.xp} / {xpRequired}
                  </span>
                </div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                Upgrade Points
              </div>
              <div className="font-mono-tabular text-3xl font-bold text-amber-400">
                {prog.upgradePoints}
              </div>
            </div>
          </div>

          <div className="mt-4 h-2.5 w-full -skew-x-12 overflow-hidden border border-slate-700 bg-slate-950">
            <div
              className="h-full bg-gradient-to-r from-emerald-600 to-lime-400 transition-all"
              style={{ width: `${xpPct}%` }}
            />
          </div>
        </div>

        {/* Upgrade Cards */}
        {!isRecruited ? (
          <div className="arcade-chamfer-sm flex items-center gap-3 border border-slate-700 bg-[#0d121a] p-6 text-sm text-slate-300">
            <Lock className="h-5 w-5 text-slate-400" />
            <span>
              Recruit {def.displayName} in the story campaign before purchasing upgrades for this
              fighter.
            </span>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-3">
            {(['power', 'defense', 'special'] as UpgradeCategory[]).map((cat) => {
              const cfg = UPGRADE_CONFIGS[cat];
              const tier = getUpgradeLevel(prog, cat);
              const check = canPurchaseUpgrade(prog, cat);
              const preview = getPreviewValues(cat);
              const isMaxed = tier >= cfg.maxLevel;
              const Icon =
                cat === 'power' ? Swords : cat === 'defense' ? Shield : Sparkles;

              return (
                <div
                  key={cat}
                  className="arcade-chamfer-sm arcade-panel flex flex-col justify-between border border-slate-700/90 p-5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-emerald-400" />
                        <h3 className="font-display text-xl font-bold tracking-wide text-white uppercase">
                          {cfg.label}
                        </h3>
                      </div>
                      <span className="font-mono-tabular text-xs font-bold text-amber-300">
                        {tier} / {cfg.maxLevel}
                      </span>
                    </div>

                    {/* Visual Tier Segments */}
                    <div className="mt-2.5 grid grid-cols-5 gap-1">
                      {Array.from({ length: cfg.maxLevel }).map((_, i) => (
                        <div
                          key={i}
                          className={`h-2 -skew-x-12 ${
                            i < tier ? 'bg-emerald-400' : 'bg-slate-800'
                          }`}
                        />
                      ))}
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-slate-400">
                      {cfg.description}
                    </p>

                    <div className="mt-4 space-y-2 rounded border border-slate-800 bg-[#090d14] p-3 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Current</span>
                        <span className="font-mono-tabular font-semibold text-slate-200">
                          {preview.current}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Next Tier</span>
                        <span className="font-mono-tabular font-bold text-emerald-400">
                          {isMaxed ? 'MAXED' : preview.next}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5">
                    <button
                      type="button"
                      disabled={!check.ok}
                      onClick={() => handleBuy(cat)}
                      className={`arcade-chamfer-sm min-h-[46px] w-full px-4 py-2.5 font-display text-sm font-bold tracking-wider uppercase transition-colors ${
                        check.ok
                          ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                          : 'cursor-not-allowed bg-slate-800 text-slate-500'
                      }`}
                    >
                      {isMaxed
                        ? 'Max Tier'
                        : check.ok
                        ? `Upgrade (${check.cost} Pt)`
                        : `Need ${check.cost} Pt`}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
