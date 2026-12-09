import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  FastForward,
  Gamepad2,
  Pause,
  RefreshCw,
  Shield,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { getFighterDef } from '../data/characters';
import { formatKeyCodeLabel } from '../game/InputManager';
import { getActiveFighterState } from '../game/TeamManager';
import { AbilitySlot, BattleSnapshot, ControlBindings, FighterId } from '../game/types';
import { FighterPortrait } from './FighterPortrait';

interface BattleHUDProps {
  snapshot: BattleSnapshot;
  bindings: ControlBindings;
  muted: boolean;
  onSwitchTeammate: (fighterId: FighterId) => void;
  onToggleMute: () => void;
  onPause: () => void;
  onVirtualHeld?: (code: string, held: boolean) => void;
  onVirtualPress?: (code: string) => void;
  onSkipIntro?: () => void;
}

const SLOT_SHORT_LABEL: Record<AbilitySlot, string> = {
  light: 'LGT',
  heavy: 'HVY',
  special1: 'SP1',
  special2: 'SP2',
  special3: 'SP3',
  ultimate: 'ULT',
};

function detectTouchViewport(): boolean {
  if (typeof window === 'undefined') return false;
  const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  const smallWidth = window.innerWidth < 1024;
  return coarse || smallWidth || (navigator.maxTouchPoints ?? 0) > 0;
}

