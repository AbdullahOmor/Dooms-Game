import React, { useState } from 'react';
import { ArrowLeft, Dices, Swords } from 'lucide-react';
import { ALL_FIGHTER_IDS, FIGHTERS, getFighterDef } from '../data/characters';
import { ArenaTheme, FighterId } from '../game/types';
import { pickComputerFighter } from '../game/VersusRules';
import { FighterPortrait } from './FighterPortrait';

interface VersusSetupProps {
  initialPlayerId: FighterId;
  initialEnemyId: FighterId;
  initialArena: ArenaTheme;
  onStartMatch: (playerId: FighterId, enemyId: FighterId, arena: ArenaTheme) => void;
  onBack: () => void;
}

const ARENA_OPTIONS: { id: ArenaTheme; label: string }[] = [
  { id: 'latveria', label: 'Latveria Citadel' },
  { id: 'bifrost', label: 'Bifrost Bridge' },
  { id: 'sokovia', label: 'Sokovia Ruin' },
  { id: 'sanctum', label: 'Sanctum Courtyard' },
  { id: 'helicarrier', label: 'Helicarrier Deck' },
  { id: 'battleworld', label: 'Battleworld Throne' },
];

export const VersusSetup: React.FC<VersusSetupProps> = ({
  initialPlayerId,
  initialEnemyId,
  initialArena,
  onStartMatch,
  onBack,
}) => {
  const [playerId, setPlayerId] = useState<FighterId>(initialPlayerId);
  const [enemyId, setEnemyId] = useState<FighterId>(initialEnemyId);
  const [computerAutoPick, setComputerAutoPick] = useState<boolean>(true);
  const [arena, setArena] = useState<ArenaTheme>(initialArena);

  const playerDef = getFighterDef(playerId);
  const enemyDef = getFighterDef(enemyId);

  const handleSelectPlayer = (fid: FighterId) => {
    setPlayerId(fid);
    if (computerAutoPick) {
      setEnemyId(pickComputerFighter(ALL_FIGHTER_IDS, fid));
    }
  };

  const handleRandomComputer = () => {
    setComputerAutoPick(true);
    setEnemyId(pickComputerFighter(ALL_FIGHTER_IDS, playerId));
  };

  const handleSelectEnemyManual = (fid: FighterId) => {
    setComputerAutoPick(false);
    setEnemyId(fid);
  };

  const pHpPct = Math.min(100, Math.round((playerDef.maxHealth / 1450) * 100));
  const pAtkPct = Math.min(100, Math.round((playerDef.baseDamage / 1.4) * 100));
  const eHpPct = Math.min(100, Math.round((enemyDef.maxHealth / 1450) * 100));
  const eAtkPct = Math.min(100, Math.round((enemyDef.baseDamage / 1.4) * 100));

  return (
    <div className="arcade-bg arcade-grid-overlay min-h-full px-4 py-5 pb-24 text-slate-100 sm:px-8 md:py-6 md:pb-10">
      <div className="mx-auto max-w-6xl">
        {/* Top Arcade Versus Header */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <button
              type="button"
              onClick={onBack}
              className="mb-1.5 inline-flex min-h-[44px] items-center gap-2 pr-3 text-sm font-semibold text-slate-300 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Main Menu
            </button>
            <div className="flex flex-wrap items-baseline gap-3">
              <h1 className="font-display text-3xl font-bold tracking-wider text-white uppercase sm:text-4xl">
                1v1 Arcade Versus
              </h1>
              <span className="font-mono-tabular text-xs font-semibold text-amber-300 uppercase">
                Best of 5 · First to 3 Wins
              </span>
            </div>
          </div>

          <button
            type="button"
            data-testid="start-versus-btn"
            onClick={() => onStartMatch(playerId, enemyId, arena)}
            className="arcade-chamfer-sm hidden min-h-[50px] items-center gap-2.5 border border-emerald-300/70 bg-gradient-to-r from-emerald-600 to-emerald-500 px-7 py-3 font-display text-lg font-bold tracking-wider text-white uppercase shadow-[0_0_24px_rgba(16,185,129,0.34)] transition-transform hover:brightness-110 active:scale-[0.98] md:inline-flex whitespace-nowrap shrink-0"
          >
            <Swords className="h-5 w-5" />
            Fight · Best of 5
          </button>
        </div>

        {/* Classic P1 vs CPU Face-Off Stage */}
        <div className="arcade-chamfer arcade-panel mb-5 grid items-center gap-4 border border-slate-700/90 p-4 md:grid-cols-11 md:p-5">
          {/* Player 1 Corner */}
          <div className="flex items-center gap-3.5 md:col-span-4">
            <div className="relative shrink-0">
              <FighterPortrait fighterId={playerDef.id} size={72} active />
              <span className="font-mono-tabular absolute -bottom-1 -right-1 rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white shadow">
                1P
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-bold tracking-[0.18em] text-emerald-400 uppercase">
                Player 1 · {playerDef.role}
              </div>
              <div className="truncate font-display text-2xl font-bold tracking-wide text-white uppercase">
                {playerDef.displayName}
              </div>
              <div className="mt-1.5 space-y-1">
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="w-7 font-bold text-slate-400">HP</span>
                  <div className="h-2 flex-1 -skew-x-12 overflow-hidden bg-slate-900">
                    <div className="h-full bg-emerald-400" style={{ width: `${pHpPct}%` }} />
                  </div>
                  <span className="font-mono-tabular w-9 text-right font-bold text-emerald-300">
                    {playerDef.maxHealth}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="w-7 font-bold text-slate-400">ATK</span>
                  <div className="h-2 flex-1 -skew-x-12 overflow-hidden bg-slate-900">
                    <div className="h-full bg-amber-400" style={{ width: `${pAtkPct}%` }} />
                  </div>
                  <span className="font-mono-tabular w-9 text-right font-bold text-amber-300">
                    {Math.round(playerDef.baseDamage * 100)}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Center VS Emblem & Stage Select */}
          <div className="flex flex-col items-center justify-center border-y border-slate-800 py-3 text-center md:col-span-3 md:border-x md:border-y-0 md:px-3 md:py-0">
            <div className="inline-block -skew-x-12 border border-amber-400/60 bg-amber-500/15 px-4 py-1">
              <span className="block skew-x-12 font-display text-2xl font-bold tracking-widest text-amber-300">
                VS
              </span>
            </div>
            <div className="mt-1.5 text-[11px] font-semibold tracking-wider text-slate-300 uppercase">
              Round 1 → 2 → Final
            </div>
            <label className="mt-2 flex w-full max-w-[220px] flex-col gap-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              <span>Battle Stage</span>
              <select
                aria-label="Arena Stage"
                value={arena}
                onChange={(e) => setArena(e.target.value as ArenaTheme)}
                className="min-h-[44px] w-full rounded border border-slate-600 bg-[#080b10] px-2.5 py-1.5 text-xs font-semibold text-slate-100 focus:border-emerald-400 focus:outline-none"
              >
                {ARENA_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* CPU Opponent Corner */}
          <div className="flex flex-col gap-2.5 md:col-span-4">
            <div className="flex items-center gap-3.5">
              <div className="min-w-0 flex-1 text-right">
                <div className="text-[10px] font-bold tracking-[0.18em] text-rose-400 uppercase">
                  CPU ({computerAutoPick ? 'Auto' : 'Manual'}) · {enemyDef.role}
                </div>
                <div className="truncate font-display text-2xl font-bold tracking-wide text-white uppercase">
                  {enemyDef.displayName}
                </div>
                <div className="mt-1.5 space-y-1">
                  <div className="flex items-center gap-2 text-[10px]">
                    <span className="font-mono-tabular w-9 text-left font-bold text-rose-300">
                      {enemyDef.maxHealth}
                    </span>
                    <div className="h-2 flex-1 skew-x-12 overflow-hidden bg-slate-900">
                      <div className="ml-auto h-full bg-rose-500" style={{ width: `${eHpPct}%` }} />
                    </div>
                    <span className="w-7 font-bold text-slate-400">HP</span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px]">
                    <span className="font-mono-tabular w-9 text-left font-bold text-amber-300">
                      {Math.round(enemyDef.baseDamage * 100)}%
                    </span>
                    <div className="h-2 flex-1 skew-x-12 overflow-hidden bg-slate-900">
                      <div className="ml-auto h-full bg-amber-400" style={{ width: `${eAtkPct}%` }} />
                    </div>
                    <span className="w-7 font-bold text-slate-400">ATK</span>
                  </div>
                </div>
              </div>

              <div className="relative shrink-0">
                <FighterPortrait fighterId={enemyDef.id} size={72} active />
                <span className="font-mono-tabular absolute -bottom-1 -left-1 rounded bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold text-white shadow">
                  CPU
                </span>
              </div>
            </div>

            <button
              type="button"
              data-testid="random-cpu-btn"
              onClick={handleRandomComputer}
              title="Let computer choose a random character"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded border border-rose-500/50 bg-[#1a1016] px-3 py-2 text-xs font-bold tracking-wider text-rose-200 uppercase transition-colors hover:border-rose-400 hover:text-white whitespace-nowrap shrink-0"
            >
              <Dices className="h-4 w-4 text-rose-400" />
              Randomize CPU Opponent
            </button>
          </div>
        </div>

        {/* Two-Column Arcade Fighter Select Grids */}
        <div className="grid gap-5 lg:grid-cols-2">
          {/* Player 1 Select */}
          <section className="arcade-chamfer-sm arcade-panel border border-emerald-500/35 p-4">
            <div className="mb-3 flex items-center justify-between border-b border-slate-800 pb-2">
              <h2 className="font-display text-lg font-bold tracking-wider text-emerald-400 uppercase">
                1. Player 1 Select
              </h2>
              <span className="font-mono-tabular text-xs font-semibold text-slate-400">
                {ALL_FIGHTER_IDS.length} FIGHTERS
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {ALL_FIGHTER_IDS.map((fid) => {
                const f = FIGHTERS[fid];
                const selected = fid === playerId;
                return (
                  <button
                    key={fid}
                    type="button"
                    data-testid={`p1-pick-${fid}`}
                    onClick={() => handleSelectPlayer(fid)}
                    className={`relative flex min-h-[56px] items-center gap-2.5 rounded border p-2 text-left transition-colors ${
                      selected
                        ? 'border-emerald-400 bg-emerald-950/55 text-white shadow-[0_0_16px_rgba(16,185,129,0.28)]'
                        : 'border-slate-800 bg-[#0b0f16] text-slate-200 hover:border-slate-600'
                    }`}
                  >
                    <FighterPortrait fighterId={fid} size={38} active={selected} />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-bold">{f.displayName}</div>
                      <div className="font-mono-tabular truncate text-[10px] text-slate-400 capitalize">
                        {f.role} · {f.maxHealth}
                      </div>
                    </div>
                    {selected && (
                      <span className="font-mono-tabular absolute top-1 right-1 bg-emerald-500 px-1 text-[9px] font-bold text-slate-950">
                        1P
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* CPU Select */}
          <section className="arcade-chamfer-sm arcade-panel border border-rose-500/35 p-4">
            <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <h2 className="font-display text-lg font-bold tracking-wider text-rose-400 uppercase">
                2. CPU Opponent Select
              </h2>
              <button
                type="button"
                onClick={handleRandomComputer}
                className="min-h-[36px] text-xs font-bold tracking-wider text-rose-300 uppercase hover:text-white whitespace-nowrap"
              >
                Auto Random
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {ALL_FIGHTER_IDS.map((fid) => {
                const f = FIGHTERS[fid];
                const selected = fid === enemyId;
                return (
                  <button
                    key={fid}
                    type="button"
                    data-testid={`cpu-pick-${fid}`}
                    onClick={() => handleSelectEnemyManual(fid)}
                    className={`relative flex min-h-[56px] items-center gap-2.5 rounded border p-2 text-left transition-colors ${
                      selected
                        ? 'border-rose-400 bg-rose-950/55 text-white shadow-[0_0_16px_rgba(244,63,94,0.28)]'
                        : 'border-slate-800 bg-[#0b0f16] text-slate-200 hover:border-slate-600'
                    }`}
                  >
                    <FighterPortrait fighterId={fid} size={38} active={selected} />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-bold">{f.displayName}</div>
                      <div className="font-mono-tabular truncate text-[10px] text-slate-400 capitalize">
                        {f.role} · {f.maxHealth}
                      </div>
                    </div>
                    {selected && (
                      <span className="font-mono-tabular absolute top-1 right-1 bg-rose-500 px-1 text-[9px] font-bold text-white">
                        CPU
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* Mobile Sticky Bottom Fight Bar */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-800 bg-[#080b11]/95 px-4 py-3 backdrop-blur-sm md:hidden">
        <button
          type="button"
          onClick={() => onStartMatch(playerId, enemyId, arena)}
          className="arcade-chamfer-sm flex min-h-[48px] w-full items-center justify-center gap-2.5 border border-emerald-300/70 bg-gradient-to-r from-emerald-600 to-emerald-500 px-6 py-3 font-display text-lg font-bold tracking-wider text-white uppercase shadow-[0_0_24px_rgba(16,185,129,0.34)]"
        >
          <Swords className="h-5 w-5" />
          Fight · {playerDef.displayName.split(' ')[0]} vs {enemyDef.displayName.split(' ')[0]}
        </button>
      </div>
    </div>
  );
};
