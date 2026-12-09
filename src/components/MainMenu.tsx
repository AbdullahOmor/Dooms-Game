import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Play, RotateCcw, Settings, Shield, Sparkles, Swords, Users } from 'lucide-react';
import {
  DOOM_ANIMATION_FRAME_COUNTS,
  DoomAnimationKey,
  doomSpriteSheet,
} from '../game/DoomSpriteSheet';
import { SaveData } from '../game/types';

interface MainMenuProps {
  save: SaveData;
  hasExistingProgress: boolean;
  onContinue: () => void;
  onNewGame: () => void;
  onOpenVersus: () => void;
  onOpenStory: () => void;
  onOpenRoster: () => void;
  onOpenUpgrades: () => void;
  onOpenSettings: () => void;
  onOpenCredits: () => void;
}

const TITLE_SHOWCASE_MODES: { key: DoomAnimationKey; label: string }[] = [
  { key: 'idle', label: 'Stance' },
  { key: 'walk', label: 'Walk' },
  { key: 'run', label: 'Run' },
  { key: 'jump', label: 'Jump' },
  { key: 'crouch', label: 'Crouch' },
  { key: 'attackLight', label: 'Base Attack' },
  { key: 'energyBlast', label: 'Special Attack' },
  { key: 'ultimateBlast', label: 'Power Move' },
];

