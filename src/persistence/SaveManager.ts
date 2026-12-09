import { PLAYABLE_HERO_IDS } from '../data/characters';
import { CHAPTERS } from '../data/chapters';
import { MISSIONS } from '../data/missions';
import {
  CharacterProgression,
  ControlBindings,
  FighterId,
  GameSettings,
  SaveData,
} from '../game/types';
import { createInitialProgression } from '../progression/ExperienceSystem';

export const SAVE_STORAGE_KEY = 'doomsday_rise_of_doom_save_v1';
export const CURRENT_SAVE_VERSION = 1;

export const DEFAULT_BINDINGS: ControlBindings = {
  moveLeft: 'KeyA',
  moveRight: 'KeyD',
  jump: 'KeyW',
  crouch: 'KeyS',
  lightAttack: 'KeyJ',
  heavyAttack: 'KeyK',
  special1: 'KeyL',
  special2: 'KeyU',
  special3: 'KeyO',
  ultimate: 'KeyI',
  block: 'ShiftLeft',
  prevTeammate: 'KeyQ',
  nextTeammate: 'KeyE',
  pause: 'Escape',
};

export const DEFAULT_SETTINGS: GameSettings = {
  masterVolume: 0.75,
  musicVolume: 0.55,
  sfxVolume: 0.85,
  muted: false,
  screenShake: true,
  reducedVfx: false,
  difficulty: 'normal',
  bindings: { ...DEFAULT_BINDINGS },
};

export function createDefaultSaveData(existingSettings?: GameSettings): SaveData {
  const progression: Record<string, CharacterProgression> = {};
  for (const heroId of PLAYABLE_HERO_IDS) {
    progression[heroId] = createInitialProgression(heroId);
  }

  return {
    version: CURRENT_SAVE_VERSION,
    completedMissionIds: [],
    unlockedChapterIds: ['chapter-01'],
    recruitedFighters: ['doctor-doom'],
    progression,
    settings: existingSettings
      ? { ...existingSettings, bindings: { ...existingSettings.bindings } }
      : { ...DEFAULT_SETTINGS, bindings: { ...DEFAULT_BINDINGS } },
    lastMissionId: 'ch1-m1',
    totalVictories: 0,
    campaignCompleted: false,
  };
}

function isObject(val: unknown): val is Record<string, unknown> {
  return typeof val === 'object' && val !== null && !Array.isArray(val);
}

export function validateAndMigrateSave(raw: unknown): SaveData {
  const fallback = createDefaultSaveData();
  if (!isObject(raw)) return fallback;

  const validMissionIds = new Set(MISSIONS.map((m) => m.id));
  const validChapterIds = new Set(CHAPTERS.map((c) => c.id));
  const validHeroIds = new Set<string>(PLAYABLE_HERO_IDS);

  const completedMissionIds = Array.isArray(raw.completedMissionIds)
    ? raw.completedMissionIds.filter((id): id is string => typeof id === 'string' && validMissionIds.has(id))
    : [];

  const unlockedChapterIdsSet = new Set<string>(['chapter-01']);
  if (Array.isArray(raw.unlockedChapterIds)) {
    for (const id of raw.unlockedChapterIds) {
      if (typeof id === 'string' && validChapterIds.has(id)) {
        unlockedChapterIdsSet.add(id);
      }
    }
  }

  const recruitedSet = new Set<FighterId>(['doctor-doom']);
  if (Array.isArray(raw.recruitedFighters)) {
    for (const id of raw.recruitedFighters) {
      if (typeof id === 'string' && validHeroIds.has(id)) {
        recruitedSet.add(id as FighterId);
      }
    }
  }

  const progression: Record<string, CharacterProgression> = {};
  for (const heroId of PLAYABLE_HERO_IDS) {
    const rawProg = isObject(raw.progression) ? raw.progression[heroId] : undefined;
    if (isObject(rawProg)) {
      progression[heroId] = {
        fighterId: heroId,
        level: typeof rawProg.level === 'number' && Number.isFinite(rawProg.level) ? Math.max(1, Math.min(20, Math.floor(rawProg.level))) : 1,
        xp: typeof rawProg.xp === 'number' && Number.isFinite(rawProg.xp) ? Math.max(0, Math.floor(rawProg.xp)) : 0,
        upgradePoints: typeof rawProg.upgradePoints === 'number' && Number.isFinite(rawProg.upgradePoints) ? Math.max(0, Math.floor(rawProg.upgradePoints)) : 0,
        powerLevel: typeof rawProg.powerLevel === 'number' && Number.isFinite(rawProg.powerLevel) ? Math.max(0, Math.min(5, Math.floor(rawProg.powerLevel))) : 0,
        defenseLevel: typeof rawProg.defenseLevel === 'number' && Number.isFinite(rawProg.defenseLevel) ? Math.max(0, Math.min(5, Math.floor(rawProg.defenseLevel))) : 0,
        specialLevel: typeof rawProg.specialLevel === 'number' && Number.isFinite(rawProg.specialLevel) ? Math.max(0, Math.min(5, Math.floor(rawProg.specialLevel))) : 0,
      };
    } else {
      progression[heroId] = createInitialProgression(heroId);
    }
  }

  const rawSettings = isObject(raw.settings) ? raw.settings : {};
  const rawBindings = isObject(rawSettings.bindings) ? rawSettings.bindings : {};
  const bindings: ControlBindings = { ...DEFAULT_BINDINGS };
  (Object.keys(DEFAULT_BINDINGS) as (keyof ControlBindings)[]).forEach((k) => {
    if (typeof rawBindings[k] === 'string' && (rawBindings[k] as string).length > 0) {
      bindings[k] = rawBindings[k] as string;
    }
  });

  const difficulty =
    rawSettings.difficulty === 'easy' || rawSettings.difficulty === 'normal' || rawSettings.difficulty === 'hard'
      ? rawSettings.difficulty
      : 'normal';

  const settings: GameSettings = {
    masterVolume: typeof rawSettings.masterVolume === 'number' ? Math.max(0, Math.min(1, rawSettings.masterVolume)) : DEFAULT_SETTINGS.masterVolume,
    musicVolume: typeof rawSettings.musicVolume === 'number' ? Math.max(0, Math.min(1, rawSettings.musicVolume)) : DEFAULT_SETTINGS.musicVolume,
    sfxVolume: typeof rawSettings.sfxVolume === 'number' ? Math.max(0, Math.min(1, rawSettings.sfxVolume)) : DEFAULT_SETTINGS.sfxVolume,
    muted: typeof rawSettings.muted === 'boolean' ? rawSettings.muted : false,
    screenShake: typeof rawSettings.screenShake === 'boolean' ? rawSettings.screenShake : true,
    reducedVfx: typeof rawSettings.reducedVfx === 'boolean' ? rawSettings.reducedVfx : false,
    difficulty,
    bindings,
  };

  const lastMissionId =
    typeof raw.lastMissionId === 'string' && validMissionIds.has(raw.lastMissionId)
      ? raw.lastMissionId
      : 'ch1-m1';

  return {
    version: CURRENT_SAVE_VERSION,
    completedMissionIds,
    unlockedChapterIds: Array.from(unlockedChapterIdsSet),
    recruitedFighters: Array.from(recruitedSet),
    progression,
    settings,
    lastMissionId,
    totalVictories: typeof raw.totalVictories === 'number' && Number.isFinite(raw.totalVictories) ? Math.max(0, Math.floor(raw.totalVictories)) : 0,
    campaignCompleted: typeof raw.campaignCompleted === 'boolean' ? raw.campaignCompleted : false,
  };
}

