import { ActiveFighterBody, FighterBattleState } from './types';

export type WandaSheetId = 'w1' | 'w2' | 'w3' | 'w4' | 'w5';

export const WANDA_SHEET_URLS: Record<WandaSheetId, string> = {
  w1: '/assets/aistudio/Red_Magic_Witch_Sprite_Sheet_344be5c0.png',
  w2: '/assets/aistudio/Crimson_Mage_Action_Sprite_Sheet_f223d6b2.png',
  w3: '/assets/aistudio/Mage_Animation_Sprite_Sheet_on_Green_Screen_45ab3f81.png',
  w4: '/assets/aistudio/Crimson_Sorceress_Magic_Sprite_Sheet_40d469e1.png',
  w5: '/assets/aistudio/Red_Magic_Summoning_Sprite_Sheet_cb3e3004.png',
};

export const WANDA_SHEET_URL = WANDA_SHEET_URLS.w1;

export const WANDA_SHEET_WIDTH = 1536;
export const WANDA_SHEET_HEIGHT = 1024;

export type WandaSpriteKey =
  | 'front'
  | 'back'
  | 'side'
  | 'powerMove5'
  | `w1_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `w2_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `w3_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `w4_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `w5_r0_c${1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `w5_r${1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`;

export type WandaAnimationKey =
  | 'idle'
  | 'walk'
  | 'run'
  | 'dash'
  | 'jump'
  | 'fall'
  | 'land'
  | 'crouch'
  | 'block'
  | 'hurt'
  | 'defeated'
  | 'attackLight'
  | 'attackHeavy'
  | 'telekinesis'
  | 'realityDistortion'
  | 'chaosRepulse'
  | 'teleport'
  | 'ultimateWave'
  | 'victory';

export interface WandaSpriteSpec {
  sheet: WandaSheetId;
  x: number;
  y: number;
  w: number;
  h: number;
  anchorOffsetX: number;
  footTrimY: number;
}

const RAW_CELLS = {
  // Sheet 1: Red_Magic_Witch_Sprite_Sheet_344be5c0.png (Turnaround, Walk, Guard Stance, Run, Cast/Jump/Crouch)
  w1_r0_c0: { sheet: 'w1', x: 35, y: 20, w: 122, h: 171, anchorOffsetX: 62, footTrimY: 1 },
  w1_r0_c1: { sheet: 'w1', x: 236, y: 21, w: 114, h: 170, anchorOffsetX: 60, footTrimY: 1 },
  w1_r0_c2: { sheet: 'w1', x: 415, y: 18, w: 114, h: 173, anchorOffsetX: 66, footTrimY: 1 },
  w1_r0_c3: { sheet: 'w1', x: 591, y: 18, w: 130, h: 173, anchorOffsetX: 80, footTrimY: 1 },
  w1_r0_c4: { sheet: 'w1', x: 779, y: 26, w: 160, h: 164, anchorOffsetX: 75, footTrimY: 1 },
  w1_r0_c5: { sheet: 'w1', x: 968, y: 19, w: 168, h: 171, anchorOffsetX: 72, footTrimY: 1 },
  w1_r0_c6: { sheet: 'w1', x: 1157, y: 18, w: 170, h: 170, anchorOffsetX: 74, footTrimY: 1 },
  w1_r0_c7: { sheet: 'w1', x: 1346, y: 18, w: 172, h: 170, anchorOffsetX: 77, footTrimY: 1 },
  w1_r1_c0: { sheet: 'w1', x: 15, y: 211, w: 140, h: 164, anchorOffsetX: 69, footTrimY: 1 },
  w1_r1_c1: { sheet: 'w1', x: 209, y: 214, w: 139, h: 161, anchorOffsetX: 64, footTrimY: 1 },
  w1_r1_c2: { sheet: 'w1', x: 403, y: 211, w: 138, h: 166, anchorOffsetX: 68, footTrimY: 1 },
  w1_r1_c3: { sheet: 'w1', x: 598, y: 211, w: 138, h: 163, anchorOffsetX: 65, footTrimY: 1 },
  w1_r1_c4: { sheet: 'w1', x: 791, y: 214, w: 136, h: 159, anchorOffsetX: 64, footTrimY: 1 },
  w1_r1_c5: { sheet: 'w1', x: 982, y: 214, w: 134, h: 160, anchorOffsetX: 63, footTrimY: 1 },
  w1_r1_c6: { sheet: 'w1', x: 1171, y: 214, w: 137, h: 161, anchorOffsetX: 59, footTrimY: 1 },
  w1_r1_c7: { sheet: 'w1', x: 1353, y: 213, w: 151, h: 164, anchorOffsetX: 69, footTrimY: 1 },
  w1_r2_c0: { sheet: 'w1', x: 17, y: 403, w: 139, h: 168, anchorOffsetX: 73, footTrimY: 1 },
  w1_r2_c1: { sheet: 'w1', x: 212, y: 405, w: 134, h: 164, anchorOffsetX: 71, footTrimY: 1 },
  w1_r2_c2: { sheet: 'w1', x: 404, y: 405, w: 131, h: 163, anchorOffsetX: 73, footTrimY: 1 },
  w1_r2_c3: { sheet: 'w1', x: 595, y: 405, w: 133, h: 161, anchorOffsetX: 64, footTrimY: 1 },
  w1_r2_c4: { sheet: 'w1', x: 787, y: 405, w: 135, h: 161, anchorOffsetX: 64, footTrimY: 1 },
  w1_r2_c5: { sheet: 'w1', x: 976, y: 405, w: 136, h: 162, anchorOffsetX: 64, footTrimY: 1 },
  w1_r2_c6: { sheet: 'w1', x: 1170, y: 408, w: 131, h: 161, anchorOffsetX: 64, footTrimY: 1 },
  w1_r2_c7: { sheet: 'w1', x: 1360, y: 409, w: 129, h: 160, anchorOffsetX: 67, footTrimY: 1 },
  w1_r3_c0: { sheet: 'w1', x: 10, y: 608, w: 160, h: 154, anchorOffsetX: 58, footTrimY: 1 },
  w1_r3_c1: { sheet: 'w1', x: 202, y: 608, w: 157, h: 154, anchorOffsetX: 59, footTrimY: 1 },
  w1_r3_c2: { sheet: 'w1', x: 397, y: 604, w: 154, h: 157, anchorOffsetX: 80, footTrimY: 1 },
  w1_r3_c3: { sheet: 'w1', x: 588, y: 603, w: 158, h: 158, anchorOffsetX: 48, footTrimY: 1 },
  w1_r3_c4: { sheet: 'w1', x: 773, y: 603, w: 164, h: 155, anchorOffsetX: 50, footTrimY: 1 },
  w1_r3_c5: { sheet: 'w1', x: 964, y: 603, w: 165, h: 155, anchorOffsetX: 48, footTrimY: 1 },
  w1_r3_c6: { sheet: 'w1', x: 1154, y: 603, w: 190, h: 159, anchorOffsetX: 53, footTrimY: 1 },
  w1_r3_c7: { sheet: 'w1', x: 1344, y: 606, w: 172, h: 152, anchorOffsetX: 53, footTrimY: 1 },
  w1_r4_c0: { sheet: 'w1', x: 14, y: 796, w: 166, h: 169, anchorOffsetX: 71, footTrimY: 1 },
  w1_r4_c1: { sheet: 'w1', x: 204, y: 803, w: 164, h: 165, anchorOffsetX: 81, footTrimY: 1 },
  w1_r4_c2: { sheet: 'w1', x: 392, y: 793, w: 172, h: 177, anchorOffsetX: 84, footTrimY: 1 },
  w1_r4_c3: { sheet: 'w1', x: 584, y: 809, w: 172, h: 161, anchorOffsetX: 83, footTrimY: 1 },
  w1_r4_c4: { sheet: 'w1', x: 792, y: 802, w: 137, h: 164, anchorOffsetX: 61, footTrimY: 1 },
  w1_r4_c5: { sheet: 'w1', x: 967, y: 819, w: 151, h: 147, anchorOffsetX: 67, footTrimY: 1 },
  w1_r4_c6: { sheet: 'w1', x: 1155, y: 831, w: 189, h: 135, anchorOffsetX: 70, footTrimY: 1 },
  w1_r4_c7: { sheet: 'w1', x: 1344, y: 847, w: 163, h: 122, anchorOffsetX: 72, footTrimY: 1 },

  // Sheet 2: Crimson_Mage_Action_Sprite_Sheet_f223d6b2.png (Jump, Dash Flight, Hover, Palm Push, High Crescent Kick)
  w2_r0_c0: { sheet: 'w2', x: 30, y: 64, w: 126, h: 132, anchorOffsetX: 65, footTrimY: 1 },
  w2_r0_c1: { sheet: 'w2', x: 214, y: 69, w: 128, h: 126, anchorOffsetX: 67, footTrimY: 1 },
  w2_r0_c2: { sheet: 'w2', x: 407, y: 39, w: 131, h: 155, anchorOffsetX: 56, footTrimY: 1 },
  w2_r0_c3: { sheet: 'w2', x: 591, y: 17, w: 134, h: 175, anchorOffsetX: 71, footTrimY: 1 },
  w2_r0_c4: { sheet: 'w2', x: 782, y: 12, w: 160, h: 159, anchorOffsetX: 75, footTrimY: 1 },
  w2_r0_c5: { sheet: 'w2', x: 971, y: 33, w: 139, h: 158, anchorOffsetX: 57, footTrimY: 1 },
  w2_r0_c6: { sheet: 'w2', x: 1163, y: 44, w: 139, h: 150, anchorOffsetX: 68, footTrimY: 1 },
  w2_r0_c7: { sheet: 'w2', x: 1357, y: 66, w: 129, h: 131, anchorOffsetX: 68, footTrimY: 1 },
  w2_r1_c0: { sheet: 'w2', x: 16, y: 239, w: 161, h: 148, anchorOffsetX: 54, footTrimY: 1 },
  w2_r1_c1: { sheet: 'w2', x: 207, y: 241, w: 161, h: 146, anchorOffsetX: 54, footTrimY: 1 },
  w2_r1_c2: { sheet: 'w2', x: 400, y: 227, w: 160, h: 149, anchorOffsetX: 50, footTrimY: 1 },
  w2_r1_c3: { sheet: 'w2', x: 591, y: 221, w: 162, h: 150, anchorOffsetX: 58, footTrimY: 1 },
  w2_r1_c4: { sheet: 'w2', x: 782, y: 215, w: 163, h: 151, anchorOffsetX: 57, footTrimY: 1 },
  w2_r1_c5: { sheet: 'w2', x: 974, y: 217, w: 163, h: 150, anchorOffsetX: 47, footTrimY: 1 },
  w2_r1_c6: { sheet: 'w2', x: 1165, y: 228, w: 163, h: 147, anchorOffsetX: 36, footTrimY: 1 },
  w2_r1_c7: { sheet: 'w2', x: 1354, y: 241, w: 166, h: 139, anchorOffsetX: 38, footTrimY: 1 },
  w2_r2_c0: { sheet: 'w2', x: 14, y: 411, w: 152, h: 167, anchorOffsetX: 79, footTrimY: 1 },
  w2_r2_c1: { sheet: 'w2', x: 208, y: 412, w: 135, h: 148, anchorOffsetX: 68, footTrimY: 1 },
  w2_r2_c2: { sheet: 'w2', x: 401, y: 413, w: 129, h: 157, anchorOffsetX: 74, footTrimY: 1 },
  w2_r2_c3: { sheet: 'w2', x: 591, y: 412, w: 131, h: 158, anchorOffsetX: 77, footTrimY: 1 },
  w2_r2_c4: { sheet: 'w2', x: 782, y: 412, w: 132, h: 148, anchorOffsetX: 66, footTrimY: 1 },
  w2_r2_c5: { sheet: 'w2', x: 974, y: 412, w: 142, h: 144, anchorOffsetX: 60, footTrimY: 1 },
  w2_r2_c6: { sheet: 'w2', x: 1166, y: 413, w: 141, h: 140, anchorOffsetX: 66, footTrimY: 1 },
  w2_r2_c7: { sheet: 'w2', x: 1358, y: 412, w: 140, h: 144, anchorOffsetX: 59, footTrimY: 1 },
  w2_r3_c0: { sheet: 'w2', x: 14, y: 614, w: 145, h: 146, anchorOffsetX: 62, footTrimY: 1 },
  w2_r3_c1: { sheet: 'w2', x: 201, y: 617, w: 157, h: 142, anchorOffsetX: 61, footTrimY: 1 },
  w2_r3_c2: { sheet: 'w2', x: 392, y: 617, w: 159, h: 142, anchorOffsetX: 67, footTrimY: 1 },
  w2_r3_c3: { sheet: 'w2', x: 580, y: 614, w: 175, h: 145, anchorOffsetX: 52, footTrimY: 1 },
  w2_r3_c4: { sheet: 'w2', x: 779, y: 615, w: 163, h: 147, anchorOffsetX: 49, footTrimY: 1 },
  w2_r3_c5: { sheet: 'w2', x: 967, y: 615, w: 167, h: 145, anchorOffsetX: 49, footTrimY: 1 },
  w2_r3_c6: { sheet: 'w2', x: 1155, y: 616, w: 181, h: 144, anchorOffsetX: 57, footTrimY: 1 },
  w2_r3_c7: { sheet: 'w2', x: 1350, y: 617, w: 182, h: 146, anchorOffsetX: 55, footTrimY: 1 },
  w2_r4_c0: { sheet: 'w2', x: 17, y: 797, w: 145, h: 169, anchorOffsetX: 65, footTrimY: 1 },
  w2_r4_c1: { sheet: 'w2', x: 208, y: 801, w: 161, h: 165, anchorOffsetX: 59, footTrimY: 1 },
  w2_r4_c2: { sheet: 'w2', x: 399, y: 802, w: 177, h: 164, anchorOffsetX: 73, footTrimY: 1 },
  w2_r4_c3: { sheet: 'w2', x: 590, y: 800, w: 142, h: 166, anchorOffsetX: 69, footTrimY: 1 },
  w2_r4_c4: { sheet: 'w2', x: 779, y: 801, w: 181, h: 165, anchorOffsetX: 86, footTrimY: 1 },
  w2_r4_c5: { sheet: 'w2', x: 978, y: 802, w: 174, h: 164, anchorOffsetX: 63, footTrimY: 1 },
  w2_r4_c6: { sheet: 'w2', x: 1152, y: 803, w: 192, h: 163, anchorOffsetX: 89, footTrimY: 1 },
  w2_r4_c7: { sheet: 'w2', x: 1344, y: 803, w: 157, h: 163, anchorOffsetX: 93, footTrimY: 1 },

  // Sheet 3: Mage_Animation_Sprite_Sheet_on_Green_Screen_45ab3f81.png (Chaos Swirl, Floor Hex, Hex Prism, Hand-Orb Idle)
  w3_r0_c0: { sheet: 'w3', x: 15, y: 38, w: 169, h: 165, anchorOffsetX: 89, footTrimY: 1 },
  w3_r0_c1: { sheet: 'w3', x: 204, y: 38, w: 165, h: 164, anchorOffsetX: 88, footTrimY: 1 },
  w3_r0_c2: { sheet: 'w3', x: 394, y: 38, w: 163, h: 163, anchorOffsetX: 74, footTrimY: 1 },
  w3_r0_c3: { sheet: 'w3', x: 586, y: 38, w: 163, h: 163, anchorOffsetX: 70, footTrimY: 1 },
  w3_r0_c4: { sheet: 'w3', x: 782, y: 38, w: 158, h: 163, anchorOffsetX: 69, footTrimY: 1 },
  w3_r0_c5: { sheet: 'w3', x: 972, y: 45, w: 161, h: 161, anchorOffsetX: 67, footTrimY: 1 },
  w3_r0_c6: { sheet: 'w3', x: 1166, y: 47, w: 161, h: 161, anchorOffsetX: 65, footTrimY: 1 },
  w3_r0_c7: { sheet: 'w3', x: 1358, y: 61, w: 161, h: 151, anchorOffsetX: 68, footTrimY: 1 },
  w3_r1_c0: { sheet: 'w3', x: 18, y: 298, w: 149, h: 153, anchorOffsetX: 73, footTrimY: 1 },
  w3_r1_c1: { sheet: 'w3', x: 210, y: 298, w: 155, h: 153, anchorOffsetX: 73, footTrimY: 1 },
  w3_r1_c2: { sheet: 'w3', x: 401, y: 298, w: 155, h: 154, anchorOffsetX: 73, footTrimY: 1 },
  w3_r1_c3: { sheet: 'w3', x: 593, y: 298, w: 155, h: 153, anchorOffsetX: 72, footTrimY: 1 },
  w3_r1_c4: { sheet: 'w3', x: 784, y: 295, w: 156, h: 157, anchorOffsetX: 72, footTrimY: 1 },
  w3_r1_c5: { sheet: 'w3', x: 975, y: 296, w: 157, h: 156, anchorOffsetX: 73, footTrimY: 1 },
  w3_r1_c6: { sheet: 'w3', x: 1169, y: 296, w: 155, h: 156, anchorOffsetX: 70, footTrimY: 1 },
  w3_r1_c7: { sheet: 'w3', x: 1361, y: 295, w: 155, h: 157, anchorOffsetX: 71, footTrimY: 1 },
  w3_r2_c0: { sheet: 'w3', x: 20, y: 523, w: 157, h: 162, anchorOffsetX: 72, footTrimY: 1 },
  w3_r2_c1: { sheet: 'w3', x: 211, y: 519, w: 168, h: 167, anchorOffsetX: 71, footTrimY: 1 },
  w3_r2_c2: { sheet: 'w3', x: 400, y: 519, w: 171, h: 167, anchorOffsetX: 69, footTrimY: 1 },
  w3_r2_c3: { sheet: 'w3', x: 592, y: 518, w: 173, h: 170, anchorOffsetX: 66, footTrimY: 1 },
  w3_r2_c4: { sheet: 'w3', x: 783, y: 514, w: 175, h: 175, anchorOffsetX: 67, footTrimY: 1 },
  w3_r2_c5: { sheet: 'w3', x: 975, y: 514, w: 174, h: 175, anchorOffsetX: 67, footTrimY: 1 },
  w3_r2_c6: { sheet: 'w3', x: 1167, y: 516, w: 168, h: 173, anchorOffsetX: 69, footTrimY: 1 },
  w3_r2_c7: { sheet: 'w3', x: 1359, y: 519, w: 166, h: 170, anchorOffsetX: 71, footTrimY: 1 },
  w3_r3_c0: { sheet: 'w3', x: 19, y: 767, w: 156, h: 168, anchorOffsetX: 67, footTrimY: 1 },
  w3_r3_c1: { sheet: 'w3', x: 211, y: 767, w: 155, h: 168, anchorOffsetX: 67, footTrimY: 1 },
  w3_r3_c2: { sheet: 'w3', x: 403, y: 767, w: 154, h: 168, anchorOffsetX: 67, footTrimY: 1 },
  w3_r3_c3: { sheet: 'w3', x: 594, y: 767, w: 156, h: 168, anchorOffsetX: 71, footTrimY: 1 },
  w3_r3_c4: { sheet: 'w3', x: 786, y: 766, w: 154, h: 169, anchorOffsetX: 71, footTrimY: 1 },
  w3_r3_c5: { sheet: 'w3', x: 975, y: 767, w: 155, h: 168, anchorOffsetX: 71, footTrimY: 1 },
  w3_r3_c6: { sheet: 'w3', x: 1167, y: 768, w: 154, h: 167, anchorOffsetX: 70, footTrimY: 1 },
  w3_r3_c7: { sheet: 'w3', x: 1358, y: 768, w: 155, h: 167, anchorOffsetX: 71, footTrimY: 1 },

  // Sheet 4: Crimson_Sorceress_Magic_Sprite_Sheet_40d469e1.png (Hex Missile, Crimson Sphere Ultimate, Melee/Kick, Hex Crystal Shield/Hurt, Defeat/Victory)
  w4_r0_c0: { sheet: 'w4', x: 30, y: 40, w: 115, h: 152, anchorOffsetX: 59, footTrimY: 1 },
  w4_r0_c1: { sheet: 'w4', x: 216, y: 42, w: 128, h: 149, anchorOffsetX: 63, footTrimY: 1 },
  w4_r0_c2: { sheet: 'w4', x: 399, y: 38, w: 145, h: 152, anchorOffsetX: 57, footTrimY: 1 },
  w4_r0_c3: { sheet: 'w4', x: 581, y: 36, w: 167, h: 153, anchorOffsetX: 62, footTrimY: 1 },
  w4_r0_c4: { sheet: 'w4', x: 770, y: 33, w: 182, h: 156, anchorOffsetX: 54, footTrimY: 1 },
  w4_r0_c5: { sheet: 'w4', x: 979, y: 66, w: 159, h: 55, anchorOffsetX: 68, footTrimY: 1 },
  w4_r0_c6: { sheet: 'w4', x: 1166, y: 38, w: 174, h: 117, anchorOffsetX: 78, footTrimY: 1 },
  w4_r0_c7: { sheet: 'w4', x: 1368, y: 41, w: 126, h: 152, anchorOffsetX: 58, footTrimY: 1 },
  w4_r1_c0: { sheet: 'w4', x: 23, y: 233, w: 122, h: 152, anchorOffsetX: 57, footTrimY: 1 },
  w4_r1_c1: { sheet: 'w4', x: 215, y: 233, w: 133, h: 152, anchorOffsetX: 59, footTrimY: 1 },
  w4_r1_c2: { sheet: 'w4', x: 401, y: 213, w: 138, h: 169, anchorOffsetX: 68, footTrimY: 1 },
  w4_r1_c3: { sheet: 'w4', x: 578, y: 214, w: 177, h: 163, anchorOffsetX: 72, footTrimY: 1 },
  w4_r1_c4: { sheet: 'w4', x: 768, y: 212, w: 184, h: 171, anchorOffsetX: 86, footTrimY: 1 },
  w4_r1_c5: { sheet: 'w4', x: 964, y: 212, w: 188, h: 174, anchorOffsetX: 87, footTrimY: 1 },
  w4_r1_c6: { sheet: 'w4', x: 1157, y: 213, w: 187, h: 172, anchorOffsetX: 101, footTrimY: 1 },
  w4_r1_c7: { sheet: 'w4', x: 1344, y: 224, w: 150, h: 165, anchorOffsetX: 84, footTrimY: 1 },
  w4_r2_c0: { sheet: 'w4', x: 20, y: 423, w: 139, h: 153, anchorOffsetX: 65, footTrimY: 1 },
  w4_r2_c1: { sheet: 'w4', x: 201, y: 424, w: 168, h: 151, anchorOffsetX: 61, footTrimY: 1 },
  w4_r2_c2: { sheet: 'w4', x: 395, y: 420, w: 177, h: 156, anchorOffsetX: 79, footTrimY: 1 },
  w4_r2_c3: { sheet: 'w4', x: 591, y: 419, w: 158, h: 158, anchorOffsetX: 68, footTrimY: 1 },
  w4_r2_c4: { sheet: 'w4', x: 777, y: 422, w: 160, h: 156, anchorOffsetX: 68, footTrimY: 1 },
  w4_r2_c5: { sheet: 'w4', x: 966, y: 422, w: 184, h: 155, anchorOffsetX: 70, footTrimY: 1 },
  w4_r2_c6: { sheet: 'w4', x: 1175, y: 422, w: 155, h: 156, anchorOffsetX: 60, footTrimY: 1 },
  w4_r2_c7: { sheet: 'w4', x: 1369, y: 426, w: 133, h: 152, anchorOffsetX: 66, footTrimY: 1 },
  w4_r3_c0: { sheet: 'w4', x: 12, y: 619, w: 156, h: 156, anchorOffsetX: 67, footTrimY: 1 },
  w4_r3_c1: { sheet: 'w4', x: 202, y: 617, w: 170, h: 158, anchorOffsetX: 67, footTrimY: 1 },
  w4_r3_c2: { sheet: 'w4', x: 387, y: 638, w: 169, h: 135, anchorOffsetX: 74, footTrimY: 1 },
  w4_r3_c3: { sheet: 'w4', x: 579, y: 642, w: 179, h: 131, anchorOffsetX: 74, footTrimY: 1 },
  w4_r3_c4: { sheet: 'w4', x: 780, y: 613, w: 149, h: 164, anchorOffsetX: 63, footTrimY: 1 },
  w4_r3_c5: { sheet: 'w4', x: 966, y: 613, w: 154, h: 164, anchorOffsetX: 78, footTrimY: 1 },
  w4_r3_c6: { sheet: 'w4', x: 1157, y: 614, w: 174, h: 162, anchorOffsetX: 76, footTrimY: 1 },
  w4_r3_c7: { sheet: 'w4', x: 1359, y: 619, w: 148, h: 157, anchorOffsetX: 76, footTrimY: 1 },
  w4_r4_c0: { sheet: 'w4', x: 9, y: 870, w: 173, h: 90, anchorOffsetX: 77, footTrimY: 1 },
  w4_r4_c1: { sheet: 'w4', x: 200, y: 873, w: 164, h: 87, anchorOffsetX: 78, footTrimY: 1 },
  w4_r4_c2: { sheet: 'w4', x: 391, y: 865, w: 167, h: 95, anchorOffsetX: 79, footTrimY: 1 },
  w4_r4_c3: { sheet: 'w4', x: 582, y: 833, w: 161, h: 127, anchorOffsetX: 75, footTrimY: 1 },
  w4_r4_c4: { sheet: 'w4', x: 773, y: 812, w: 158, h: 162, anchorOffsetX: 79, footTrimY: 1 },
  w4_r4_c5: { sheet: 'w4', x: 965, y: 821, w: 160, h: 156, anchorOffsetX: 73, footTrimY: 1 },
  w4_r4_c6: { sheet: 'w4', x: 1154, y: 813, w: 190, h: 169, anchorOffsetX: 82, footTrimY: 1 },
  w4_r4_c7: { sheet: 'w4', x: 1344, y: 816, w: 165, h: 165, anchorOffsetX: 91, footTrimY: 1 },

  // Sheet 5: Red_Magic_Summoning_Sprite_Sheet_cb3e3004.png (39-frame crimson vortex summoning ritual)
  w5_r0_c1: { sheet: 'w5', x: 243, y: 94, w: 105, h: 85, anchorOffsetX: 88, footTrimY: 1 },
  w5_r0_c2: { sheet: 'w5', x: 416, y: 69, w: 125, h: 125, anchorOffsetX: 54, footTrimY: 1 },
  w5_r0_c3: { sheet: 'w5', x: 601, y: 55, w: 134, h: 135, anchorOffsetX: 56, footTrimY: 1 },
  w5_r0_c4: { sheet: 'w5', x: 794, y: 51, w: 135, h: 128, anchorOffsetX: 55, footTrimY: 1 },
  w5_r0_c5: { sheet: 'w5', x: 982, y: 41, w: 139, h: 153, anchorOffsetX: 62, footTrimY: 1 },
  w5_r0_c6: { sheet: 'w5', x: 1172, y: 38, w: 127, h: 151, anchorOffsetX: 59, footTrimY: 1 },
  w5_r0_c7: { sheet: 'w5', x: 1361, y: 28, w: 143, h: 166, anchorOffsetX: 60, footTrimY: 1 },
  w5_r1_c0: { sheet: 'w5', x: 26, y: 259, w: 147, h: 159, anchorOffsetX: 64, footTrimY: 1 },
  w5_r1_c1: { sheet: 'w5', x: 218, y: 254, w: 147, h: 164, anchorOffsetX: 62, footTrimY: 1 },
  w5_r1_c2: { sheet: 'w5', x: 410, y: 251, w: 143, h: 167, anchorOffsetX: 67, footTrimY: 1 },
  w5_r1_c3: { sheet: 'w5', x: 595, y: 246, w: 147, h: 171, anchorOffsetX: 69, footTrimY: 1 },
  w5_r1_c4: { sheet: 'w5', x: 786, y: 246, w: 154, h: 172, anchorOffsetX: 74, footTrimY: 1 },
  w5_r1_c5: { sheet: 'w5', x: 977, y: 246, w: 153, h: 170, anchorOffsetX: 70, footTrimY: 1 },
  w5_r1_c6: { sheet: 'w5', x: 1166, y: 246, w: 154, h: 170, anchorOffsetX: 73, footTrimY: 1 },
  w5_r1_c7: { sheet: 'w5', x: 1360, y: 248, w: 152, h: 166, anchorOffsetX: 66, footTrimY: 1 },
  w5_r2_c0: { sheet: 'w5', x: 23, y: 458, w: 153, h: 177, anchorOffsetX: 65, footTrimY: 1 },
  w5_r2_c1: { sheet: 'w5', x: 216, y: 456, w: 152, h: 177, anchorOffsetX: 68, footTrimY: 1 },
  w5_r2_c2: { sheet: 'w5', x: 407, y: 455, w: 151, h: 178, anchorOffsetX: 63, footTrimY: 1 },
  w5_r2_c3: { sheet: 'w5', x: 597, y: 451, w: 150, h: 181, anchorOffsetX: 65, footTrimY: 1 },
  w5_r2_c4: { sheet: 'w5', x: 787, y: 451, w: 151, h: 176, anchorOffsetX: 78, footTrimY: 1 },
  w5_r2_c5: { sheet: 'w5', x: 977, y: 450, w: 152, h: 173, anchorOffsetX: 69, footTrimY: 1 },
  w5_r2_c6: { sheet: 'w5', x: 1168, y: 447, w: 144, h: 174, anchorOffsetX: 67, footTrimY: 1 },
  w5_r2_c7: { sheet: 'w5', x: 1357, y: 444, w: 152, h: 171, anchorOffsetX: 73, footTrimY: 1 },
  w5_r3_c0: { sheet: 'w5', x: 21, y: 657, w: 146, h: 150, anchorOffsetX: 65, footTrimY: 1 },
  w5_r3_c1: { sheet: 'w5', x: 209, y: 656, w: 148, h: 146, anchorOffsetX: 66, footTrimY: 1 },
  w5_r3_c2: { sheet: 'w5', x: 400, y: 655, w: 148, h: 144, anchorOffsetX: 60, footTrimY: 1 },
  w5_r3_c3: { sheet: 'w5', x: 590, y: 655, w: 160, h: 144, anchorOffsetX: 68, footTrimY: 1 },
  w5_r3_c4: { sheet: 'w5', x: 782, y: 652, w: 158, h: 142, anchorOffsetX: 63, footTrimY: 1 },
  w5_r3_c5: { sheet: 'w5', x: 971, y: 653, w: 159, h: 146, anchorOffsetX: 63, footTrimY: 1 },
  w5_r3_c6: { sheet: 'w5', x: 1163, y: 654, w: 158, h: 147, anchorOffsetX: 83, footTrimY: 1 },
  w5_r3_c7: { sheet: 'w5', x: 1353, y: 655, w: 160, h: 149, anchorOffsetX: 86, footTrimY: 1 },
  w5_r4_c0: { sheet: 'w5', x: 22, y: 827, w: 154, h: 152, anchorOffsetX: 64, footTrimY: 1 },
  w5_r4_c1: { sheet: 'w5', x: 215, y: 827, w: 153, h: 153, anchorOffsetX: 75, footTrimY: 1 },
  w5_r4_c2: { sheet: 'w5', x: 405, y: 824, w: 153, h: 148, anchorOffsetX: 72, footTrimY: 1 },
  w5_r4_c3: { sheet: 'w5', x: 595, y: 823, w: 156, h: 154, anchorOffsetX: 75, footTrimY: 1 },
  w5_r4_c4: { sheet: 'w5', x: 786, y: 823, w: 154, h: 154, anchorOffsetX: 71, footTrimY: 1 },
  w5_r4_c5: { sheet: 'w5', x: 978, y: 825, w: 153, h: 153, anchorOffsetX: 72, footTrimY: 1 },
  w5_r4_c6: { sheet: 'w5', x: 1169, y: 828, w: 149, h: 156, anchorOffsetX: 72, footTrimY: 1 },
  w5_r4_c7: { sheet: 'w5', x: 1358, y: 828, w: 147, h: 155, anchorOffsetX: 74, footTrimY: 1 },
} as const satisfies Record<string, WandaSpriteSpec>;

export const WANDA_SPRITE_RECTS: Record<WandaSpriteKey, WandaSpriteSpec> = {
  ...RAW_CELLS,
  front: RAW_CELLS.w1_r0_c0,
  back: RAW_CELLS.w1_r0_c1,
  side: RAW_CELLS.w1_r0_c2,
  powerMove5: RAW_CELLS.w4_r1_c4,
};

/** Scale so Wanda (~162px agile combat height) stands ~118 arena units tall beside Doom (128) */
export const WANDA_SPRITE_WORLD_SCALE = 118 / 162;

/** Every movement animation has 16–30 pre-baked frames synthesized smoothly across all 5 Wanda sprite sheets */
export const WANDA_ANIMATION_FRAME_COUNTS: Record<WandaAnimationKey, number> = {
  idle: 22,
  walk: 24,
  run: 22,
  dash: 18,
  jump: 18,
  fall: 16,
  land: 18,
  crouch: 18,
  block: 18,
  hurt: 18,
  defeated: 18,
  attackLight: 20,
  attackHeavy: 24,
  telekinesis: 22,
  realityDistortion: 24,
  chaosRepulse: 22,
  teleport: 28,
  ultimateWave: 30,
  victory: 24,
};

const PRIORITY_BAKE_ORDER: WandaAnimationKey[] = [
  'idle',
  'walk',
  'run',
  'jump',
  'fall',
  'land',
  'attackLight',
  'attackHeavy',
  'telekinesis',
  'realityDistortion',
  'chaosRepulse',
  'block',
  'hurt',
  'crouch',
  'dash',
  'teleport',
  'ultimateWave',
  'victory',
  'defeated',
];

const IDLE_ORB_SEQUENCE: WandaSpriteKey[] = [
  'w3_r3_c0',
  'w3_r3_c1',
  'w3_r3_c2',
  'w3_r3_c3',
  'w3_r3_c4',
  'w3_r3_c5',
  'w3_r3_c6',
  'w3_r3_c7',
];

const WALK_SEQUENCE: WandaSpriteKey[] = [
  'w1_r1_c0',
  'w1_r1_c1',
  'w1_r1_c2',
  'w1_r1_c3',
  'w1_r1_c4',
  'w1_r1_c5',
  'w1_r1_c6',
  'w1_r1_c7',
];

const RUN_SEQUENCE: WandaSpriteKey[] = [
  'w1_r3_c0',
  'w1_r3_c1',
  'w1_r3_c2',
  'w1_r3_c3',
  'w1_r3_c4',
  'w1_r3_c5',
  'w1_r3_c6',
  'w1_r3_c7',
];

const DASH_SEQUENCE: WandaSpriteKey[] = [
  'w2_r1_c0',
  'w2_r1_c1',
  'w2_r1_c2',
  'w2_r1_c3',
  'w2_r1_c4',
  'w2_r1_c5',
  'w2_r1_c6',
  'w2_r1_c7',
];

const JUMP_SEQUENCE: WandaSpriteKey[] = [
  'w2_r0_c0',
  'w2_r0_c1',
  'w2_r0_c2',
  'w2_r0_c3',
  'w2_r0_c4',
  'w2_r0_c5',
];

const FALL_SEQUENCE: WandaSpriteKey[] = [
  'w2_r0_c4',
  'w2_r0_c5',
  'w2_r2_c2',
  'w2_r2_c3',
];

const LAND_SEQUENCE: WandaSpriteKey[] = [
  'w2_r0_c5',
  'w2_r0_c6',
  'w2_r0_c7',
  'w1_r4_c3',
  'w1_r4_c4',
  'w1_r2_c0',
];

const CROUCH_SEQUENCE: WandaSpriteKey[] = [
  'w1_r4_c5',
  'w1_r4_c6',
  'w1_r4_c7',
  'w1_r4_c6',
];

const BLOCK_SEQUENCE: WandaSpriteKey[] = [
  'w4_r3_c0',
  'w4_r3_c1',
  'w4_r3_c2',
  'w4_r3_c3',
];

const HURT_SEQUENCE: WandaSpriteKey[] = [
  'w4_r3_c4',
  'w4_r3_c5',
  'w4_r3_c6',
  'w4_r3_c7',
];

const DEFEATED_SEQUENCE: WandaSpriteKey[] = [
  'w4_r3_c6',
  'w4_r3_c7',
  'w4_r4_c0',
  'w4_r4_c1',
  'w4_r4_c2',
];

const BASE_ATTACK_SEQUENCE: WandaSpriteKey[] = [
  'w2_r3_c0',
  'w2_r3_c1',
  'w2_r3_c2',
  'w2_r3_c3',
  'w2_r3_c4',
  'w2_r3_c5',
  'w2_r3_c6',
  'w2_r3_c7',
];

const HEAVY_ATTACK_SEQUENCE: WandaSpriteKey[] = [
  'w2_r4_c0',
  'w2_r4_c1',
  'w2_r4_c2',
  'w2_r4_c3',
  'w2_r4_c4',
  'w2_r4_c5',
  'w2_r4_c6',
  'w4_r2_c2',
  'w4_r2_c3',
];

const TELEKINESIS_SEQUENCE: WandaSpriteKey[] = [
  'w3_r2_c0',
  'w3_r2_c1',
  'w3_r2_c2',
  'w3_r2_c3',
  'w3_r2_c4',
  'w3_r2_c5',
  'w3_r2_c6',
  'w3_r2_c7',
];

const REALITY_DISTORTION_SEQUENCE: WandaSpriteKey[] = [
  'w4_r0_c0',
  'w4_r0_c1',
  'w4_r0_c2',
  'w4_r0_c3',
  'w4_r0_c4',
  'w4_r0_c7',
];

const CHAOS_REPULSE_SEQUENCE: WandaSpriteKey[] = [
  'w3_r1_c0',
  'w3_r1_c1',
  'w3_r1_c2',
  'w3_r1_c3',
  'w3_r1_c4',
  'w3_r1_c5',
  'w3_r1_c6',
  'w3_r1_c7',
];

const PORTAL_TELEPORT_SEQUENCE: WandaSpriteKey[] = [
  'w5_r0_c1',
  'w5_r0_c3',
  'w5_r0_c5',
  'w5_r0_c7',
  'w5_r1_c0',
  'w5_r1_c2',
  'w5_r1_c4',
  'w5_r1_c6',
  'w5_r2_c0',
  'w5_r2_c2',
  'w5_r2_c4',
  'w5_r2_c6',
  'w5_r3_c0',
  'w5_r3_c3',
  'w5_r3_c6',
  'w5_r4_c1',
  'w5_r4_c4',
  'w5_r4_c7',
];

const ULTIMATE_WAVE_SEQUENCE: WandaSpriteKey[] = [
  'w4_r1_c0',
  'w4_r1_c1',
  'w4_r1_c2',
  'w4_r1_c3',
  'w4_r1_c4',
  'w4_r1_c5',
  'w4_r1_c6',
  'w4_r1_c7',
];

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

export function selectWandaAnimationKey(
  body: Pick<ActiveFighterBody, 'animState' | 'attackPhase' | 'currentAbility' | 'vy' | 'vx'>,
  _state?: Pick<FighterBattleState, 'buffs'> | null
): WandaAnimationKey {
  switch (body.animState) {
    case 'walk':
      return 'walk';
    case 'run':
      return Math.abs(body.vx) > 400 ? 'dash' : 'run';
    case 'jump':
      return 'jump';
    case 'fall':
      return 'fall';
    case 'land':
      return 'land';
    case 'crouch':
      return 'crouch';
    case 'block':
      return 'block';
    case 'hit':
    case 'knockback':
      return 'hurt';
    case 'defeated':
      return 'defeated';
    case 'lightAttack':
      return 'attackLight';
    case 'heavyAttack':
      return 'attackHeavy';
    case 'specialAttack': {
      const slot = body.currentAbility?.slot;
      if (slot === 'special1') return 'telekinesis';
      if (slot === 'special2') return 'realityDistortion';
      if (slot === 'special3') return 'chaosRepulse';
      return 'telekinesis';
    }
    case 'ultimate':
      return 'ultimateWave';
    case 'victory':
      return 'victory';
    case 'idle':
    default:
      return 'idle';
  }
}

export function selectWandaAnimationSpec(
  body: Pick<
    ActiveFighterBody,
    'animState' | 'animTimerMs' | 'walkDistance' | 'attackPhase' | 'attackTimerMs' | 'currentAbility' | 'vy' | 'vx'
  >,
  state?: Pick<FighterBattleState, 'buffs'> | null
): { key: WandaAnimationKey; frameIndex: number; frameCount: number } {
  const key = selectWandaAnimationKey(body, state);
  const frameCount = WANDA_ANIMATION_FRAME_COUNTS[key];
  let frameIndex = 0;

  if (
    key === 'attackLight' ||
    key === 'attackHeavy' ||
    key === 'telekinesis' ||
    key === 'realityDistortion' ||
    key === 'chaosRepulse' ||
    key === 'teleport' ||
    key === 'ultimateWave'
  ) {
    const ab = body.currentAbility;
    if (ab && body.attackPhase !== 'none') {
      const sMs = Math.max(1, ab.startupMs);
      const aMs = Math.max(1, ab.activeMs);
      const rMs = Math.max(1, ab.recoveryMs);
      let norm = 0;
      if (body.attackPhase === 'startup') {
        const p = 1 - Math.max(0, Math.min(1, body.attackTimerMs / sMs));
        norm = p * 0.28;
      } else if (body.attackPhase === 'active') {
        const p = 1 - Math.max(0, Math.min(1, body.attackTimerMs / aMs));
        norm = 0.28 + p * 0.44;
      } else {
        const p = 1 - Math.max(0, Math.min(1, body.attackTimerMs / rMs));
        norm = 0.72 + p * 0.28;
      }
      frameIndex = Math.min(frameCount - 1, Math.max(0, Math.floor(norm * frameCount)));
    } else {
      frameIndex = Math.floor((body.animTimerMs / 28) % frameCount);
    }
    return { key, frameIndex, frameCount };
  }

  if (key === 'walk') {
    const strideCyclePx = 94;
    const phase = (body.walkDistance % strideCyclePx) / strideCyclePx;
    frameIndex = Math.floor(phase * frameCount) % frameCount;
    return { key, frameIndex, frameCount };
  }
  if (key === 'run') {
    const strideCyclePx = 124;
    const phase = (body.walkDistance % strideCyclePx) / strideCyclePx;
    frameIndex = Math.floor(phase * frameCount) % frameCount;
    return { key, frameIndex, frameCount };
  }

  if (key === 'jump') {
    frameIndex = Math.min(frameCount - 1, Math.floor(body.animTimerMs / 18));
  } else if (key === 'land') {
    frameIndex = Math.min(frameCount - 1, Math.floor(body.animTimerMs / 13));
  } else if (key === 'hurt') {
    frameIndex = Math.min(frameCount - 1, Math.floor(body.animTimerMs / 22));
  } else if (key === 'defeated') {
    frameIndex = Math.min(frameCount - 1, Math.floor(body.animTimerMs / 24));
  } else if (key === 'crouch') {
    const raw = Math.floor(body.animTimerMs / 32);
    frameIndex = raw < 6 ? raw : 6 + ((raw - 6) % (frameCount - 6));
  } else if (key === 'block') {
    const raw = Math.floor(body.animTimerMs / 30);
    frameIndex = raw < 5 ? raw : 5 + ((raw - 5) % (frameCount - 5));
  } else if (key === 'victory') {
    const raw = Math.floor(body.animTimerMs / 34);
    frameIndex = raw < 8 ? raw : 8 + ((raw - 8) % (frameCount - 8));
  } else if (key === 'dash') {
    frameIndex = Math.floor(body.animTimerMs / 24) % frameCount;
  } else if (key === 'fall') {
    frameIndex = Math.floor(body.animTimerMs / 34) % frameCount;
  } else {
    frameIndex = Math.floor(body.animTimerMs / 44) % frameCount;
  }

  return { key, frameIndex, frameCount };
}

export interface WandaBakedAnimation {
  frames: HTMLCanvasElement[];
  canvasWidth: number;
  canvasHeight: number;
  anchorX: number;
  footY: number;
}

export interface WandaBakedVfx {
  canvas: HTMLCanvasElement;
  spec: WandaSpriteSpec;
}

class WandaSpriteSheetCache {
  private loadStarted = false;
  private spritesSliced = false;
  private ready = false;
  private bakeQueue: WandaAnimationKey[] = [];
  private bakeScheduled = false;
  private loadingSheets = new Set<WandaSheetId>();
  private images = new Map<WandaSheetId, HTMLImageElement>();
  private rawSprites = new Map<WandaSpriteKey, HTMLCanvasElement>();
  private animations = new Map<WandaAnimationKey, WandaBakedAnimation>();
  private vfxSprites = new Map<string, WandaBakedVfx>();

  private loadSheet(sheetId: WandaSheetId, onReady?: () => void): void {
    if (this.images.has(sheetId)) {
      onReady?.();
      return;
    }
    if (this.loadingSheets.has(sheetId) || typeof Image === 'undefined') return;
    this.loadingSheets.add(sheetId);

    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      this.loadingSheets.delete(sheetId);
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        this.images.set(sheetId, img);
        onReady?.();
        if (
          this.loadStarted &&
          this.images.size === Object.keys(WANDA_SHEET_URLS).length &&
          !this.spritesSliced
        ) {
          this.bakeAll();
        }
      }
    };
    img.onerror = () => {
      this.loadingSheets.delete(sheetId);
      this.loadStarted = false;
    };
    img.src = WANDA_SHEET_URLS[sheetId];
  }

  public ensurePortraitLoaded(): void {
    if (this.rawSprites.has('front') || typeof Image === 'undefined' || typeof document === 'undefined') {
      return;
    }
    const portraitSheet = WANDA_SPRITE_RECTS.front.sheet;
    this.loadSheet(portraitSheet, () => {
      this.ensureRawSprite('front');
    });
  }

  public isPortraitReady(): boolean {
    return this.spritesSliced || this.rawSprites.has('front');
  }

  public getPortraitSprite(): HTMLCanvasElement | null {
    this.ensurePortraitLoaded();
    return this.ensureRawSprite('front');
  }

  public ensureLoaded(): void {
    if (this.loadStarted || typeof Image === 'undefined' || typeof document === 'undefined') return;
    this.loadStarted = true;

    const sheetIds = Object.keys(WANDA_SHEET_URLS) as WandaSheetId[];
    if (this.images.size === sheetIds.length && !this.spritesSliced) {
      this.bakeAll();
      return;
    }
    for (const sheetId of sheetIds) {
      this.loadSheet(sheetId);
    }
  }

  public isReady(): boolean {
    return this.ready;
  }

  public isSpritesReady(): boolean {
    return this.spritesSliced;
  }

  private ensureRawSprite(key: WandaSpriteKey): HTMLCanvasElement | null {
    const existing = this.rawSprites.get(key);
    if (existing) return existing;
    const spec = WANDA_SPRITE_RECTS[key];
    if (!spec) return null;
    const img = this.images.get(spec.sheet);
    if (!img) return null;
    const canvas = this.sliceAndKeyGreenscreenSprite(img, spec);
    if (canvas) {
      this.rawSprites.set(key, canvas);
      return canvas;
    }
    return null;
  }

  public getRawSprite(key: WandaSpriteKey): HTMLCanvasElement | null {
    if (!this.loadStarted) this.ensureLoaded();
    return this.ensureRawSprite(key);
  }

  public getAnimationFrame(
    key: WandaAnimationKey,
    frameIndex: number
  ): {
    canvas: HTMLCanvasElement;
    anchorX: number;
    footY: number;
  } | null {
    if (!this.loadStarted) this.ensureLoaded();
    let anim = this.animations.get(key);
    if (!anim && this.spritesSliced) {
      this.bakeAnimationSet(key, WANDA_ANIMATION_FRAME_COUNTS[key]);
      anim = this.animations.get(key);
    }
    if (!anim || anim.frames.length === 0) return null;
    const idx = ((frameIndex % anim.frames.length) + anim.frames.length) % anim.frames.length;
    return {
      canvas: anim.frames[idx],
      anchorX: anim.anchorX,
      footY: anim.footY,
    };
  }

  public getVfxSprite(key: 'chaosBlastVfx'): WandaBakedVfx | null {
    if (!this.loadStarted) this.ensureLoaded();
    return this.vfxSprites.get(key) ?? null;
  }

  private bakeAll(): void {
    this.ensureRawSprite('front');

    // w4_r0_c5 is already a standalone flying crimson hexagon missile + flame tail
    const blastSrc = this.ensureRawSprite('w4_r0_c5');
    if (blastSrc) {
      this.vfxSprites.set('chaosBlastVfx', {
        canvas: blastSrc,
        spec: createWandaVfxSpec(blastSrc),
      });
    }

    this.spritesSliced = true;

    this.bakeAnimationSet('idle', WANDA_ANIMATION_FRAME_COUNTS.idle);

    this.bakeQueue = PRIORITY_BAKE_ORDER.filter((k) => !this.animations.has(k));
    this.scheduleNextBakeBatch();
  }

  private scheduleNextBakeBatch(): void {
    if (this.bakeScheduled) return;
    if (this.bakeQueue.length === 0) {
      this.ready = this.animations.size === PRIORITY_BAKE_ORDER.length;
      return;
    }
    this.bakeScheduled = true;
    const runBatch = () => {
      this.bakeScheduled = false;
      const nextKey = this.bakeQueue.shift();
      if (nextKey && !this.animations.has(nextKey)) {
        this.bakeAnimationSet(nextKey, WANDA_ANIMATION_FRAME_COUNTS[nextKey]);
      }
      if (this.bakeQueue.length > 0) {
        this.scheduleNextBakeBatch();
      } else {
        this.ready = this.animations.size === PRIORITY_BAKE_ORDER.length;
      }
    };
    if (typeof window !== 'undefined' && 'requestAnimationFrame' in window) {
      window.requestAnimationFrame(runBatch);
    } else {
      setTimeout(runBatch, 0);
    }
  }

  /**
   * Keys out the #00FF00 greenscreen cleanly (border flood-fill + enclosed loops) and
   * un-premultiplies green/chartreuse halo bleed back to pure black ink or translucent
   * crimson energy since Wanda's palette is strictly scarlet red, brown hair, and black ink.
   */
  private sliceAndKeyGreenscreenSprite(
    img: HTMLImageElement,
    spec: WandaSpriteSpec
  ): HTMLCanvasElement | null {
    const pad = 1;
    const cw = spec.w + pad * 2;
    const ch = spec.h + pad * 2;
    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;

    ctx.fillStyle = '#0af910';
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(img, spec.x, spec.y, spec.w, spec.h, pad, pad, spec.w, spec.h);

    const imageData = ctx.getImageData(0, 0, cw, ch);
    const data = imageData.data;
    const total = cw * ch;
    const visited = new Uint8Array(total);
    const cleared = new Uint8Array(total);
    const queue = new Int32Array(total);
    let head = 0;
    let tail = 0;

    const isChromaGreen = (idx: number) => {
      const p = idx * 4;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      return g >= 184 && r <= 96 && b <= 78 && g - (r > b ? r : b) >= 110;
    };

    const tryEnqueue = (idx: number) => {
      if (visited[idx]) return;
      if (isChromaGreen(idx)) {
        visited[idx] = 1;
        cleared[idx] = 1;
        queue[tail++] = idx;
      }
    };

    for (let x = 0; x < cw; x++) {
      tryEnqueue(x);
      tryEnqueue((ch - 1) * cw + x);
    }
    for (let y = 1; y < ch - 1; y++) {
      tryEnqueue(y * cw);
      tryEnqueue(y * cw + (cw - 1));
    }

    while (head < tail) {
      const idx = queue[head++];
      const x = idx % cw;
      const y = (idx - x) / cw;
      if (x > 0) tryEnqueue(idx - 1);
      if (x + 1 < cw) tryEnqueue(idx + 1);
      if (y > 0) tryEnqueue(idx - cw);
      if (y + 1 < ch) tryEnqueue(idx + cw);
    }

    // Clear enclosed greenscreen pockets between hair curls, legs, and inside chaos swirls/hexes
    const compVis = new Uint8Array(total);
    for (let i = 0; i < total; i++) {
      if (cleared[i] || compVis[i] || !isChromaGreen(i)) continue;
      const stack = [i];
      const members: number[] = [];
      compVis[i] = 1;
      let sumG = 0;
      let sumRB = 0;

      while (stack.length > 0) {
        const cur = stack.pop()!;
        members.push(cur);
        const p = cur * 4;
        sumG += data[p + 1];
        sumRB += Math.max(data[p], data[p + 2]);

        const cx = cur % cw;
        const neighbors = [cur - 1, cur + 1, cur - cw, cur + cw];
        for (let n = 0; n < neighbors.length; n++) {
          const ni = neighbors[n];
          if (ni < 0 || ni >= total || cleared[ni] || compVis[ni]) continue;
          const nx = ni % cw;
          if (Math.abs(nx - cx) > 1) continue;
          if (isChromaGreen(ni)) {
            compVis[ni] = 1;
            stack.push(ni);
          }
        }
      }

      const cnt = members.length;
      const avgG = sumG / cnt;
      const avgRB = sumRB / cnt;
      if (cnt >= 4 && avgG >= 195 && avgRB <= 76) {
        for (let m = 0; m < cnt; m++) {
          cleared[members[m]] = 1;
        }
      }
    }

    // Strip chartreuse/green outer rim bleed and un-premultiply edge AA back to crisp crimson/black
    for (let idx = 0; idx < total; idx++) {
      const p = idx * 4;
      if (cleared[idx]) {
        data[p + 3] = 0;
        continue;
      }

      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];

      if (g > r + 6 && g > b + 20) {
        const expectedG = r > b ? Math.round(b + (r - b) * 0.14) : Math.max(r, b);
        const bgFrac = Math.min(1, Math.max(0, (g - expectedG) / 236));
        const nextAlpha = Math.round((1 - bgFrac) * 255);
        if (nextAlpha <= 18) {
          data[p + 3] = 0;
        } else {
          const alphaF = nextAlpha / 255;
          data[p] = Math.min(255, Math.max(0, Math.round((r - bgFrac * 8) / alphaF)));
          data[p + 1] = Math.min(255, expectedG);
          data[p + 2] = Math.min(255, Math.max(0, Math.round((b - bgFrac * 10) / alphaF)));
          data[p + 3] = nextAlpha;
        }
        continue;
      }

      const x = idx % cw;
      const y = (idx - x) / cw;
      const touchesCleared =
        (x > 0 && cleared[idx - 1]) ||
        (x + 1 < cw && cleared[idx + 1]) ||
        (y > 0 && cleared[idx - cw]) ||
        (y + 1 < ch && cleared[idx + cw]);

      if (touchesCleared && g > b + 36 && r < 205 && g > r * 0.55) {
        const bgFrac = Math.min(0.85, Math.max(0, (g - b) / 245));
        const nextAlpha = Math.round((1 - bgFrac * 0.65) * 255);
        data[p] = Math.min(255, Math.round(r * 1.12));
        data[p + 1] = Math.min(255, b + 12);
        data[p + 3] = Math.max(24, nextAlpha);
      }
    }

    ctx.putImageData(imageData, 0, 0);
    return canvas;
  }

  private bakeAnimationSet(key: WandaAnimationKey, count: number): void {
    if (this.animations.has(key)) return;
    const canvasWidth = 260;
    const canvasHeight = 230;
    const anchorX = 130;
    const footY = 212;
    const frames: HTMLCanvasElement[] = [];

    for (let i = 0; i < count; i++) {
      const frame = document.createElement('canvas');
      frame.width = canvasWidth;
      frame.height = canvasHeight;
      const ctx = frame.getContext('2d');
      if (ctx) {
        this.renderSynthesizedFrame(ctx, key, i, count, anchorX, footY);
      }
      frames.push(frame);
    }

    this.animations.set(key, {
      frames,
      canvasWidth,
      canvasHeight,
      anchorX,
      footY,
    });
  }

  private drawRawPose(
    ctx: CanvasRenderingContext2D,
    spriteKey: WandaSpriteKey,
    destAnchorX: number,
    destFootY: number,
    opts?: {
      alpha?: number;
      scaleX?: number;
      scaleY?: number;
      leanRad?: number;
      bobY?: number;
    }
  ): void {
    const src = this.ensureRawSprite(spriteKey);
    const spec = WANDA_SPRITE_RECTS[spriteKey];
    if (!src) return;

    const alpha = opts?.alpha ?? 1;
    if (alpha <= 0.01) return;

    const sx = opts?.scaleX ?? 1;
    const sy = opts?.scaleY ?? 1;
    const bobY = opts?.bobY ?? 0;
    const leanRad = opts?.leanRad ?? 0;
    const srcAnchor = spec.anchorOffsetX + 1;
    const srcFoot = spec.h + 1 - spec.footTrimY;

    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.translate(destAnchorX, destFootY + bobY);
    if (Math.abs(leanRad) > 0.001) {
      ctx.translate(0, -60);
      ctx.rotate(leanRad);
      ctx.translate(0, 60);
    }
    ctx.scale(sx, sy);
    ctx.drawImage(src, -srcAnchor, -srcFoot);
    ctx.restore();
  }

  private drawSequenceBlend(
    ctx: CanvasRenderingContext2D,
    sequence: WandaSpriteKey[],
    progress: number,
    loop: boolean,
    destAnchorX: number,
    destFootY: number,
    opts?: {
      bobY?: number;
      leanRad?: number;
      scaleX?: number;
      scaleY?: number;
      alpha?: number;
    }
  ): void {
    const len = sequence.length;
    if (len === 0) return;

    let idxA = 0;
    let idxB = 0;
    let frac = 0;

    if (loop) {
      const wrapped = ((progress % 1) + 1) % 1;
      const pos = wrapped * len;
      idxA = Math.floor(pos) % len;
      idxB = (idxA + 1) % len;
      frac = easeInOutCubic(pos - Math.floor(pos));
    } else {
      const clamped = Math.max(0, Math.min(1, progress));
      const pos = clamped * (len - 1);
      idxA = Math.min(len - 1, Math.floor(pos));
      idxB = Math.min(len - 1, idxA + 1);
      frac = easeInOutCubic(pos - idxA);
    }

    const baseAlpha = opts?.alpha ?? 1;
    if (idxA === idxB || frac <= 0.02) {
      this.drawRawPose(ctx, sequence[idxA], destAnchorX, destFootY, {
        ...opts,
        alpha: baseAlpha,
      });
    } else if (frac >= 0.98) {
      this.drawRawPose(ctx, sequence[idxB], destAnchorX, destFootY, {
        ...opts,
        alpha: baseAlpha,
      });
    } else {
      this.drawRawPose(ctx, sequence[idxA], destAnchorX, destFootY, {
        ...opts,
        alpha: baseAlpha * Math.min(1, 1 - frac * 0.42),
      });
      this.drawRawPose(ctx, sequence[idxB], destAnchorX, destFootY, {
        ...opts,
        alpha: baseAlpha * frac,
      });
    }
  }

  private renderSynthesizedFrame(
    ctx: CanvasRenderingContext2D,
    key: WandaAnimationKey,
    idx: number,
    count: number,
    ax: number,
    fy: number
  ): void {
    const cycle = (idx / count) * Math.PI * 2;
    const norm = count > 1 ? idx / (count - 1) : 0;

    switch (key) {
      case 'idle': {
        const breath = Math.sin(cycle);
        this.drawSequenceBlend(ctx, IDLE_ORB_SEQUENCE, idx / count, true, ax, fy, {
          bobY: breath * 1.3,
          scaleY: 1 + breath * 0.012,
        });
        break;
      }

      case 'walk': {
        const stepBob = -Math.abs(Math.sin(cycle * 2)) * 2.0;
        this.drawSequenceBlend(ctx, WALK_SEQUENCE, idx / count, true, ax, fy, {
          bobY: stepBob,
          leanRad: 0.015 + Math.sin(cycle * 2) * 0.012,
        });
        break;
      }

      case 'run': {
        const stepBob = -Math.abs(Math.sin(cycle * 2)) * 3.0;
        this.drawSequenceBlend(ctx, RUN_SEQUENCE, idx / count, true, ax, fy, {
          bobY: stepBob,
          leanRad: 0.03 + Math.sin(cycle * 2) * 0.016,
        });
        break;
      }

      case 'dash': {
        this.drawSequenceBlend(ctx, DASH_SEQUENCE, norm, false, ax - 12, fy, {
          alpha: 0.22,
          leanRad: 0.04,
        });
        this.drawSequenceBlend(ctx, DASH_SEQUENCE, norm, false, ax + 4, fy);
        break;
      }

      case 'jump': {
        this.drawSequenceBlend(ctx, JUMP_SEQUENCE, norm, false, ax, fy, {
          bobY: -Math.sin(norm * Math.PI * 0.65) * 6,
        });
        break;
      }

      case 'fall': {
        this.drawSequenceBlend(ctx, FALL_SEQUENCE, idx / count, true, ax, fy, {
          bobY: Math.sin(cycle) * 2.5,
        });
        break;
      }

      case 'land': {
        this.drawSequenceBlend(ctx, LAND_SEQUENCE, norm, false, ax, fy, {
          scaleY: norm < 0.45 ? 1 - Math.sin(norm * Math.PI) * 0.04 : 1,
        });
        break;
      }

      case 'crouch': {
        this.drawSequenceBlend(ctx, CROUCH_SEQUENCE, Math.min(1, norm * 1.25), false, ax, fy);
        break;
      }

      case 'block': {
        const p = norm < 0.3 ? norm / 0.3 : 1;
        this.drawSequenceBlend(ctx, BLOCK_SEQUENCE, p, false, ax, fy, {
          bobY: norm >= 0.3 ? Math.sin(((norm - 0.3) / 0.7) * Math.PI * 2) * 1.2 : 0,
        });
        break;
      }

      case 'hurt': {
        this.drawSequenceBlend(ctx, HURT_SEQUENCE, norm, false, ax - Math.sin(norm * Math.PI) * 8, fy);
        break;
      }

      case 'defeated': {
        this.drawSequenceBlend(ctx, DEFEATED_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'attackLight': {
        this.drawSequenceBlend(ctx, BASE_ATTACK_SEQUENCE, norm, false, ax + Math.sin(norm * Math.PI) * 8, fy);
        break;
      }

      case 'attackHeavy': {
        this.drawSequenceBlend(ctx, HEAVY_ATTACK_SEQUENCE, norm, false, ax + Math.sin(norm * Math.PI) * 10, fy);
        break;
      }

      case 'telekinesis': {
        this.drawSequenceBlend(ctx, TELEKINESIS_SEQUENCE, norm, false, ax, fy, {
          bobY: -Math.sin(norm * Math.PI) * 5,
        });
        break;
      }

      case 'realityDistortion': {
        this.drawSequenceBlend(ctx, REALITY_DISTORTION_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'chaosRepulse': {
        this.drawSequenceBlend(ctx, CHAOS_REPULSE_SEQUENCE, norm, false, ax + Math.sin(norm * Math.PI) * 6, fy);
        break;
      }

      case 'teleport': {
        this.drawSequenceBlend(ctx, PORTAL_TELEPORT_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'ultimateWave': {
        this.drawSequenceBlend(ctx, ULTIMATE_WAVE_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'victory': {
        if (idx < 8) {
          const p = easeOutCubic((idx + 1) / 8);
          this.drawRawPose(ctx, 'w4_r4_c5', ax, fy, { alpha: 1 - p });
          this.drawRawPose(ctx, 'w4_r4_c7', ax, fy, { alpha: p });
        } else {
          const loopP = ((idx - 8) / (count - 8)) * Math.PI * 2;
          const pulse = Math.sin(loopP);
          this.drawRawPose(ctx, 'w4_r4_c7', ax, fy, {
            bobY: pulse * 2.0,
            scaleY: 1 + pulse * 0.015,
          });
        }
        break;
      }
    }
  }
}

function createWandaVfxSpec(src: HTMLCanvasElement): WandaSpriteSpec {
  return {
    sheet: 'w4',
    x: 0,
    y: 0,
    w: src.width,
    h: src.height,
    anchorOffsetX: Math.round(src.width * 0.5),
    footTrimY: 0,
  };
}

export const wandaSpriteSheet = new WandaSpriteSheetCache();