export const BattleHUD: React.FC<BattleHUDProps> = ({
  snapshot,
  bindings,
  muted,
  onSwitchTeammate,
  onToggleMute,
  onPause,
  onVirtualHeld,
  onVirtualPress,
  onSkipIntro,
}) => {
  const [touchMode, setTouchMode] = useState<boolean>(() => detectTouchViewport());
  const [pressedBtns, setPressedBtns] = useState<Record<string, boolean>>({});
  const [pTrailPct, setPTrailPct] = useState<number>(100);
  const [eTrailPct, setETrailPct] = useState<number>(100);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth < 1024 || window.matchMedia?.('(pointer: coarse)').matches) {
        setTouchMode(true);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const playerActive = getActiveFighterState(snapshot.playerTeam);
  const enemyActive = getActiveFighterState(snapshot.enemyTeam);
  const playerDef = playerActive ? getFighterDef(playerActive.fighterId) : null;
  const enemyDef = enemyActive ? getFighterDef(enemyActive.fighterId) : null;

  const pHpPct = playerActive
    ? Math.max(0, Math.min(100, (playerActive.currentHealth / playerActive.maxHealth) * 100))
    : 0;
  const pEnPct = playerActive
    ? Math.max(0, Math.min(100, (playerActive.currentEnergy / playerActive.maxEnergy) * 100))
    : 0;

  const eHpPct = enemyActive
    ? Math.max(0, Math.min(100, (enemyActive.currentHealth / enemyActive.maxHealth) * 100))
    : 0;
  const eEnPct = enemyActive
    ? Math.max(0, Math.min(100, (enemyActive.currentEnergy / enemyActive.maxEnergy) * 100))
    : 0;

  // Delayed damage-drain trail effect for classic fighting-game HP bars
  useEffect(() => {
    if (pHpPct > pTrailPct) {
      setPTrailPct(pHpPct);
      return;
    }
    const timer = window.setTimeout(() => setPTrailPct(pHpPct), 240);
    return () => window.clearTimeout(timer);
  }, [pHpPct, pTrailPct]);

  useEffect(() => {
    if (eHpPct > eTrailPct) {
      setETrailPct(eHpPct);
      return;
    }
    const timer = window.setTimeout(() => setETrailPct(eHpPct), 240);
    return () => window.clearTimeout(timer);
  }, [eHpPct, eTrailPct]);

  const slotKeyMap: Record<AbilitySlot, string> = {
    light: formatKeyCodeLabel(bindings.lightAttack),
    heavy: formatKeyCodeLabel(bindings.heavyAttack),
    special1: formatKeyCodeLabel(bindings.special1),
    special2: formatKeyCodeLabel(bindings.special2),
    special3: formatKeyCodeLabel(bindings.special3),
    ultimate: formatKeyCodeLabel(bindings.ultimate),
  };

  const slotCodeMap: Record<AbilitySlot, string> = {
    light: bindings.lightAttack,
    heavy: bindings.heavyAttack,
    special1: bindings.special1,
    special2: bindings.special2,
    special3: bindings.special3,
    ultimate: bindings.ultimate,
  };

  const setBtnPressed = (id: string, active: boolean) => {
    setPressedBtns((prev) => (prev[id] === active ? prev : { ...prev, [id]: active }));
  };

  const bindHoldControl = (id: string, keyCode: string) => ({
    onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => {
      e.preventDefault();
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture failures in synthetic environments
      }
      setBtnPressed(id, true);
      onVirtualHeld?.(keyCode, true);
    },
    onPointerUp: (e: React.PointerEvent<HTMLButtonElement>) => {
      e.preventDefault();
      setBtnPressed(id, false);
      onVirtualHeld?.(keyCode, false);
    },
    onPointerCancel: () => {
      setBtnPressed(id, false);
      onVirtualHeld?.(keyCode, false);
    },
    onLostPointerCapture: () => {
      setBtnPressed(id, false);
      onVirtualHeld?.(keyCode, false);
    },
  });

  const bindTapControl = (id: string, keyCode: string) => ({
    onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => {
      e.preventDefault();
      setBtnPressed(id, true);
      onVirtualPress?.(keyCode);
    },
    onPointerUp: (e: React.PointerEvent<HTMLButtonElement>) => {
      e.preventDefault();
      setBtnPressed(id, false);
    },
    onPointerCancel: () => setBtnPressed(id, false),
  });

  const pLowHp = pHpPct > 0 && pHpPct <= 25;
  const eLowHp = eHpPct > 0 && eHpPct <= 25;
  const pUltReady = playerActive ? playerActive.currentEnergy >= playerActive.maxEnergy : false;
  const eUltReady = enemyActive ? enemyActive.currentEnergy >= enemyActive.maxEnergy : false;

  const calloutLabel = snapshot.centerCalloutText ?? (snapshot.introStage === 'fight' ? 'FIGHT!' : null);
  const isKoCallout = Boolean(calloutLabel && calloutLabel.includes('K.O'));
  const isFightCallout = calloutLabel === 'FIGHT!';
  const canSwitchTeam =
    !snapshot.versus?.enabled &&
    snapshot.playerTeam.fighters.filter((f) => !f.isDefeated).length > 1;
  const isArrivalActive =
    snapshot.introStage !== 'done' && snapshot.introStage !== 'fight';

  return (
    <div className="pointer-events-none fixed inset-0 z-10 flex flex-col justify-between p-2 sm:p-4 md:p-5">
      {/* TOP ARCADE METER BAR */}
      <div className="flex flex-col gap-1.5">
        {/* Mobile Portrait Header Row (< 640px): Round Crest + Utility Buttons */}
        <div className="flex items-center justify-between gap-2 sm:hidden">
          {snapshot.versus?.enabled ? (
            <div
              data-testid="versus-scoreboard-mobile"
              className="flex items-center gap-2 rounded border border-amber-400/50 bg-[#0b1018]/95 px-2.5 py-1 shadow"
            >
              <div className="flex items-center gap-1">
                {Array.from({ length: snapshot.versus.winsRequired }).map((_, idx) => {
                  const won = idx < snapshot.versus!.playerWins;
                  return (
                    <span
                      key={idx}
                      className={`h-2 w-2 rotate-45 border ${
                        won
                          ? 'border-emerald-200 bg-emerald-400'
                          : 'border-slate-600 bg-slate-900'
                      }`}
                    />
                  );
                })}
                <span className="font-mono-tabular ml-0.5 text-xs font-bold text-emerald-300">
                  {snapshot.versus.playerWins}
                </span>
              </div>
              <span className="font-display text-[11px] font-bold tracking-wider text-amber-300 uppercase">
                R{snapshot.versus.currentRound}/{snapshot.versus.maxRounds}
              </span>
              <div className="flex items-center gap-1">
                <span className="font-mono-tabular mr-0.5 text-xs font-bold text-rose-300">
                  {snapshot.versus.enemyWins}
                </span>
                {Array.from({ length: snapshot.versus.winsRequired }).map((_, idx) => {
                  const won = idx < snapshot.versus!.enemyWins;
                  return (
                    <span
                      key={idx}
                      className={`h-2 w-2 rotate-45 border ${
                        won
                          ? 'border-rose-200 bg-rose-500'
                          : 'border-slate-600 bg-slate-900'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="truncate rounded border border-slate-700/80 bg-[#0b1018]/92 px-2.5 py-1 font-display text-xs font-bold tracking-wider text-amber-300 uppercase">
              {snapshot.missionTitle}
            </div>
          )}

          <div className="pointer-events-auto flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.currentTarget.blur();
                onPause();
              }}
              aria-label="Pause Battle"
              className="flex h-10 w-10 items-center justify-center rounded border border-slate-600 bg-[#0b1018]/92 text-slate-200"
            >
              <Pause className="h-4 w-4" />
            </button>
            <button
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.currentTarget.blur();
                onToggleMute();
              }}
              aria-label={muted ? 'Unmute Audio' : 'Mute Audio'}
              className="flex h-10 w-10 items-center justify-center rounded border border-slate-700 bg-[#0b1018]/92 text-slate-200"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <button
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.currentTarget.blur();
                setTouchMode((v) => !v);
              }}
              aria-label={touchMode ? 'Hide On-Screen Controls' : 'Show On-Screen Controls'}
              className={`flex h-10 w-10 items-center justify-center rounded border ${
                touchMode
                  ? 'border-emerald-400 bg-emerald-950/90 text-emerald-300'
                  : 'border-slate-700 bg-[#0b1018]/92 text-slate-300'
              }`}
            >
              <Gamepad2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main Top Meters Grid: 2 cols on mobile portrait, 3 cols on sm+ */}
        <div className="grid grid-cols-2 items-start gap-1.5 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-3">
          {/* PLAYER 1 FIGHTER BAR */}
          <div className="min-w-0">
            {playerActive && (
              <div className="rounded border border-emerald-500/40 bg-[#090d14]/92 px-2 py-1.5 shadow-[0_6px_24px_rgba(0,0,0,0.65)] sm:px-3 sm:py-2">
                <div className="flex items-center gap-1.5 sm:gap-2.5">
                  <div className="relative shrink-0">
                    <FighterPortrait
                      fighterId={playerActive.fighterId}
                      size={touchMode ? 32 : 46}
                      active
                    />
                    <span className="font-mono-tabular absolute -bottom-1 -right-1 rounded bg-emerald-600 px-1 text-[8px] font-bold text-white shadow sm:text-[9px]">
                      1P
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-1">
                      <span className="truncate font-display text-xs font-bold tracking-wide text-white uppercase sm:text-lg">
                        {playerActive.displayName}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        {pLowHp && (
                          <span className="bg-rose-600 px-1 py-0.5 text-[8px] font-bold tracking-wider text-white uppercase sm:text-[9px]">
                            CRIT
                          </span>
                        )}
                        <span className="font-mono-tabular text-[10px] font-bold text-emerald-300 sm:text-xs">
                          {Math.round(playerActive.currentHealth)}
                          <span className="hidden md:inline">/{playerActive.maxHealth}</span>
                        </span>
                      </div>
                    </div>

                    {/* Slanted Arcade HP Gauge with Delayed Damage Trail */}
                    <div className="relative mt-1 h-2.5 w-full -skew-x-12 overflow-hidden border border-slate-500/70 bg-slate-950 shadow-inner sm:h-4">
                      {/* Delayed drain trail */}
                      <div
                        className="absolute inset-y-0 left-0 bg-amber-300/80 transition-[width] duration-300 ease-out"
                        style={{ width: `${pTrailPct}%` }}
                      />
                      {/* Active HP fill */}
                      <div
                        className={`relative h-full transition-[width] duration-100 ${
                          pLowHp
                            ? 'bg-gradient-to-r from-rose-600 via-rose-500 to-amber-400'
                            : 'bg-gradient-to-r from-emerald-600 via-emerald-500 to-lime-400'
                        }`}
                        style={{ width: `${pHpPct}%` }}
                      />
                      {/* Glossy arcade top highlight & armor ticks */}
                      <div className="pointer-events-none absolute inset-x-0 top-0 h-[40%] bg-white/15" />
                      <div className="pointer-events-none absolute inset-0 flex justify-evenly">
                        <span className="h-full w-px bg-black/35" />
                        <span className="h-full w-px bg-black/35" />
                        <span className="h-full w-px bg-black/35" />
                      </div>
                    </div>

                    {/* 4-Segment Arcade EP Super Meter */}
                    <div className="mt-1 flex items-center gap-1.5">
                      <div className="relative h-1.5 flex-1 -skew-x-12 overflow-hidden border border-amber-500/40 bg-slate-950 sm:h-2.5">
                        <div
                          className={`h-full transition-[width] duration-100 ${
                            pUltReady
                              ? 'bg-gradient-to-r from-amber-400 via-yellow-300 to-white'
                              : 'bg-gradient-to-r from-amber-600 via-amber-400 to-yellow-300'
                          }`}
                          style={{ width: `${pEnPct}%` }}
                        />
                        <div className="pointer-events-none absolute inset-0 flex justify-evenly">
                          <span className="h-full w-px bg-slate-950/90" />
                          <span className="h-full w-px bg-slate-950/90" />
                          <span className="h-full w-px bg-slate-950/90" />
                        </div>
                      </div>
                      <span
                        className={`font-mono-tabular shrink-0 text-[9px] font-bold sm:text-[10px] ${
                          pUltReady ? 'text-yellow-300' : 'text-amber-300'
                        }`}
                      >
                        {pUltReady ? 'ULT' : `${Math.round(playerActive.currentEnergy)} EP`}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Active Status Buffs */}
                {(playerActive.buffs.shieldMs > 0 ||
                  playerActive.buffs.rageMs > 0 ||
                  playerActive.buffs.counterMs > 0) && (
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-[10px] font-bold tracking-wider uppercase text-emerald-300">
                    {playerActive.buffs.shieldMs > 0 && (
                      <span>SHIELD {(playerActive.buffs.shieldMs / 1000).toFixed(1)}s</span>
                    )}
                    {playerActive.buffs.rageMs > 0 && (
                      <span className="text-lime-300">
                        RAGE {(playerActive.buffs.rageMs / 1000).toFixed(1)}s
                      </span>
                    )}
                    {playerActive.buffs.counterMs > 0 && (
                      <span className="text-amber-300">
                        COUNTER {(playerActive.buffs.counterMs / 1000).toFixed(1)}s
                      </span>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Campaign Teammate Switch Strip (hidden in 1v1 Versus) */}
            {!snapshot.versus?.enabled && snapshot.playerTeam.fighters.length > 1 && (
              <div className="pointer-events-auto mt-1.5 flex flex-wrap items-center gap-1">
                {snapshot.playerTeam.fighters.map((f) => {
                  const isActive = f.fighterId === snapshot.playerTeam.activeFighterId;
                  const hpRatio = Math.max(0, Math.round((f.currentHealth / f.maxHealth) * 100));
                  const canClick =
                    !f.isDefeated &&
                    !isActive &&
                    snapshot.playerTeam.switchCooldownMs <= 0 &&
                    snapshot.status === 'playing' &&
                    snapshot.introStage === 'done';
                  return (
                    <button
                      key={f.fighterId}
                      type="button"
                      disabled={!canClick}
                      onClick={(e) => {
                        e.currentTarget.blur();
                        onSwitchTeammate(f.fighterId);
                      }}
                      aria-label={
                        f.isDefeated
                          ? `${f.displayName} defeated`
                          : isActive
                          ? `${f.displayName} active`
                          : `Switch to ${f.displayName}`
                      }
                      className={`flex items-center gap-1.5 rounded border px-1.5 py-1 text-left transition-colors ${
                        f.isDefeated
                          ? 'cursor-not-allowed border-slate-800 bg-[#0d1117]/75 opacity-55'
                          : isActive
                          ? 'border-emerald-400 bg-[#11241c]/95'
                          : canClick
                          ? 'border-slate-600 bg-[#0d1117]/90 hover:border-emerald-400'
                          : 'border-slate-800 bg-[#0d1117]/85'
                      }`}
                    >
                      <FighterPortrait
                        fighterId={f.fighterId}
                        size={22}
                        defeated={f.isDefeated}
                        active={isActive}
                      />
                      <div className="min-w-[40px]">
                        <div className="truncate text-[10px] font-bold text-slate-200">
                          {f.displayName.split(' ')[0]}
                        </div>
                        {f.isDefeated ? (
                          <div className="font-mono-tabular text-[9px] font-bold text-rose-400">
                            K.O.
                          </div>
                        ) : (
                          <div className="mt-0.5 h-1 w-full overflow-hidden bg-slate-800">
                            <div
                              className="h-full bg-emerald-400"
                              style={{ width: `${hpRatio}%` }}
                            />
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* CENTER CHAMPIONSHIP CREST / ROUND SCOREBOARD (Desktop & Landscape sm+) */}
          <div className="hidden flex-col items-center pt-0.5 text-center sm:flex">
            {snapshot.versus?.enabled ? (
              <div
                data-testid="versus-scoreboard"
                className="flex flex-col items-center rounded border border-amber-400/50 bg-[#0b1018]/95 px-2.5 py-1 shadow-[0_0_20px_rgba(245,158,11,0.18)] sm:px-3.5 sm:py-1.5"
              >
                <div className="font-display text-[10px] font-bold tracking-[0.18em] text-amber-300 uppercase sm:text-xs">
                  ROUND {snapshot.versus.currentRound} / {snapshot.versus.maxRounds}
                </div>
                <div className="mt-1 flex items-center gap-2 sm:gap-3">
                  {/* P1 Round Diamonds */}
                  <div
                    className="flex items-center gap-1"
                    aria-label={`Player rounds won: ${snapshot.versus.playerWins}`}
                  >
                    {Array.from({ length: snapshot.versus.winsRequired }).map((_, idx) => {
                      const won = idx < snapshot.versus!.playerWins;
                      return (
                        <span
                          key={idx}
                          className={`h-2.5 w-2.5 rotate-45 border sm:h-3 sm:w-3 ${
                            won
                              ? 'border-emerald-200 bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]'
                              : 'border-slate-600 bg-slate-900'
                          }`}
                        />
                      );
                    })}
                    <span className="font-mono-tabular ml-1 text-xs font-bold text-emerald-300 sm:text-sm">
                      {snapshot.versus.playerWins}
                    </span>
                  </div>

                  <span className="font-display text-xs font-bold text-slate-500">VS</span>

                  {/* CPU Round Diamonds */}
                  <div
                    className="flex items-center gap-1"
                    aria-label={`Computer rounds won: ${snapshot.versus.enemyWins}`}
                  >
                    <span className="font-mono-tabular mr-1 text-xs font-bold text-rose-300 sm:text-sm">
                      {snapshot.versus.enemyWins}
                    </span>
                    {Array.from({ length: snapshot.versus.winsRequired }).map((_, idx) => {
                      const won = idx < snapshot.versus!.enemyWins;
                      return (
                        <span
                          key={idx}
                          className={`h-2.5 w-2.5 rotate-45 border sm:h-3 sm:w-3 ${
                            won
                              ? 'border-rose-200 bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.85)]'
                              : 'border-slate-600 bg-slate-900'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center rounded border border-slate-700/80 bg-[#0b1018]/92 px-3 py-1 shadow-lg">
                <div className="font-display text-sm font-bold tracking-widest text-amber-300 sm:text-base">
                  VS
                </div>
                <div className="hidden max-w-[160px] truncate text-[10px] font-medium text-slate-400 md:block">
                  {snapshot.missionTitle}
                </div>
              </div>
            )}

            {snapshot.switchBannerText && (
              <div className="mt-1.5 border border-emerald-400/60 bg-[#091512]/95 px-3 py-0.5 text-[11px] font-bold tracking-wide text-emerald-300 shadow">
                {snapshot.switchBannerText}
              </div>
            )}
            {snapshot.telegraphBannerText && (
              <div className="mt-1 border border-rose-500/70 bg-[#1f0b12]/95 px-3 py-0.5 text-[11px] font-bold tracking-wide text-rose-300 shadow">
                {snapshot.telegraphBannerText}
              </div>
            )}
          </div>

          {/* ENEMY FIGHTER BAR + UTILITY CONTROLS */}
          <div className="flex min-w-0 flex-col items-end">
            <div className="flex w-full items-start justify-end gap-1.5 sm:gap-2">
              {enemyActive && (
                <div className="min-w-0 flex-1 rounded border border-rose-500/40 bg-[#090d14]/92 px-2 py-1.5 shadow-[0_6px_24px_rgba(0,0,0,0.65)] sm:px-3 sm:py-2">
                  <div className="flex items-center gap-1.5 sm:gap-2.5">
                    <div className="min-w-0 flex-1 text-right">
                      <div className="flex items-baseline justify-between gap-1">
                        <div className="flex items-center gap-1 shrink-0">
                          <span className="font-mono-tabular text-[10px] font-bold text-rose-300 sm:text-xs">
                            {Math.round(enemyActive.currentHealth)}
                            <span className="hidden md:inline">/{enemyActive.maxHealth}</span>
                          </span>
                          {eLowHp && (
                            <span className="bg-rose-600 px-1 py-0.5 text-[8px] font-bold tracking-wider text-white uppercase sm:text-[9px]">
                              CRIT
                            </span>
                          )}
                        </div>
                        <span className="truncate font-display text-xs font-bold tracking-wide text-white uppercase sm:text-lg">
                          {enemyActive.displayName}
                        </span>
                      </div>

                      {/* Slanted Enemy HP Gauge */}
                      <div className="relative mt-1 h-2.5 w-full skew-x-12 overflow-hidden border border-slate-500/70 bg-slate-950 shadow-inner sm:h-4">
                        <div
                          className="absolute inset-y-0 right-0 bg-amber-300/80 transition-[width] duration-300 ease-out"
                          style={{ width: `${eTrailPct}%` }}
                        />
                        <div
                          className={`relative ml-auto h-full transition-[width] duration-100 ${
                            eLowHp
                              ? 'bg-gradient-to-l from-rose-700 via-rose-500 to-amber-400'
                              : 'bg-gradient-to-l from-rose-600 via-rose-500 to-orange-400'
                          }`}
                          style={{ width: `${eHpPct}%` }}
                        />
                        <div className="pointer-events-none absolute inset-x-0 top-0 h-[40%] bg-white/15" />
                        <div className="pointer-events-none absolute inset-0 flex justify-evenly">
                          <span className="h-full w-px bg-black/35" />
                          <span className="h-full w-px bg-black/35" />
                          <span className="h-full w-px bg-black/35" />
                        </div>
                      </div>

                      {/* 4-Segment Enemy EP Super Meter */}
                      <div className="mt-1 flex items-center gap-1.5">
                        <span
                          className={`font-mono-tabular shrink-0 text-[9px] font-bold sm:text-[10px] ${
                            eUltReady ? 'text-yellow-300' : 'text-amber-300'
                          }`}
                        >
                          {eUltReady ? 'ULT' : `${Math.round(enemyActive.currentEnergy)} EP`}
                        </span>
                        <div className="relative h-1.5 flex-1 skew-x-12 overflow-hidden border border-amber-500/40 bg-slate-950 sm:h-2.5">
                          <div
                            className="ml-auto h-full bg-gradient-to-l from-amber-500 via-amber-400 to-yellow-300 transition-[width] duration-100"
                            style={{ width: `${eEnPct}%` }}
                          />
                          <div className="pointer-events-none absolute inset-0 flex justify-evenly">
                            <span className="h-full w-px bg-slate-950/90" />
                            <span className="h-full w-px bg-slate-950/90" />
                            <span className="h-full w-px bg-slate-950/90" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="relative shrink-0">
                      <FighterPortrait
                        fighterId={enemyActive.fighterId}
                        size={touchMode ? 32 : 46}
                        active
                      />
                      <span className="font-mono-tabular absolute -bottom-1 -left-1 rounded bg-rose-600 px-1 text-[8px] font-bold text-white shadow sm:text-[9px]">
                        CPU
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Utility Buttons (Desktop & Landscape sm+) */}
              <div className="pointer-events-auto hidden flex-col gap-1 sm:flex">
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    onPause();
                  }}
                  aria-label="Pause Battle"
                  className="flex h-9 w-9 items-center justify-center rounded border border-slate-600 bg-[#0b1018]/92 text-slate-200 hover:border-emerald-400 hover:text-white"
                >
                  <Pause className="h-4 w-4" />
                </button>
                <div className="flex flex-row gap-1">
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      onToggleMute();
                    }}
                    aria-label={muted ? 'Unmute Audio' : 'Mute Audio'}
                    className="flex h-9 w-9 items-center justify-center rounded border border-slate-700 bg-[#0b1018]/92 text-slate-200 hover:border-emerald-400 hover:text-white"
                  >
                    {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    tabIndex={-1}
                    data-testid="toggle-touch-controls"
                    onClick={(e) => {
                      e.currentTarget.blur();
                      setTouchMode((v) => !v);
                    }}
                    aria-label={touchMode ? 'Hide On-Screen Controls' : 'Show On-Screen Controls'}
                    title={touchMode ? 'Hide Touch Pad' : 'Show Touch Pad'}
                    className={`flex h-9 w-9 items-center justify-center rounded border transition-colors ${
                      touchMode
                        ? 'border-emerald-400 bg-emerald-950/90 text-emerald-300'
                        : 'border-slate-700 bg-[#0b1018]/92 text-slate-300 hover:border-emerald-400 hover:text-white'
                    }`}
                  >
                    <Gamepad2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Enemy Team Roster Strip (Campaign) */}
            {!snapshot.versus?.enabled && snapshot.enemyTeam.fighters.length > 1 && (
              <div className="mt-1.5 hidden flex-wrap justify-end gap-1 sm:flex">
                {snapshot.enemyTeam.fighters.map((ef) => {
                  const isActive = ef.fighterId === snapshot.enemyTeam.activeFighterId;
                  const hpRatio = Math.max(0, Math.round((ef.currentHealth / ef.maxHealth) * 100));
                  return (
                    <div
                      key={ef.fighterId}
                      className={`flex items-center gap-1.5 rounded border px-1.5 py-1 ${
                        ef.isDefeated
                          ? 'border-slate-800 bg-[#0d1117]/75 opacity-55'
                          : isActive
                          ? 'border-rose-400 bg-[#231017]/95'
                          : 'border-slate-800 bg-[#0d1117]/85'
                      }`}
                    >
                      <FighterPortrait
                        fighterId={ef.fighterId}
                        size={22}
                        defeated={ef.isDefeated}
                        active={isActive}
                      />
                      <div className="min-w-[40px]">
                        <div className="truncate text-[10px] font-bold text-slate-200">
                          {ef.displayName.split(' ')[0]}
                        </div>
                        {ef.isDefeated ? (
                          <div className="font-mono-tabular text-[9px] font-bold text-rose-400">
                            K.O.
                          </div>
                        ) : (
                          <div className="mt-0.5 h-1 w-full overflow-hidden bg-slate-800">
                            <div
                              className="h-full bg-rose-400"
                              style={{ width: `${hpRatio}%` }}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* CENTER COMBO COUNTERS + DRAMATIC ROUND / FIGHT / K.O. CALLOUT */}
      <div className="my-auto flex items-center justify-between gap-2">
        <div className="min-w-[80px]">
          {snapshot.playerComboCount >= 2 && (
            <div
              key={snapshot.playerComboCount}
              className="animate-combo-pop arcade-chamfer-sm inline-block border border-emerald-400/70 bg-[#091210]/92 px-3 py-1.5 shadow-[0_0_24px_rgba(16,185,129,0.28)]"
            >
              <div className="font-display text-2xl font-bold leading-none text-emerald-300 sm:text-3xl">
                {snapshot.playerComboCount} HIT
              </div>
              <div className="font-mono-tabular text-[10px] font-bold tracking-widest text-emerald-200 uppercase">
                COMBO
              </div>
            </div>
          )}
        </div>

        {calloutLabel && (
          <div
            key={calloutLabel}
            data-testid="round-callout"
            className={`arcade-chamfer mx-auto border-2 px-6 py-3 text-center shadow-[0_14px_45px_rgba(0,0,0,0.85)] sm:px-10 sm:py-4 ${
              isKoCallout
                ? 'animate-ko-slam border-rose-400 bg-gradient-to-b from-[#2b0912]/95 to-[#120509]/95'
                : isFightCallout
                ? 'animate-round-slam border-emerald-400 bg-gradient-to-b from-[#0b231b]/95 to-[#07110e]/95'
                : 'animate-round-slam border-amber-400 bg-gradient-to-b from-[#1e1709]/95 to-[#0d0b07]/95'
            }`}
          >
            <div
              className={`font-display text-4xl font-bold tracking-[0.08em] uppercase drop-shadow-[0_3px_10px_rgba(0,0,0,0.9)] sm:text-6xl ${
                isKoCallout
                  ? 'text-rose-400'
                  : isFightCallout
                  ? 'text-emerald-300'
                  : 'text-amber-300'
              }`}
            >
              {calloutLabel}
            </div>
            {snapshot.versus?.enabled && (
              <div className="mt-1 font-mono-tabular text-[11px] font-bold tracking-[0.2em] text-slate-200 uppercase sm:text-xs">
                FIRST TO {snapshot.versus.winsRequired} WINS · {snapshot.versus.playerWins} –{' '}
                {snapshot.versus.enemyWins}
              </div>
            )}
          </div>
        )}

        <div className="min-w-[80px] text-right">
          {snapshot.enemyComboCount >= 2 && enemyDef && (
            <div
              key={snapshot.enemyComboCount}
              className="animate-combo-pop arcade-chamfer-sm inline-block border border-rose-400/70 bg-[#1a0a0f]/92 px-3 py-1.5 text-right shadow-[0_0_24px_rgba(244,63,94,0.28)]"
            >
              <div className="font-display text-2xl font-bold leading-none text-rose-400 sm:text-3xl">
                {snapshot.enemyComboCount} HIT
              </div>
              <div className="font-mono-tabular text-[10px] font-bold tracking-widest text-rose-200 uppercase">
                COMBO
              </div>
            </div>
          )}
        </div>
      </div>

      {/* BOTTOM SECTION: ARRIVAL DIALOGUE + DESKTOP ABILITY DOCK / MOBILE VIRTUAL GAMEPAD */}
      <div className="flex flex-col items-center gap-2">
        {/* Arrival Dialogue Banner + Mobile Skip Button */}
        {isArrivalActive && (
          <div className="flex w-full max-w-2xl flex-col items-center gap-2">
            {snapshot.arrivalCallout &&
              !snapshot.arrivalCallout.hasVoiceAudio &&
              snapshot.arrivalCallout.dialogue && (
                <div
                  data-testid="arrival-dialogue"
                  className="pointer-events-none flex w-full items-center gap-3 rounded border border-slate-600 bg-[#0b1018]/95 px-3.5 py-2.5 shadow-2xl"
                >
                  <FighterPortrait
                    fighterId={snapshot.arrivalCallout.fighterId}
                    size={46}
                    active
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 rotate-45 shrink-0"
                        style={{ backgroundColor: snapshot.arrivalCallout.accentColor }}
                      />
                      <span className="font-display text-base font-bold tracking-wide text-white uppercase">
                        {snapshot.arrivalCallout.fighterName}
                      </span>
                      <span className="truncate text-[11px] font-medium text-slate-400">
                        {snapshot.arrivalCallout.title}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs leading-snug text-slate-100 sm:text-sm">
                      “{snapshot.arrivalCallout.dialogue}”
                    </p>
                  </div>
                </div>
              )}

            {onSkipIntro && (
              <button
                type="button"
                onClick={(e) => {
                  e.currentTarget.blur();
                  onSkipIntro();
                }}
                className="pointer-events-auto inline-flex min-h-[44px] items-center gap-1.5 rounded border border-amber-400/60 bg-[#121720]/95 px-4 py-2 text-xs font-bold tracking-wider text-amber-200 uppercase shadow-lg hover:border-amber-300 hover:text-white"
              >
                <FastForward className="h-3.5 w-3.5" />
                Skip Intro
              </button>
            )}
          </div>
        )}

        {/* MOBILE / TOUCH ARCADE GAMEPAD */}
        {touchMode && playerDef && playerActive && (
          <div
            data-testid="mobile-controls"
            className="pointer-events-auto flex w-full items-end justify-between gap-1.5 pb-1"
          >
            {/* Left Thumb: Arcade D-Pad (Left / Right / Jump / Crouch / Block) */}
            <div className="touch-control grid shrink-0 grid-cols-3 grid-rows-3 gap-1 rounded-xl border border-slate-700/70 bg-[#090d14]/75 p-1.5 backdrop-blur-sm sm:gap-1.5 sm:p-2">
              <div />
              <button
                type="button"
                aria-label="Jump"
                {...bindHoldControl('jump', bindings.jump)}
                className={`touch-control flex h-11 w-11 items-center justify-center rounded-lg border text-white transition-transform sm:h-13 sm:w-13 ${
                  pressedBtns.jump
                    ? 'scale-95 border-emerald-300 bg-emerald-600/90'
                    : 'border-slate-600 bg-[#141c28]/90'
                }`}
              >
                <ArrowUp className="h-5 w-5" />
              </button>
              <div />

              <button
                type="button"
                aria-label="Move Left"
                {...bindHoldControl('left', bindings.moveLeft)}
                className={`touch-control flex h-11 w-11 items-center justify-center rounded-lg border text-white transition-transform sm:h-13 sm:w-13 ${
                  pressedBtns.left
                    ? 'scale-95 border-emerald-300 bg-emerald-600/90'
                    : 'border-slate-600 bg-[#141c28]/90'
                }`}
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Block"
                {...bindHoldControl('block', bindings.block)}
                className={`touch-control flex h-11 w-11 flex-col items-center justify-center rounded-lg border text-amber-300 transition-transform sm:h-13 sm:w-13 ${
                  pressedBtns.block
                    ? 'scale-95 border-amber-300 bg-amber-600/90 text-white'
                    : 'border-amber-500/50 bg-[#1b1610]/90'
                }`}
              >
                <Shield className="h-4 w-4" />
                <span className="text-[8px] font-bold sm:text-[9px]">BLK</span>
              </button>
              <button
                type="button"
                aria-label="Move Right"
                {...bindHoldControl('right', bindings.moveRight)}
                className={`touch-control flex h-11 w-11 items-center justify-center rounded-lg border text-white transition-transform sm:h-13 sm:w-13 ${
                  pressedBtns.right
                    ? 'scale-95 border-emerald-300 bg-emerald-600/90'
                    : 'border-slate-600 bg-[#141c28]/90'
                }`}
              >
                <ArrowRight className="h-5 w-5" />
              </button>

              <div />
              <button
                type="button"
                aria-label="Crouch"
                {...bindHoldControl('crouch', bindings.crouch)}
                className={`touch-control flex h-11 w-11 items-center justify-center rounded-lg border text-white transition-transform sm:h-13 sm:w-13 ${
                  pressedBtns.crouch
                    ? 'scale-95 border-emerald-300 bg-emerald-600/90'
                    : 'border-slate-600 bg-[#141c28]/90'
                }`}
              >
                <ArrowDown className="h-5 w-5" />
              </button>
              <div />
            </div>

            {/* Right Thumb: Arcade 6-Button Action Cluster + Switch */}
            <div className="touch-control flex shrink-0 flex-col items-end gap-1 rounded-xl border border-slate-700/70 bg-[#090d14]/75 p-1.5 backdrop-blur-sm sm:gap-1.5 sm:p-2">
              {/* Row 1: Specials + Ultimate */}
              <div className="flex items-center gap-1 sm:gap-1.5">
                {playerDef.abilities
                  .filter((ab) => ab.slot !== 'light' && ab.slot !== 'heavy')
                  .map((ab) => {
                    const cdMs = snapshot.playerActiveCooldowns[ab.id] ?? 0;
                    const cost = Math.round(ab.energyCost * playerActive.energyCostMultiplier);
                    const ready = cdMs <= 0 && playerActive.currentEnergy >= cost;
                    const isUlt = ab.slot === 'ultimate';
                    const btnId = `act-${ab.slot}`;
                    const shortName = ab.name.split(' ')[0];

                    return (
                      <button
                        key={ab.id}
                        type="button"
                        aria-label={`${ab.name} (${SLOT_SHORT_LABEL[ab.slot]})`}
                        {...bindTapControl(btnId, slotCodeMap[ab.slot])}
                        className={`touch-control relative flex h-11 w-11 flex-col items-center justify-center rounded-lg border px-1 transition-transform sm:h-13 sm:w-auto sm:min-w-[54px] sm:px-1.5 ${
                          pressedBtns[btnId] ? 'scale-95' : ''
                        } ${
                          isUlt
                            ? ready
                              ? 'border-yellow-300 bg-gradient-to-b from-amber-500 to-amber-700 text-white shadow-[0_0_16px_rgba(245,158,11,0.5)]'
                              : 'border-slate-700 bg-[#12161f]/90 text-slate-400'
                            : ready
                            ? 'border-emerald-400/80 bg-[#112620]/95 text-emerald-100'
                            : 'border-slate-700 bg-[#12161f]/90 text-slate-400'
                        }`}
                      >
                        <span className="font-display text-[11px] font-bold leading-none sm:text-xs">
                          {SLOT_SHORT_LABEL[ab.slot]}
                        </span>
                        <span className="mt-0.5 max-w-[38px] truncate text-[8px] font-medium opacity-85 sm:max-w-[48px] sm:text-[9px]">
                          {cdMs > 0 ? `${(cdMs / 1000).toFixed(1)}s` : shortName}
                        </span>
                      </button>
                    );
                  })}
              </div>

              {/* Row 2: Light, Heavy, Team Switch */}
              <div className="flex items-center gap-1 sm:gap-1.5">
                {canSwitchTeam && (
                  <button
                    type="button"
                    aria-label="Switch Teammate"
                    {...bindTapControl('switch-next', bindings.nextTeammate)}
                    className={`touch-control flex h-12 w-11 flex-col items-center justify-center rounded-lg border text-sky-200 transition-transform sm:h-13 sm:w-14 ${
                      pressedBtns['switch-next']
                        ? 'scale-95 border-sky-300 bg-sky-600/90'
                        : 'border-sky-500/60 bg-[#0d1c29]/90'
                    }`}
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span className="mt-0.5 text-[8px] font-bold sm:text-[9px]">TEAM</span>
                  </button>
                )}

                {playerDef.abilities
                  .filter((ab) => ab.slot === 'light' || ab.slot === 'heavy')
                  .map((ab) => {
                    const cdMs = snapshot.playerActiveCooldowns[ab.id] ?? 0;
                    const ready = cdMs <= 0;
                    const isHeavy = ab.slot === 'heavy';
                    const btnId = `act-${ab.slot}`;

                    return (
                      <button
                        key={ab.id}
                        type="button"
                        aria-label={ab.name}
                        {...bindTapControl(btnId, slotCodeMap[ab.slot])}
                        className={`touch-control flex h-12 min-w-[60px] flex-col items-center justify-center rounded-lg border px-2 transition-transform sm:h-14 sm:min-w-[70px] sm:px-2.5 ${
                          pressedBtns[btnId] ? 'scale-95' : ''
                        } ${
                          isHeavy
                            ? ready
                              ? 'border-orange-400 bg-gradient-to-b from-orange-600/90 to-rose-700/90 text-white'
                              : 'border-slate-700 bg-[#12161f]/90 text-slate-400'
                            : ready
                            ? 'border-emerald-400 bg-gradient-to-b from-emerald-600/90 to-emerald-800/90 text-white'
                            : 'border-slate-700 bg-[#12161f]/90 text-slate-400'
                        }`}
                      >
                        <span className="font-display text-xs font-bold leading-none sm:text-sm">
                          {isHeavy ? 'HEAVY' : 'LIGHT'}
                        </span>
                        <span className="mt-0.5 text-[8px] font-medium opacity-85 sm:text-[9px]">
                          {ab.name.split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
              </div>
            </div>
          </div>
        )}

        {/* DESKTOP ARCADE ABILITY DOCK */}
        {!touchMode && playerDef && playerActive && (
          <>
            <div className="flex flex-wrap items-center justify-center gap-1.5 rounded border border-slate-700/80 bg-[#090d14]/92 px-3 py-1.5 shadow-xl">
              {playerDef.abilities.map((ab) => {
                const cdMs = snapshot.playerActiveCooldowns[ab.id] ?? 0;
                const cost = Math.round(ab.energyCost * playerActive.energyCostMultiplier);
                const enoughEn = playerActive.currentEnergy >= cost;
                const ready = cdMs <= 0 && enoughEn;
                const keyLbl = slotKeyMap[ab.slot] ?? ab.slot;
                const isUlt = ab.slot === 'ultimate';

                return (
                  <div
                    key={ab.id}
                    className={`flex items-center gap-2 rounded border px-2.5 py-1 text-xs ${
                      ready
                        ? isUlt
                          ? 'border-amber-400/75 bg-[#231b0b] text-amber-100'
                          : 'border-emerald-500/45 bg-[#121a22] text-slate-100'
                        : 'border-slate-800 bg-[#0b0e14] text-slate-500'
                    }`}
                  >
                    <span
                      className={`font-mono-tabular rounded px-1.5 py-0.5 text-[10px] font-bold ${
                        ready
                          ? isUlt
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-emerald-500 text-slate-950'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {keyLbl}
                    </span>
                    <span className="font-semibold whitespace-nowrap">{ab.name}</span>
                    {cdMs > 0 ? (
                      <span className="font-mono-tabular text-[10px] font-bold text-amber-400">
                        {(cdMs / 1000).toFixed(1)}s
                      </span>
                    ) : cost > 0 ? (
                      <span className="font-mono-tabular text-[10px] text-slate-400">
                        {cost}
                      </span>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div className="text-[11px] font-medium text-slate-400">
              {formatKeyCodeLabel(bindings.moveLeft)}/{formatKeyCodeLabel(bindings.moveRight)} Move ·{' '}
              {formatKeyCodeLabel(bindings.jump)} Jump · {formatKeyCodeLabel(bindings.crouch)} Crouch ·{' '}
              {formatKeyCodeLabel(bindings.block)} Block
              {!snapshot.versus?.enabled && (
                <>
                  {' '}· {formatKeyCodeLabel(bindings.prevTeammate)}/
                  {formatKeyCodeLabel(bindings.nextTeammate)} Switch
                </>
              )}{' '}
              · Esc Pause
            </div>
          </>
        )}
      </div>
    </div>
  );
};
