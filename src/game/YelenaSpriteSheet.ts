import { ActiveFighterBody, FighterBattleState } from './types';

export type YelenaSheetId = 's1' | 's2' | 's3' | 's4' | 's5';

export const YELENA_SHEET_URLS: Record<YelenaSheetId, string> = {
  s1: '/assets/aistudio/Green-Screen_Ninja_Attack_Sprite_Sheet_e5c5bbf7.png',
  s2: '/assets/aistudio/Chibi_Ninja_Smoke_Entrance_Sprite_Sheet_8e7c05a7.png',
  s3: '/assets/aistudio/Green-Screen_Ninja_Sprite_Sheet_e23b4965.png',
  s4: '/assets/aistudio/Ninja_Assassin_Action_Sprite_Sheet_5830b837.png',
  s5: '/assets/aistudio/Ninja_Assassin_Sprite_Animation_Sheet_b9db57be.png',
};

export const YELENA_SHEET_URL = YELENA_SHEET_URLS.s3;

export const YELENA_SHEET_WIDTH = 1536;
export const YELENA_SHEET_HEIGHT = 1024;

export type YelenaSpriteKey =
  | 'front'
  | 'back'
  | 'side'
  | 'bladeSalute'
  | `s1_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s2_r0_c${1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s2_r${1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s3_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s4_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s5_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`;

export type YelenaAnimationKey =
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
  | 'widowBite'
  | 'crimsonTempest'
  | 'teleport'
  | 'victory';

export interface YelenaSpriteSpec {
  sheet: YelenaSheetId;
  x: number;
  y: number;
  w: number;
  h: number;
  anchorOffsetX: number;
  footTrimY: number;
}

