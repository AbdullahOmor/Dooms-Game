import { GameSettings } from '../game/types';

export type SoundCue =
  | 'ui-click'
  | 'jump'
  | 'land'
  | 'light-hit'
  | 'heavy-hit'
  | 'block'
  | 'energy-blast'
  | 'teleport'
  | 'shield'
  | 'switch'
  | 'ko'
  | 'victory'
  | 'defeat'
  | 'ultimate';

export class AudioManager {
  private ctx: AudioContext | null = null;
  private settings: GameSettings;
  private unlocked = false;
  private activeVoice: HTMLAudioElement | null = null;

  constructor(initialSettings: GameSettings) {
    this.settings = initialSettings;
  }

  public updateSettings(settings: GameSettings): void {
    this.settings = settings;
    if (this.activeVoice) {
      this.activeVoice.muted = settings.muted;
      this.activeVoice.volume = Math.max(0, Math.min(1, settings.masterVolume));
    }
  }

  public stopVoice(): void {
    if (this.activeVoice) {
      try {
        this.activeVoice.onloadedmetadata = null;
        this.activeVoice.ondurationchange = null;
        this.activeVoice.onended = null;
        this.activeVoice.onerror = null;
        this.activeVoice.pause();
        this.activeVoice.currentTime = 0;
      } catch {
        // Ignore media stop errors
      }
      this.activeVoice = null;
    }
  }

  public setVoicePaused(paused: boolean): void {
    if (!this.activeVoice) return;
    try {
      if (paused) {
        this.activeVoice.pause();
      } else if (!this.settings.muted) {
        void this.activeVoice.play().catch(() => {});
      }
    } catch {
      // Ignore media pause/resume errors
    }
  }

  public playVoice(
    url: string,
    callbacks?: {
      onMetadata?: (durationMs: number) => void;
      onEnded?: () => void;
      onUnavailable?: () => void;
    }
  ): void {
    this.stopVoice();
    if (this.settings.muted || typeof Audio === 'undefined') {
      callbacks?.onUnavailable?.();
      return;
    }

    try {
      const audio = new Audio(url);
      audio.volume = Math.max(0, Math.min(1, this.settings.masterVolume));
      audio.muted = this.settings.muted;
      this.activeVoice = audio;

      let metadataSent = false;
      const emitDuration = () => {
        if (metadataSent || this.activeVoice !== audio) return;
        const dur = audio.duration;
        if (Number.isFinite(dur) && dur > 0) {
          metadataSent = true;
          callbacks?.onMetadata?.(Math.round(dur * 1000));
        }
      };

      audio.onloadedmetadata = emitDuration;
      audio.ondurationchange = emitDuration;
      if (audio.readyState >= 1) {
        emitDuration();
      }

      audio.onended = () => {
        if (this.activeVoice === audio) {
          this.activeVoice = null;
        }
        callbacks?.onEnded?.();
      };
      audio.onerror = () => {
        if (this.activeVoice === audio) {
          this.activeVoice = null;
        }
        callbacks?.onUnavailable?.();
      };

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          if (this.activeVoice === audio) {
            this.activeVoice = null;
          }
          callbacks?.onUnavailable?.();
        });
      }
    } catch {
      this.activeVoice = null;
      callbacks?.onUnavailable?.();
    }
  }

  public unlock(): void {
    if (this.unlocked) return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      this.unlocked = true;
    } catch {
      // Audio unavailable in headless/restricted environment
    }
  }

  private getSfxGain(): number {
    if (this.settings.muted) return 0;
    return this.settings.masterVolume * this.settings.sfxVolume;
  }

  public play(cue: SoundCue): void {
    const gainLevel = this.getSfxGain();
    if (gainLevel <= 0.01 || !this.ctx || !this.unlocked) return;

    try {
      const ctx = this.ctx;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      const now = ctx.currentTime;
      const pitchJitter = 0.92 + Math.random() * 0.16;

      if (cue === 'ui-click') {
        this.tone(ctx, 'triangle', 520 * pitchJitter, 340, 0.06, gainLevel * 0.16, now);
      } else if (cue === 'jump') {
        this.tone(ctx, 'sine', 210 * pitchJitter, 420, 0.11, gainLevel * 0.18, now);
      } else if (cue === 'land') {
        this.tone(ctx, 'triangle', 120, 65, 0.08, gainLevel * 0.16, now);
      } else if (cue === 'light-hit') {
        this.tone(ctx, 'sawtooth', 190 * pitchJitter, 75, 0.1, gainLevel * 0.24, now);
      } else if (cue === 'heavy-hit') {
        this.tone(ctx, 'sawtooth', 150 * pitchJitter, 45, 0.22, gainLevel * 0.34, now);
        this.tone(ctx, 'square', 95, 38, 0.18, gainLevel * 0.2, now);
      } else if (cue === 'block') {
        this.tone(ctx, 'square', 640 * pitchJitter, 420, 0.09, gainLevel * 0.2, now);
      } else if (cue === 'energy-blast') {
        this.tone(ctx, 'sawtooth', 620 * pitchJitter, 180, 0.18, gainLevel * 0.22, now);
      } else if (cue === 'teleport') {
        this.tone(ctx, 'sine', 340, 880, 0.16, gainLevel * 0.2, now);
      } else if (cue === 'shield') {
        this.tone(ctx, 'sine', 420, 630, 0.24, gainLevel * 0.18, now);
      } else if (cue === 'switch') {
        this.tone(ctx, 'triangle', 380, 560, 0.12, gainLevel * 0.2, now);
      } else if (cue === 'ko') {
        this.tone(ctx, 'sawtooth', 140, 35, 0.42, gainLevel * 0.38, now);
        this.tone(ctx, 'square', 220, 55, 0.32, gainLevel * 0.24, now + 0.04);
      } else if (cue === 'ultimate') {
        this.tone(ctx, 'sawtooth', 260, 740, 0.28, gainLevel * 0.3, now);
        this.tone(ctx, 'sine', 130, 60, 0.38, gainLevel * 0.28, now + 0.12);
      } else if (cue === 'victory') {
        const notes = [392, 493.88, 587.33, 783.99];
        notes.forEach((n, idx) => {
          this.tone(ctx, 'triangle', n, n * 1.01, 0.22, gainLevel * 0.22, now + idx * 0.09);
        });
      } else if (cue === 'defeat') {
        const notes = [311.13, 277.18, 233.08, 174.61];
        notes.forEach((n, idx) => {
          this.tone(ctx, 'sawtooth', n, n * 0.96, 0.26, gainLevel * 0.2, now + idx * 0.12);
        });
      }
    } catch {
      // Ignore Web Audio scheduling errors
    }
  }

  private tone(
    ctx: AudioContext,
    type: OscillatorType,
    startFreq: number,
    endFreq: number,
    durationSec: number,
    volume: number,
    startTime: number
  ): void {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, startFreq), startTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), startTime + durationSec);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(Math.min(0.45, volume), startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + durationSec + 0.02);
  }
}
