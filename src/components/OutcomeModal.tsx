import React from 'react';
import { ChevronRight, RotateCcw, ShieldAlert, Trophy } from 'lucide-react';
import { getFighterDef } from '../data/characters';
import { BattleSnapshot, FighterId } from '../game/types';
import { XpAwardResult } from '../progression/ExperienceSystem';
import { FighterPortrait } from './FighterPortrait';

interface OutcomeModalProps {
  outcome: 'victory' | 'defeat';
  snapshot: BattleSnapshot;
  xpEarned: number;
  xpResults: XpAwardResult[];
  unlockedHeroes: FighterId[];
  isSparring: boolean;
  onPrimaryAction: () => void;
  onRetry: () => void;
  onReturnChapters: () => void;
}

export const OutcomeModal: React.FC<OutcomeModalProps> = ({
  outcome,
  snapshot,
  xpEarned,
  xpResults,
  unlockedHeroes,
  isSparring,
  onPrimaryAction,
  onRetry,
  onReturnChapters,
}) => {
  const isVictory = outcome === 'victory';
  const durationSec = Math.max(1, Math.round(snapshot.elapsedMs / 1000));
  const versus = snapshot.versus?.enabled ? snapshot.versus : null;
  const playerFighter = snapshot.playerTeam.fighters[0];
  const enemyFighter = snapshot.enemyTeam.fighters[0];

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="outcome-title"
    >
      <div
        className={`arcade-chamfer arcade-panel w-full max-w-lg border-2 p-6 shadow-2xl ${
          isVictory ? 'border-emerald-400/70' : 'border-rose-500/70'
        }`}
      >
        <div className="flex items-center gap-3.5">
          <div
            className={`arcade-chamfer-sm flex h-12 w-12 items-center justify-center border ${
              isVictory
                ? 'border-emerald-400/60 bg-emerald-950 text-emerald-300'
                : 'border-rose-400/60 bg-rose-950 text-rose-300'
            }`}
          >
            {isVictory ? <Trophy className="h-6 w-6" /> : <ShieldAlert className="h-6 w-6" />}
          </div>
          <div>
            <div className="text-xs font-bold tracking-wider text-slate-400 uppercase">
              {snapshot.missionTitle}
            </div>
            <h2
              id="outcome-title"
              className={`font-display text-3xl font-bold tracking-wider uppercase ${
                isVictory ? 'text-emerald-300' : 'text-rose-400'
              }`}
            >
              {versus
                ? isVictory
                  ? '1v1 Match Winner!'
                  : 'Computer Wins Match'
                : isVictory
                ? 'Victory!'
                : 'K.O. — Defeated'}
            </h2>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="mt-5 grid grid-cols-3 gap-3">
          <div className="rounded border border-slate-800 bg-[#090d14] p-3">
            <div className="text-[11px] font-bold text-slate-400 uppercase">Time</div>
            <div className="font-mono-tabular mt-1 text-lg font-bold text-white">
              {durationSec}s
            </div>
          </div>
          <div className="rounded border border-slate-800 bg-[#090d14] p-3">
            <div className="text-[11px] font-bold text-slate-400 uppercase">Damage</div>
            <div className="font-mono-tabular mt-1 text-lg font-bold text-emerald-400">
              {Math.round(snapshot.damageDealt)}
            </div>
          </div>
          <div className="rounded border border-slate-800 bg-[#090d14] p-3">
            <div className="text-[11px] font-bold text-slate-400 uppercase">
              {versus ? 'Score' : isVictory ? 'XP Gained' : 'K.O.s'}
            </div>
            <div className="font-mono-tabular mt-1 text-lg font-bold text-amber-400">
              {versus
                ? `${versus.playerWins} – ${versus.enemyWins}`
                : isVictory
                ? `+${xpEarned}`
                : snapshot.knockoutsScored}
            </div>
          </div>
        </div>

        {/* Best-of-5 Round History */}
        {versus && versus.roundHistory.length > 0 && (
          <div className="mt-4 rounded border border-slate-800 bg-[#090d14] p-3">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-bold tracking-wide text-amber-300 uppercase">
                Best of {versus.maxRounds} · First to {versus.winsRequired}
              </span>
              <span className="font-mono-tabular truncate">
                {playerFighter?.displayName ?? 'You'} vs {enemyFighter?.displayName ?? 'CPU'}
              </span>
            </div>
            <div className="mt-2.5 grid grid-cols-5 gap-1.5">
              {Array.from({ length: versus.maxRounds }).map((_, idx) => {
                const winner = versus.roundHistory[idx];
                return (
                  <div
                    key={idx}
                    className={`rounded border px-2 py-1.5 text-center text-[11px] font-bold ${
                      winner === 'player'
                        ? 'border-emerald-500/70 bg-emerald-950/60 text-emerald-300'
                        : winner === 'enemy'
                        ? 'border-rose-500/70 bg-rose-950/60 text-rose-300'
                        : 'border-slate-800 bg-[#10151d] text-slate-500'
                    }`}
                  >
                    <div>R{idx + 1}</div>
                    <div className="mt-0.5 truncate text-[10px]">
                      {winner === 'player' ? '1P' : winner === 'enemy' ? 'CPU' : '—'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Level-Ups & Unlocks */}
        {!versus && isVictory && xpResults.some((r) => r.levelsGained > 0) && (
          <div className="mt-4 rounded border border-slate-800 bg-[#090d14] p-3">
            <div className="text-xs font-bold tracking-wider text-amber-400 uppercase">
              Level Up Rewards
            </div>
            <div className="mt-2 space-y-1 text-xs text-slate-200">
              {xpResults
                .filter((r) => r.levelsGained > 0)
                .map((r) => (
                  <div key={r.fighterId} className="flex items-center justify-between">
                    <span className="font-semibold">{getFighterDef(r.fighterId).displayName}</span>
                    <span className="font-mono-tabular text-emerald-400">
                      Lv.{r.previousLevel} → Lv.{r.newLevel} (+{r.pointsGained} Pt)
                    </span>
                  </div>
                ))}
            </div>
          </div>
        )}

        {!versus && isVictory && unlockedHeroes.length > 0 && (
          <div className="mt-4 rounded border border-emerald-500/50 bg-emerald-950/35 p-3.5">
            <div className="text-xs font-bold tracking-wider text-emerald-300 uppercase">
              New Teammate Recruited
            </div>
            <div className="mt-2 flex items-center gap-3">
              {unlockedHeroes.map((hid) => (
                <div key={hid} className="flex items-center gap-2.5">
                  <FighterPortrait fighterId={hid} size={38} active />
                  <div>
                    <div className="font-display text-base font-bold text-white uppercase">
                      {getFighterDef(hid).displayName}
                    </div>
                    <div className="text-xs text-slate-300">{getFighterDef(hid).title}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
          {!isSparring && !versus && (
            <button
              type="button"
              onClick={onReturnChapters}
              className="min-h-[44px] rounded border border-slate-600 px-4 py-2 font-display text-sm font-bold tracking-wider text-slate-200 uppercase hover:border-slate-400 hover:text-white"
            >
              Chapters
            </button>
          )}

          {versus && (
            <button
              type="button"
              onClick={onPrimaryAction}
              className="min-h-[44px] rounded border border-slate-600 px-4 py-2 font-display text-sm font-bold tracking-wider text-slate-200 uppercase hover:border-slate-400 hover:text-white whitespace-nowrap"
            >
              Change Fighters
            </button>
          )}

          <button
            type="button"
            onClick={onRetry}
            data-start={!isVictory || Boolean(versus) ? 'true' : undefined}
            className={`arcade-chamfer-sm inline-flex min-h-[46px] items-center gap-2 px-5 py-2 font-display text-sm font-bold tracking-wider uppercase transition-colors whitespace-nowrap ${
              !isVictory || versus
                ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                : 'border border-slate-600 bg-[#151b24] text-slate-200 hover:border-slate-400'
            }`}
          >
            <RotateCcw className="h-4 w-4" />
            {isVictory ? (versus ? 'Rematch' : 'Play Again') : versus ? 'Rematch' : 'Retry'}
          </button>

          {!versus && isVictory && (
            <button
              type="button"
              data-start="true"
              onClick={onPrimaryAction}
              className="arcade-chamfer-sm inline-flex min-h-[46px] items-center gap-2 bg-emerald-600 px-5 py-2 font-display text-sm font-bold tracking-wider text-white uppercase hover:bg-emerald-500"
            >
              {isSparring ? 'Back to Roster' : 'Continue'}
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