const RAW_CELLS = {
  // Sheet 1: Green-Screen_Ninja_Attack_Sprite_Sheet_e5c5bbf7.png (4x8: Smoke Dash Rise, Guard Flurry, Crescent Slash, Whirlwind Throw)
  s1_r0_c0: { sheet: 's1', x: 23, y: 101, w: 142, h: 117, anchorOffsetX: 67, footTrimY: 1 },
  s1_r0_c1: { sheet: 's1', x: 220, y: 75, w: 136, h: 142, anchorOffsetX: 64, footTrimY: 1 },
  s1_r0_c2: { sheet: 's1', x: 414, y: 69, w: 126, h: 148, anchorOffsetX: 58, footTrimY: 1 },
  s1_r0_c3: { sheet: 's1', x: 611, y: 51, w: 119, h: 167, anchorOffsetX: 58, footTrimY: 1 },
  s1_r0_c4: { sheet: 's1', x: 804, y: 44, w: 118, h: 174, anchorOffsetX: 56, footTrimY: 1 },
  s1_r0_c5: { sheet: 's1', x: 985, y: 42, w: 127, h: 176, anchorOffsetX: 60, footTrimY: 1 },
  s1_r0_c6: { sheet: 's1', x: 1173, y: 37, w: 140, h: 181, anchorOffsetX: 72, footTrimY: 1 },
  s1_r0_c7: { sheet: 's1', x: 1364, y: 37, w: 138, h: 181, anchorOffsetX: 71, footTrimY: 1 },
  s1_r1_c0: { sheet: 's1', x: 24, y: 283, w: 138, h: 173, anchorOffsetX: 68, footTrimY: 1 },
  s1_r1_c1: { sheet: 's1', x: 218, y: 284, w: 151, h: 172, anchorOffsetX: 66, footTrimY: 1 },
  s1_r1_c2: { sheet: 's1', x: 410, y: 288, w: 151, h: 168, anchorOffsetX: 67, footTrimY: 1 },
  s1_r1_c3: { sheet: 's1', x: 601, y: 285, w: 149, h: 171, anchorOffsetX: 73, footTrimY: 1 },
  s1_r1_c4: { sheet: 's1', x: 793, y: 285, w: 153, h: 171, anchorOffsetX: 69, footTrimY: 1 },
  s1_r1_c5: { sheet: 's1', x: 985, y: 285, w: 153, h: 171, anchorOffsetX: 68, footTrimY: 1 },
  s1_r1_c6: { sheet: 's1', x: 1177, y: 285, w: 153, h: 171, anchorOffsetX: 68, footTrimY: 1 },
  s1_r1_c7: { sheet: 's1', x: 1369, y: 285, w: 153, h: 171, anchorOffsetX: 68, footTrimY: 1 },
  s1_r2_c0: { sheet: 's1', x: 21, y: 524, w: 171, h: 167, anchorOffsetX: 67, footTrimY: 1 },
  s1_r2_c1: { sheet: 's1', x: 214, y: 524, w: 170, h: 167, anchorOffsetX: 68, footTrimY: 1 },
  s1_r2_c2: { sheet: 's1', x: 384, y: 524, w: 189, h: 166, anchorOffsetX: 92, footTrimY: 1 },
  s1_r2_c3: { sheet: 's1', x: 593, y: 520, w: 167, h: 170, anchorOffsetX: 59, footTrimY: 1 },
  s1_r2_c4: { sheet: 's1', x: 787, y: 526, w: 173, h: 163, anchorOffsetX: 52, footTrimY: 1 },
  s1_r2_c5: { sheet: 's1', x: 982, y: 521, w: 169, h: 170, anchorOffsetX: 59, footTrimY: 1 },
  s1_r2_c6: { sheet: 's1', x: 1171, y: 521, w: 170, h: 170, anchorOffsetX: 52, footTrimY: 1 },
  s1_r2_c7: { sheet: 's1', x: 1356, y: 521, w: 166, h: 170, anchorOffsetX: 74, footTrimY: 1 },
  s1_r3_c0: { sheet: 's1', x: 16, y: 756, w: 157, h: 202, anchorOffsetX: 80, footTrimY: 1 },
  s1_r3_c1: { sheet: 's1', x: 209, y: 756, w: 154, h: 202, anchorOffsetX: 84, footTrimY: 1 },
  s1_r3_c2: { sheet: 's1', x: 407, y: 778, w: 156, h: 180, anchorOffsetX: 74, footTrimY: 1 },
  s1_r3_c3: { sheet: 's1', x: 585, y: 767, w: 175, h: 191, anchorOffsetX: 84, footTrimY: 1 },
  s1_r3_c4: { sheet: 's1', x: 787, y: 772, w: 151, h: 186, anchorOffsetX: 75, footTrimY: 1 },
  s1_r3_c5: { sheet: 's1', x: 979, y: 772, w: 154, h: 185, anchorOffsetX: 76, footTrimY: 1 },
  s1_r3_c6: { sheet: 's1', x: 1169, y: 775, w: 157, h: 183, anchorOffsetX: 77, footTrimY: 1 },
  s1_r3_c7: { sheet: 's1', x: 1362, y: 777, w: 155, h: 180, anchorOffsetX: 77, footTrimY: 1 },

  // Sheet 2: Chibi_Ninja_Smoke_Entrance_Sprite_Sheet_8e7c05a7.png (4x8: Smoke Burst + Grapnel Drop + Landing)
  s2_r0_c1: { sheet: 's2', x: 250, y: 182, w: 87, h: 25, anchorOffsetX: 41, footTrimY: -6 },
  s2_r0_c2: { sheet: 's2', x: 435, y: 171, w: 109, h: 37, anchorOffsetX: 52, footTrimY: -6 },
  s2_r0_c3: { sheet: 's2', x: 613, y: 146, w: 129, h: 63, anchorOffsetX: 64, footTrimY: -6 },
  s2_r0_c4: { sheet: 's2', x: 799, y: 134, w: 141, h: 75, anchorOffsetX: 70, footTrimY: -6 },
  s2_r0_c5: { sheet: 's2', x: 987, y: 117, w: 149, h: 92, anchorOffsetX: 74, footTrimY: -6 },
  s2_r0_c6: { sheet: 's2', x: 1178, y: 114, w: 147, h: 95, anchorOffsetX: 73, footTrimY: -6 },
  s2_r0_c7: { sheet: 's2', x: 1365, y: 108, w: 155, h: 101, anchorOffsetX: 77, footTrimY: -6 },
  s2_r1_c0: { sheet: 's2', x: 19, y: 315, w: 163, h: 92, anchorOffsetX: 81, footTrimY: -8 },
  s2_r1_c1: { sheet: 's2', x: 219, y: 245, w: 150, h: 162, anchorOffsetX: 74, footTrimY: -8 },
  s2_r1_c2: { sheet: 's2', x: 411, y: 245, w: 152, h: 162, anchorOffsetX: 73, footTrimY: -8 },
  s2_r1_c3: { sheet: 's2', x: 590, y: 244, w: 165, h: 163, anchorOffsetX: 84, footTrimY: -8 },
  s2_r1_c4: { sheet: 's2', x: 778, y: 244, w: 169, h: 163, anchorOffsetX: 87, footTrimY: -8 },
  s2_r1_c5: { sheet: 's2', x: 971, y: 246, w: 167, h: 161, anchorOffsetX: 86, footTrimY: -8 },
  s2_r1_c6: { sheet: 's2', x: 1164, y: 244, w: 167, h: 163, anchorOffsetX: 84, footTrimY: -8 },
  s2_r1_c7: { sheet: 's2', x: 1356, y: 244, w: 168, h: 163, anchorOffsetX: 81, footTrimY: -8 },
  s2_r2_c0: { sheet: 's2', x: 17, y: 424, w: 161, h: 232, anchorOffsetX: 64, footTrimY: -10 },
  s2_r2_c1: { sheet: 's2', x: 207, y: 425, w: 170, h: 231, anchorOffsetX: 76, footTrimY: -10 },
  s2_r2_c2: { sheet: 's2', x: 406, y: 423, w: 152, h: 233, anchorOffsetX: 63, footTrimY: -10 },
  s2_r2_c3: { sheet: 's2', x: 594, y: 424, w: 160, h: 233, anchorOffsetX: 73, footTrimY: -10 },
  s2_r2_c4: { sheet: 's2', x: 768, y: 423, w: 183, h: 234, anchorOffsetX: 89, footTrimY: 1 },
  s2_r2_c5: { sheet: 's2', x: 967, y: 423, w: 169, h: 234, anchorOffsetX: 85, footTrimY: 1 },
  s2_r2_c6: { sheet: 's2', x: 1154, y: 421, w: 182, h: 236, anchorOffsetX: 90, footTrimY: 1 },
  s2_r2_c7: { sheet: 's2', x: 1351, y: 421, w: 172, h: 236, anchorOffsetX: 82, footTrimY: 1 },
  s2_r3_c0: { sheet: 's2', x: 3, y: 782, w: 184, h: 131, anchorOffsetX: 87, footTrimY: 1 },
  s2_r3_c1: { sheet: 's2', x: 197, y: 790, w: 171, h: 123, anchorOffsetX: 79, footTrimY: 1 },
  s2_r3_c2: { sheet: 's2', x: 397, y: 779, w: 161, h: 134, anchorOffsetX: 69, footTrimY: 1 },
  s2_r3_c3: { sheet: 's2', x: 589, y: 787, w: 159, h: 126, anchorOffsetX: 71, footTrimY: 1 },
  s2_r3_c4: { sheet: 's2', x: 783, y: 764, w: 157, h: 151, anchorOffsetX: 72, footTrimY: 1 },
  s2_r3_c5: { sheet: 's2', x: 982, y: 766, w: 150, h: 150, anchorOffsetX: 70, footTrimY: 1 },
  s2_r3_c6: { sheet: 's2', x: 1182, y: 752, w: 134, h: 170, anchorOffsetX: 72, footTrimY: 1 },
  s2_r3_c7: { sheet: 's2', x: 1375, y: 747, w: 132, h: 177, anchorOffsetX: 71, footTrimY: 1 },

  // Sheet 3: Green-Screen_Ninja_Sprite_Sheet_e23b4965.png (5x8: Turnaround/Idle, Walk, Stealth Walk, Run, Spin Slash/Crouch)
  s3_r0_c0: { sheet: 's3', x: 24, y: 16, w: 149, h: 180, anchorOffsetX: 73, footTrimY: 1 },
  s3_r0_c1: { sheet: 's3', x: 223, y: 16, w: 138, h: 178, anchorOffsetX: 69, footTrimY: 1 },
  s3_r0_c2: { sheet: 's3', x: 417, y: 17, w: 124, h: 181, anchorOffsetX: 67, footTrimY: 1 },
  s3_r0_c3: { sheet: 's3', x: 605, y: 17, w: 131, h: 181, anchorOffsetX: 66, footTrimY: 1 },
  s3_r0_c4: { sheet: 's3', x: 788, y: 39, w: 156, h: 159, anchorOffsetX: 73, footTrimY: 1 },
  s3_r0_c5: { sheet: 's3', x: 985, y: 24, w: 151, h: 174, anchorOffsetX: 71, footTrimY: 1 },
  s3_r0_c6: { sheet: 's3', x: 1175, y: 22, w: 147, h: 176, anchorOffsetX: 74, footTrimY: 1 },
  s3_r0_c7: { sheet: 's3', x: 1365, y: 23, w: 147, h: 175, anchorOffsetX: 75, footTrimY: 1 },
  s3_r1_c0: { sheet: 's3', x: 26, y: 213, w: 132, h: 177, anchorOffsetX: 69, footTrimY: 1 },
  s3_r1_c1: { sheet: 's3', x: 217, y: 216, w: 133, h: 175, anchorOffsetX: 68, footTrimY: 1 },
  s3_r1_c2: { sheet: 's3', x: 411, y: 216, w: 132, h: 176, anchorOffsetX: 67, footTrimY: 1 },
  s3_r1_c3: { sheet: 's3', x: 602, y: 217, w: 133, h: 174, anchorOffsetX: 61, footTrimY: 1 },
  s3_r1_c4: { sheet: 's3', x: 793, y: 218, w: 133, h: 174, anchorOffsetX: 58, footTrimY: 1 },
  s3_r1_c5: { sheet: 's3', x: 986, y: 218, w: 130, h: 174, anchorOffsetX: 61, footTrimY: 1 },
  s3_r1_c6: { sheet: 's3', x: 1177, y: 218, w: 133, h: 174, anchorOffsetX: 60, footTrimY: 1 },
  s3_r1_c7: { sheet: 's3', x: 1368, y: 218, w: 134, h: 173, anchorOffsetX: 63, footTrimY: 1 },
  s3_r2_c0: { sheet: 's3', x: 21, y: 409, w: 119, h: 176, anchorOffsetX: 72, footTrimY: 1 },
  s3_r2_c1: { sheet: 's3', x: 212, y: 409, w: 119, h: 176, anchorOffsetX: 73, footTrimY: 1 },
  s3_r2_c2: { sheet: 's3', x: 404, y: 409, w: 119, h: 177, anchorOffsetX: 70, footTrimY: 1 },
  s3_r2_c3: { sheet: 's3', x: 596, y: 409, w: 119, h: 176, anchorOffsetX: 75, footTrimY: 1 },
  s3_r2_c4: { sheet: 's3', x: 788, y: 409, w: 119, h: 176, anchorOffsetX: 72, footTrimY: 1 },
  s3_r2_c5: { sheet: 's3', x: 980, y: 409, w: 119, h: 176, anchorOffsetX: 70, footTrimY: 1 },
  s3_r2_c6: { sheet: 's3', x: 1171, y: 409, w: 120, h: 177, anchorOffsetX: 77, footTrimY: 1 },
  s3_r2_c7: { sheet: 's3', x: 1363, y: 409, w: 119, h: 177, anchorOffsetX: 70, footTrimY: 1 },
  s3_r3_c0: { sheet: 's3', x: 18, y: 618, w: 149, h: 143, anchorOffsetX: 46, footTrimY: 1 },
  s3_r3_c1: { sheet: 's3', x: 209, y: 617, w: 150, h: 144, anchorOffsetX: 43, footTrimY: 1 },
  s3_r3_c2: { sheet: 's3', x: 401, y: 619, w: 175, h: 142, anchorOffsetX: 26, footTrimY: 1 },
  s3_r3_c3: { sheet: 's3', x: 576, y: 621, w: 168, h: 140, anchorOffsetX: 38, footTrimY: 1 },
  s3_r3_c4: { sheet: 's3', x: 785, y: 620, w: 151, h: 141, anchorOffsetX: 62, footTrimY: 1 },
  s3_r3_c5: { sheet: 's3', x: 977, y: 621, w: 151, h: 140, anchorOffsetX: 26, footTrimY: 1 },
  s3_r3_c6: { sheet: 's3', x: 1166, y: 621, w: 154, h: 140, anchorOffsetX: 48, footTrimY: 1 },
  s3_r3_c7: { sheet: 's3', x: 1360, y: 621, w: 152, h: 140, anchorOffsetX: 38, footTrimY: 1 },
  s3_r4_c0: { sheet: 's3', x: 18, y: 816, w: 173, h: 163, anchorOffsetX: 79, footTrimY: 1 },
  s3_r4_c1: { sheet: 's3', x: 207, y: 806, w: 169, h: 173, anchorOffsetX: 96, footTrimY: 1 },
  s3_r4_c2: { sheet: 's3', x: 411, y: 811, w: 164, h: 167, anchorOffsetX: 78, footTrimY: 1 },
  s3_r4_c3: { sheet: 's3', x: 580, y: 824, w: 175, h: 153, anchorOffsetX: 77, footTrimY: 1 },
  s3_r4_c4: { sheet: 's3', x: 806, y: 809, w: 154, h: 174, anchorOffsetX: 77, footTrimY: 1 },
  s3_r4_c5: { sheet: 's3', x: 1002, y: 820, w: 149, h: 161, anchorOffsetX: 61, footTrimY: 1 },
  s3_r4_c6: { sheet: 's3', x: 1179, y: 838, w: 138, h: 142, anchorOffsetX: 66, footTrimY: 1 },
  s3_r4_c7: { sheet: 's3', x: 1369, y: 848, w: 140, h: 133, anchorOffsetX: 64, footTrimY: 1 },

  // Sheet 4: Ninja_Assassin_Action_Sprite_Sheet_5830b837.png (5x8: Jump, Flying Dash, Aerial Fall, Quick Slash, High Kick)
  s4_r0_c0: { sheet: 's4', x: 30, y: 78, w: 133, h: 119, anchorOffsetX: 64, footTrimY: 1 },
  s4_r0_c1: { sheet: 's4', x: 224, y: 40, w: 127, h: 157, anchorOffsetX: 70, footTrimY: 1 },
  s4_r0_c2: { sheet: 's4', x: 415, y: 35, w: 113, h: 162, anchorOffsetX: 63, footTrimY: 1 },
  s4_r0_c3: { sheet: 's4', x: 593, y: 21, w: 158, h: 148, anchorOffsetX: 76, footTrimY: -10 },
  s4_r0_c4: { sheet: 's4', x: 784, y: 10, w: 159, h: 140, anchorOffsetX: 74, footTrimY: -12 },
  s4_r0_c5: { sheet: 's4', x: 982, y: 28, w: 147, h: 144, anchorOffsetX: 62, footTrimY: -8 },
  s4_r0_c6: { sheet: 's4', x: 1175, y: 43, w: 144, h: 154, anchorOffsetX: 66, footTrimY: 1 },
  s4_r0_c7: { sheet: 's4', x: 1371, y: 49, w: 132, h: 147, anchorOffsetX: 63, footTrimY: 1 },
  s4_r1_c0: { sheet: 's4', x: 28, y: 224, w: 130, h: 155, anchorOffsetX: 58, footTrimY: 1 },
  s4_r1_c1: { sheet: 's4', x: 205, y: 227, w: 170, h: 143, anchorOffsetX: 44, footTrimY: 1 },
  s4_r1_c2: { sheet: 's4', x: 415, y: 224, w: 161, h: 149, anchorOffsetX: 46, footTrimY: 1 },
  s4_r1_c3: { sheet: 's4', x: 576, y: 220, w: 192, h: 140, anchorOffsetX: 52, footTrimY: 1 },
  s4_r1_c4: { sheet: 's4', x: 768, y: 213, w: 192, h: 155, anchorOffsetX: 54, footTrimY: 1 },
  s4_r1_c5: { sheet: 's4', x: 986, y: 213, w: 166, h: 139, anchorOffsetX: 50, footTrimY: 1 },
  s4_r1_c6: { sheet: 's4', x: 1152, y: 228, w: 192, h: 147, anchorOffsetX: 67, footTrimY: 1 },
  s4_r1_c7: { sheet: 's4', x: 1344, y: 242, w: 161, h: 135, anchorOffsetX: 83, footTrimY: 1 },
  s4_r2_c0: { sheet: 's4', x: 24, y: 411, w: 117, h: 173, anchorOffsetX: 72, footTrimY: 1 },
  s4_r2_c1: { sheet: 's4', x: 218, y: 413, w: 114, h: 171, anchorOffsetX: 67, footTrimY: 1 },
  s4_r2_c2: { sheet: 's4', x: 409, y: 409, w: 114, h: 174, anchorOffsetX: 52, footTrimY: -6 },
  s4_r2_c3: { sheet: 's4', x: 593, y: 406, w: 117, h: 150, anchorOffsetX: 72, footTrimY: -8 },
  s4_r2_c4: { sheet: 's4', x: 793, y: 407, w: 112, h: 155, anchorOffsetX: 64, footTrimY: -8 },
  s4_r2_c5: { sheet: 's4', x: 982, y: 407, w: 117, h: 146, anchorOffsetX: 65, footTrimY: -8 },
  s4_r2_c6: { sheet: 's4', x: 1178, y: 414, w: 116, h: 160, anchorOffsetX: 65, footTrimY: 1 },
  s4_r2_c7: { sheet: 's4', x: 1370, y: 418, w: 117, h: 166, anchorOffsetX: 68, footTrimY: 1 },
  s4_r3_c0: { sheet: 's4', x: 29, y: 610, w: 110, h: 161, anchorOffsetX: 63, footTrimY: 1 },
  s4_r3_c1: { sheet: 's4', x: 213, y: 613, w: 170, h: 157, anchorOffsetX: 54, footTrimY: 1 },
  s4_r3_c2: { sheet: 's4', x: 404, y: 613, w: 170, h: 157, anchorOffsetX: 50, footTrimY: 1 },
  s4_r3_c3: { sheet: 's4', x: 610, y: 623, w: 110, h: 146, anchorOffsetX: 47, footTrimY: 1 },
  s4_r3_c4: { sheet: 's4', x: 789, y: 611, w: 126, h: 157, anchorOffsetX: 46, footTrimY: 1 },
  s4_r3_c5: { sheet: 's4', x: 974, y: 609, w: 178, h: 159, anchorOffsetX: 56, footTrimY: 1 },
  s4_r3_c6: { sheet: 's4', x: 1152, y: 608, w: 192, h: 160, anchorOffsetX: 58, footTrimY: 1 },
  s4_r3_c7: { sheet: 's4', x: 1344, y: 619, w: 149, h: 150, anchorOffsetX: 79, footTrimY: 1 },
  s4_r4_c0: { sheet: 's4', x: 23, y: 811, w: 122, h: 169, anchorOffsetX: 74, footTrimY: 1 },
  s4_r4_c1: { sheet: 's4', x: 211, y: 804, w: 162, h: 171, anchorOffsetX: 70, footTrimY: 1 },
  s4_r4_c2: { sheet: 's4', x: 404, y: 809, w: 167, h: 166, anchorOffsetX: 70, footTrimY: 1 },
  s4_r4_c3: { sheet: 's4', x: 604, y: 816, w: 127, h: 161, anchorOffsetX: 65, footTrimY: 1 },
  s4_r4_c4: { sheet: 's4', x: 785, y: 805, w: 150, h: 171, anchorOffsetX: 68, footTrimY: 1 },
  s4_r4_c5: { sheet: 's4', x: 979, y: 808, w: 173, h: 166, anchorOffsetX: 71, footTrimY: 1 },
  s4_r4_c6: { sheet: 's4', x: 1152, y: 806, w: 192, h: 165, anchorOffsetX: 94, footTrimY: 1 },
  s4_r4_c7: { sheet: 's4', x: 1344, y: 817, w: 165, h: 161, anchorOffsetX: 99, footTrimY: 1 },

  // Sheet 5: Ninja_Assassin_Sprite_Animation_Sheet_b9db57be.png (5x8: Kunai Throw & VFX, Crimson Tempest X-Slash, Heavy Combo, Block & Hurt, Defeated & Victory)
  s5_r0_c0: { sheet: 's5', x: 27, y: 33, w: 134, h: 165, anchorOffsetX: 66, footTrimY: 1 },
  s5_r0_c1: { sheet: 's5', x: 211, y: 34, w: 126, h: 162, anchorOffsetX: 86, footTrimY: 1 },
  s5_r0_c2: { sheet: 's5', x: 401, y: 50, w: 169, h: 147, anchorOffsetX: 72, footTrimY: 1 },
  s5_r0_c3: { sheet: 's5', x: 594, y: 78, w: 156, h: 62, anchorOffsetX: 78, footTrimY: 1 },
  s5_r0_c4: { sheet: 's5', x: 794, y: 44, w: 145, h: 119, anchorOffsetX: 68, footTrimY: 1 },
  s5_r0_c5: { sheet: 's5', x: 984, y: 46, w: 168, h: 149, anchorOffsetX: 68, footTrimY: 1 },
  s5_r0_c6: { sheet: 's5', x: 1152, y: 33, w: 188, h: 164, anchorOffsetX: 111, footTrimY: 1 },
  s5_r0_c7: { sheet: 's5', x: 1370, y: 46, w: 127, h: 151, anchorOffsetX: 68, footTrimY: 1 },
  s5_r1_c0: { sheet: 's5', x: 7, y: 240, w: 180, h: 151, anchorOffsetX: 65, footTrimY: 1 },
  s5_r1_c1: { sheet: 's5', x: 213, y: 257, w: 158, h: 130, anchorOffsetX: 46, footTrimY: 1 },
  s5_r1_c2: { sheet: 's5', x: 410, y: 280, w: 134, h: 97, anchorOffsetX: 70, footTrimY: 1 },
  s5_r1_c3: { sheet: 's5', x: 592, y: 222, w: 143, h: 148, anchorOffsetX: 61, footTrimY: -6 },
  s5_r1_c4: { sheet: 's5', x: 777, y: 235, w: 168, h: 148, anchorOffsetX: 102, footTrimY: -4 },
  s5_r1_c5: { sheet: 's5', x: 981, y: 263, w: 165, h: 129, anchorOffsetX: 77, footTrimY: 1 },
  s5_r1_c6: { sheet: 's5', x: 1164, y: 245, w: 178, h: 153, anchorOffsetX: 72, footTrimY: 1 },
  s5_r1_c7: { sheet: 's5', x: 1370, y: 249, w: 153, h: 147, anchorOffsetX: 77, footTrimY: 1 },
  s5_r2_c0: { sheet: 's5', x: 24, y: 437, w: 136, h: 149, anchorOffsetX: 67, footTrimY: 1 },
  s5_r2_c1: { sheet: 's5', x: 218, y: 440, w: 164, h: 142, anchorOffsetX: 62, footTrimY: 1 },
  s5_r2_c2: { sheet: 's5', x: 405, y: 438, w: 166, h: 150, anchorOffsetX: 82, footTrimY: 1 },
  s5_r2_c3: { sheet: 's5', x: 597, y: 424, w: 156, h: 159, anchorOffsetX: 73, footTrimY: 1 },
  s5_r2_c4: { sheet: 's5', x: 792, y: 429, w: 126, h: 151, anchorOffsetX: 70, footTrimY: 1 },
  s5_r2_c5: { sheet: 's5', x: 988, y: 431, w: 139, h: 149, anchorOffsetX: 41, footTrimY: 1 },
  s5_r2_c6: { sheet: 's5', x: 1175, y: 438, w: 157, h: 143, anchorOffsetX: 57, footTrimY: 1 },
  s5_r2_c7: { sheet: 's5', x: 1369, y: 432, w: 128, h: 150, anchorOffsetX: 71, footTrimY: 1 },
  s5_r3_c0: { sheet: 's5', x: 20, y: 619, w: 143, h: 156, anchorOffsetX: 71, footTrimY: 1 },
  s5_r3_c1: { sheet: 's5', x: 217, y: 620, w: 144, h: 154, anchorOffsetX: 69, footTrimY: 1 },
  s5_r3_c2: { sheet: 's5', x: 408, y: 630, w: 120, h: 145, anchorOffsetX: 72, footTrimY: 1 },
  s5_r3_c3: { sheet: 's5', x: 601, y: 647, w: 118, h: 126, anchorOffsetX: 58, footTrimY: 1 },
  s5_r3_c4: { sheet: 's5', x: 784, y: 633, w: 151, h: 147, anchorOffsetX: 90, footTrimY: 1 },
  s5_r3_c5: { sheet: 's5', x: 981, y: 622, w: 147, h: 160, anchorOffsetX: 81, footTrimY: 1 },
  s5_r3_c6: { sheet: 's5', x: 1169, y: 633, w: 151, h: 149, anchorOffsetX: 89, footTrimY: 1 },
  s5_r3_c7: { sheet: 's5', x: 1373, y: 636, w: 140, h: 146, anchorOffsetX: 80, footTrimY: 1 },
  s5_r4_c0: { sheet: 's5', x: 8, y: 889, w: 180, h: 70, anchorOffsetX: 92, footTrimY: 1 },
  s5_r4_c1: { sheet: 's5', x: 217, y: 897, w: 164, h: 61, anchorOffsetX: 81, footTrimY: 1 },
  s5_r4_c2: { sheet: 's5', x: 410, y: 860, w: 147, h: 106, anchorOffsetX: 79, footTrimY: 1 },
  s5_r4_c3: { sheet: 's5', x: 599, y: 850, w: 153, h: 122, anchorOffsetX: 70, footTrimY: 1 },
  s5_r4_c4: { sheet: 's5', x: 790, y: 837, w: 145, h: 146, anchorOffsetX: 73, footTrimY: 1 },
  s5_r4_c5: { sheet: 's5', x: 987, y: 838, w: 143, h: 148, anchorOffsetX: 63, footTrimY: 1 },
  s5_r4_c6: { sheet: 's5', x: 1169, y: 803, w: 171, h: 183, anchorOffsetX: 96, footTrimY: 1 },
  s5_r4_c7: { sheet: 's5', x: 1382, y: 816, w: 120, h: 171, anchorOffsetX: 65, footTrimY: 1 },
} as const satisfies Record<string, YelenaSpriteSpec>;

