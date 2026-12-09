import React, { useState } from 'react';
import { Home, Play, RotateCcw, Settings } from 'lucide-react';

interface PauseMenuProps {
  missionTitle: string;
  onResume: () => void;
  onRestart: () => void;
  onOpenSettings: () => void;
  onExitToMenu: () => void;
}

export const PauseMenu: React.FC<PauseMenuProps> = ({
  missionTitle,
  onResume,
  onRestart,
  onOpenSettings,
  onExitToMenu,
}) => {
  const [confirmExit, setConfirmExit] = useState(false);

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-title"
    >
      <div className="arcade-chamfer arcade-panel w-full max-w-md border border-slate-600 p-6 shadow-2xl">
        <div className="text-xs font-bold tracking-wider text-amber-300 uppercase">
          {missionTitle}
        </div>
        <h2
          id="pause-title"
          className="font-display mt-1 text-3xl font-bold tracking-wider text-white uppercase"
        >
          Match Paused
        </h2>

        {!confirmExit ? (
          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={onResume}
              className="arcade-chamfer-sm inline-flex min-h-[48px] items-center justify-center gap-2 bg-emerald-600 px-4 py-2.5 font-display text-base font-bold tracking-wider text-white uppercase hover:bg-emerald-500"
            >
              <Play className="h-4 w-4 fill-current" />
              Resume Match
            </button>
            <button
              type="button"
              onClick={onRestart}
              className="arcade-chamfer-sm inline-flex min-h-[46px] items-center justify-center gap-2 border border-slate-600 bg-[#141a24] px-4 py-2.5 font-display text-sm font-bold tracking-wider text-slate-200 uppercase hover:border-slate-400 hover:text-white"
            >
              <RotateCcw className="h-4 w-4" />
              Restart Match
            </button>
            <button
              type="button"
              onClick={onOpenSettings}
              className="arcade-chamfer-sm inline-flex min-h-[46px] items-center justify-center gap-2 border border-slate-600 bg-[#141a24] px-4 py-2.5 font-display text-sm font-bold tracking-wider text-slate-200 uppercase hover:border-slate-400 hover:text-white"
            >
              <Settings className="h-4 w-4" />
              Controls & Settings
            </button>
            <button
              type="button"
              onClick={() => setConfirmExit(true)}
              className="arcade-chamfer-sm inline-flex min-h-[46px] items-center justify-center gap-2 border border-slate-700 px-4 py-2.5 font-display text-sm font-bold tracking-wider text-slate-400 uppercase hover:border-rose-500/60 hover:text-rose-300"
            >
              <Home className="h-4 w-4" />
              Exit to Main Menu
            </button>
          </div>
        ) : (
          <div className="mt-5">
            <p className="text-sm text-slate-300">
              Leave the current battle and return to the main menu? Current battle progress will
              not be saved.
            </p>
            <div className="mt-5 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmExit(false)}
                className="min-h-[44px] rounded border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-200 hover:border-slate-400"
              >
                Stay
              </button>
              <button
                type="button"
                onClick={onExitToMenu}
                className="min-h-[44px] rounded bg-rose-600 px-4 py-2 text-sm font-bold text-white hover:bg-rose-500"
              >
                Leave Battle
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
