import { useCallback, useEffect, useRef, useState } from 'react';
import { AudioManager } from './audio/AudioManager';
import { BattleHUD } from './components/BattleHUD';
import { CharacterRoster } from './components/CharacterRoster';
import { CreditsModal } from './components/CreditsModal';
import { DialogueOverlay } from './components/DialogueOverlay';
import { EndingScreen } from './components/EndingScreen';
import { MainMenu } from './components/MainMenu';
import { OutcomeModal } from './components/OutcomeModal';
import { PauseMenu } from './components/PauseMenu';
import { SettingsMenu } from './components/SettingsMenu';
import { StoryMap } from './components/StoryMap';
import { UpgradeMenu } from './components/UpgradeMenu';
import { VersusSetup } from './components/VersusSetup';
import { ALL_FIGHTER_IDS, FIGHTERS, getFighterDef } from './data/characters';
import { getMissionById, MISSIONS } from './data/missions';
import { GameEngine } from './game/GameEngine';
import { InputManager } from './game/InputManager';
import {
  AppScreen,
  ArenaTheme,
  BattleSnapshot,
  FighterId,
  GameSettings,
  MissionDefinition,
  SaveData,
} from './game/types';
import { pickComputerFighter } from './game/VersusRules';
import {
  applyMissionVictoryToSave,
  createDefaultSaveData,
  getNextRecommendedMissionId,
  loadSaveData,
  persistSaveData,
} from './persistence/SaveManager';
import { awardXpToCharacter, XpAwardResult } from './progression/ExperienceSystem';
import { purchaseUpgrade, UpgradeCategory } from './progression/UpgradeSystem';

interface BattleOutcomeState {
  outcome: 'victory' | 'defeat';
  snapshot: BattleSnapshot;
  xpEarned: number;
  xpResults: XpAwardResult[];
  unlockedHeroes: FighterId[];
}

