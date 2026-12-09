import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, FlipHorizontal2, Pause, Play } from 'lucide-react';
import {
  INVISIBLE_WOMAN_ANIMATION_FRAME_COUNTS,
  InvisibleWomanAnimationKey,
  InvisibleWomanSpriteKey,
  invisibleWomanSpriteSheet,
} from '../game/InvisibleWomanSpriteSheet';

interface AnimOption {
  key: InvisibleWomanAnimationKey;
  label: string;
  group: 'movement' | 'combat';
  fps: number;
}

const ANIM_OPTIONS: AnimOption[] = [
  { key: 'idle', label: 'Idle', group: 'movement', fps: 22 },
  { key: 'walk', label: 'Walk', group: 'movement', fps: 24 },
  { key: 'run', label: 'Run', group: 'movement', fps: 26 },
  { key: 'dash', label: 'Dash', group: 'movement', fps: 26 },
  { key: 'jump', label: 'Jump', group: 'movement', fps: 24 },
  { key: 'fall', label: 'Fall', group: 'movement', fps: 22 },
  { key: 'land', label: 'Land', group: 'movement', fps: 24 },
  { key: 'crouch', label: 'Crouch', group: 'movement', fps: 22 },
  { key: 'block', label: 'Psionic Guard', group: 'movement', fps: 22 },
  { key: 'hurt', label: 'Hurt', group: 'movement', fps: 24 },
  { key: 'defeated', label: 'Defeat', group: 'movement', fps: 20 },
  { key: 'victory', label: 'Victory', group: 'movement', fps: 22 },
  { key: 'psionicDart', label: 'Psionic Dart', group: 'combat', fps: 26 },
  { key: 'forceDisk', label: 'Force Disk', group: 'combat', fps: 24 },
  { key: 'forceDome', label: 'Force Dome', group: 'combat', fps: 24 },
  { key: 'shockwavePush', label: 'Shockwave Push', group: 'combat', fps: 24 },
  { key: 'psionicVortex', label: 'Psionic Vortex', group: 'combat', fps: 24 },
  { key: 'teleport', label: '150f Uncloak Entry', group: 'combat', fps: 24 },
];

const TURNAROUND_SPRITES: { key: InvisibleWomanSpriteKey; label: string }[] = [
  { key: 'front', label: 'Front' },
  { key: 'side', label: 'Side' },
  { key: 'back', label: 'Back' },
  { key: 'threeQuarter', label: '3/4 View' },
];

