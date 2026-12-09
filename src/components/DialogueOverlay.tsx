import React, { useEffect, useState } from 'react';
import { ChevronRight, FastForward } from 'lucide-react';
import { DialogueLine, MissionDefinition } from '../game/types';
import { FighterPortrait } from './FighterPortrait';

interface DialogueOverlayProps {
  mission: MissionDefinition;
  lines: DialogueLine[];
  mode: 'intro' | 'victory';
  onComplete: () => void;
}

export const DialogueOverlay: React.FC<DialogueOverlayProps> = ({
  mission,
  lines,
  mode,
  onComplete,
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [mission.id, mode]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        if (index + 1 >= lines.length) {
          onComplete();
        } else {
          setIndex((i) => i + 1);
        }
      } else if (e.code === 'Escape') {
        e.preventDefault();
        onComplete();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, lines.length, onComplete]);

  if (lines.length === 0) {
    return null;
  }

  const current = lines[Math.min(index, lines.length - 1)];
  const isLast = index >= lines.length - 1;

  return (
    <div className="fixed inset-0 z-20 flex items-end justify-center bg-black/75 p-4 md:items-center md:p-6">
      <div className="arcade-chamfer arcade-panel w-full max-w-2xl border border-emerald-500/45 p-5 shadow-2xl sm:p-6">
        <div className="mb-4 flex items-center justify-between text-xs font-bold tracking-wider text-slate-400 uppercase">
          <span>
            {mission.title} · {mode === 'intro' ? 'Briefing' : 'Aftermath'}
          </span>
          <span className="font-mono-tabular text-amber-300">
            {index + 1} / {lines.length}
          </span>
        </div>

        <div className="flex items-start gap-4">
          {current.speakerId && (
            <FighterPortrait fighterId={current.speakerId} size={64} active />
          )}
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-xl font-bold tracking-wide text-emerald-400 uppercase">
              {current.speaker}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-slate-100">{current.text}</p>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-4">
          <button
            type="button"
            onClick={onComplete}
            className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-xs font-bold tracking-wider text-slate-400 uppercase transition-colors hover:text-white"
          >
            <FastForward className="h-4 w-4" />
            Skip
          </button>

          <button
            type="button"
            data-start="true"
            onClick={() => {
              if (isLast) onComplete();
              else setIndex((i) => i + 1);
            }}
            className="arcade-chamfer-sm inline-flex min-h-[46px] items-center gap-2 bg-emerald-600 px-6 py-2.5 font-display text-base font-bold tracking-wider text-white uppercase transition-colors hover:bg-emerald-500 whitespace-nowrap"
          >
            {isLast ? (mode === 'intro' ? 'Enter Battle' : 'Continue') : 'Next'}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
