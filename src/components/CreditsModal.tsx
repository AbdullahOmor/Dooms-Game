import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface CreditsModalProps {
  onBack: () => void;
}

export const CreditsModal: React.FC<CreditsModalProps> = ({ onBack }) => {
  return (
    <div className="arcade-bg arcade-grid-overlay min-h-full px-4 py-8 md:px-12">
      <div className="arcade-chamfer arcade-panel mx-auto max-w-2xl border border-slate-700/90 p-6 sm:p-8">
        <button
          type="button"
          onClick={onBack}
          className="mb-3 inline-flex min-h-[44px] items-center gap-2 pr-3 text-sm font-semibold text-slate-300 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Main Menu
        </button>

        <h1 className="font-display text-3xl font-bold tracking-wider text-white uppercase">
          DOOMSDAY: RISE OF DOOM
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          An original 2D side-view arcade fighting game featuring a six-chapter campaign, Best-of-5
          1v1 Versus mode, real-time team switching, and persistent character upgrades.
        </p>

        <div className="mt-6 space-y-4 border-t border-slate-800 pt-5 text-sm text-slate-300">
          <div>
            <h2 className="font-display text-base font-bold tracking-wide text-emerald-400 uppercase">
              Playable Coalition
            </h2>
            <p className="text-slate-300">
              Doctor Doom · Scarlet Witch (Wanda) · Doctor Strange · Hulk
            </p>
          </div>
          <div>
            <h2 className="font-display text-base font-bold tracking-wide text-rose-400 uppercase">
              Opposing Factions
            </h2>
            <p className="text-slate-300">
              Thor · Captain America · Thunderbolts · Fantastic Four · X-Men
            </p>
          </div>
          <div>
            <h2 className="font-display text-base font-bold tracking-wide text-amber-300 uppercase">
              Combat Engine & Sound
            </h2>
            <p className="text-slate-300">
              Custom 60Hz 2D Fighting Simulation · Green-Screen Sprite Animation Pipeline · Web
              Audio SFX & Fighter Voices
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