export const WIDOW_DAGGER_VFX_SPEC: YelenaSpriteSpec = RAW_CELLS.s5_r0_c3;

export const YELENA_SPRITE_RECTS: Record<YelenaSpriteKey, YelenaSpriteSpec> = {
  front: RAW_CELLS.s3_r0_c0,
  back: RAW_CELLS.s3_r0_c1,
  side: RAW_CELLS.s3_r0_c2,
  bladeSalute: RAW_CELLS.s5_r4_c6,
  ...RAW_CELLS,
};

/**
 * Calibration for Yelena Belova's high-ponytail ninja chassis:
 * Standing combat stance (~174px raw) * 0.96 visual scale * 0.69 = ~115px world height.
 */
export const YELENA_SPRITE_WORLD_SCALE = 0.69;

/** Every movement & combat animation has 16–30 smooth baked frames across all 5 Yelena sprite sheets */
export const YELENA_ANIMATION_FRAME_COUNTS: Record<YelenaAnimationKey, number> = {
  idle: 22,
  walk: 24,
  run: 22,
  dash: 18,
  jump: 18,
  fall: 16,
  land: 18,
  crouch: 18,
  block: 18,
  hurt: 16,
  defeated: 18,
  attackLight: 20,
  attackHeavy: 22,
  widowBite: 20,
  crimsonTempest: 24,
  teleport: 30,
  victory: 22,
};