export function loadSaveData(): { save: SaveData; hasExistingSave: boolean; recoveredFromError: boolean } {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { save: createDefaultSaveData(), hasExistingSave: false, recoveredFromError: false };
    }
    const rawStr = window.localStorage.getItem(SAVE_STORAGE_KEY);
    if (!rawStr) {
      return { save: createDefaultSaveData(), hasExistingSave: false, recoveredFromError: false };
    }
    const parsed: unknown = JSON.parse(rawStr);
    const validated = validateAndMigrateSave(parsed);
    return { save: validated, hasExistingSave: true, recoveredFromError: false };
  } catch {
    return { save: createDefaultSaveData(), hasExistingSave: false, recoveredFromError: true };
  }
}

export function persistSaveData(save: SaveData): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false;
    }
    window.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(save));
    return true;
  } catch {
    return false;
  }
}

export function isMissionUnlocked(missionId: string, save: SaveData): boolean {
  const mission = MISSIONS.find((m) => m.id === missionId);
  if (!mission) return false;
  return mission.prerequisites.every((prereq) => save.completedMissionIds.includes(prereq));
}

export function getNextRecommendedMissionId(save: SaveData): string {
  for (const mission of MISSIONS) {
    if (!save.completedMissionIds.includes(mission.id) && isMissionUnlocked(mission.id, save)) {
      return mission.id;
    }
  }
  return save.lastMissionId && isMissionUnlocked(save.lastMissionId, save)
    ? save.lastMissionId
    : MISSIONS[MISSIONS.length - 1].id;
}

export function applyMissionVictoryToSave(
  save: SaveData,
  missionId: string
): SaveData {
  const mission = MISSIONS.find((m) => m.id === missionId);
  if (!mission) return save;

  const completedSet = new Set(save.completedMissionIds);
  completedSet.add(missionId);

  const recruitedSet = new Set<FighterId>(save.recruitedFighters);
  if (mission.unlocks) {
    for (const hero of mission.unlocks) {
      recruitedSet.add(hero);
    }
  }

  const unlockedChapters = new Set(save.unlockedChapterIds);
  for (const candidate of MISSIONS) {
    const unlocked = candidate.prerequisites.every((p) => completedSet.has(p));
    if (unlocked) {
      unlockedChapters.add(candidate.chapterId);
    }
  }

  const nextSave: SaveData = {
    ...save,
    completedMissionIds: Array.from(completedSet),
    unlockedChapterIds: Array.from(unlockedChapters),
    recruitedFighters: Array.from(recruitedSet),
    totalVictories: save.totalVictories + 1,
    campaignCompleted: save.campaignCompleted || Boolean(mission.isFinalWar),
  };

  nextSave.lastMissionId = getNextRecommendedMissionId(nextSave);
  return nextSave;
}
