import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Lock, Swords } from 'lucide-react';
import { FIGHTERS, PLAYABLE_HERO_IDS } from '../data/characters';
import { FighterId, SaveData } from '../game/types';
import { computeFighterStatsWithProgression } from '../progression/UpgradeSystem';
import { AntManModelViewer } from './AntManModelViewer';
import { CapModelViewer } from './CapModelViewer';
import { CyclopsModelViewer } from './CyclopsModelViewer';
import { DoomModelViewer } from './DoomModelViewer';
import { FighterPortrait } from './FighterPortrait';
import { GamblerModelViewer } from './GamblerModelViewer';
import { HulkModelViewer } from './HulkModelViewer';
import { InvisibleWomanModelViewer } from './InvisibleWomanModelViewer';
import { MagnetoModelViewer } from './MagnetoModelViewer';
import { ReedModelViewer } from './ReedModelViewer';
import { SentryModelViewer } from './SentryModelViewer';
import { ShangChiModelViewer } from './ShangChiModelViewer';
import { StrangeModelViewer } from './StrangeModelViewer';
import { ThorModelViewer } from './ThorModelViewer';
import { WandaModelViewer } from './WandaModelViewer';
import { YelenaModelViewer } from './YelenaModelViewer';

interface CharacterRosterProps {
  save: SaveData;
  onStartSparring: (heroId: FighterId) => void;
  onBack: () => void;
}

const OPPOSING_GALLERY_IDS: FighterId[] = [
  'ant-man',
  'shang-chi',
  'gambler',
  'thor',
  'captain-america',
  'yelena',
  'sentry',
  'reed-richards',
  'invisible-woman',
  'cyclops',
  'magneto',
];

