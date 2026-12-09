import React, { useEffect, useRef, useState } from 'react';
import { getFighterDef } from '../data/characters';
import { antManSpriteSheet } from '../game/AntManSpriteSheet';
import { capSpriteSheet } from '../game/CapSpriteSheet';
import { cyclopsSpriteSheet } from '../game/CyclopsSpriteSheet';
import { doomSpriteSheet } from '../game/DoomSpriteSheet';
import { gamblerSpriteSheet } from '../game/GamblerSpriteSheet';
import { hulkSpriteSheet } from '../game/HulkSpriteSheet';
import { invisibleWomanSpriteSheet } from '../game/InvisibleWomanSpriteSheet';
import { magnetoSpriteSheet } from '../game/MagnetoSpriteSheet';
import { reedSpriteSheet } from '../game/ReedSpriteSheet';
import { shangChiSpriteSheet } from '../game/ShangChiSpriteSheet';
import { sentrySpriteSheet } from '../game/SentrySpriteSheet';
import { strangeSpriteSheet } from '../game/StrangeSpriteSheet';
import { thorSpriteSheet } from '../game/ThorSpriteSheet';
import { FighterId } from '../game/types';
import { wandaSpriteSheet } from '../game/WandaSpriteSheet';
import { yelenaSpriteSheet } from '../game/YelenaSpriteSheet';

interface PortraitSpriteSource {
  ensurePortraitLoaded: () => void;
  isPortraitReady: () => boolean;
  getPortraitSprite: () => HTMLCanvasElement | null;
}

const PORTRAIT_SHEETS: Partial<Record<FighterId, PortraitSpriteSource>> = {
  'doctor-doom': doomSpriteSheet,
  wanda: wandaSpriteSheet,
  'doctor-strange': strangeSpriteSheet,
  'ant-man': antManSpriteSheet,
  thor: thorSpriteSheet,
  'shang-chi': shangChiSpriteSheet,
  yelena: yelenaSpriteSheet,
  hulk: hulkSpriteSheet,
  'captain-america': capSpriteSheet,
  sentry: sentrySpriteSheet,
  cyclops: cyclopsSpriteSheet,
  'reed-richards': reedSpriteSheet,
  gambler: gamblerSpriteSheet,
  'invisible-woman': invisibleWomanSpriteSheet,
  magneto: magnetoSpriteSheet,
};

interface FighterPortraitProps {
  fighterId: FighterId;
  size?: number;
  defeated?: boolean;
  active?: boolean;
}