const PRIORITY_BAKE_ORDER: YelenaAnimationKey[] = [
  'teleport',
  'idle',
  'walk',
  'run',
  'attackLight',
  'attackHeavy',
  'widowBite',
  'crimsonTempest',
  'dash',
  'jump',
  'fall',
  'land',
  'block',
  'hurt',
  'crouch',
  'victory',
  'defeated',
];

const IDLE_SEQUENCE: YelenaSpriteKey[] = [
  's3_r0_c4',
  's3_r0_c5',
  's3_r0_c6',
  's3_r0_c7',
  's3_r0_c6',
  's3_r0_c5',
];

const WALK_SEQUENCE: YelenaSpriteKey[] = [
  's3_r1_c0',
  's3_r1_c1',
  's3_r1_c2',
  's3_r1_c3',
  's3_r1_c4',
  's3_r1_c5',
  's3_r1_c6',
  's3_r1_c7',
];

const RUN_SEQUENCE: YelenaSpriteKey[] = [
  's3_r3_c0',
  's3_r3_c1',
  's3_r3_c2',
  's3_r3_c3',
  's3_r3_c4',
  's3_r3_c5',
  's3_r3_c6',
  's3_r3_c7',
];

const DASH_SEQUENCE: YelenaSpriteKey[] = [
  's4_r1_c0',
  's4_r1_c1',
  's4_r1_c2',
  's4_r1_c3',
  's4_r1_c4',
  's4_r1_c5',
  's4_r1_c6',
  's4_r1_c7',
];