export const InvisibleWomanModelViewer: React.FC = () => {
  const [animKey, setAnimKey] = useState<InvisibleWomanAnimationKey>('idle');
  const [playing, setPlaying] = useState(true);
  const [facing, setFacing] = useState<1 | -1>(1);
  const [frameIndex, setFrameIndex] = useState(0);
  const [sheetReady, setSheetReady] = useState(() => invisibleWomanSpriteSheet.isSpritesReady());

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const turnaroundRefs = useRef<Record<string, HTMLCanvasElement | null>>({});

  const activeOpt = ANIM_OPTIONS.find((a) => a.key === animKey) ?? ANIM_OPTIONS[0];
  const frameCount = INVISIBLE_WOMAN_ANIMATION_FRAME_COUNTS[animKey];

  useEffect(() => {
    invisibleWomanSpriteSheet.ensureLoaded();
    let timer: number | null = null;
    if (!sheetReady) {
      timer = window.setInterval(() => {
        if (invisibleWomanSpriteSheet.isSpritesReady()) {
          setSheetReady(true);
          if (timer !== null) window.clearInterval(timer);
        }
      }, 80);
    }
    return () => {
      if (timer !== null) window.clearInterval(timer);
    };
  }, [sheetReady]);

  useEffect(() => {
    if (!sheetReady) return;
    for (const item of TURNAROUND_SPRITES) {
      const c = turnaroundRefs.current[item.key];
      const sprite = invisibleWomanSpriteSheet.getRawSprite(item.key);
      if (!c || !sprite) continue;
      const ctx = c.getContext('2d');
      if (!ctx) continue;
      ctx.clearRect(0, 0, c.width, c.height);
      const scale = Math.min((c.width - 10) / sprite.width, (c.height - 10) / sprite.height);
      const dw = sprite.width * scale;
      const dh = sprite.height * scale;
      ctx.drawImage(sprite, (c.width - dw) * 0.5, c.height - dh - 4, dw, dh);
    }
  }, [sheetReady]);

  useEffect(() => {
    setFrameIndex(0);
  }, [animKey]);

  useEffect(() => {
    if (!playing) return;
    const intervalMs = Math.max(24, Math.round(1000 / activeOpt.fps));
    const id = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % frameCount);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [playing, activeOpt.fps, frameCount]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, '#07141b');
    bgGrad.addColorStop(1, '#0b1e29');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    const floorY = h - 26;
    const floorGrad = ctx.createRadialGradient(w * 0.5, floorY, 6, w * 0.5, floorY, 145);
    floorGrad.addColorStop(0, 'rgba(34, 211, 238, 0.28)');
    floorGrad.addColorStop(1, 'rgba(34, 211, 238, 0)');
    ctx.fillStyle = floorGrad;
    ctx.beginPath();
    ctx.ellipse(w * 0.5, floorY, 145, 18, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(34, 211, 238, 0.52)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(24, floorY);
    ctx.lineTo(w - 24, floorY);
    ctx.stroke();

    const frame = invisibleWomanSpriteSheet.getAnimationFrame(animKey, frameIndex);
    if (frame) {
      const sc = 0.94;
      ctx.save();
      ctx.translate(w * 0.5, floorY);
      ctx.scale(facing, 1);
      ctx.drawImage(
        frame.canvas,
        -frame.anchorX * sc,
        -frame.footY * sc,
        frame.canvas.width * sc,
        frame.canvas.height * sc
      );
      ctx.restore();
    } else {
      ctx.fillStyle = '#94a3b8';
      ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Preparing Invisible Woman psionic sprites...', w * 0.5, h * 0.5);
    }
  }, [animKey, frameIndex, facing, sheetReady]);

  return (
    <div className="mt-6 rounded-lg border border-slate-800 bg-[#0d1117] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold tracking-wide text-white">
            Invisible Woman Model & Animation Studio
          </h3>
          <p className="text-xs text-slate-400">
            Pose cards, 150-frame stealth bubble uncloak entry choreography, and 16–28 frame psionic combat animations across 9 sprite sheets.
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setFrameIndex((p) => (p - 1 + frameCount) % frameCount);
            }}
            aria-label="Previous Frame"
            className="flex h-8 w-8 items-center justify-center rounded border border-slate-700 bg-[#141a22] text-slate-300 transition-colors hover:border-cyan-400 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause Animation' : 'Play Animation'}
            className="flex h-8 items-center gap-1.5 rounded border border-slate-700 bg-[#141a22] px-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400 hover:text-white whitespace-nowrap shrink-0"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Pause' : 'Play'}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setFrameIndex((p) => (p + 1) % frameCount);
            }}
            aria-label="Next Frame"
            className="flex h-8 w-8 items-center justify-center rounded border border-slate-700 bg-[#141a22] text-slate-300 transition-colors hover:border-cyan-400 hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setFacing((f) => (f === 1 ? -1 : 1))}
            aria-label="Flip Facing Direction"
            className="flex h-8 w-8 items-center justify-center rounded border border-slate-700 bg-[#141a22] text-slate-300 transition-colors hover:border-cyan-400 hover:text-white"
          >
            <FlipHorizontal2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-12">
        <div className="md:col-span-7">
          <div className="relative overflow-hidden rounded-md border border-slate-800 bg-[#090d11]">
            <canvas
              ref={canvasRef}
              width={420}
              height={250}
              className="block h-auto w-full"
            />
            <div className="flex items-center justify-between border-t border-slate-800/80 bg-[#0b1015] px-3 py-2 text-xs">
              <span className="font-semibold text-cyan-400">{activeOpt.label}</span>
              <span className="font-mono-tabular text-slate-300">
                Frame {frameIndex + 1} / {frameCount}
              </span>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-4 gap-2">
            {TURNAROUND_SPRITES.map((item) => (
              <div
                key={item.key}
                className="flex flex-col items-center rounded border border-slate-800 bg-[#090d11] p-1.5"
              >
                <canvas
                  ref={(el) => {
                    turnaroundRefs.current[item.key] = el;
                  }}
                  width={84}
                  height={92}
                  className="h-[76px] w-auto"
                />
                <span className="mt-1 text-[11px] font-medium text-slate-400">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 md:col-span-5">
          <div>
            <div className="mb-1.5 text-xs font-semibold text-slate-400">
              Locomotion & Stance
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ANIM_OPTIONS.filter((o) => o.group === 'movement').map((opt) => {
                const selected = opt.key === animKey;
                const count = INVISIBLE_WOMAN_ANIMATION_FRAME_COUNTS[opt.key];
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => {
                      setAnimKey(opt.key);
                      setPlaying(true);
                    }}
                    className={`rounded border px-2 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      selected
                        ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                        : 'border-slate-800 bg-[#12161d] text-slate-300 hover:border-slate-600 hover:text-white'
                    }`}
                  >
                    {opt.label} <span className="font-mono-tabular text-[10px] text-slate-400">{count}f</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="mb-1.5 text-xs font-semibold text-slate-400">
              Psionic Combat & Force Domes
            </div>
            <div className="flex flex-wrap gap-1.5">
              {ANIM_OPTIONS.filter((o) => o.group === 'combat').map((opt) => {
                const selected = opt.key === animKey;
                const count = INVISIBLE_WOMAN_ANIMATION_FRAME_COUNTS[opt.key];
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => {
                      setAnimKey(opt.key);
                      setPlaying(true);
                    }}
                    className={`rounded border px-2 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      selected
                        ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                        : 'border-slate-800 bg-[#12161d] text-slate-300 hover:border-slate-600 hover:text-white'
                    }`}
                  >
                    {opt.label} <span className="font-mono-tabular text-[10px] text-slate-400">{count}f</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