export default function App() {
  const [{ save: initialSave, hasExistingSave }] = useState(() => loadSaveData());
  const [save, setSave] = useState<SaveData>(initialSave);
  const [hasProgress, setHasProgress] = useState<boolean>(
    hasExistingSave &&
      (initialSave.completedMissionIds.length > 0 || initialSave.totalVictories > 0)
  );
  const [screen, setScreen] = useState<AppScreen>('title');
  const [settingsReturnScreen, setSettingsReturnScreen] = useState<AppScreen>('title');
  const [activeMission, setActiveMission] = useState<MissionDefinition>(MISSIONS[0]);
  const [isSparring, setIsSparring] = useState(false);
  const [isVersus, setIsVersus] = useState(false);
  const [versusPlayerId, setVersusPlayerId] = useState<FighterId>('doctor-doom');
  const [versusEnemyId, setVersusEnemyId] = useState<FighterId>(() =>
    pickComputerFighter(ALL_FIGHTER_IDS, 'doctor-doom')
  );
  const [versusArena, setVersusArena] = useState<ArenaTheme>('battleworld');
  const [battleSnapshot, setBattleSnapshot] = useState<BattleSnapshot | null>(null);
  const [battleOutcome, setBattleOutcome] = useState<BattleOutcomeState | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<GameEngine | null>(null);
  const inputRef = useRef<InputManager | null>(null);
  const audioRef = useRef<AudioManager | null>(null);

  // Refs to latest callbacks for the persistent 60Hz engine instance
  const saveRef = useRef(save);
  saveRef.current = save;
  const activeMissionRef = useRef(activeMission);
  activeMissionRef.current = activeMission;
  const isSparringRef = useRef(isSparring);
  isSparringRef.current = isSparring;
  const isVersusRef = useRef(isVersus);
  isVersusRef.current = isVersus;
  const screenRef = useRef(screen);
  screenRef.current = screen;

  // Sync document.body.dataset.state for automation & state machine clarity
  useEffect(() => {
    if (screen === 'title') {
      document.body.dataset.state = 'title';
    } else if (screen === 'battle') {
      if (battleOutcome) document.body.dataset.state = 'gameover';
      else if (battleSnapshot?.status === 'paused') document.body.dataset.state = 'paused';
      else document.body.dataset.state = 'playing';
    } else if (screen === 'ending') {
      document.body.dataset.state = 'gameover';
    } else {
      document.body.dataset.state = screen;
    }
  }, [screen, battleOutcome, battleSnapshot?.status]);

  const updateAndSave = useCallback((updater: (prev: SaveData) => SaveData) => {
    setSave((prev) => {
      const next = updater(prev);
      persistSaveData(next);
      return next;
    });
  }, []);

  const launchBattle = useCallback(
    (mission: MissionDefinition, sparringMode = false, versusMode = false) => {
      audioRef.current?.unlock();
      setIsSparring(sparringMode);
      setIsVersus(versusMode);
      setActiveMission(mission);
      setBattleOutcome(null);
      setScreen('battle');
      // Blur focused DOM controls so keyboard goes straight to arena
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
      engineRef.current?.startBattle(
        mission,
        versusMode ? {} : saveRef.current.progression,
        versusMode ? { versusMode: { winsRequired: 3, maxRounds: 5 } } : undefined
      );
    },
    []
  );

  // Mount GameEngine once and keep Canvas decoupled from React re-renders
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = mountRef.current;
    if (!canvas || !container) return;

    const input = new InputManager(saveRef.current.settings.bindings);
    const audio = new AudioManager(saveRef.current.settings);
    inputRef.current = input;
    audioRef.current = audio;

    const engine = new GameEngine(canvas, input, audio, saveRef.current.settings, {
      onSnapshot: (snap) => {
        setBattleSnapshot(snap);
      },
      onBattleComplete: ({ outcome, snapshot }) => {
        const mission = activeMissionRef.current;
        const sparring = isSparringRef.current;
        const versus = isVersusRef.current;

        if (outcome === 'defeat' || sparring || versus) {
          setBattleOutcome({
            outcome,
            snapshot,
            xpEarned: 0,
            xpResults: [],
            unlockedHeroes: [],
          });
          return;
        }

        // Apply XP & Campaign unlocks on Victory (never on Defeat)
        const xpEarned = mission.rewardXp + (mission.bonusBossXp ?? 0);
        const currentSave = saveRef.current;
        const previouslyRecruited = new Set(currentSave.recruitedFighters);

        let nextSave = applyMissionVictoryToSave(currentSave, mission.id);
        const newlyUnlocked = nextSave.recruitedFighters.filter(
          (id) => !previouslyRecruited.has(id)
        );

        const nextProg = { ...nextSave.progression };
        const xpResults: XpAwardResult[] = [];
        for (const heroId of mission.playerRoster) {
          const existing = nextProg[heroId];
          if (existing) {
            const res = awardXpToCharacter(existing, xpEarned);
            nextProg[heroId] = res.updated;
            xpResults.push(res);
          }
        }
        nextSave = { ...nextSave, progression: nextProg };
        persistSaveData(nextSave);
        setSave(nextSave);
        setHasProgress(true);

        setBattleOutcome({
          outcome: 'victory',
          snapshot,
          xpEarned,
          xpResults,
          unlockedHeroes: newlyUnlocked,
        });
      },
    });
    engineRef.current = engine;

    const detachInput = input.attach();
    input.setCallbacks({
      onAnyInteraction: () => audio.unlock(),
      onPause: () => {
        if (screenRef.current === 'battle') {
          setBattleSnapshot((prev) => {
            if (!prev || prev.status === 'victory' || prev.status === 'defeat') return prev;
            const nextPaused = prev.status !== 'paused';
            engine.setPaused(nextPaused);
            return prev;
          });
        }
      },
    });

    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      engine.resize(rect.width, rect.height);
    };
    handleResize();

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);
    window.addEventListener('resize', handleResize);

    engine.enterShowcaseMode();

    // Support ?autostart=1 to jump straight into active combat or 1v1 Versus for fast verification
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      if (params.get('mode') === 'versus') {
        const p1 = (params.get('p1') as FighterId) || 'doctor-doom';
        const p2 = (params.get('p2') as FighterId) || 'thor';
        const stage = (params.get('arena') as ArenaTheme) || 'battleworld';
        const versusMission: MissionDefinition = {
          id: 'versus-1v1',
          chapterId: 'chapter-01',
          orderInChapter: 1,
          title: `1v1 Versus · ${getFighterDef(p1).displayName} vs ${getFighterDef(p2).displayName}`,
          description: 'Best of 5 Rounds · First to 3 Wins',
          arenaTheme: stage,
          playerRoster: [p1],
          enemyRoster: [p2],
          isBossMission: false,
          rewardXp: 0,
          prerequisites: [],
          introDialogue: [],
          victoryDialogue: [],
        };
        setVersusPlayerId(p1);
        setVersusEnemyId(p2);
        setVersusArena(stage);
        setActiveMission(versusMission);
        setIsSparring(false);
        setIsVersus(true);
        setBattleOutcome(null);
        setScreen('battle');
        engine.startBattle(versusMission, {}, { versusMode: { winsRequired: 3, maxRounds: 5 } });
      } else {
        const targetId = params.get('mission') ?? getNextRecommendedMissionId(saveRef.current);
        const targetMission = getMissionById(targetId) ?? MISSIONS[0];
        setActiveMission(targetMission);
        setIsSparring(false);
        setIsVersus(false);
        setBattleOutcome(null);
        setScreen('battle');
        engine.startBattle(targetMission, saveRef.current.progression);
      }
    }

    return () => {
      detachInput();
      ro.disconnect();
      window.removeEventListener('resize', handleResize);
      engine.stopLoop();
    };
  }, []);

  // Keep engine & audio synced with settings updates
  useEffect(() => {
    inputRef.current?.setBindings(save.settings.bindings);
    audioRef.current?.updateSettings(save.settings);
    engineRef.current?.updateSettings(save.settings);
  }, [save.settings]);

  // Title Screen Enter/Space handshake & Battle Arrival Skip
  useEffect(() => {
    if (screen !== 'title' && screen !== 'battle') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Enter' || e.code === 'Space') {
        if (document.querySelector('[role="dialog"]')) return;
        if (screen === 'title') {
          e.preventDefault();
          audioRef.current?.unlock();
          audioRef.current?.play('ui-click');
          const nextId = getNextRecommendedMissionId(saveRef.current);
          const mission = getMissionById(nextId) ?? MISSIONS[0];
          setActiveMission(mission);
          setIsSparring(false);
          setScreen('dialogue-intro');
        } else if (screen === 'battle') {
          engineRef.current?.skipIntro();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [screen]);

  const handleContinueCampaign = () => {
    audioRef.current?.unlock();
    audioRef.current?.play('ui-click');
    const nextId = getNextRecommendedMissionId(save);
    const mission = getMissionById(nextId) ?? MISSIONS[0];
    setActiveMission(mission);
    setIsSparring(false);
    setScreen('dialogue-intro');
  };

  const handleNewGame = () => {
    audioRef.current?.unlock();
    audioRef.current?.play('ui-click');
    const fresh = createDefaultSaveData(save.settings);
    persistSaveData(fresh);
    setSave(fresh);
    setHasProgress(false);
    setActiveMission(MISSIONS[0]);
    setIsSparring(false);
    setScreen('dialogue-intro');
  };

  const handleSelectMission = (mission: MissionDefinition) => {
    audioRef.current?.unlock();
    audioRef.current?.play('ui-click');
    setActiveMission(mission);
    setIsSparring(false);
    if (mission.introDialogue.length > 0) {
      setScreen('dialogue-intro');
    } else {
      launchBattle(mission, false);
    }
  };

  const handleStartVersusMatch = (playerId: FighterId, enemyId: FighterId, arena: ArenaTheme) => {
    audioRef.current?.unlock();
    audioRef.current?.play('ui-click');
    setVersusPlayerId(playerId);
    setVersusEnemyId(enemyId);
    setVersusArena(arena);
    const versusMission: MissionDefinition = {
      id: 'versus-1v1',
      chapterId: 'chapter-01',
      orderInChapter: 1,
      title: `1v1 Versus · ${getFighterDef(playerId).displayName} vs ${getFighterDef(enemyId).displayName}`,
      description: 'Best of 5 Rounds · First to 3 Wins',
      arenaTheme: arena,
      playerRoster: [playerId],
      enemyRoster: [enemyId],
      isBossMission: false,
      rewardXp: 0,
      prerequisites: [],
      introDialogue: [],
      victoryDialogue: [],
    };
    launchBattle(versusMission, false, true);
  };

  const handleStartSparring = (heroId: FighterId) => {
    audioRef.current?.unlock();
    audioRef.current?.play('ui-click');
    const sparringRoster: FighterId[] = [heroId];
    for (const recruited of save.recruitedFighters) {
      if (!sparringRoster.includes(recruited)) sparringRoster.push(recruited);
    }
    const sparringMission: MissionDefinition = {
      id: 'sparring-arena',
      chapterId: 'chapter-01',
      orderInChapter: 1,
      title: `Sparring Arena · ${FIGHTERS[heroId].displayName}`,
      description: 'Practice combos, specials, and team switching.',
      arenaTheme: 'latveria',
      playerRoster: sparringRoster,
      enemyRoster: ['ant-man', 'shang-chi'],
      isBossMission: false,
      rewardXp: 0,
      prerequisites: [],
      introDialogue: [],
      victoryDialogue: [],
    };
    launchBattle(sparringMission, true);
  };

  const handlePurchaseUpgrade = (fighterId: FighterId, category: UpgradeCategory): boolean => {
    const prog = save.progression[fighterId];
    if (!prog) return false;
    const res = purchaseUpgrade(prog, category);
    if (!res.success) return false;
    audioRef.current?.unlock();
    audioRef.current?.play('ui-click');
    updateAndSave((prev) => ({
      ...prev,
      progression: { ...prev.progression, [fighterId]: res.updated },
    }));
    return true;
  };

  const handleUpdateSettings = (nextSettings: GameSettings) => {
    updateAndSave((prev) => ({ ...prev, settings: nextSettings }));
  };

  const returnToShowcaseScreen = (target: AppScreen) => {
    setBattleOutcome(null);
    setBattleSnapshot(null);
    engineRef.current?.enterShowcaseMode();
    setScreen(target);
  };

  const isCanvasVisible =
    screen === 'dialogue-intro' ||
    screen === 'battle' ||
    screen === 'dialogue-victory';

  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;
    if (isCanvasVisible) {
      engine.startLoop();
    } else {
      engine.stopLoop();
    }
  }, [isCanvasVisible]);

  return (
    <div className="relative h-full w-full overflow-x-hidden bg-[#0b0d10]">
      {/* Persistent Decoupled Canvas Mount */}
      <div
        ref={mountRef}
        className={`fixed inset-0 z-0 ${isCanvasVisible ? 'block' : 'hidden'}`}
      >
        <canvas
          ref={canvasRef}
          data-testid="game-canvas"
          className="block h-full w-full"
        />
      </div>

      {/* Screen Views */}
      {screen === 'title' && (
        <MainMenu
          save={save}
          hasExistingProgress={hasProgress}
          onContinue={handleContinueCampaign}
          onNewGame={handleNewGame}
          onOpenVersus={() => {
            audioRef.current?.unlock();
            audioRef.current?.play('ui-click');
            setScreen('versus');
          }}
          onOpenStory={() => {
            audioRef.current?.unlock();
            audioRef.current?.play('ui-click');
            setScreen('story');
          }}
          onOpenRoster={() => {
            audioRef.current?.unlock();
            audioRef.current?.play('ui-click');
            setScreen('roster');
          }}
          onOpenUpgrades={() => {
            audioRef.current?.unlock();
            audioRef.current?.play('ui-click');
            setScreen('upgrades');
          }}
          onOpenSettings={() => {
            audioRef.current?.unlock();
            audioRef.current?.play('ui-click');
            setSettingsReturnScreen('title');
            setScreen('settings');
          }}
          onOpenCredits={() => {
            audioRef.current?.unlock();
            audioRef.current?.play('ui-click');
            setScreen('credits');
          }}
        />
      )}

      {screen === 'versus' && (
        <VersusSetup
          initialPlayerId={versusPlayerId}
          initialEnemyId={versusEnemyId}
          initialArena={versusArena}
          onStartMatch={handleStartVersusMatch}
          onBack={() => returnToShowcaseScreen('title')}
        />
      )}

      {screen === 'story' && (
        <StoryMap
          save={save}
          onSelectMission={handleSelectMission}
          onBack={() => returnToShowcaseScreen('title')}
        />
      )}

      {screen === 'roster' && (
        <CharacterRoster
          save={save}
          onStartSparring={handleStartSparring}
          onBack={() => returnToShowcaseScreen('title')}
        />
      )}

      {screen === 'upgrades' && (
        <UpgradeMenu
          save={save}
          onPurchaseUpgrade={handlePurchaseUpgrade}
          onBack={() => returnToShowcaseScreen('title')}
        />
      )}

      {screen === 'settings' && (
        <SettingsMenu
          settings={save.settings}
          onUpdateSettings={handleUpdateSettings}
          onBack={() => {
            if (settingsReturnScreen === 'battle') {
              setScreen('battle');
            } else {
              returnToShowcaseScreen(settingsReturnScreen);
            }
          }}
          backLabel={
            settingsReturnScreen === 'battle' ? 'Back to Pause Menu' : 'Back to Main Menu'
          }
        />
      )}

      {screen === 'credits' && (
        <CreditsModal onBack={() => returnToShowcaseScreen('title')} />
      )}

      {screen === 'dialogue-intro' && (
        <DialogueOverlay
          mission={activeMission}
          lines={activeMission.introDialogue}
          mode="intro"
          onComplete={() => launchBattle(activeMission, false)}
        />
      )}

      {screen === 'dialogue-victory' && (
        <DialogueOverlay
          mission={activeMission}
          lines={activeMission.victoryDialogue}
          mode="victory"
          onComplete={() => {
            if (activeMission.isFinalWar) {
              setScreen('ending');
            } else {
              returnToShowcaseScreen('story');
            }
          }}
        />
      )}

      {screen === 'battle' && battleSnapshot && (
        <>
          <BattleHUD
            snapshot={battleSnapshot}
            bindings={save.settings.bindings}
            muted={save.settings.muted}
            onSwitchTeammate={(fid) => engineRef.current?.requestPlayerSwitch(fid)}
            onToggleMute={() =>
              handleUpdateSettings({ ...save.settings, muted: !save.settings.muted })
            }
            onPause={() => engineRef.current?.setPaused(true)}
            onVirtualHeld={(code, held) => inputRef.current?.setVirtualHeld(code, held)}
            onVirtualPress={(code) => inputRef.current?.triggerVirtualPress(code)}
            onSkipIntro={() => engineRef.current?.skipIntro()}
          />

          {battleSnapshot.status === 'paused' && !battleOutcome && (
            <PauseMenu
              missionTitle={battleSnapshot.missionTitle}
              onResume={() => engineRef.current?.setPaused(false)}
              onRestart={() => launchBattle(activeMission, isSparring, isVersus)}
              onOpenSettings={() => {
                setSettingsReturnScreen('battle');
                setScreen('settings');
              }}
              onExitToMenu={() => returnToShowcaseScreen('title')}
            />
          )}

          {battleOutcome && (
            <OutcomeModal
              outcome={battleOutcome.outcome}
              snapshot={battleOutcome.snapshot}
              xpEarned={battleOutcome.xpEarned}
              xpResults={battleOutcome.xpResults}
              unlockedHeroes={battleOutcome.unlockedHeroes}
              isSparring={isSparring}
              onRetry={() => launchBattle(activeMission, isSparring, isVersus)}
              onReturnChapters={() => returnToShowcaseScreen('story')}
              onPrimaryAction={() => {
                if (isVersus) {
                  returnToShowcaseScreen('versus');
                } else if (isSparring) {
                  returnToShowcaseScreen('roster');
                } else if (activeMission.victoryDialogue.length > 0) {
                  setBattleOutcome(null);
                  setScreen('dialogue-victory');
                } else if (activeMission.isFinalWar) {
                  setBattleOutcome(null);
                  setScreen('ending');
                } else {
                  returnToShowcaseScreen('story');
                }
              }}
            />
          )}
        </>
      )}

      {screen === 'ending' && (
        <EndingScreen
          save={save}
          onReturnChapters={() => returnToShowcaseScreen('story')}
          onReturnMenu={() => returnToShowcaseScreen('title')}
        />
      )}
    </div>
  );
}