export const FighterPortrait: React.FC<FighterPortraitProps> = ({
  fighterId,
  size = 44,
  defeated = false,
  active = false,
}) => {
  const def = getFighterDef(fighterId);
  const vis = def.visual;
  const isDoom = fighterId === 'doctor-doom';
  const isWanda = fighterId === 'wanda';
  const isStrange = fighterId === 'doctor-strange';
  const isAntMan = fighterId === 'ant-man';
  const isThor = fighterId === 'thor';
  const isShangChi = fighterId === 'shang-chi';
  const isYelena = fighterId === 'yelena';
  const isHulk = fighterId === 'hulk';
  const isCap = fighterId === 'captain-america';
  const isSentry = fighterId === 'sentry';
  const isCyclops = fighterId === 'cyclops';
  const isReed = fighterId === 'reed-richards';
  const isGambler = fighterId === 'gambler';
  const isInvisibleWoman = fighterId === 'invisible-woman';
  const isMagneto = fighterId === 'magneto';
  const sheet = PORTRAIT_SHEETS[fighterId];
  const usesSheetPortrait = Boolean(sheet);

  const portraitCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [sheetReady, setSheetReady] = useState(() => (sheet ? sheet.isPortraitReady() : false));

  useEffect(() => {
    if (!sheet) return;
    sheet.ensurePortraitLoaded();
    if (sheet.isPortraitReady()) {
      setSheetReady(true);
      return;
    }
    setSheetReady(false);
    const timer = window.setInterval(() => {
      if (sheet.isPortraitReady()) {
        setSheetReady(true);
        window.clearInterval(timer);
      }
    }, 70);
    return () => window.clearInterval(timer);
  }, [sheet]);

  useEffect(() => {
    if (!sheet) return;
    const canvas = portraitCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const bg = ctx.createRadialGradient(w * 0.5, h * 0.44, 4, w * 0.5, h * 0.5, w * 0.72);
    if (isDoom) {
      bg.addColorStop(0, '#0f2d20');
      bg.addColorStop(1, '#090d12');
    } else if (isStrange) {
      bg.addColorStop(0, '#3b2406');
      bg.addColorStop(1, '#090d12');
    } else if (isAntMan) {
      bg.addColorStop(0, '#3f1014');
      bg.addColorStop(1, '#090d12');
    } else if (isThor) {
      bg.addColorStop(0, '#0b2c42');
      bg.addColorStop(1, '#090d12');
    } else if (isShangChi) {
      bg.addColorStop(0, '#3d180a');
      bg.addColorStop(1, '#090d12');
    } else if (isYelena) {
      bg.addColorStop(0, '#3b0d17');
      bg.addColorStop(1, '#090d12');
    } else if (isHulk) {
      bg.addColorStop(0, '#0e3b1b');
      bg.addColorStop(1, '#090d12');
    } else if (isCap) {
      bg.addColorStop(0, '#0b2642');
      bg.addColorStop(1, '#090d12');
    } else if (isSentry) {
      bg.addColorStop(0, '#452806');
      bg.addColorStop(1, '#090d12');
    } else if (isCyclops) {
      bg.addColorStop(0, '#3d0c14');
      bg.addColorStop(1, '#090d12');
    } else if (isReed) {
      bg.addColorStop(0, '#092d46');
      bg.addColorStop(1, '#090d12');
    } else if (isInvisibleWoman) {
      bg.addColorStop(0, '#0b2b42');
      bg.addColorStop(1, '#090d12');
    } else if (isGambler) {
      bg.addColorStop(0, '#32104a');
      bg.addColorStop(1, '#090d12');
    } else if (isMagneto) {
      bg.addColorStop(0, '#3f0d16');
      bg.addColorStop(1, '#090d12');
    } else {
      bg.addColorStop(0, '#3f0d1d');
      bg.addColorStop(1, '#090d12');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const sprite = sheet.getPortraitSprite();
    if (sprite) {
      const sx = isDoom
        ? Math.round(sprite.width * 0.14)
        : isAntMan
        ? Math.round(sprite.width * 0.12)
        : isThor
        ? Math.round(sprite.width * 0.14)
        : isShangChi
        ? Math.round(sprite.width * 0.04)
        : isYelena
        ? Math.round(sprite.width * 0.14)
        : isHulk
        ? Math.round(sprite.width * 0.14)
        : isCap
        ? Math.round(sprite.width * 0.14)
        : isSentry
        ? Math.round(sprite.width * 0.14)
        : isCyclops || isReed || isInvisibleWoman
        ? Math.round(sprite.width * 0.12)
        : isGambler
        ? Math.round(sprite.width * 0.16)
        : isMagneto
        ? Math.round(sprite.width * 0.14)
        : Math.round(sprite.width * 0.16);
      const sw = isDoom
        ? Math.round(sprite.width * 0.72)
        : isAntMan
        ? Math.round(sprite.width * 0.76)
        : isThor
        ? Math.round(sprite.width * 0.72)
        : isShangChi
        ? Math.round(sprite.width * 0.92)
        : isYelena
        ? Math.round(sprite.width * 0.84)
        : isHulk
        ? Math.round(sprite.width * 0.72)
        : isCap
        ? Math.round(sprite.width * 0.72)
        : isSentry
        ? Math.round(sprite.width * 0.72)
        : isCyclops || isReed || isInvisibleWoman
        ? Math.round(sprite.width * 0.76)
        : isGambler
        ? Math.round(sprite.width * 0.72)
        : isMagneto
        ? Math.round(sprite.width * 0.72)
        : Math.round(sprite.width * 0.68);
      const sy = 1;
      const sh = isDoom
        ? Math.round(sprite.height * 0.56)
        : isThor
        ? Math.round(sprite.height * 0.55)
        : isShangChi
        ? Math.round(sprite.height * 0.5)
        : isYelena
        ? Math.round(sprite.height * 0.5)
        : isHulk
        ? Math.round(sprite.height * 0.54)
        : isCap
        ? Math.round(sprite.height * 0.54)
        : isSentry
        ? Math.round(sprite.height * 0.54)
        : isCyclops || isReed || isInvisibleWoman || isMagneto
        ? Math.round(sprite.height * 0.54)
        : isGambler
        ? Math.round(sprite.height * 0.52)
        : Math.round(sprite.height * 0.54);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(sprite, sx, sy, sw, sh, 2, 2, w - 4, h - 4);
    }
  }, [sheet, isDoom, isWanda, isStrange, isAntMan, isThor, isShangChi, isYelena, isHulk, isCap, isSentry, isCyclops, isReed, isInvisibleWoman, isGambler, isMagneto, sheetReady, size]);

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-md border transition-colors ${
        defeated
          ? 'border-slate-700 bg-slate-900 opacity-50 grayscale'
          : active
          ? isWanda
            ? 'border-rose-400 bg-slate-900 shadow-[0_0_12px_rgba(244,63,94,0.35)]'
            : isGambler
            ? 'border-fuchsia-400 bg-slate-900 shadow-[0_0_12px_rgba(232,121,249,0.35)]'
            : isStrange || isSentry
            ? 'border-amber-400 bg-slate-900 shadow-[0_0_12px_rgba(251,191,36,0.35)]'
            : isAntMan || isCyclops || isMagneto
            ? 'border-red-400 bg-slate-900 shadow-[0_0_12px_rgba(239,68,68,0.35)]'
            : isThor || isCap || isReed || isInvisibleWoman
            ? 'border-sky-400 bg-slate-900 shadow-[0_0_12px_rgba(56,189,248,0.35)]'
            : isShangChi
            ? 'border-amber-400 bg-slate-900 shadow-[0_0_12px_rgba(251,191,36,0.35)]'
            : isYelena
            ? 'border-red-400 bg-slate-900 shadow-[0_0_12px_rgba(248,113,113,0.35)]'
            : 'border-emerald-400 bg-slate-900 shadow-[0_0_12px_rgba(16,185,129,0.35)]'
          : 'border-slate-700/80 bg-slate-900/90'
      }`}
      style={{ width: size, height: size }}
    >
      {usesSheetPortrait ? (
        <>
          <canvas
            ref={portraitCanvasRef}
            width={Math.max(64, size * 2)}
            height={Math.max(64, size * 2)}
            aria-label={def.displayName}
            className="block h-full w-full"
          />
          {defeated && (
            <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <g stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round">
                <line x1="8" y1="8" x2="40" y2="40" />
                <line x1="40" y1="8" x2="8" y2="40" />
              </g>
            </svg>
          )}
        </>
      ) : (
        <svg viewBox="0 0 48 48" className="h-full w-full" aria-hidden="true">
          <rect width="48" height="48" fill="#0d1117" />
          {/* Subtle aura */}
          <circle cx="24" cy="24" r="18" fill={vis.primaryColor} opacity="0.16" />

          {/* Cape silhouette */}
          {vis.hasCape && vis.capeColor && (
            <path d="M12 46 L16 24 L32 24 L36 46 Z" fill={vis.capeColor} />
          )}

          {/* Torso / Shoulders */}
          <path
            d={
              vis.shoulderWidth >= 30
                ? 'M8 46 L13 27 L35 27 L40 46 Z'
                : 'M14 46 L18 28 L30 28 L34 46 Z'
            }
            fill="#090b0f"
            stroke={vis.primaryColor}
            strokeWidth="1.6"
          />

          {/* Head */}
          <circle
            cx="24"
            cy="18"
            r="9"
            fill="#090b0f"
            stroke={vis.primaryColor}
            strokeWidth="1.8"
          />

          {/* Headgear details */}
          {vis.headgear === 'strange-collar' && (
            <path d="M13 28 L10 15 L18 24 M35 28 L38 15 L30 24" fill="#b91c1c" />
          )}
          {vis.headgear === 'thor-helm' && (
            <>
              <path d="M15 15 L11 6 L19 12 Z" fill="#e2e8f0" />
              <path d="M33 15 L37 6 L29 12 Z" fill="#e2e8f0" />
            </>
          )}
          {vis.headgear === 'cap-helm' && (
            <path d="M15 17 A9 9 0 0 1 33 17 Z" fill="#2563eb" />
          )}
          {vis.headgear === 'visor' && (
            <rect x="17" y="15" width="14" height="4" rx="1" fill="#ef4444" />
          )}
          {vis.headgear === 'cowl' && (
            <path d="M16 14 L12 5 L21 11 L27 11 L36 5 L32 14 Z" fill="#eab308" />
          )}
          {vis.headgear === 'ant-helm' && (
            <>
              <path d="M14 18 A10 10 0 0 1 34 18 Z" fill="#94a3b8" />
              <line x1="20" y1="9" x2="15" y2="3" stroke="#cbd5e1" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="28" y1="9" x2="33" y2="3" stroke="#cbd5e1" strokeWidth="1.8" strokeLinecap="round" />
            </>
          )}
          {vis.headgear === 'headband' && (
            <>
              <rect x="15" y="11" width="18" height="3.2" rx="1" fill="#dc2626" />
              <circle cx="14" cy="36" r="4.2" fill="none" stroke="#fbbf24" strokeWidth="1.8" />
              <circle cx="34" cy="36" r="4.2" fill="none" stroke="#fbbf24" strokeWidth="1.8" />
            </>
          )}
          {vis.headgear === 'fedora' && (
            <>
              <rect x="11" y="11" width="26" height="3" rx="1" fill="#581c87" />
              <rect x="16" y="4" width="16" height="7" rx="1.5" fill="#581c87" />
              <rect x="16" y="9.5" width="16" height="1.8" fill="#ec4899" />
            </>
          )}

          {/* Glowing eyes */}
          {vis.headgear !== 'visor' && (
            <>
              <rect x="19" y="16" width="3.5" height="2" fill={vis.energyColor} />
              <rect x="25.5" y="16" width="3.5" height="2" fill={vis.energyColor} />
            </>
          )}

          {/* Crossed-out overlay when defeated (non-hue-only signal) */}
          {defeated && (
            <g stroke="#ef4444" strokeWidth="3.2" strokeLinecap="round">
              <line x1="8" y1="8" x2="40" y2="40" />
              <line x1="40" y1="8" x2="8" y2="40" />
            </g>
          )}
        </svg>
      )}
    </div>
  );
};