const JUMP_SEQUENCE: YelenaSpriteKey[] = [
  's4_r0_c0',
  's4_r0_c1',
  's4_r0_c2',
  's4_r0_c3',
  's4_r0_c4',
];

const FALL_SEQUENCE: YelenaSpriteKey[] = [
  's4_r2_c2',
  's4_r2_c3',
  's4_r2_c4',
  's4_r2_c5',
];

const LAND_SEQUENCE: YelenaSpriteKey[] = [
  's4_r0_c6',
  's4_r0_c7',
  's1_r0_c0',
  's1_r0_c2',
  's3_r0_c4',
];

const CROUCH_SEQUENCE: YelenaSpriteKey[] = [
  's3_r4_c4',
  's3_r4_c5',
  's3_r4_c6',
  's3_r4_c7',
];

const BLOCK_SEQUENCE: YelenaSpriteKey[] = [
  's5_r3_c0',
  's5_r3_c1',
  's5_r3_c2',
  's1_r1_c2',
];

const HURT_SEQUENCE: YelenaSpriteKey[] = [
  's5_r3_c4',
  's5_r3_c5',
  's5_r3_c6',
  's5_r3_c7',
];

const DEFEATED_SEQUENCE: YelenaSpriteKey[] = [
  's5_r3_c6',
  's5_r3_c7',
  's5_r4_c0',
  's5_r4_c1',
];

