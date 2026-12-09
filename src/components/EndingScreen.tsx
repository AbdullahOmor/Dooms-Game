import React from 'react';
import { Award, BookOpen, RotateCcw } from 'lucide-react';
import { PLAYABLE_HERO_IDS } from '../data/characters';
import { SaveData } from '../game/types';
import { FighterPortrait } from './FighterPortrait';

interface EndingScreenProps {
  save: SaveData;
  onReturnChapters: () => void;
  onReturnMenu: () => void;
}

export const EndingScreen: React.FC<EndingScreenProps> = ({
  save,
  onReturnChapters,
  onReturnMenu,
}) => {
  return (
    <div className="arcade-bg arcade-grid-overlay fixed inset-0 z-20 flex items-center justify-center p-4 sm:p-6">
      <div className="arcade-chamfer arcade-panel w-full max-w-2xl border-2 border-emerald-400/60 p-6 text-center shadow-2xl sm:p-8">
        <div className="arcade-chamfer-sm mx-auto mb-4 flex h-12 w-12 items-center justify-center border border-emerald-400/60 bg-emerald-950 text-emerald-300">
          <Award className="h-6 w-6" />
        </div>

        <div className="text-xs font-bold tracking-[0.22em] text-emerald-400 uppercase">
          Campaign Complete
        </div>
        <h1 className="font-display mt-2 text-4xl font-bold tracking-wider text-white uppercase">
          Victory at Battleworld
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
          United through iron, chaos, mystic law, and gamma might, Doctor Doom’s coalition stands
          undefeated over the shattered arena. The Final War ends, and a new order begins.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          {PLAYABLE_HERO_IDS.map((hid) => (
            <div key={hid} className="flex flex-col items-center gap-1.5">
              <FighterPortrait fighterId={hid} size={56} active />
              <span className="font-mono-tabular text-xs font-bold text-emerald-300">
                Lv.{save.progression[hid]?.level ?? 1}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onReturnChapters}
            className="arcade-chamfer-sm inline-flex min-h-[46px] items-center gap-2 bg-emerald-600 px-5 py-2.5 font-display text-sm font-bold tracking-wider text-white uppercase hover:bg-emerald-500"
          >
            <BookOpen className="h-4 w-4" />
            Replay Chapters
          </button>
          <button
            type="button"
            onClick={onReturnMenu}
            className="arcade-chamfer-sm inline-flex min-h-[46px] items-center gap-2 border border-slate-600 px-5 py-2.5 font-display text-sm font-bold tracking-wider text-slate-200 uppercase hover:border-slate-400 hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
            Main Menu
          </button>
        </div>
      </div>
    </div>
  );
};