export const MainMenu: React.FC<MainMenuProps> = ({
  save,
  hasExistingProgress,
  onContinue,
  onNewGame,
  onOpenVersus,
  onOpenStory,
  onOpenRoster,
  onOpenUpgrades,
  onOpenSettings,
  onOpenCredits,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const [showcaseIdx, setShowcaseIdx] = useState(0);
  const showcaseCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const showcaseIdxRef = useRef(0);

  const completedCount = save.completedMissionIds.length;
  const recruitedCount = save.recruitedFighters.length;
  const progressPct = Math.round((completedCount / 9) * 100);

  useEffect(() => {
    showcaseIdxRef.current = showcaseIdx;
  }, [showcaseIdx]);

  useEffect(() => {
    doomSpriteSheet.ensureLoaded();
    let frameIdx = 0;
    let lastTick = performance.now();
    let rafId = 0;
    let prevIdx = showcaseIdxRef.current;

    let cachedW = 0;
    let cachedH = 0;
    let bgGrad: CanvasGradient | null = null;
    let auraGrad: CanvasGradient | null = null;
    let floorGlow: CanvasGradient | null = null;

    const renderLoop = (now: number) => {
      const currentIdx = showcaseIdxRef.current;
      if (currentIdx !== prevIdx) {
        prevIdx = currentIdx;
        frameIdx = 0;
      }

      const dt = now - lastTick;
      if (dt >= 38) {
        lastTick = now;
        const activeMode = TITLE_SHOWCASE_MODES[currentIdx];
        const count = DOOM_ANIMATION_FRAME_COUNTS[activeMode.key];
        frameIdx += 1;
        if (frameIdx >= count) {
          frameIdx = 0;
          const nextIdx = (currentIdx + 1) % TITLE_SHOWCASE_MODES.length;
          showcaseIdxRef.current = nextIdx;
          prevIdx = nextIdx;
          setShowcaseIdx(nextIdx);
        }

        const canvas = showcaseCanvasRef.current;
        if (canvas) {
          const ctx = canvas.getContext('2d');
          if (ctx) {
            const w = canvas.width;
            const h = canvas.height;
            const floorY = h - 46;

            if (w !== cachedW || h !== cachedH || !bgGrad || !auraGrad || !floorGlow) {
              cachedW = w;
              cachedH = h;
              bgGrad = ctx.createLinearGradient(0, 0, 0, h);
              bgGrad.addColorStop(0, '#070b12');
              bgGrad.addColorStop(0.65, '#0c1a15');
              bgGrad.addColorStop(1, '#06080d');

              auraGrad = ctx.createRadialGradient(w * 0.5, h * 0.54, 16, w * 0.5, h * 0.54, 175);
              auraGrad.addColorStop(0, 'rgba(16, 185, 129, 0.28)');
              auraGrad.addColorStop(0.6, 'rgba(16, 185, 129, 0.09)');
              auraGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');

              floorGlow = ctx.createRadialGradient(w * 0.5, floorY, 10, w * 0.5, floorY, 160);
              floorGlow.addColorStop(0, 'rgba(52, 211, 153, 0.38)');
              floorGlow.addColorStop(1, 'rgba(52, 211, 153, 0)');
            }

            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = bgGrad;
            ctx.fillRect(0, 0, w, h);

            ctx.fillStyle = auraGrad;
            ctx.fillRect(0, 0, w, h);

            ctx.fillStyle = floorGlow;
            ctx.beginPath();
            ctx.ellipse(w * 0.5, floorY, 160, 20, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = 'rgba(52, 211, 153, 0.5)';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(32, floorY);
            ctx.lineTo(w - 32, floorY);
            ctx.stroke();

            const animNow = TITLE_SHOWCASE_MODES[showcaseIdxRef.current].key;
            const frame = doomSpriteSheet.getAnimationFrame(animNow, frameIdx);
            if (frame) {
              const sc = 1.24;
              ctx.drawImage(
                frame.canvas,
                w * 0.5 - frame.anchorX * sc,
                floorY - frame.footY * sc,
                frame.canvas.width * sc,
                frame.canvas.height * sc
              );
            } else {
              const fallback = doomSpriteSheet.getRawSprite('front');
              if (fallback) {
                const sc = 1.32;
                ctx.drawImage(
                  fallback,
                  w * 0.5 - (fallback.width * sc) * 0.5,
                  floorY - fallback.height * sc,
                  fallback.width * sc,
                  fallback.height * sc
                );
              }
            }
          }
        }
      }
      rafId = window.requestAnimationFrame(renderLoop);
    };

    rafId = window.requestAnimationFrame(renderLoop);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const currentMode = TITLE_SHOWCASE_MODES[showcaseIdx];

  return (
    <div className="arcade-bg arcade-grid-overlay fixed inset-0 z-10 flex flex-col justify-between overflow-y-auto text-slate-100">
      {/* Top Arcade Header Bar */}
      <header className="mx-auto flex w-full max-w-[1280px] shrink-0 items-center justify-between gap-3 px-4 pt-3 sm:px-8 sm:pt-5">
        <div className="flex flex-wrap items-center gap-3 sm:gap-5">
          <div className="arcade-chamfer-sm border border-emerald-500/40 bg-[#0d141d]/95 px-3 py-1.5">
            <div className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
              Campaign Clear
            </div>
            <div className="mt-0.5 flex items-center gap-2">
              <div className="h-2 w-20 -skew-x-12 overflow-hidden border border-slate-700 bg-slate-950 sm:w-28">
                <div
                  className="h-full bg-gradient-to-r from-emerald-600 to-lime-400"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="font-mono-tabular text-xs font-bold text-emerald-300">
                {completedCount}/9
              </span>
            </div>
          </div>

          <div className="hidden items-center gap-4 text-xs font-semibold tracking-wide text-slate-300 uppercase sm:flex">
            <span>6 Chapters</span>
            <span className="text-slate-600">/</span>
            <span>15 Fighters</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Open Settings"
          className="flex h-11 w-11 items-center justify-center rounded border border-slate-700 bg-[#101620]/95 text-slate-200 transition-colors hover:border-emerald-400 hover:text-white focus-visible:outline-2 focus-visible:outline-emerald-400 shrink-0"
        >
          <Settings className="h-5 w-5" />
        </button>
      </header>

      {/* Center Fighting-Game Cabinet Split */}
      <main className="mx-auto my-auto grid w-full max-w-[1280px] items-center gap-6 px-4 py-4 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Arcade Fighter Arena Monitor */}
        <div className="flex flex-col items-center lg:col-span-5">
          <div className="arcade-chamfer arcade-panel w-full max-w-[420px] border border-emerald-500/45 p-1.5 shadow-[0_0_50px_rgba(16,185,129,0.16)]">
            <div className="overflow-hidden border border-slate-800 bg-[#070b11]">
              <div className="flex items-center justify-between border-b border-slate-800/90 bg-[#0c121b] px-3.5 py-2">
                <span className="font-display text-sm font-bold tracking-wider text-white uppercase">
                  Doctor Doom
                </span>
                <span className="font-mono-tabular text-[11px] font-bold tracking-wider text-emerald-400 uppercase">
                  {currentMode.label}
                </span>
              </div>

              <canvas
                ref={showcaseCanvasRef}
                width={420}
                height={330}
                aria-label="Doctor Doom live combat animation showcase"
                className="block h-auto w-full"
              />

              <div className="flex items-center justify-between gap-2 border-t border-slate-800/90 bg-[#0b1018] px-3 py-2">
                <span className="font-mono-tabular text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                  Select Pose
                </span>
                <div className="flex items-center gap-1">
                  {TITLE_SHOWCASE_MODES.map((m, idx) => (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => setShowcaseIdx(idx)}
                      aria-label={`Preview ${m.label}`}
                      title={m.label}
                      className={`h-6 w-5 rounded-sm border transition-colors sm:h-3 sm:w-5 ${
                        idx === showcaseIdx
                          ? 'border-emerald-300 bg-emerald-400'
                          : 'border-slate-700 bg-slate-800 hover:bg-slate-600'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Title Logo + Arcade Mode Select */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <div className="max-w-xl">
            <div className="inline-block -skew-x-12 bg-emerald-500/20 px-3 py-0.5 border border-emerald-400/50">
              <span className="block skew-x-12 font-display text-xs font-bold tracking-[0.22em] text-emerald-300 uppercase">
                Iron Tyrant Edition
              </span>
            </div>
            <h1 className="font-display mt-2 text-4xl font-bold tracking-wider text-white uppercase drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] text-balance sm:text-5xl md:text-6xl">
              DOOMSDAY:{' '}
              <span className="text-emerald-400">RISE OF DOOM</span>
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300 md:text-base">
              Master high-impact combos, elemental specials, and real-time team switching across a
              six-chapter campaign or Best-of-5 1v1 arcade matches.
            </p>
          </div>

          <div className="mt-6 flex w-full max-w-xl flex-col gap-3">
            {/* Primary Campaign CTA */}
            {hasExistingProgress ? (
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-stretch">
                <button
                  type="button"
                  data-start="true"
                  onClick={onContinue}
                  className="arcade-chamfer-sm flex min-h-[52px] flex-1 items-center justify-center gap-2.5 border border-emerald-300/60 bg-gradient-to-r from-emerald-600 to-emerald-500 px-6 py-3 font-display text-lg font-bold tracking-wider text-white uppercase shadow-[0_0_28px_rgba(16,185,129,0.35)] transition-transform hover:brightness-110 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-emerald-300 whitespace-nowrap shrink-0"
                >
                  <Play className="h-5 w-5 fill-current" />
                  Continue Campaign
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="arcade-chamfer-sm flex min-h-[48px] items-center justify-center gap-2 border border-slate-600 bg-[#131924] px-5 py-3 font-display text-sm font-bold tracking-wider text-slate-200 uppercase transition-colors hover:border-slate-400 hover:text-white whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-4 w-4" />
                  New Game
                </button>
              </div>
            ) : (
              <button
                type="button"
                data-start="true"
                onClick={onContinue}
                className="arcade-chamfer-sm flex min-h-[54px] items-center justify-center gap-2.5 border border-emerald-300/60 bg-gradient-to-r from-emerald-600 to-emerald-500 px-6 py-3.5 font-display text-xl font-bold tracking-wider text-white uppercase shadow-[0_0_28px_rgba(16,185,129,0.35)] transition-transform hover:brightness-110 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-emerald-300 whitespace-nowrap shrink-0"
              >
                <Play className="h-5 w-5 fill-current" />
                Start Campaign
              </button>
            )}

            {/* 1v1 Arcade Versus Mode CTA */}
            <button
              type="button"
              data-testid="menu-versus-btn"
              onClick={onOpenVersus}
              className="arcade-chamfer-sm flex min-h-[52px] items-center justify-center gap-3 border border-amber-400/75 bg-gradient-to-r from-[#241a08] via-[#2d1f0a] to-[#241a08] px-5 py-3 font-display text-lg font-bold tracking-wider text-amber-200 uppercase shadow-[0_0_24px_rgba(245,158,11,0.18)] transition-colors hover:border-amber-300 hover:text-white whitespace-nowrap shrink-0"
            >
              <Swords className="h-5 w-5 text-amber-400" />
              1v1 Versus · Best of 5
            </button>

            {/* Cabinet Navigation Grid */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <button
                type="button"
                onClick={onOpenStory}
                className="arcade-chamfer-sm flex min-h-[48px] items-center justify-center gap-2 border border-slate-700 bg-[#101620] px-3 py-2.5 font-display text-sm font-bold tracking-wider text-slate-200 uppercase transition-colors hover:border-emerald-400 hover:text-white whitespace-nowrap shrink-0"
              >
                <BookOpen className="h-4 w-4 text-emerald-400" />
                Chapters
              </button>
              <button
                type="button"
                onClick={onOpenRoster}
                className="arcade-chamfer-sm flex min-h-[48px] items-center justify-center gap-2 border border-slate-700 bg-[#101620] px-3 py-2.5 font-display text-sm font-bold tracking-wider text-slate-200 uppercase transition-colors hover:border-emerald-400 hover:text-white whitespace-nowrap shrink-0"
              >
                <Users className="h-4 w-4 text-emerald-400" />
                Roster ({recruitedCount}/4)
              </button>
              <button
                type="button"
                onClick={onOpenUpgrades}
                className="arcade-chamfer-sm flex min-h-[48px] items-center justify-center gap-2 border border-slate-700 bg-[#101620] px-3 py-2.5 font-display text-sm font-bold tracking-wider text-slate-200 uppercase transition-colors hover:border-amber-400 hover:text-white whitespace-nowrap shrink-0"
              >
                <Sparkles className="h-4 w-4 text-amber-400" />
                Upgrades
              </button>
              <button
                type="button"
                onClick={onOpenCredits}
                className="arcade-chamfer-sm flex min-h-[48px] items-center justify-center gap-2 border border-slate-700 bg-[#101620] px-3 py-2.5 font-display text-sm font-bold tracking-wider text-slate-200 uppercase transition-colors hover:border-slate-400 hover:text-white whitespace-nowrap shrink-0"
              >
                <Shield className="h-4 w-4 text-slate-400" />
                Credits
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Controls Strip */}
      <footer className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 px-4 py-3 text-xs text-slate-400 sm:px-8">
        <span className="hidden sm:inline">
          Keyboard: A/D Move · W Jump · S Crouch · Shift Block · J/K/L/U/O/I Attacks · Q/E Switch · Enter Start
        </span>
        <span className="sm:hidden">
          Touch Controls Enabled Automatically In Battle
        </span>
      </footer>

      {/* New Game Confirmation Modal */}
      {confirmReset && (
        <div
          className="pointer-events-auto fixed inset-0 z-30 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="new-game-title"
        >
          <div className="arcade-chamfer arcade-panel w-full max-w-md border border-slate-600 p-6">
            <h2 id="new-game-title" className="font-display text-2xl font-bold tracking-wide text-white uppercase">
              Start a New Campaign?
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              This will overwrite your saved mission progress, recruited teammates, character
              levels, and purchased upgrades. Settings will be kept.
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[44px] rounded border border-slate-600 px-4 py-2 text-sm font-semibold text-slate-200 hover:border-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmReset(false);
                  onNewGame();
                }}
                className="min-h-[44px] rounded bg-rose-600 px-4 py-2 text-sm font-bold text-white hover:bg-rose-500"
              >
                Overwrite & Start
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
