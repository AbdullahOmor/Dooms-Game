import { ControlBindings, InputSnapshot } from '../game/types';

export class InputManager {
  private heldCodes = new Set<string>();
  private virtualHeldCodes = new Set<string>();
  private justPressedCodes = new Set<string>();
  private bindings: ControlBindings;
  private onPauseCallback: (() => void) | null = null;
  private onAnyInteractionCallback: (() => void) | null = null;

  constructor(bindings: ControlBindings) {
    this.bindings = bindings;
  }

  public setBindings(bindings: ControlBindings): void {
    this.bindings = bindings;
  }

  public setCallbacks(opts: {
    onPause?: () => void;
    onAnyInteraction?: () => void;
  }): void {
    this.onPauseCallback = opts.onPause ?? null;
    this.onAnyInteractionCallback = opts.onAnyInteraction ?? null;
  }

  public attach(): () => void {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Avoid interfering when user is typing into an input field
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      this.onAnyInteractionCallback?.();

      const code = e.code;
      if (code === this.bindings.pause || code === 'KeyP') {
        if (!e.repeat) {
          this.onPauseCallback?.();
        }
        return;
      }

      if (!e.repeat && !this.heldCodes.has(code)) {
        this.justPressedCodes.add(code);
      }
      this.heldCodes.add(code);
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      this.heldCodes.delete(e.code);
    };

    const clearAll = () => {
      this.heldCodes.clear();
      this.virtualHeldCodes.clear();
      this.justPressedCodes.clear();
    };

    const handleVisibility = () => {
      if (document.hidden) clearAll();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', clearAll);
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', clearAll);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }

  public setVirtualHeld(code: string, held: boolean): void {
    this.onAnyInteractionCallback?.();
    if (held) {
      if (!this.virtualHeldCodes.has(code)) {
        this.justPressedCodes.add(code);
      }
      this.virtualHeldCodes.add(code);
    } else {
      this.virtualHeldCodes.delete(code);
    }
  }

  public triggerVirtualPress(code: string): void {
    this.onAnyInteractionCallback?.();
    this.justPressedCodes.add(code);
  }

  public clear(): void {
    this.heldCodes.clear();
    this.virtualHeldCodes.clear();
    this.justPressedCodes.clear();
  }

  private isHeld(code: string, altCode?: string): boolean {
    return (
      this.heldCodes.has(code) ||
      this.virtualHeldCodes.has(code) ||
      (altCode ? this.heldCodes.has(altCode) || this.virtualHeldCodes.has(altCode) : false)
    );
  }

  private consumeJustPressed(code: string, altCode?: string): boolean {
    let hit = false;
    if (this.justPressedCodes.has(code)) {
      this.justPressedCodes.delete(code);
      hit = true;
    }
    if (altCode && this.justPressedCodes.has(altCode)) {
      this.justPressedCodes.delete(altCode);
      hit = true;
    }
    return hit;
  }

  public consumeSnapshot(): InputSnapshot {
    const b = this.bindings;
    const snap: InputSnapshot = {
      moveLeft: this.isHeld(b.moveLeft, 'ArrowLeft'),
      moveRight: this.isHeld(b.moveRight, 'ArrowRight'),
      jumpHeld: this.isHeld(b.jump, 'ArrowUp'),
      jumpJustPressed: this.consumeJustPressed(b.jump, 'ArrowUp'),
      crouchHeld: this.isHeld(b.crouch, 'ArrowDown'),
      blockHeld: this.isHeld(b.block, 'ShiftRight'),
      lightJustPressed: this.consumeJustPressed(b.lightAttack),
      heavyJustPressed: this.consumeJustPressed(b.heavyAttack),
      special1JustPressed: this.consumeJustPressed(b.special1),
      special2JustPressed: this.consumeJustPressed(b.special2),
      special3JustPressed: this.consumeJustPressed(b.special3),
      ultimateJustPressed: this.consumeJustPressed(b.ultimate),
      prevTeammateJustPressed: this.consumeJustPressed(b.prevTeammate),
      nextTeammateJustPressed: this.consumeJustPressed(b.nextTeammate),
    };
    this.justPressedCodes.clear();
    return snap;
  }
}

export function formatKeyCodeLabel(code: string): string {
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  if (code === 'ShiftLeft' || code === 'ShiftRight') return 'Shift';
  if (code === 'Escape') return 'Esc';
  if (code === 'Space') return 'Space';
  return code;
}
