import React from 'react';
import { ArrowLeft, CheckCircle2, Lock, Play, Swords } from 'lucide-react';
import { CHAPTERS } from '../data/chapters';
import { getFighterDef } from '../data/characters';
import { MISSIONS } from '../data/missions';
import { MissionDefinition, SaveData } from '../game/types';
import { isMissionUnlocked } from '../persistence/SaveManager';
import { FighterPortrait } from './FighterPortrait';

interface StoryMapProps {
  save: SaveData;
  onSelectMission: (mission: MissionDefinition) => void;
  onBack: () => void;
}

export const StoryMap: React.FC<StoryMapProps> = ({
  save,
  onSelectMission,
  onBack,
}) => {
  const clearPct = Math.round((save.completedMissionIds.length / MISSIONS.length) * 100);

  return (
    <div className="arcade-bg arcade-grid-overlay min-h-full px-4 py-6 text-slate-100 sm:px-8 md:py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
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
              Arcade Story Campaign
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Clear chapters in sequence to recruit Scarlet Witch, Doctor Strange, and Hulk for the
              Final War.
            </p>
          </div>
          <div className="arcade-chamfer-sm border border-emerald-500/40 bg-[#0d141d] px-4 py-2 text-right">
            <div className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
              Campaign Progress
            </div>
            <div className="mt-1 flex items-center gap-2.5">
              <div className="h-2 w-24 -skew-x-12 overflow-hidden bg-slate-900">
                <div className="h-full bg-emerald-400" style={{ width: `${clearPct}%` }} />
              </div>
              <span className="font-mono-tabular text-lg font-bold text-emerald-400">
                {save.completedMissionIds.length}/{MISSIONS.length}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {CHAPTERS.map((chapter) => {
            const chapterMissions = MISSIONS.filter((m) => m.chapterId === chapter.id);
            const allCompleted = chapterMissions.every((m) =>
              save.completedMissionIds.includes(m.id)
            );
            const anyUnlocked = chapterMissions.some((m) => isMissionUnlocked(m.id, save));
            const statusLabel = allCompleted
              ? 'Completed'
              : anyUnlocked
              ? 'Active'
              : 'Locked';

            return (
              <section
                key={chapter.id}
                className={`arcade-chamfer arcade-panel border p-5 transition-colors sm:p-6 ${
                  anyUnlocked
                    ? 'border-slate-700/90'
                    : 'border-slate-800/70 opacity-75'
                }`}
              >
                <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-wider uppercase">
                      <span className="text-emerald-400">Chapter {chapter.number}</span>
                      <span className="text-slate-600">/</span>
                      <span className="text-slate-300">{chapter.subtitle}</span>
                      <span className="text-slate-600">/</span>
                      <span
                        className={`inline-flex items-center gap-1 ${
                          allCompleted
                            ? 'text-emerald-400'
                            : anyUnlocked
                            ? 'text-amber-400'
                            : 'text-slate-500'
                        }`}
                      >
                        {allCompleted ? (
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        ) : !anyUnlocked ? (
                          <Lock className="h-3.5 w-3.5" />
                        ) : null}
                        {statusLabel}
                      </span>
                    </div>
                    <h2 className="font-display mt-1 text-2xl font-bold tracking-wide text-white uppercase">
                      {chapter.title}
                    </h2>
                    <p className="mt-1 max-w-2xl text-sm text-slate-300">{chapter.summary}</p>
                  </div>

                  {chapter.recruitReward && (
                    <div className="flex items-center gap-3 rounded border border-amber-500/40 bg-[#17130a] px-3.5 py-2">
                      <FighterPortrait fighterId={chapter.recruitReward} size={36} active />
                      <div>
                        <div className="text-[10px] font-bold tracking-wider text-amber-300 uppercase">
                          Recruit Reward
                        </div>
                        <div className="font-display text-base font-bold text-white uppercase">
                          {getFighterDef(chapter.recruitReward).displayName}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {chapterMissions.map((mission) => {
                    const unlocked = isMissionUnlocked(mission.id, save);
                    const completed = save.completedMissionIds.includes(mission.id);
                    const totalXp = mission.rewardXp + (mission.bonusBossXp ?? 0);

                    return (
                      <div
                        key={mission.id}
                        className={`flex flex-col justify-between rounded border p-4 ${
                          unlocked
                            ? 'border-slate-700 bg-[#0d121a]'
                            : 'border-slate-800/80 bg-[#090c11]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs font-bold tracking-wider uppercase">
                            <span className={mission.isBossMission ? 'text-rose-400' : 'text-slate-400'}>
                              Stage {chapter.number}.{mission.orderInChapter}
                              {mission.isBossMission ? ' · Boss' : ''}
                            </span>
                            <span className="font-mono-tabular text-amber-400">
                              +{totalXp} XP
                            </span>
                          </div>
                          <h3 className="font-display mt-1 text-xl font-bold tracking-wide text-white uppercase">
                            {mission.title}
                          </h3>
                          <p className="mt-1.5 text-sm text-slate-300">{mission.description}</p>

                          <div className="mt-4 flex flex-wrap items-center gap-5 text-xs text-slate-400">
                            <div>
                              <span className="mb-1 block text-[10px] font-bold tracking-wider text-emerald-400 uppercase">
                                Your Team
                              </span>
                              <div className="flex items-center gap-1.5">
                                {mission.playerRoster.map((fid) => (
                                  <FighterPortrait key={fid} fighterId={fid} size={30} />
                                ))}
                              </div>
                            </div>
                            <div>
                              <span className="mb-1 block text-[10px] font-bold tracking-wider text-rose-400 uppercase">
                                Opponents
                              </span>
                              <div className="flex items-center gap-1.5">
                                {mission.enemyRoster.map((fid) => (
                                  <FighterPortrait key={fid} fighterId={fid} size={30} />
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-800 pt-3">
                          <span className="text-xs font-semibold text-slate-400">
                            {completed
                              ? 'Cleared'
                              : unlocked
                              ? 'Ready to fight'
                              : 'Locked'}
                          </span>
                          <button
                            type="button"
                            disabled={!unlocked}
                            onClick={() => onSelectMission(mission)}
                            className={`arcade-chamfer-sm inline-flex min-h-[44px] items-center gap-1.5 px-5 py-2 font-display text-sm font-bold tracking-wider uppercase transition-colors whitespace-nowrap ${
                              unlocked
                                ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                                : 'cursor-not-allowed bg-slate-800 text-slate-500'
                            }`}
                          >
                            {mission.isBossMission ? (
                              <Swords className="h-4 w-4" />
                            ) : (
                              <Play className="h-4 w-4 fill-current" />
                            )}
                            {completed ? 'Replay' : 'Fight'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};