export const CharacterRoster: React.FC<CharacterRosterProps> = ({
  save,
  onStartSparring,
  onBack,
}) => {
  const [selectedId, setSelectedId] = useState<FighterId>('doctor-doom');
  const [tab, setTab] = useState<'heroes' | 'opponents'>('heroes');

  const listIds = tab === 'heroes' ? PLAYABLE_HERO_IDS : OPPOSING_GALLERY_IDS;
  const activeId = listIds.includes(selectedId) ? selectedId : listIds[0];
  const def = FIGHTERS[activeId];
  const isPlayable = def.playable;
  const isRecruited = isPlayable && save.recruitedFighters.includes(def.id);
  const prog = save.progression[def.id];
  const stats = computeFighterStatsWithProgression(def, isPlayable ? prog : undefined);

  const hpPct = Math.min(100, Math.round((stats.maxHealth / 1500) * 100));
  const atkPct = Math.min(100, Math.round((stats.damageMultiplier / 1.5) * 100));
  const spdPct = Math.min(100, Math.round((def.moveSpeed / 400) * 100));
  const defPct = Math.min(100, Math.round((stats.defenseMultiplier / 1.4) * 100));

  return (
    <div className="arcade-bg arcade-grid-overlay min-h-full px-4 py-6 text-slate-100 sm:px-8 md:py-8">
      <div className="mx-auto max-w-6xl">
        {/* Arcade Roster Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <button
              type="button"
              onClick={onBack}
              className="mb-1.5 inline-flex min-h-[44px] items-center gap-2 pr-3 text-sm font-semibold text-slate-300 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Main Menu
            </button>
            <h1 className="font-display text-3xl font-bold tracking-wider text-white uppercase md:text-4xl">
              Fighter Roster & Command List
            </h1>
          </div>

          <div className="flex items-center gap-1.5 rounded border border-slate-700 bg-[#0d121a] p-1">
            <button
              type="button"
              onClick={() => {
                setTab('heroes');
                setSelectedId('doctor-doom');
              }}
              className={`min-h-[44px] rounded px-4 py-2 font-display text-xs font-bold tracking-wider uppercase transition-colors whitespace-nowrap ${
                tab === 'heroes'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Coalition ({save.recruitedFighters.length}/4)
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('opponents');
                setSelectedId('thor');
              }}
              className={`min-h-[44px] rounded px-4 py-2 font-display text-xs font-bold tracking-wider uppercase transition-colors whitespace-nowrap ${
                tab === 'opponents'
                  ? 'bg-rose-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Opponents ({OPPOSING_GALLERY_IDS.length})
            </button>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Fighter Selection Rail (Horizontal on mobile, stacked cabinet cards on desktop) */}
          <div className="flex gap-2.5 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0">
            {listIds.map((fid) => {
              const f = FIGHTERS[fid];
              const unlocked = !f.playable || save.recruitedFighters.includes(fid);
              const selected = fid === activeId;
              return (
                <button
                  key={fid}
                  type="button"
                  onClick={() => setSelectedId(fid)}
                  className={`arcade-chamfer-sm flex min-h-[60px] min-w-[200px] shrink-0 items-center gap-3 border p-3 text-left transition-colors lg:min-w-0 lg:w-full ${
                    selected
                      ? 'border-emerald-400 bg-[#15212a] shadow-[0_0_16px_rgba(16,185,129,0.2)]'
                      : 'border-slate-800 bg-[#0d121a] hover:border-slate-600'
                  }`}
                >
                  <FighterPortrait fighterId={fid} size={44} active={selected} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate font-display text-base font-bold tracking-wide text-white uppercase">
                        {f.displayName}
                      </span>
                      {f.playable &&
                        (unlocked ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                        ) : (
                          <Lock className="h-4 w-4 shrink-0 text-slate-500" />
                        ))}
                    </div>
                    <div className="mt-0.5 truncate text-[11px] font-medium text-slate-400 capitalize">
                      {f.title} · {f.role}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Fighter Showcase & Move List Panel */}
          <div className="arcade-chamfer arcade-panel border border-slate-700/90 p-5 sm:p-6 lg:col-span-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div className="flex items-center gap-4">
                <FighterPortrait fighterId={def.id} size={70} active />
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                    <span>{def.title}</span>
                    <span className="text-slate-600">/</span>
                    <span>{def.role}</span>
                    <span className="text-slate-600">/</span>
                    <span className="text-amber-300">
                      {isPlayable
                        ? isRecruited
                          ? `Lv.${prog?.level ?? 1}`
                          : 'Locked'
                        : def.faction.replace('-', ' ')}
                    </span>
                  </div>
                  <h2 className="font-display mt-1 text-3xl font-bold tracking-wide text-white uppercase">
                    {def.displayName}
                  </h2>
                </div>
              </div>

              {isPlayable && (
                <button
                  type="button"
                  disabled={!isRecruited}
                  onClick={() => onStartSparring(def.id)}
                  className={`arcade-chamfer-sm inline-flex min-h-[46px] items-center gap-2 px-5 py-2.5 font-display text-sm font-bold tracking-wider uppercase transition-colors whitespace-nowrap ${
                    isRecruited
                      ? 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.28)]'
                      : 'cursor-not-allowed bg-slate-800 text-slate-500'
                  }`}
                >
                  <Swords className="h-4 w-4" />
                  {isRecruited ? 'Practice Sparring' : 'Unlock in Story'}
                </button>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">{def.lore}</p>

            {/* Live Animation Studio */}
            {def.id === 'doctor-doom' && <DoomModelViewer />}
            {def.id === 'wanda' && <WandaModelViewer />}
            {def.id === 'doctor-strange' && <StrangeModelViewer />}
            {def.id === 'ant-man' && <AntManModelViewer />}
            {def.id === 'thor' && <ThorModelViewer />}
            {def.id === 'shang-chi' && <ShangChiModelViewer />}
            {def.id === 'yelena' && <YelenaModelViewer />}
            {def.id === 'hulk' && <HulkModelViewer />}
            {def.id === 'captain-america' && <CapModelViewer />}
            {def.id === 'sentry' && <SentryModelViewer />}
            {def.id === 'reed-richards' && <ReedModelViewer />}
            {def.id === 'invisible-woman' && <InvisibleWomanModelViewer />}
            {def.id === 'cyclops' && <CyclopsModelViewer />}
            {def.id === 'gambler' && <GamblerModelViewer />}
            {def.id === 'magneto' && <MagnetoModelViewer />}

            {/* Visual Arcade Combat Attribute Gauges */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded border border-slate-800 bg-[#090d14] p-3">
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 uppercase">
                  <span>Health</span>
                  <span className="font-mono-tabular font-bold text-emerald-400">
                    {stats.maxHealth}
                  </span>
                </div>
                <div className="mt-2 h-2 -skew-x-12 overflow-hidden bg-slate-900">
                  <div className="h-full bg-emerald-400" style={{ width: `${hpPct}%` }} />
                </div>
              </div>

              <div className="rounded border border-slate-800 bg-[#090d14] p-3">
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 uppercase">
                  <span>Power</span>
                  <span className="font-mono-tabular font-bold text-white">
                    {Math.round(stats.damageMultiplier * 100)}%
                  </span>
                </div>
                <div className="mt-2 h-2 -skew-x-12 overflow-hidden bg-slate-900">
                  <div className="h-full bg-rose-400" style={{ width: `${atkPct}%` }} />
                </div>
              </div>

              <div className="rounded border border-slate-800 bg-[#090d14] p-3">
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 uppercase">
                  <span>Speed</span>
                  <span className="font-mono-tabular font-bold text-sky-300">
                    {def.moveSpeed}
                  </span>
                </div>
                <div className="mt-2 h-2 -skew-x-12 overflow-hidden bg-slate-900">
                  <div className="h-full bg-sky-400" style={{ width: `${spdPct}%` }} />
                </div>
              </div>

              <div className="rounded border border-slate-800 bg-[#090d14] p-3">
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 uppercase">
                  <span>Armor</span>
                  <span className="font-mono-tabular font-bold text-amber-400">
                    {Math.round(stats.defenseMultiplier * 100)}%
                  </span>
                </div>
                <div className="mt-2 h-2 -skew-x-12 overflow-hidden bg-slate-900">
                  <div className="h-full bg-amber-400" style={{ width: `${defPct}%` }} />
                </div>
              </div>
            </div>

            {/* Command List / Signature Moveset */}
            <h3 className="font-display mt-7 mb-3 text-lg font-bold tracking-wider text-white uppercase">
              Command List & Abilities
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {def.abilities.map((ab) => {
                const isUlt = ab.slot === 'ultimate';
                return (
                  <div
                    key={ab.id}
                    className={`rounded border p-3.5 ${
                      isUlt
                        ? 'border-amber-500/50 bg-[#1a1509]'
                        : 'border-slate-800 bg-[#090d14]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-base font-bold tracking-wide text-white uppercase">
                        {ab.name}
                      </span>
                      <span
                        className={`font-mono-tabular rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                          isUlt
                            ? 'bg-amber-400 text-slate-950'
                            : 'bg-slate-800 text-emerald-300'
                        }`}
                      >
                        {ab.slot} · {ab.energyCost > 0 ? `${ab.energyCost} EP` : '0 EP'}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {ab.description || `${ab.type} strike (${ab.damage} base power).`}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