const BATON_FLURRY_SEQUENCE: YelenaSpriteKey[] = [
  's4_r3_c0',
  's4_r3_c1',
  's4_r3_c2',
  's4_r3_c3',
  's4_r3_c4',
  's4_r3_c5',
  's4_r3_c6',
  's4_r3_c7',
];

const ACROBATIC_SWEEP_SEQUENCE: YelenaSpriteKey[] = [
  's4_r4_c0',
  's4_r4_c1',
  's4_r4_c2',
  's4_r4_c4',
  's4_r4_c5',
  's4_r4_c6',
  's1_r2_c3',
  's1_r2_c4',
  's1_r2_c7',
];

const WIDOW_BITE_SEQUENCE: YelenaSpriteKey[] = [
  's5_r0_c0',
  's5_r0_c1',
  's5_r0_c2',
  's5_r0_c5',
  's5_r0_c6',
  's5_r0_c7',
];

const CRIMSON_TEMPEST_SEQUENCE: YelenaSpriteKey[] = [
  's5_r1_c3',
  's5_r1_c4',
  's5_r1_c5',
  's5_r1_c6',
  's5_r1_c7',
  's1_r3_c3',
  's1_r3_c6',
];

const GRAPNEL_SMOKE_ARRIVAL_SEQUENCE: YelenaSpriteKey[] = [
  's2_r0_c2',
  's2_r0_c4',
  's2_r0_c6',
  's2_r1_c0',
  's2_r1_c2',
  's2_r1_c4',
  's2_r1_c6',
  's2_r1_c7',
  's2_r2_c0',
  's2_r2_c1',
  's2_r2_c2',
  's2_r2_c3',
  's2_r2_c4',
  's2_r2_c5',
  's2_r2_c6',
  's2_r2_c7',
  's2_r3_c0',
  's2_r3_c2',
  's2_r3_c4',
  's2_r3_c6',
  's2_r3_c7',
];

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

export function selectYelenaAnimationKey(
  body: Pick<ActiveFighterBody, 'animState' | 'attackPhase' | 'currentAbility' | 'vy' | 'vx'>,
  _state?: Pick<FighterBattleState, 'buffs'> | null
): YelenaAnimationKey {
  switch (body.animState) {
    case 'walk':
      return 'walk';
    case 'run':
      return Math.abs(body.vx) > 380 ? 'dash' : 'run';
    case 'jump':
      return body.vy > 60 ? 'fall' : 'jump';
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
    case 'victory':
      return 'victory';
    case 'lightAttack':
      return 'attackLight';
    case 'heavyAttack':
      return 'attackHeavy';
    case 'specialAttack':
    case 'ultimate': {
      const ab = body.currentAbility;
      if (ab?.type === 'movement') return 'dash';
      if (ab?.type === 'projectile') return 'widowBite';
      return 'crimsonTempest';
    }
    case 'idle':
    default:
      return 'idle';
  }
}

export function selectYelenaAnimationSpec(
  body: Pick<
    ActiveFighterBody,
    'animState' | 'animTimerMs' | 'walkDistance' | 'attackPhase' | 'attackTimerMs' | 'currentAbility' | 'vy' | 'vx'
  >,
  state?: Pick<FighterBattleState, 'buffs'> | null
): { key: YelenaAnimationKey; frameIndex: number; frameCount: number } {
  const key = selectYelenaAnimationKey(body, state);
  const frameCount = YELENA_ANIMATION_FRAME_COUNTS[key];

  if (key === 'walk' || key === 'run') {
    const cycleDist = key === 'run' ? 210 : 160;
    const dist = Math.abs(body.walkDistance);
    const phase = dist > 0 ? (dist % cycleDist) / cycleDist : (body.animTimerMs % 580) / 580;
    return {
      key,
      frameIndex: Math.floor(phase * frameCount) % frameCount,
      frameCount,
    };
  }

  if (key === 'idle' || key === 'fall' || key === 'block') {
    const cycleMs = key === 'fall' ? 480 : key === 'block' ? 620 : 1120;
    const phase = (body.animTimerMs % cycleMs) / cycleMs;
    return {
      key,
      frameIndex: Math.floor(phase * frameCount) % frameCount,
      frameCount,
    };
  }

  if (
    body.currentAbility &&
    (key === 'attackLight' ||
      key === 'attackHeavy' ||
      key === 'widowBite' ||
      key === 'crimsonTempest' ||
      (key === 'dash' && body.animState === 'specialAttack'))
  ) {
    const ab = body.currentAbility;
    const totalMs = Math.max(120, ab.startupMs + ab.activeMs + ab.recoveryMs);
    let elapsedInAbility = body.attackTimerMs;
    if (body.attackPhase === 'active') {
      elapsedInAbility = ab.startupMs + body.attackTimerMs;
    } else if (body.attackPhase === 'recovery') {
      elapsedInAbility = ab.startupMs + ab.activeMs + body.attackTimerMs;
    }
    const progress = Math.max(0, Math.min(0.999, elapsedInAbility / totalMs));
    return {
      key,
      frameIndex: Math.min(frameCount - 1, Math.floor(progress * frameCount)),
      frameCount,
    };
  }

  if (key === 'victory') {
    const settledLoopFrames = 13;
    if (body.animTimerMs < 480) {
      const p = body.animTimerMs / 480;
      return { key, frameIndex: Math.min(8, Math.floor(p * 9)), frameCount };
    }
    const loopPhase = ((body.animTimerMs - 480) % 950) / 950;
    return {
      key,
      frameIndex: 9 + (Math.floor(loopPhase * settledLoopFrames) % settledLoopFrames),
      frameCount,
    };
  }

  const oneshotMs =
    key === 'dash'
      ? 230
      : key === 'jump'
      ? 330
      : key === 'land'
      ? 180
      : key === 'hurt'
      ? 240
      : key === 'defeated'
      ? 480
      : 280;
  const p = Math.max(0, Math.min(0.999, body.animTimerMs / oneshotMs));
  return {
    key,
    frameIndex: Math.min(frameCount - 1, Math.floor(p * frameCount)),
    frameCount,
  };
}

