import { getFighterDef } from '../data/characters';
import { ActiveFighterBody, FighterBattleState, InputSnapshot } from './types';

export const ARENA_LEFT = -620;
export const ARENA_RIGHT = 620;
export const GROUND_Y = 0;
export const GRAVITY = 1750;
export const MAX_ARRIVAL_VOICE_MS = 16500;

export function resolveArrivalVoiceTiming(
  defDurationMs: number,
  audioDurationMs: number
): { entryMs: number; stageBufferMs: number; isCapped: boolean } {
  const safeAudioMs = Number.isFinite(audioDurationMs) && audioDurationMs > 0 ? audioDurationMs : defDurationMs;
  if (safeAudioMs > MAX_ARRIVAL_VOICE_MS) {
    const entryMs = Math.min(MAX_ARRIVAL_VOICE_MS, Math.max(800, defDurationMs));
    return { entryMs, stageBufferMs: 250, isCapped: true };
  }
  return {
    entryMs: Math.max(800, safeAudioMs),
    stageBufferMs: 1500,
    isCapped: false,
  };
}

export function createActiveFighterBody(
  teamId: 'player' | 'enemy',
  fighterId: string,
  x: number,
  facing: 1 | -1
): ActiveFighterBody {
  const def = getFighterDef(fighterId);
  return {
    teamId,
    fighterId,
    x,
    y: GROUND_Y,
    vx: 0,
    vy: 0,
    facing,
    grounded: true,
    crouching: false,
    blocking: false,
    animState: 'idle',
    animTimerMs: 0,
    hitstunMs: 0,
    knockbackLockMs: 0,
    coyoteMs: 0,
    jumpBufferMs: 0,
    walkDistance: 0,
    squashX: 1,
    squashY: 1,
    flashMs: 0,
    attackPhase: 'none',
    attackTimerMs: 0,
    currentAbility: null,
    currentAttackInstanceId: null,
    hitTargetsInAttack: new Set<string>(),
    comboStep: 0,
    comboResetMs: 0,
    entranceTimerMs: def.arrival.durationMs,
    entranceDurationMs: def.arrival.durationMs,
    entranceStyle: def.arrival.style,
    landTimerMs: 0,
  };
}

