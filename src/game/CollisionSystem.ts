import { getFighterDef } from '../data/characters';
import { ActiveFighterBody } from './types';

export interface AABB {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

export function getFighterHurtbox(body: ActiveFighterBody): AABB {
  const def = getFighterDef(body.fighterId);
  const crouchFactor = body.crouching ? 0.62 : 1.0;
  const halfW = def.hitboxWidth * 0.5;
  const h = def.hitboxHeight * crouchFactor;

  return {
    left: body.x - halfW,
    right: body.x + halfW,
    top: body.y - h,
    bottom: body.y,
  };
}

export function getMeleeHitbox(
  attacker: ActiveFighterBody,
  range: number
): AABB {
  const def = getFighterDef(attacker.fighterId);
  const h = def.hitboxHeight * 0.72;
  const yCenter = attacker.y - def.hitboxHeight * 0.52;

  if (attacker.facing === 1) {
    return {
      left: attacker.x - 10,
      right: attacker.x + range,
      top: yCenter - h * 0.5,
      bottom: yCenter + h * 0.5,
    };
  }
  return {
    left: attacker.x - range,
    right: attacker.x + 10,
    top: yCenter - h * 0.5,
    bottom: yCenter + h * 0.5,
  };
}

export function aabbIntersects(a: AABB, b: AABB): boolean {
  return (
    a.left <= b.right &&
    a.right >= b.left &&
    a.top <= b.bottom &&
    a.bottom >= b.top
  );
}

export function circleIntersectsAABB(
  cx: number,
  cy: number,
  radius: number,
  box: AABB
): boolean {
  const closestX = Math.max(box.left, Math.min(cx, box.right));
  const closestY = Math.max(box.top, Math.min(cy, box.bottom));
  const dx = cx - closestX;
  const dy = cy - closestY;
  return dx * dx + dy * dy <= radius * radius;
}