export interface YelenaBakedAnimation {
  frames: HTMLCanvasElement[];
  canvasWidth: number;
  canvasHeight: number;
  anchorX: number;
  footY: number;
}

export interface YelenaBakedVfx {
  canvas: HTMLCanvasElement;
  spec: YelenaSpriteSpec;
}

class YelenaSpriteSheetCache {
  private loading = false;
  private spritesReady = false;
  private ready = false;
  private bakeQueue: YelenaAnimationKey[] = [];
  private bakeScheduled = false;
  private loadingSheets = new Set<YelenaSheetId>();
  private images = new Map<YelenaSheetId, HTMLImageElement>();
  private rawSprites = new Map<YelenaSpriteKey, HTMLCanvasElement>();
  private animations = new Map<YelenaAnimationKey, YelenaBakedAnimation>();
  private vfxSprites = new Map<string, YelenaBakedVfx>();

  private loadSheet(sheetId: YelenaSheetId, onReady?: () => void): void {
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
      this.images.set(sheetId, img);
      onReady?.();
      if (
        this.loading &&
        !this.spritesReady &&
        this.images.size === Object.keys(YELENA_SHEET_URLS).length
      ) {
        this.prepareAllSprites();
      }
    };
    img.onerror = () => {
      this.loadingSheets.delete(sheetId);
      this.loading = false;
    };
    img.src = YELENA_SHEET_URLS[sheetId];
  }

  public ensurePortraitLoaded(): void {
    if (this.rawSprites.has('front') || typeof Image === 'undefined' || typeof document === 'undefined') {
      return;
    }
    const portraitSheet = YELENA_SPRITE_RECTS.front.sheet;
    this.loadSheet(portraitSheet, () => {
      this.ensureRawSprite('front');
    });
  }

  public isPortraitReady(): boolean {
    return this.spritesReady || this.rawSprites.has('front');
  }

  public getPortraitSprite(): HTMLCanvasElement | null {
    this.ensurePortraitLoaded();
    return this.ensureRawSprite('front');
  }

  public ensureLoaded(): void {
    if (this.loading || this.spritesReady || typeof Image === 'undefined') return;
    this.loading = true;

    const sheetIds = Object.keys(YELENA_SHEET_URLS) as YelenaSheetId[];
    if (this.images.size === sheetIds.length) {
      this.prepareAllSprites();
      return;
    }
    for (const sheetId of sheetIds) {
      this.loadSheet(sheetId);
    }
  }

  public isSpritesReady(): boolean {
    return this.spritesReady;
  }

  public isFullyBaked(): boolean {
    return this.ready;
  }

  private ensureRawSprite(key: YelenaSpriteKey): HTMLCanvasElement | null {
    const existing = this.rawSprites.get(key);
    if (existing) return existing;
    const spec = YELENA_SPRITE_RECTS[key];
    if (!spec) return null;
    const img = this.images.get(spec.sheet);
    if (!img) return null;
    const sliced = this.sliceAndKeyGreenscreenSprite(img, spec);
    if (sliced) {
      this.rawSprites.set(key, sliced);
      return sliced;
    }
    return null;
  }

  public getRawSprite(key: YelenaSpriteKey): HTMLCanvasElement | null {
    this.ensureLoaded();
    return this.ensureRawSprite(key);
  }

  public getVfxSprite(key: 'widowDaggerVfx'): YelenaBakedVfx | null {
    this.ensureLoaded();
    return this.vfxSprites.get(key) ?? null;
  }

  public getAnimationFrame(
    key: YelenaAnimationKey,
    frameIndex: number
  ): { canvas: HTMLCanvasElement; anchorX: number; footY: number } | null {
    this.ensureLoaded();
    if (!this.spritesReady) return null;

    let anim = this.animations.get(key);
    if (!anim) {
      this.bakeAnimationSet(key, YELENA_ANIMATION_FRAME_COUNTS[key]);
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

  private prepareAllSprites(): void {
    this.ensureRawSprite('front');

    const vfxImg = this.images.get(WIDOW_DAGGER_VFX_SPEC.sheet);
    if (vfxImg) {
      const vfxCanvas = this.sliceAndKeyGreenscreenSprite(vfxImg, WIDOW_DAGGER_VFX_SPEC);
      if (vfxCanvas) {
        this.vfxSprites.set('widowDaggerVfx', {
          canvas: vfxCanvas,
          spec: WIDOW_DAGGER_VFX_SPEC,
        });
      }
    }

    this.spritesReady = true;
    this.bakeAnimationSet('teleport', YELENA_ANIMATION_FRAME_COUNTS.teleport);
    this.bakeAnimationSet('idle', YELENA_ANIMATION_FRAME_COUNTS.idle);
    this.bakeQueue = PRIORITY_BAKE_ORDER.filter((k) => !this.animations.has(k));
    this.scheduleNextBakeBatch();
  }

  private scheduleNextBakeBatch(): void {
    if (this.bakeScheduled || this.bakeQueue.length === 0) {
      if (this.bakeQueue.length === 0) this.ready = true;
      return;
    }
    this.bakeScheduled = true;
    const runBatch = () => {
      this.bakeScheduled = false;
      const nextKey = this.bakeQueue.shift();
      if (nextKey && !this.animations.has(nextKey)) {
        this.bakeAnimationSet(nextKey, YELENA_ANIMATION_FRAME_COUNTS[nextKey]);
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
   * Keys out the #03FA1E greenscreen cleanly (border flood-fill + enclosed pockets) while
   * preserving Yelena's black stealth suit, crimson sash, smoke clouds, and silver blades.
   */
  private sliceAndKeyGreenscreenSprite(
    img: HTMLImageElement,
    spec: YelenaSpriteSpec
  ): HTMLCanvasElement | null {
    const pad = 1;
    const cw = spec.w + pad * 2;
    const ch = spec.h + pad * 2;
    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;

    ctx.fillStyle = '#03fa1e';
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
      return g >= 184 && r <= 105 && b <= 90 && g - (r > b ? r : b) >= 100;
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

    // Clear enclosed greenscreen pockets between crossed blades, limbs, and crimson ribbons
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
      if (cnt >= 4 && avgG >= 190 && avgRB <= 82) {
        for (let m = 0; m < cnt; m++) {
          cleared[members[m]] = 1;
        }
      }
    }

    // Un-premultiply semi-transparent green rim bleed around smoke puffs, hair, and blades
    for (let idx = 0; idx < total; idx++) {
      const p = idx * 4;
      if (cleared[idx]) {
        data[p + 3] = 0;
        continue;
      }

      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];

      if (g > r + 14 && g > b + 14) {
        const expectedG = Math.max(r, b);
        const bgFrac = Math.min(1, Math.max(0, (g - expectedG) / 240));
        const nextAlpha = Math.round((1 - bgFrac) * 255);
        if (nextAlpha <= 18) {
          data[p + 3] = 0;
        } else {
          const alphaF = nextAlpha / 255;
          data[p] = Math.min(255, Math.max(0, Math.round((r - bgFrac * 3) / alphaF)));
          data[p + 1] = Math.min(255, expectedG);
          data[p + 2] = Math.min(255, Math.max(0, Math.round((b - bgFrac * 24) / alphaF)));
          data[p + 3] = nextAlpha;
        }
      }
    }

    ctx.putImageData(imageData, 0, 0);
    return canvas;
  }

  private bakeAnimationSet(key: YelenaAnimationKey, count: number): void {
    if (this.animations.has(key)) return;
    const canvasWidth = 260;
    const canvasHeight = 270;
    const anchorX = 130;
    const footY = 250;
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
    spriteKey: YelenaSpriteKey,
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
    const spec = YELENA_SPRITE_RECTS[spriteKey];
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
      ctx.translate(0, -68);
      ctx.rotate(leanRad);
      ctx.translate(0, 68);
    }
    ctx.scale(sx, sy);
    ctx.drawImage(src, -srcAnchor, -srcFoot);
    ctx.restore();
  }

  private drawSequenceBlend(
    ctx: CanvasRenderingContext2D,
    sequence: YelenaSpriteKey[],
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
    key: YelenaAnimationKey,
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
        this.drawSequenceBlend(ctx, IDLE_SEQUENCE, idx / count, true, ax, fy, {
          bobY: breath * 1.3,
          scaleY: 1 + breath * 0.011,
        });
        break;
      }

      case 'walk': {
        const stepBob = -Math.abs(Math.sin(cycle * 2)) * 2.1;
        this.drawSequenceBlend(ctx, WALK_SEQUENCE, idx / count, true, ax, fy, {
          bobY: stepBob,
          leanRad: 0.015 + Math.sin(cycle * 2) * 0.01,
        });
        break;
      }

      case 'run': {
        const stepBob = -Math.abs(Math.sin(cycle * 2)) * 3.0;
        this.drawSequenceBlend(ctx, RUN_SEQUENCE, idx / count, true, ax, fy, {
          bobY: stepBob,
          leanRad: 0.032 + Math.sin(cycle * 2) * 0.016,
        });
        break;
      }

      case 'dash': {
        this.drawSequenceBlend(ctx, DASH_SEQUENCE, norm, false, ax - 14, fy, {
          alpha: 0.24,
          leanRad: 0.04,
        });
        this.drawSequenceBlend(ctx, DASH_SEQUENCE, norm, false, ax + 6, fy);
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
          scaleY: norm < 0.45 ? 1 - Math.sin(norm * Math.PI) * 0.05 : 1,
        });
        break;
      }

      case 'crouch': {
        this.drawSequenceBlend(ctx, CROUCH_SEQUENCE, Math.min(1, norm * 1.25), false, ax, fy);
        break;
      }

      case 'block': {
        const p = norm < 0.35 ? norm / 0.35 : 1;
        this.drawSequenceBlend(ctx, BLOCK_SEQUENCE, p, false, ax, fy, {
          bobY: norm >= 0.35 ? Math.sin(((norm - 0.35) / 0.65) * Math.PI * 2) * 1.1 : 0,
        });
        break;
      }

      case 'hurt': {
        this.drawSequenceBlend(
          ctx,
          HURT_SEQUENCE,
          norm,
          false,
          ax - Math.sin(norm * Math.PI) * 8,
          fy
        );
        break;
      }

      case 'defeated': {
        this.drawSequenceBlend(ctx, DEFEATED_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'attackLight': {
        this.drawSequenceBlend(
          ctx,
          BATON_FLURRY_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 8,
          fy
        );
        break;
      }

      case 'attackHeavy': {
        this.drawSequenceBlend(
          ctx,
          ACROBATIC_SWEEP_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 7,
          fy
        );
        break;
      }

      case 'widowBite': {
        this.drawSequenceBlend(
          ctx,
          WIDOW_BITE_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 5,
          fy
        );
        break;
      }

      case 'crimsonTempest': {
        this.drawSequenceBlend(ctx, CRIMSON_TEMPEST_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'teleport': {
        this.drawSequenceBlend(ctx, GRAPNEL_SMOKE_ARRIVAL_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'victory': {
        if (idx < 9) {
          const p = easeOutCubic((idx + 1) / 9);
          this.drawRawPose(ctx, 's5_r4_c6', ax, fy, { alpha: 1 - p });
          this.drawRawPose(ctx, 's5_r4_c7', ax, fy, { alpha: p });
        } else {
          const loopP = ((idx - 9) / (count - 9)) * Math.PI * 2;
          const pulse = Math.sin(loopP);
          this.drawRawPose(ctx, 's5_r4_c7', ax, fy, {
            bobY: pulse * 1.4,
            scaleY: 1 + pulse * 0.01,
          });
        }
        break;
      }
    }
  }
}

export const yelenaSpriteSheet = new YelenaSpriteSheetCache();
