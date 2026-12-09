import React, { useEffect, useState } from 'react';
import { ArrowLeft, Maximize, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { formatKeyCodeLabel } from '../game/InputManager';
import { ControlBindings, DifficultyLevel, GameSettings } from '../game/types';
import { DEFAULT_BINDINGS } from '../persistence/SaveManager';

interface SettingsMenuProps {
  settings: GameSettings;
  onUpdateSettings: (next: GameSettings) => void;
  onBack: () => void;
  backLabel?: string;
}

const BINDING_LABELS: { key: keyof ControlBindings; label: string }[] = [
  { key: 'moveLeft', label: 'Move Left' },
  { key: 'moveRight', label: 'Move Right' },
  { key: 'jump', label: 'Jump' },
  { key: 'crouch', label: 'Crouch' },
  { key: 'block', label: 'Block' },
  { key: 'lightAttack', label: 'Light Attack' },
  { key: 'heavyAttack', label: 'Heavy Attack' },
  { key: 'special1', label: 'Special 1' },
  { key: 'special2', label: 'Special 2' },
  { key: 'special3', label: 'Special 3' },
  { key: 'ultimate', label: 'Ultimate' },
  { key: 'prevTeammate', label: 'Previous Teammate' },
  { key: 'nextTeammate', label: 'Next Teammate' },
  { key: 'pause', label: 'Pause Menu' },
];

export const SettingsMenu: React.FC<SettingsMenuProps> = ({
  settings,
  onUpdateSettings,
  onBack,
  backLabel = 'Back to Main Menu',
}) => {
  const [listeningKey, setListeningKey] = useState<keyof ControlBindings | null>(null);

  useEffect(() => {
    if (!listeningKey) return;
    const onKeyDown = (e: KeyboardEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const nextBindings = { ...settings.bindings, [listeningKey]: e.code };
      onUpdateSettings({ ...settings, bindings: nextBindings });
      setListeningKey(null);
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [listeningKey, settings, onUpdateSettings]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen unavailable in restricted iframe
    }
  };

  return (
    <div className="arcade-bg arcade-grid-overlay min-h-full px-4 py-6 text-slate-100 sm:px-8 md:py-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 border-b border-slate-800 pb-5">
          <button
            type="button"
            onClick={onBack}
            className="mb-1.5 inline-flex min-h-[44px] items-center gap-2 pr-3 text-sm font-semibold text-slate-300 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            {backLabel}
          </button>
          <h1 className="font-display text-3xl font-bold tracking-wider text-white uppercase md:text-4xl">
            Settings & Controls
          </h1>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Audio & Gameplay */}
          <div className="arcade-chamfer arcade-panel space-y-6 border border-slate-700/90 p-6">
            <h2 className="font-display text-xl font-bold tracking-wider text-emerald-400 uppercase">
              Audio & Difficulty
            </h2>

            <div className="space-y-4">
              <div>
                <div className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-300">
                  <label htmlFor="master-vol">Master Volume</label>
                  <span className="font-mono-tabular">{Math.round(settings.masterVolume * 100)}%</span>
                </div>
                <input
                  id="master-vol"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={settings.masterVolume}
                  onChange={(e) =>
                    onUpdateSettings({ ...settings, masterVolume: Number(e.target.value) })
                  }
                  className="h-6 w-full accent-emerald-500"
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-300">
                  <label htmlFor="music-vol">Music Volume</label>
                  <span className="font-mono-tabular">{Math.round(settings.musicVolume * 100)}%</span>
                </div>
                <input
                  id="music-vol"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={settings.musicVolume}
                  onChange={(e) =>
                    onUpdateSettings({ ...settings, musicVolume: Number(e.target.value) })
                  }
                  className="h-6 w-full accent-emerald-500"
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between text-xs font-semibold text-slate-300">
                  <label htmlFor="sfx-vol">Sound Effects Volume</label>
                  <span className="font-mono-tabular">{Math.round(settings.sfxVolume * 100)}%</span>
                </div>
                <input
                  id="sfx-vol"
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={settings.sfxVolume}
                  onChange={(e) =>
                    onUpdateSettings({ ...settings, sfxVolume: Number(e.target.value) })
                  }
                  className="h-6 w-full accent-emerald-500"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-sm font-medium text-slate-200">Mute All Audio</span>
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ ...settings, muted: !settings.muted })}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded border px-3.5 py-2 text-xs font-bold uppercase ${
                    settings.muted
                      ? 'border-rose-500/70 bg-rose-950/60 text-rose-200'
                      : 'border-slate-600 bg-slate-800 text-slate-200'
                  }`}
                >
                  {settings.muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  {settings.muted ? 'Muted' : 'Audio On'}
                </button>
              </div>
            </div>

            <div className="space-y-4 border-t border-slate-800 pt-5">
              <div>
                <div className="mb-2 text-sm font-semibold text-slate-200">CPU Difficulty</div>
                <div className="grid grid-cols-3 gap-2">
                  {(['easy', 'normal', 'hard'] as DifficultyLevel[]).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => onUpdateSettings({ ...settings, difficulty: lvl })}
                      className={`min-h-[44px] rounded py-2 font-display text-xs font-bold tracking-wider uppercase transition-colors ${
                        settings.difficulty === lvl
                          ? 'bg-emerald-600 text-white'
                          : 'border border-slate-700 bg-[#090d14] text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex min-h-[40px] items-center justify-between text-sm text-slate-200">
                <span>Camera Screen Shake</span>
                <input
                  type="checkbox"
                  checked={settings.screenShake}
                  onChange={(e) =>
                    onUpdateSettings({ ...settings, screenShake: e.target.checked })
                  }
                  className="h-5 w-5 accent-emerald-500"
                />
              </label>

              <label className="flex min-h-[40px] items-center justify-between text-sm text-slate-200">
                <span>Reduced Visual Effects</span>
                <input
                  type="checkbox"
                  checked={settings.reducedVfx}
                  onChange={(e) =>
                    onUpdateSettings({ ...settings, reducedVfx: e.target.checked })
                  }
                  className="h-5 w-5 accent-emerald-500"
                />
              </label>

              <button
                type="button"
                onClick={toggleFullscreen}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded border border-slate-600 bg-[#090d14] px-4 py-2 text-xs font-bold tracking-wider text-slate-200 uppercase hover:border-slate-400 hover:text-white"
              >
                <Maximize className="h-4 w-4" />
                Toggle Fullscreen
              </button>
            </div>
          </div>

          {/* Control Bindings */}
          <div className="arcade-chamfer arcade-panel border border-slate-700/90 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold tracking-wider text-amber-400 uppercase">
                Keyboard Bindings
              </h2>
              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({ ...settings, bindings: { ...DEFAULT_BINDINGS } })
                }
                className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>

            <div className="divide-y divide-slate-800/80">
              {BINDING_LABELS.map(({ key, label }) => {
                const isListening = listeningKey === key;
                return (
                  <div key={key} className="flex items-center justify-between py-2 text-sm">
                    <span className="text-slate-300">{label}</span>
                    <button
                      type="button"
                      onClick={() => setListeningKey(isListening ? null : key)}
                      className={`min-h-[38px] min-w-[90px] rounded border px-3 py-1 text-center font-mono-tabular text-xs font-bold transition-colors ${
                        isListening
                          ? 'border-amber-400 bg-amber-950/60 text-amber-300'
                          : 'border-slate-700 bg-[#090d14] text-slate-200 hover:border-emerald-400'
                      }`}
                    >
                      {isListening ? 'Press Key...' : formatKeyCodeLabel(settings.bindings[key])}
                    </button>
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