export function stepFighterPhysics(
  body: ActiveFighterBody,
  state: FighterBattleState,
  opponentBody: ActiveFighterBody | null,
  input: InputSnapshot,
  dtSec: number
): { jumped: boolean; landed: boolean } {
  const def = getFighterDef(body.fighterId);
  const dtMs = dtSec * 1000;
  let jumped = false;
  let landed = false;

  // Recover squash-and-stretch exponentially toward 1
  const recover = Math.min(1, dtSec * 14);
  body.squashX += (1 - body.squashX) * recover;
  body.squashY += (1 - body.squashY) * recover;

  if (body.flashMs > 0) body.flashMs = Math.max(0, body.flashMs - dtMs);
  if (body.entranceTimerMs > 0) body.entranceTimerMs = Math.max(0, body.entranceTimerMs - dtMs);
  if (body.comboResetMs > 0) {
    body.comboResetMs = Math.max(0, body.comboResetMs - dtMs);
    if (body.comboResetMs === 0) body.comboStep = 0;
  }

  // Defeated state: no movement input, fall to floor cleanly without drifting infinitely
  if (state.isDefeated) {
    body.crouching = false;
    body.blocking = false;
    body.animState = 'defeated';
    body.vx *= Math.pow(0.001, dtSec);
    if (Math.abs(body.vx) < 8) body.vx = 0;
    if (!body.grounded) {
      body.vy += GRAVITY * dtSec;
      body.y += body.vy * dtSec;
      if (body.y >= GROUND_Y) {
        body.y = GROUND_Y;
        body.vy = 0;
        body.grounded = true;
      }
    }
    body.x = Math.max(ARENA_LEFT, Math.min(ARENA_RIGHT, body.x));
    return { jumped: false, landed: false };
  }

  // Suspended by telekinesis
  if (state.buffs.telekinesisMs > 0) {
    body.vx *= Math.pow(0.02, dtSec);
    body.vy = 0;
    body.y = Math.min(body.y, -58);
    body.grounded = false;
    body.blocking = false;
    body.crouching = false;
    body.animState = 'hit';
    body.x = Math.max(ARENA_LEFT, Math.min(ARENA_RIGHT, body.x));
    return { jumped: false, landed: false };
  }

  if (body.hitstunMs > 0) body.hitstunMs = Math.max(0, body.hitstunMs - dtMs);
  if (body.knockbackLockMs > 0) body.knockbackLockMs = Math.max(0, body.knockbackLockMs - dtMs);

  const isLockedInHit = body.hitstunMs > 0 || state.buffs.stunMs > 0;
  const isAttacking = body.attackPhase !== 'none';

  // Coyote time & jump buffering
  if (body.grounded) {
    body.coyoteMs = 95;
  } else if (body.coyoteMs > 0) {
    body.coyoteMs = Math.max(0, body.coyoteMs - dtMs);
  }

  if (input.jumpJustPressed) {
    body.jumpBufferMs = 120;
  } else if (body.jumpBufferMs > 0) {
    body.jumpBufferMs = Math.max(0, body.jumpBufferMs - dtMs);
  }

  const canAct = !isLockedInHit && !isAttacking;

  // Face opponent when idle/moving/blocking on ground
  if (canAct && opponentBody && body.grounded) {
    if (opponentBody.x > body.x + 8) body.facing = 1;
    else if (opponentBody.x < body.x - 8) body.facing = -1;
  }

  // Blocking and crouching
  body.blocking = canAct && body.grounded && input.blockHeld;
  body.crouching = canAct && body.grounded && !body.blocking && input.crouchHeld;

  // Speed calculation (accounts for rage buff or binding debuff)
  let speedMult = 1.0;
  if (state.buffs.rageMs > 0) speedMult *= 1.22;
  if (state.buffs.bindMs > 0) speedMult *= 0.48;
  if (body.blocking) speedMult *= 0.25;
  if (body.crouching) speedMult *= 0.35;

  if (canAct) {
    const moveDir = (input.moveRight ? 1 : 0) - (input.moveLeft ? 1 : 0);
    const targetVx = moveDir * def.moveSpeed * speedMult;
    const accel = body.grounded ? 22 : 12;
    body.vx += (targetVx - body.vx) * Math.min(1, dtSec * accel);
    if (Math.abs(body.vx) < 4 && moveDir === 0) body.vx = 0;

    // Jump trigger with coyote time and jump buffer
    if (body.jumpBufferMs > 0 && body.coyoteMs > 0 && !body.blocking) {
      body.vy = -def.jumpStrength;
      body.grounded = false;
      body.coyoteMs = 0;
      body.jumpBufferMs = 0;
      body.crouching = false;
      body.squashX = 0.85;
      body.squashY = 1.18;
      jumped = true;
    }

    // Variable jump height cut when jump is released early while rising
    if (!input.jumpHeld && body.vy < -180) {
      body.vy *= 0.55;
    }
  } else if (isLockedInHit) {
    body.blocking = false;
    body.crouching = false;
    const damp = body.grounded ? 0.002 : 0.25;
    body.vx *= Math.pow(damp, dtSec);
  } else if (isAttacking) {
    body.blocking = false;
    body.crouching = false;
    // Allow leap abilities to maintain horizontal velocity in air, damp ground attacks
    if (body.grounded && !body.currentAbility?.leapVx) {
      body.vx *= Math.pow(0.0005, dtSec);
    }
  }

  // Gravity and vertical integration
  const wasGrounded = body.grounded;
  if (!body.grounded) {
    body.vy += GRAVITY * dtSec;
  }

  body.x += body.vx * dtSec;
  body.y += body.vy * dtSec;

  // Arena boundary clamp
  if (body.x < ARENA_LEFT) {
    body.x = ARENA_LEFT;
    if (body.vx < 0) body.vx = 0;
  } else if (body.x > ARENA_RIGHT) {
    body.x = ARENA_RIGHT;
    if (body.vx > 0) body.vx = 0;
  }

  // Ground collision
  if (body.y >= GROUND_Y) {
    body.y = GROUND_Y;
    if (!wasGrounded && body.vy > 120) {
      body.squashX = 1.22;
      body.squashY = 0.78;
      body.landTimerMs = 230;
      landed = true;
    }
    body.vy = 0;
    body.grounded = true;
  } else {
    body.grounded = false;
    body.landTimerMs = 0;
  }

  if ((body.landTimerMs ?? 0) > 0) {
    body.landTimerMs = Math.max(0, (body.landTimerMs ?? 0) - dtMs);
  }

  // Distance traveled for gait-synced walk/run animation
  if (body.grounded && Math.abs(body.vx) > 15) {
    body.walkDistance += Math.abs(body.vx) * dtSec;
  }

  // Update non-attack animation state cleanly and reset timer on transitions
  const prevAnimState = body.animState;
  if (isLockedInHit) {
    body.animState = Math.abs(body.vx) > 160 || !body.grounded ? 'knockback' : 'hit';
  } else if (!isAttacking) {
    if (!body.grounded) {
      body.animState = body.vy < 0 ? 'jump' : 'fall';
    } else if (body.blocking) {
      body.animState = 'block';
    } else if (body.crouching) {
      body.animState = 'crouch';
    } else if (Math.abs(body.vx) > def.moveSpeed * 0.68) {
      body.animState = 'run';
    } else if (Math.abs(body.vx) > 25) {
      body.animState = 'walk';
    } else if ((body.landTimerMs ?? 0) > 0) {
      body.animState = 'land';
    } else {
      body.animState = 'idle';
    }
  }

  if (body.animState !== prevAnimState) {
    body.animTimerMs = 0;
  } else {
    body.animTimerMs += dtMs;
  }

  return { jumped, landed };
}
