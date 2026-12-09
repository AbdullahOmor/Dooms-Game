import { ActiveFighterBody, FighterBattleState } from './types';

export type AntManSheetId = 'a1' | 'a2' | 'a3' | 'a4' | 'a5';

export const ANTMAN_SHEET_URLS: Record<AntManSheetId, string> = {
  a1: '/assets/aistudio/Neon_Green_Hero_Arrival_Sprite_Sheet_dd15afe2.png',
  a2: '/assets/aistudio/Green-Screen_Superhero_Animation_Sprite_Sheet_b44bb66d.png',
  a3: '/assets/aistudio/Neon_Green_Hero_Action_Spritesheet_0ac37aef.png',
  a4: '/assets/aistudio/Neon_Green_Robot_Hero_Sprite_Sheet_5a9c1ac0.png',
  a5: '/assets/aistudio/Red_Helmet_Hero_Sprite_Sheet_73142f94.png',
};

export const ANTMAN_SHEET_URL = ANTMAN_SHEET_URLS.a5;

export const ANTMAN_SHEET_WIDTH = 1536;
export const ANTMAN_SHEET_HEIGHT = 1024;

export type AntManSpriteKey =
  | 'front'
  | 'back'
  | 'side'
  | 'giantFist'
  | `a1_r0_c${1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `a1_r${1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `a2_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `a3_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `a4_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `a5_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`;

export type AntManAnimationKey =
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
  | 'shrinkDisc'
  | 'giantStomp'
  | 'teleport'
  | 'victory';

export interface AntManSpriteSpec {
  sheet: AntManSheetId;
  x: number;
  y: number;
  w: number;
  h: number;
  anchorOffsetX: number;
  footTrimY: number;
}

const RAW_CELLS = {
  // Sheet 1: Neon_Green_Hero_Arrival_Sprite_Sheet_dd15afe2.png (Quantum Arrival Vortex, Micro Drone Flight, Belt Surge, Combat Ready)
  a1_r0_c1: { sheet: 'a1', x: 295, y: 185, w: 11, h: 11, anchorOffsetX: 5, footTrimY: 1 },
  a1_r0_c2: { sheet: 'a1', x: 462, y: 168, w: 58, h: 36, anchorOffsetX: 29, footTrimY: 1 },
  a1_r0_c3: { sheet: 'a1', x: 653, y: 160, w: 59, h: 45, anchorOffsetX: 29, footTrimY: 1 },
  a1_r0_c4: { sheet: 'a1', x: 780, y: 128, w: 119, h: 77, anchorOffsetX: 88, footTrimY: 1 },
  a1_r0_c5: { sheet: 'a1', x: 985, y: 125, w: 104, h: 80, anchorOffsetX: 73, footTrimY: 1 },
  a1_r0_c6: { sheet: 'a1', x: 1175, y: 132, w: 131, h: 75, anchorOffsetX: 68, footTrimY: 1 },
  a1_r0_c7: { sheet: 'a1', x: 1358, y: 106, w: 137, h: 103, anchorOffsetX: 71, footTrimY: 1 },
  a1_r1_c0: { sheet: 'a1', x: 26, y: 347, w: 145, h: 62, anchorOffsetX: 63, footTrimY: -22 },
  a1_r1_c1: { sheet: 'a1', x: 220, y: 347, w: 125, h: 68, anchorOffsetX: 63, footTrimY: -20 },
  a1_r1_c2: { sheet: 'a1', x: 412, y: 329, w: 143, h: 100, anchorOffsetX: 67, footTrimY: -8 },
  a1_r1_c3: { sheet: 'a1', x: 610, y: 367, w: 128, h: 66, anchorOffsetX: 62, footTrimY: 1 },
  a1_r1_c4: { sheet: 'a1', x: 793, y: 375, w: 136, h: 60, anchorOffsetX: 64, footTrimY: 1 },
  a1_r1_c5: { sheet: 'a1', x: 988, y: 374, w: 132, h: 63, anchorOffsetX: 64, footTrimY: 1 },
  a1_r1_c6: { sheet: 'a1', x: 1169, y: 347, w: 145, h: 91, anchorOffsetX: 73, footTrimY: 1 },
  a1_r1_c7: { sheet: 'a1', x: 1365, y: 340, w: 138, h: 99, anchorOffsetX: 64, footTrimY: 1 },
  a1_r2_c0: { sheet: 'a1', x: 30, y: 557, w: 137, h: 113, anchorOffsetX: 63, footTrimY: 1 },
  a1_r2_c1: { sheet: 'a1', x: 223, y: 557, w: 136, h: 113, anchorOffsetX: 63, footTrimY: 1 },
  a1_r2_c2: { sheet: 'a1', x: 414, y: 556, w: 137, h: 115, anchorOffsetX: 64, footTrimY: 1 },
  a1_r2_c3: { sheet: 'a1', x: 606, y: 552, w: 135, h: 121, anchorOffsetX: 62, footTrimY: 1 },
  a1_r2_c4: { sheet: 'a1', x: 783, y: 550, w: 148, h: 124, anchorOffsetX: 73, footTrimY: 1 },
  a1_r2_c5: { sheet: 'a1', x: 973, y: 542, w: 160, h: 134, anchorOffsetX: 73, footTrimY: 1 },
  a1_r2_c6: { sheet: 'a1', x: 1165, y: 562, w: 159, h: 115, anchorOffsetX: 68, footTrimY: 1 },
  a1_r2_c7: { sheet: 'a1', x: 1357, y: 564, w: 157, h: 113, anchorOffsetX: 69, footTrimY: 1 },
  a1_r3_c0: { sheet: 'a1', x: 22, y: 824, w: 156, h: 96, anchorOffsetX: 70, footTrimY: 1 },
  a1_r3_c1: { sheet: 'a1', x: 221, y: 807, w: 148, h: 114, anchorOffsetX: 60, footTrimY: 1 },
  a1_r3_c2: { sheet: 'a1', x: 413, y: 806, w: 147, h: 115, anchorOffsetX: 59, footTrimY: 1 },
  a1_r3_c3: { sheet: 'a1', x: 603, y: 815, w: 147, h: 107, anchorOffsetX: 59, footTrimY: 1 },
  a1_r3_c4: { sheet: 'a1', x: 794, y: 805, w: 148, h: 119, anchorOffsetX: 62, footTrimY: 1 },
  a1_r3_c5: { sheet: 'a1', x: 977, y: 794, w: 157, h: 131, anchorOffsetX: 70, footTrimY: 1 },
  a1_r3_c6: { sheet: 'a1', x: 1170, y: 787, w: 153, h: 138, anchorOffsetX: 71, footTrimY: 1 },
  a1_r3_c7: { sheet: 'a1', x: 1365, y: 780, w: 144, h: 145, anchorOffsetX: 67, footTrimY: 1 },

  // Sheet 2: Green-Screen_Superhero_Animation_Sprite_Sheet_b44bb66d.png (Jump/Shockwave, Shrink Disc Summon/Throw, Guard/Strike, Belt Idle)
  a2_r0_c0: { sheet: 'a2', x: 24, y: 125, w: 123, h: 88, anchorOffsetX: 68, footTrimY: 1 },
  a2_r0_c1: { sheet: 'a2', x: 222, y: 113, w: 127, h: 100, anchorOffsetX: 79, footTrimY: 1 },
  a2_r0_c2: { sheet: 'a2', x: 444, y: 62, w: 99, h: 151, anchorOffsetX: 24, footTrimY: 1 },
  a2_r0_c3: { sheet: 'a2', x: 633, y: 45, w: 90, h: 124, anchorOffsetX: 30, footTrimY: -26 },
  a2_r0_c4: { sheet: 'a2', x: 798, y: 28, w: 145, h: 189, anchorOffsetX: 71, footTrimY: 1 },
  a2_r0_c5: { sheet: 'a2', x: 980, y: 90, w: 166, h: 126, anchorOffsetX: 76, footTrimY: 1 },
  a2_r0_c6: { sheet: 'a2', x: 1171, y: 93, w: 165, h: 122, anchorOffsetX: 78, footTrimY: 1 },
  a2_r0_c7: { sheet: 'a2', x: 1368, y: 87, w: 147, h: 126, anchorOffsetX: 69, footTrimY: 1 },
  a2_r1_c0: { sheet: 'a2', x: 37, y: 313, w: 134, h: 146, anchorOffsetX: 48, footTrimY: 1 },
  a2_r1_c1: { sheet: 'a2', x: 238, y: 305, w: 118, h: 154, anchorOffsetX: 43, footTrimY: 1 },
  a2_r1_c2: { sheet: 'a2', x: 431, y: 282, w: 119, h: 177, anchorOffsetX: 48, footTrimY: 1 },
  a2_r1_c3: { sheet: 'a2', x: 623, y: 273, w: 121, h: 186, anchorOffsetX: 43, footTrimY: 1 },
  a2_r1_c4: { sheet: 'a2', x: 814, y: 264, w: 119, h: 195, anchorOffsetX: 45, footTrimY: 1 },
  a2_r1_c5: { sheet: 'a2', x: 992, y: 261, w: 134, h: 198, anchorOffsetX: 54, footTrimY: 1 },
  a2_r1_c6: { sheet: 'a2', x: 1184, y: 260, w: 134, h: 199, anchorOffsetX: 55, footTrimY: 1 },
  a2_r1_c7: { sheet: 'a2', x: 1380, y: 260, w: 138, h: 199, anchorOffsetX: 47, footTrimY: 1 },
  a2_r2_c0: { sheet: 'a2', x: 54, y: 533, w: 98, h: 158, anchorOffsetX: 38, footTrimY: 1 },
  a2_r2_c1: { sheet: 'a2', x: 240, y: 534, w: 105, h: 157, anchorOffsetX: 40, footTrimY: 1 },
  a2_r2_c2: { sheet: 'a2', x: 434, y: 535, w: 98, h: 162, anchorOffsetX: 43, footTrimY: 1 },
  a2_r2_c3: { sheet: 'a2', x: 623, y: 535, w: 77, h: 156, anchorOffsetX: 36, footTrimY: 1 },
  a2_r2_c4: { sheet: 'a2', x: 805, y: 542, w: 141, h: 149, anchorOffsetX: 44, footTrimY: 1 },
  a2_r2_c5: { sheet: 'a2', x: 996, y: 543, w: 141, h: 148, anchorOffsetX: 42, footTrimY: 1 },
  a2_r2_c6: { sheet: 'a2', x: 1199, y: 528, w: 104, h: 163, anchorOffsetX: 40, footTrimY: 1 },
  a2_r2_c7: { sheet: 'a2', x: 1393, y: 530, w: 107, h: 161, anchorOffsetX: 41, footTrimY: 1 },
  a2_r3_c0: { sheet: 'a2', x: 34, y: 790, w: 121, h: 148, anchorOffsetX: 56, footTrimY: 1 },
  a2_r3_c1: { sheet: 'a2', x: 224, y: 803, w: 134, h: 135, anchorOffsetX: 57, footTrimY: 1 },
  a2_r3_c2: { sheet: 'a2', x: 416, y: 801, w: 130, h: 137, anchorOffsetX: 59, footTrimY: 1 },
  a2_r3_c3: { sheet: 'a2', x: 611, y: 794, w: 121, h: 144, anchorOffsetX: 57, footTrimY: 1 },
  a2_r3_c4: { sheet: 'a2', x: 810, y: 792, w: 113, h: 146, anchorOffsetX: 50, footTrimY: 1 },
  a2_r3_c5: { sheet: 'a2', x: 988, y: 790, w: 126, h: 149, anchorOffsetX: 62, footTrimY: 1 },
  a2_r3_c6: { sheet: 'a2', x: 1180, y: 791, w: 128, h: 148, anchorOffsetX: 61, footTrimY: 1 },
  a2_r3_c7: { sheet: 'a2', x: 1381, y: 790, w: 119, h: 149, anchorOffsetX: 52, footTrimY: 1 },

  // Sheet 3: Neon_Green_Hero_Action_Spritesheet_0ac37aef.png (Jump/Flip, Dash Punch, Air Hop, Light & Giant-Fist Slam, Kick & Giant-Foot Stomp)
  a3_r0_c0: { sheet: 'a3', x: 60, y: 87, w: 85, h: 100, anchorOffsetX: 37, footTrimY: 1 },
  a3_r0_c1: { sheet: 'a3', x: 265, y: 74, w: 82, h: 114, anchorOffsetX: 34, footTrimY: 1 },
  a3_r0_c2: { sheet: 'a3', x: 450, y: 32, w: 95, h: 154, anchorOffsetX: 24, footTrimY: 1 },
  a3_r0_c3: { sheet: 'a3', x: 640, y: 20, w: 88, h: 166, anchorOffsetX: 32, footTrimY: 1 },
  a3_r0_c4: { sheet: 'a3', x: 831, y: 23, w: 70, h: 99, anchorOffsetX: 31, footTrimY: -36 },
  a3_r0_c5: { sheet: 'a3', x: 1002, y: 24, w: 105, h: 131, anchorOffsetX: 57, footTrimY: -18 },
  a3_r0_c6: { sheet: 'a3', x: 1195, y: 65, w: 103, h: 123, anchorOffsetX: 51, footTrimY: 1 },
  a3_r0_c7: { sheet: 'a3', x: 1398, y: 76, w: 89, h: 112, anchorOffsetX: 39, footTrimY: 1 },
  a3_r1_c0: { sheet: 'a3', x: 57, y: 250, w: 93, h: 123, anchorOffsetX: 38, footTrimY: 1 },
  a3_r1_c1: { sheet: 'a3', x: 235, y: 256, w: 120, h: 118, anchorOffsetX: 50, footTrimY: 1 },
  a3_r1_c2: { sheet: 'a3', x: 431, y: 236, w: 126, h: 108, anchorOffsetX: 36, footTrimY: -12 },
  a3_r1_c3: { sheet: 'a3', x: 616, y: 235, w: 148, h: 101, anchorOffsetX: 39, footTrimY: -14 },
  a3_r1_c4: { sheet: 'a3', x: 803, y: 227, w: 157, h: 114, anchorOffsetX: 34, footTrimY: -12 },
  a3_r1_c5: { sheet: 'a3', x: 960, y: 231, w: 192, h: 130, anchorOffsetX: 85, footTrimY: -4 },
  a3_r1_c6: { sheet: 'a3', x: 1152, y: 236, w: 192, h: 123, anchorOffsetX: 86, footTrimY: -4 },
  a3_r1_c7: { sheet: 'a3', x: 1344, y: 260, w: 156, h: 113, anchorOffsetX: 94, footTrimY: 1 },
  a3_r2_c0: { sheet: 'a3', x: 51, y: 423, w: 93, h: 133, anchorOffsetX: 40, footTrimY: 1 },
  a3_r2_c1: { sheet: 'a3', x: 212, y: 432, w: 123, h: 123, anchorOffsetX: 57, footTrimY: 1 },
  a3_r2_c2: { sheet: 'a3', x: 430, y: 411, w: 85, h: 137, anchorOffsetX: 63, footTrimY: 1 },
  a3_r2_c3: { sheet: 'a3', x: 624, y: 411, w: 93, h: 135, anchorOffsetX: 72, footTrimY: 1 },
  a3_r2_c4: { sheet: 'a3', x: 819, y: 420, w: 91, h: 129, anchorOffsetX: 54, footTrimY: 1 },
  a3_r2_c5: { sheet: 'a3', x: 1020, y: 422, w: 85, h: 127, anchorOffsetX: 36, footTrimY: 1 },
  a3_r2_c6: { sheet: 'a3', x: 1217, y: 419, w: 86, h: 136, anchorOffsetX: 28, footTrimY: 1 },
  a3_r2_c7: { sheet: 'a3', x: 1405, y: 430, w: 85, h: 126, anchorOffsetX: 39, footTrimY: 1 },
  a3_r3_c0: { sheet: 'a3', x: 52, y: 616, w: 94, h: 129, anchorOffsetX: 39, footTrimY: 1 },
  a3_r3_c1: { sheet: 'a3', x: 244, y: 616, w: 99, h: 129, anchorOffsetX: 39, footTrimY: 1 },
  a3_r3_c2: { sheet: 'a3', x: 425, y: 617, w: 151, h: 128, anchorOffsetX: 43, footTrimY: 1 },
  a3_r3_c3: { sheet: 'a3', x: 576, y: 618, w: 191, h: 127, anchorOffsetX: 90, footTrimY: 1 },
  a3_r3_c4: { sheet: 'a3', x: 815, y: 618, w: 102, h: 128, anchorOffsetX: 42, footTrimY: 1 },
  a3_r3_c5: { sheet: 'a3', x: 986, y: 610, w: 166, h: 135, anchorOffsetX: 56, footTrimY: 1 },
  a3_r3_c6: { sheet: 'a3', x: 1152, y: 608, w: 192, h: 138, anchorOffsetX: 94, footTrimY: 1 },
  a3_r3_c7: { sheet: 'a3', x: 1344, y: 605, w: 149, h: 140, anchorOffsetX: 88, footTrimY: 1 },
  a3_r4_c0: { sheet: 'a3', x: 60, y: 807, w: 85, h: 141, anchorOffsetX: 31, footTrimY: 1 },
  a3_r4_c1: { sheet: 'a3', x: 241, y: 806, w: 90, h: 143, anchorOffsetX: 45, footTrimY: 1 },
  a3_r4_c2: { sheet: 'a3', x: 432, y: 819, w: 133, h: 130, anchorOffsetX: 39, footTrimY: 1 },
  a3_r4_c3: { sheet: 'a3', x: 626, y: 828, w: 138, h: 121, anchorOffsetX: 38, footTrimY: 1 },
  a3_r4_c4: { sheet: 'a3', x: 823, y: 805, w: 98, h: 150, anchorOffsetX: 29, footTrimY: 1 },
  a3_r4_c5: { sheet: 'a3', x: 972, y: 815, w: 180, h: 169, anchorOffsetX: 96, footTrimY: 1 },
  a3_r4_c6: { sheet: 'a3', x: 1152, y: 837, w: 192, h: 147, anchorOffsetX: 105, footTrimY: 1 },
  a3_r4_c7: { sheet: 'a3', x: 1344, y: 827, w: 148, h: 131, anchorOffsetX: 93, footTrimY: 1 },

  // Sheet 4: Neon_Green_Robot_Hero_Sprite_Sheet_5a9c1ac0.png (Shrink Dash, Giant Grow & Stomp, Combo, Block/Hurt, Defeat & Victory)
  a4_r0_c0: { sheet: 'a4', x: 54, y: 55, w: 92, h: 133, anchorOffsetX: 39, footTrimY: 1 },
  a4_r0_c1: { sheet: 'a4', x: 259, y: 54, w: 93, h: 134, anchorOffsetX: 39, footTrimY: 1 },
  a4_r0_c2: { sheet: 'a4', x: 433, y: 62, w: 118, h: 114, anchorOffsetX: 56, footTrimY: 1 },
  a4_r0_c3: { sheet: 'a4', x: 596, y: 93, w: 153, h: 59, anchorOffsetX: 66, footTrimY: -24 },
  a4_r0_c4: { sheet: 'a4', x: 774, y: 93, w: 166, h: 60, anchorOffsetX: 82, footTrimY: -24 },
  a4_r0_c5: { sheet: 'a4', x: 1013, y: 50, w: 105, h: 138, anchorOffsetX: 50, footTrimY: 1 },
  a4_r0_c6: { sheet: 'a4', x: 1211, y: 36, w: 107, h: 152, anchorOffsetX: 27, footTrimY: 1 },
  a4_r0_c7: { sheet: 'a4', x: 1398, y: 55, w: 90, h: 133, anchorOffsetX: 38, footTrimY: 1 },
  a4_r1_c0: { sheet: 'a4', x: 54, y: 291, w: 99, h: 99, anchorOffsetX: 43, footTrimY: 1 },
  a4_r1_c1: { sheet: 'a4', x: 252, y: 291, w: 99, h: 99, anchorOffsetX: 41, footTrimY: 1 },
  a4_r1_c2: { sheet: 'a4', x: 414, y: 262, w: 152, h: 128, anchorOffsetX: 71, footTrimY: 1 },
  a4_r1_c3: { sheet: 'a4', x: 624, y: 220, w: 124, h: 169, anchorOffsetX: 55, footTrimY: 1 },
  a4_r1_c4: { sheet: 'a4', x: 817, y: 220, w: 143, h: 169, anchorOffsetX: 54, footTrimY: 1 },
  a4_r1_c5: { sheet: 'a4', x: 960, y: 279, w: 192, h: 131, anchorOffsetX: 99, footTrimY: 1 },
  a4_r1_c6: { sheet: 'a4', x: 1152, y: 278, w: 186, h: 109, anchorOffsetX: 85, footTrimY: 1 },
  a4_r1_c7: { sheet: 'a4', x: 1398, y: 279, w: 90, h: 111, anchorOffsetX: 37, footTrimY: 1 },
  a4_r2_c0: { sheet: 'a4', x: 48, y: 442, w: 97, h: 130, anchorOffsetX: 42, footTrimY: 1 },
  a4_r2_c1: { sheet: 'a4', x: 242, y: 448, w: 142, h: 124, anchorOffsetX: 46, footTrimY: 1 },
  a4_r2_c2: { sheet: 'a4', x: 384, y: 446, w: 192, h: 126, anchorOffsetX: 91, footTrimY: 1 },
  a4_r2_c3: { sheet: 'a4', x: 576, y: 441, w: 192, h: 131, anchorOffsetX: 95, footTrimY: 1 },
  a4_r2_c4: { sheet: 'a4', x: 768, y: 441, w: 151, h: 131, anchorOffsetX: 101, footTrimY: 1 },
  a4_r2_c5: { sheet: 'a4', x: 1015, y: 439, w: 103, h: 133, anchorOffsetX: 35, footTrimY: 1 },
  a4_r2_c6: { sheet: 'a4', x: 1207, y: 429, w: 97, h: 145, anchorOffsetX: 29, footTrimY: 1 },
  a4_r2_c7: { sheet: 'a4', x: 1399, y: 446, w: 87, h: 126, anchorOffsetX: 38, footTrimY: 1 },
  a4_r3_c0: { sheet: 'a4', x: 50, y: 628, w: 117, h: 141, anchorOffsetX: 42, footTrimY: 1 },
  a4_r3_c1: { sheet: 'a4', x: 243, y: 628, w: 116, h: 141, anchorOffsetX: 41, footTrimY: 1 },
  a4_r3_c2: { sheet: 'a4', x: 436, y: 655, w: 124, h: 114, anchorOffsetX: 39, footTrimY: 1 },
  a4_r3_c3: { sheet: 'a4', x: 624, y: 666, w: 123, h: 103, anchorOffsetX: 38, footTrimY: 1 },
  a4_r3_c4: { sheet: 'a4', x: 819, y: 627, w: 97, h: 142, anchorOffsetX: 56, footTrimY: 1 },
  a4_r3_c5: { sheet: 'a4', x: 1009, y: 621, w: 110, h: 148, anchorOffsetX: 58, footTrimY: 1 },
  a4_r3_c6: { sheet: 'a4', x: 1184, y: 604, w: 142, h: 165, anchorOffsetX: 80, footTrimY: 1 },
  a4_r3_c7: { sheet: 'a4', x: 1394, y: 635, w: 104, h: 134, anchorOffsetX: 46, footTrimY: 1 },
  a4_r4_c0: { sheet: 'a4', x: 29, y: 910, w: 152, h: 52, anchorOffsetX: 65, footTrimY: 1 },
  a4_r4_c1: { sheet: 'a4', x: 214, y: 905, w: 150, h: 54, anchorOffsetX: 75, footTrimY: 1 },
  a4_r4_c2: { sheet: 'a4', x: 408, y: 916, w: 153, h: 43, anchorOffsetX: 69, footTrimY: 1 },
  a4_r4_c3: { sheet: 'a4', x: 615, y: 862, w: 124, h: 97, anchorOffsetX: 58, footTrimY: 1 },
  a4_r4_c4: { sheet: 'a4', x: 807, y: 855, w: 120, h: 108, anchorOffsetX: 52, footTrimY: 1 },
  a4_r4_c5: { sheet: 'a4', x: 1005, y: 835, w: 122, h: 135, anchorOffsetX: 59, footTrimY: 1 },
  a4_r4_c6: { sheet: 'a4', x: 1209, y: 834, w: 120, h: 140, anchorOffsetX: 39, footTrimY: 1 },
  a4_r4_c7: { sheet: 'a4', x: 1400, y: 830, w: 116, h: 144, anchorOffsetX: 39, footTrimY: 1 },

  // Sheet 5: Red_Helmet_Hero_Sprite_Sheet_73142f94.png (Turnaround, Walk Cycles, Run Cycle, Shrink & Crouch)
  a5_r0_c0: { sheet: 'a5', x: 62, y: 28, w: 86, h: 157, anchorOffsetX: 42, footTrimY: 1 },
  a5_r0_c1: { sheet: 'a5', x: 266, y: 28, w: 87, h: 157, anchorOffsetX: 43, footTrimY: 1 },
  a5_r0_c2: { sheet: 'a5', x: 472, y: 27, w: 61, h: 159, anchorOffsetX: 27, footTrimY: 1 },
  a5_r0_c3: { sheet: 'a5', x: 642, y: 30, w: 78, h: 155, anchorOffsetX: 38, footTrimY: 1 },
  a5_r0_c4: { sheet: 'a5', x: 821, y: 43, w: 105, h: 142, anchorOffsetX: 46, footTrimY: 1 },
  a5_r0_c5: { sheet: 'a5', x: 1015, y: 34, w: 98, h: 151, anchorOffsetX: 45, footTrimY: 1 },
  a5_r0_c6: { sheet: 'a5', x: 1210, y: 34, w: 93, h: 151, anchorOffsetX: 41, footTrimY: 1 },
  a5_r0_c7: { sheet: 'a5', x: 1399, y: 35, w: 93, h: 150, anchorOffsetX: 42, footTrimY: 1 },
  a5_r1_c0: { sheet: 'a5', x: 53, y: 224, w: 92, h: 148, anchorOffsetX: 42, footTrimY: 1 },
  a5_r1_c1: { sheet: 'a5', x: 245, y: 228, w: 103, h: 146, anchorOffsetX: 45, footTrimY: 1 },
  a5_r1_c2: { sheet: 'a5', x: 456, y: 224, w: 89, h: 149, anchorOffsetX: 35, footTrimY: 1 },
  a5_r1_c3: { sheet: 'a5', x: 631, y: 227, w: 102, h: 146, anchorOffsetX: 45, footTrimY: 1 },
  a5_r1_c4: { sheet: 'a5', x: 822, y: 227, w: 102, h: 145, anchorOffsetX: 46, footTrimY: 1 },
  a5_r1_c5: { sheet: 'a5', x: 1024, y: 229, w: 89, h: 143, anchorOffsetX: 29, footTrimY: 1 },
  a5_r1_c6: { sheet: 'a5', x: 1220, y: 225, w: 80, h: 147, anchorOffsetX: 27, footTrimY: 1 },
  a5_r1_c7: { sheet: 'a5', x: 1407, y: 226, w: 82, h: 146, anchorOffsetX: 34, footTrimY: 1 },
  a5_r2_c0: { sheet: 'a5', x: 49, y: 411, w: 92, h: 148, anchorOffsetX: 41, footTrimY: 1 },
  a5_r2_c1: { sheet: 'a5', x: 246, y: 416, w: 96, h: 143, anchorOffsetX: 41, footTrimY: 1 },
  a5_r2_c2: { sheet: 'a5', x: 443, y: 411, w: 91, h: 155, anchorOffsetX: 42, footTrimY: 1 },
  a5_r2_c3: { sheet: 'a5', x: 638, y: 412, w: 87, h: 151, anchorOffsetX: 35, footTrimY: 1 },
  a5_r2_c4: { sheet: 'a5', x: 827, y: 412, w: 85, h: 151, anchorOffsetX: 34, footTrimY: 1 },
  a5_r2_c5: { sheet: 'a5', x: 1020, y: 413, w: 85, h: 150, anchorOffsetX: 33, footTrimY: 1 },
  a5_r2_c6: { sheet: 'a5', x: 1211, y: 412, w: 84, h: 150, anchorOffsetX: 33, footTrimY: 1 },
  a5_r2_c7: { sheet: 'a5', x: 1407, y: 411, w: 78, h: 151, anchorOffsetX: 34, footTrimY: 1 },
  a5_r3_c0: { sheet: 'a5', x: 20, y: 610, w: 145, h: 133, anchorOffsetX: 59, footTrimY: 1 },
  a5_r3_c1: { sheet: 'a5', x: 221, y: 608, w: 134, h: 135, anchorOffsetX: 51, footTrimY: 1 },
  a5_r3_c2: { sheet: 'a5', x: 412, y: 614, w: 151, h: 129, anchorOffsetX: 51, footTrimY: 1 },
  a5_r3_c3: { sheet: 'a5', x: 601, y: 616, w: 147, h: 128, anchorOffsetX: 51, footTrimY: 1 },
  a5_r3_c4: { sheet: 'a5', x: 795, y: 613, w: 143, h: 131, anchorOffsetX: 51, footTrimY: 1 },
  a5_r3_c5: { sheet: 'a5', x: 979, y: 614, w: 154, h: 119, anchorOffsetX: 75, footTrimY: 1 },
  a5_r3_c6: { sheet: 'a5', x: 1175, y: 613, w: 142, h: 131, anchorOffsetX: 54, footTrimY: 1 },
  a5_r3_c7: { sheet: 'a5', x: 1371, y: 612, w: 141, h: 126, anchorOffsetX: 59, footTrimY: 1 },
  a5_r4_c0: { sheet: 'a5', x: 49, y: 801, w: 99, h: 152, anchorOffsetX: 48, footTrimY: 1 },
  a5_r4_c1: { sheet: 'a5', x: 232, y: 823, w: 131, h: 124, anchorOffsetX: 62, footTrimY: 1 },
  a5_r4_c2: { sheet: 'a5', x: 421, y: 834, w: 132, h: 108, anchorOffsetX: 59, footTrimY: 1 },
  a5_r4_c3: { sheet: 'a5', x: 610, y: 851, w: 133, h: 99, anchorOffsetX: 67, footTrimY: 1 },
  a5_r4_c4: { sheet: 'a5', x: 830, y: 802, w: 83, h: 154, anchorOffsetX: 38, footTrimY: 1 },
  a5_r4_c5: { sheet: 'a5', x: 1007, y: 829, w: 96, h: 127, anchorOffsetX: 41, footTrimY: 1 },
  a5_r4_c6: { sheet: 'a5', x: 1194, y: 856, w: 101, h: 100, anchorOffsetX: 46, footTrimY: 1 },
  a5_r4_c7: { sheet: 'a5', x: 1383, y: 871, w: 103, h: 88, anchorOffsetX: 47, footTrimY: 1 },
} as const satisfies Record<string, AntManSpriteSpec>;

export const ANTMAN_SPRITE_RECTS: Record<AntManSpriteKey, AntManSpriteSpec> = {
  ...RAW_CELLS,
  front: RAW_CELLS.a5_r0_c0,
  back: RAW_CELLS.a5_r0_c1,
  side: RAW_CELLS.a5_r0_c2,
  giantFist: RAW_CELLS.a3_r3_c6,
};

const SHRINK_DISC_VFX_SPEC: AntManSpriteSpec = {
  sheet: 'a2',
  x: 1075,
  y: 261,
  w: 51,
  h: 55,
  anchorOffsetX: 25,
  footTrimY: 1,
};

/** Scale so Ant-Man (~142px combat height) stands ~112 arena units tall alongside Doom (129) */
export const ANTMAN_SPRITE_WORLD_SCALE = 0.83;

/** Every movement & combat animation has 16–30 smooth baked frames across all 5 Ant-Man sprite sheets */
export const ANTMAN_ANIMATION_FRAME_COUNTS: Record<AntManAnimationKey, number> = {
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
  attackHeavy: 24,
  shrinkDisc: 22,
  giantStomp: 22,
  teleport: 30,
  victory: 22,
};

const PRIORITY_BAKE_ORDER: AntManAnimationKey[] = [
  'teleport',
  'idle',
  'walk',
  'run',
  'attackLight',
  'attackHeavy',
  'shrinkDisc',
  'jump',
  'fall',
  'land',
  'block',
  'hurt',
  'dash',
  'crouch',
  'giantStomp',
  'victory',
  'defeated',
];

const IDLE_BELT_SEQUENCE: AntManSpriteKey[] = [
  'a2_r3_c0',
  'a2_r3_c1',
  'a2_r3_c2',
  'a2_r3_c3',
  'a2_r3_c4',
  'a2_r3_c5',
  'a2_r3_c6',
  'a2_r3_c7',
];

const WALK_SEQUENCE: AntManSpriteKey[] = [
  'a5_r1_c0',
  'a5_r1_c1',
  'a5_r1_c2',
  'a5_r1_c3',
  'a5_r1_c4',
  'a5_r1_c5',
  'a5_r1_c6',
  'a5_r1_c7',
];

const RUN_SEQUENCE: AntManSpriteKey[] = [
  'a5_r3_c0',
  'a5_r3_c1',
  'a5_r3_c2',
  'a5_r3_c3',
  'a5_r3_c4',
  'a5_r3_c5',
  'a5_r3_c6',
  'a5_r3_c7',
];

const DASH_SEQUENCE: AntManSpriteKey[] = [
  'a3_r1_c0',
  'a3_r1_c1',
  'a3_r1_c2',
  'a3_r1_c3',
  'a3_r1_c4',
  'a3_r1_c5',
  'a3_r1_c6',
  'a3_r1_c7',
];

const JUMP_SEQUENCE: AntManSpriteKey[] = [
  'a3_r0_c0',
  'a3_r0_c1',
  'a3_r0_c2',
  'a3_r0_c3',
  'a3_r0_c4',
];

const FALL_SEQUENCE: AntManSpriteKey[] = [
  'a3_r0_c4',
  'a3_r0_c5',
  'a2_r0_c3',
  'a3_r2_c3',
];

const LAND_SEQUENCE: AntManSpriteKey[] = [
  'a2_r0_c4',
  'a2_r0_c5',
  'a2_r0_c6',
  'a2_r0_c7',
  'a3_r0_c7',
];

const CROUCH_SEQUENCE: AntManSpriteKey[] = [
  'a5_r4_c4',
  'a5_r4_c5',
  'a5_r4_c6',
  'a5_r4_c7',
];

const BLOCK_SEQUENCE: AntManSpriteKey[] = [
  'a4_r3_c0',
  'a4_r3_c1',
  'a4_r3_c2',
  'a4_r3_c3',
];

const HURT_SEQUENCE: AntManSpriteKey[] = [
  'a4_r3_c4',
  'a4_r3_c5',
  'a4_r3_c6',
  'a4_r3_c7',
];

const DEFEATED_SEQUENCE: AntManSpriteKey[] = [
  'a4_r4_c3',
  'a4_r4_c2',
  'a4_r4_c1',
  'a4_r4_c0',
];

const PYM_STRIKE_SEQUENCE: AntManSpriteKey[] = [
  'a3_r3_c0',
  'a3_r3_c1',
  'a3_r3_c2',
  'a3_r3_c3',
  'a3_r3_c4',
  'a4_r2_c2',
  'a4_r2_c3',
  'a4_r2_c7',
];

const GIANT_FIST_SEQUENCE: AntManSpriteKey[] = [
  'a3_r3_c0',
  'a3_r3_c2',
  'a3_r3_c4',
  'a3_r3_c5',
  'a3_r3_c6',
  'a3_r3_c6',
  'a3_r3_c7',
];

const SHRINK_DISC_SEQUENCE: AntManSpriteKey[] = [
  'a2_r1_c0',
  'a2_r1_c1',
  'a2_r1_c2',
  'a2_r1_c3',
  'a2_r1_c4',
  'a2_r1_c5',
  'a2_r1_c6',
  'a2_r1_c7',
];

const GIANT_STOMP_SEQUENCE: AntManSpriteKey[] = [
  'a4_r1_c0',
  'a4_r1_c2',
  'a4_r1_c3',
  'a4_r1_c4',
  'a3_r4_c5',
  'a3_r4_c6',
  'a3_r4_c7',
];

const QUANTUM_ARRIVAL_SEQUENCE: AntManSpriteKey[] = [
  'a1_r0_c1',
  'a1_r0_c2',
  'a1_r0_c3',
  'a1_r0_c4',
  'a1_r0_c5',
  'a1_r0_c6',
  'a1_r0_c7',
  'a1_r1_c0',
  'a1_r1_c1',
  'a1_r1_c2',
  'a1_r1_c3',
  'a1_r1_c4',
  'a1_r1_c5',
  'a1_r1_c6',
  'a1_r1_c7',
  'a1_r2_c0',
  'a1_r2_c2',
  'a1_r2_c4',
  'a1_r2_c6',
  'a1_r2_c7',
];

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

export function selectAntManAnimationKey(
  body: Pick<ActiveFighterBody, 'animState' | 'attackPhase' | 'currentAbility' | 'vy' | 'vx'>,
  _state?: Pick<FighterBattleState, 'buffs'> | null
): AntManAnimationKey {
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
    case 'specialAttack': {
      const slot = body.currentAbility?.slot;
      if (slot === 'special1') return 'shrinkDisc';
      if (slot === 'heavy') return 'attackHeavy';
      return 'shrinkDisc';
    }
    case 'ultimate':
      return 'giantStomp';
    case 'idle':
    default:
      return 'idle';
  }
}

export function selectAntManAnimationSpec(
  body: Pick<
    ActiveFighterBody,
    'animState' | 'animTimerMs' | 'walkDistance' | 'attackPhase' | 'attackTimerMs' | 'currentAbility' | 'vy' | 'vx'
  >,
  state?: Pick<FighterBattleState, 'buffs'> | null
): { key: AntManAnimationKey; frameIndex: number; frameCount: number } {
  const key = selectAntManAnimationKey(body, state);
  const frameCount = ANTMAN_ANIMATION_FRAME_COUNTS[key];

  if (key === 'walk' || key === 'run') {
    const cycleDist = key === 'run' ? 200 : 155;
    const dist = Math.abs(body.walkDistance);
    const phase = dist > 0 ? (dist % cycleDist) / cycleDist : (body.animTimerMs % 600) / 600;
    return {
      key,
      frameIndex: Math.floor(phase * frameCount) % frameCount,
      frameCount,
    };
  }

  if (key === 'idle' || key === 'fall' || key === 'block') {
    const cycleMs = key === 'fall' ? 500 : key === 'block' ? 640 : 1150;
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
      key === 'shrinkDisc' ||
      key === 'giantStomp')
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
    if (body.animTimerMs < 500) {
      const p = body.animTimerMs / 500;
      return { key, frameIndex: Math.min(8, Math.floor(p * 9)), frameCount };
    }
    const loopPhase = ((body.animTimerMs - 500) % 950) / 950;
    return {
      key,
      frameIndex: 9 + (Math.floor(loopPhase * settledLoopFrames) % settledLoopFrames),
      frameCount,
    };
  }

  const oneshotMs =
    key === 'dash'
      ? 240
      : key === 'jump'
      ? 340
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

export interface AntManBakedAnimation {
  frames: HTMLCanvasElement[];
  canvasWidth: number;
  canvasHeight: number;
  anchorX: number;
  footY: number;
}

export interface AntManBakedVfx {
  canvas: HTMLCanvasElement;
  spec: AntManSpriteSpec;
}

class AntManSpriteSheetCache {
  private loading = false;
  private spritesReady = false;
  private ready = false;
  private bakeQueue: AntManAnimationKey[] = [];
  private bakeScheduled = false;
  private loadingSheets = new Set<AntManSheetId>();
  private images = new Map<AntManSheetId, HTMLImageElement>();
  private rawSprites = new Map<AntManSpriteKey, HTMLCanvasElement>();
  private animations = new Map<AntManAnimationKey, AntManBakedAnimation>();
  private vfxSprites = new Map<string, AntManBakedVfx>();

  private loadSheet(sheetId: AntManSheetId, onReady?: () => void): void {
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
        this.images.size === Object.keys(ANTMAN_SHEET_URLS).length
      ) {
        this.prepareAllSprites();
      }
    };
    img.onerror = () => {
      this.loadingSheets.delete(sheetId);
      this.loading = false;
    };
    img.src = ANTMAN_SHEET_URLS[sheetId];
  }

  public ensurePortraitLoaded(): void {
    if (this.rawSprites.has('front') || typeof Image === 'undefined' || typeof document === 'undefined') {
      return;
    }
    const portraitSheet = ANTMAN_SPRITE_RECTS.front.sheet;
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

    const sheetIds = Object.keys(ANTMAN_SHEET_URLS) as AntManSheetId[];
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

  private ensureRawSprite(key: AntManSpriteKey): HTMLCanvasElement | null {
    const existing = this.rawSprites.get(key);
    if (existing) return existing;
    const spec = ANTMAN_SPRITE_RECTS[key];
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

  public getRawSprite(key: AntManSpriteKey): HTMLCanvasElement | null {
    this.ensureLoaded();
    return this.ensureRawSprite(key);
  }

  public getVfxSprite(key: 'shrinkDiscVfx'): AntManBakedVfx | null {
    this.ensureLoaded();
    return this.vfxSprites.get(key) ?? null;
  }

  public getAnimationFrame(
    key: AntManAnimationKey,
    frameIndex: number
  ): { canvas: HTMLCanvasElement; anchorX: number; footY: number } | null {
    this.ensureLoaded();
    if (!this.spritesReady) return null;

    let anim = this.animations.get(key);
    if (!anim) {
      this.bakeAnimationSet(key, ANTMAN_ANIMATION_FRAME_COUNTS[key]);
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

    const discImg = this.images.get(SHRINK_DISC_VFX_SPEC.sheet);
    if (discImg) {
      const discCanvas = this.sliceAndKeyGreenscreenSprite(discImg, SHRINK_DISC_VFX_SPEC);
      if (discCanvas) {
        this.vfxSprites.set('shrinkDiscVfx', {
          canvas: discCanvas,
          spec: SHRINK_DISC_VFX_SPEC,
        });
      }
    }

    this.spritesReady = true;
    this.bakeAnimationSet('teleport', ANTMAN_ANIMATION_FRAME_COUNTS.teleport);
    this.bakeAnimationSet('idle', ANTMAN_ANIMATION_FRAME_COUNTS.idle);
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
        this.bakeAnimationSet(nextKey, ANTMAN_ANIMATION_FRAME_COUNTS[nextKey]);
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
   * preserving Ant-Man's red/silver armor, black ink lines, and bright cyan Pym particle energy.
   */
  private sliceAndKeyGreenscreenSprite(
    img: HTMLImageElement,
    spec: AntManSpriteSpec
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

    // Clear enclosed greenscreen pockets between arms, legs, drones, and quantum rings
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

    // Un-premultiply semi-transparent green rim bleed while preserving bright cyan Pym energy glow
    for (let idx = 0; idx < total; idx++) {
      const p = idx * 4;
      if (cleared[idx]) {
        data[p + 3] = 0;
        continue;
      }

      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];

      if (g > r + 14 && g > b + 28) {
        const isCyanEnergy = b >= 115 && r <= 120;
        const expectedG = isCyanEnergy
          ? Math.round(b * 0.92 + r * 0.08)
          : Math.max(r, b);
        const bgFrac = Math.min(1, Math.max(0, (g - expectedG) / (isCyanEnergy ? 225 : 242)));
        const nextAlpha = Math.round((1 - bgFrac) * 255);
        if (nextAlpha <= 18) {
          data[p + 3] = 0;
        } else {
          const alphaF = nextAlpha / 255;
          data[p] = Math.min(255, Math.max(0, Math.round((r - bgFrac * 4) / alphaF)));
          data[p + 1] = Math.min(
            255,
            isCyanEnergy ? Math.round((expectedG * 0.96) / alphaF) : expectedG
          );
          data[p + 2] = Math.min(
            255,
            Math.max(0, Math.round((isCyanEnergy ? b : b - bgFrac * 8) / alphaF))
          );
          data[p + 3] = nextAlpha;
        }
      }
    }

    ctx.putImageData(imageData, 0, 0);
    return canvas;
  }

  private bakeAnimationSet(key: AntManAnimationKey, count: number): void {
    if (this.animations.has(key)) return;
    const canvasWidth = 280;
    const canvasHeight = 250;
    const anchorX = 140;
    const footY = 230;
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
    spriteKey: AntManSpriteKey,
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
    const spec = ANTMAN_SPRITE_RECTS[spriteKey];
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
      ctx.translate(0, -64);
      ctx.rotate(leanRad);
      ctx.translate(0, 64);
    }
    ctx.scale(sx, sy);
    ctx.drawImage(src, -srcAnchor, -srcFoot);
    ctx.restore();
  }

  private drawSequenceBlend(
    ctx: CanvasRenderingContext2D,
    sequence: AntManSpriteKey[],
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
    key: AntManAnimationKey,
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
        this.drawSequenceBlend(ctx, IDLE_BELT_SEQUENCE, idx / count, true, ax, fy, {
          bobY: breath * 1.4,
          scaleY: 1 + breath * 0.012,
        });
        break;
      }

      case 'walk': {
        const stepBob = -Math.abs(Math.sin(cycle * 2)) * 2.2;
        this.drawSequenceBlend(ctx, WALK_SEQUENCE, idx / count, true, ax, fy, {
          bobY: stepBob,
          leanRad: 0.015 + Math.sin(cycle * 2) * 0.01,
        });
        break;
      }

      case 'run': {
        const stepBob = -Math.abs(Math.sin(cycle * 2)) * 3.2;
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
          PYM_STRIKE_SEQUENCE,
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
          GIANT_FIST_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 12,
          fy
        );
        break;
      }

      case 'shrinkDisc': {
        this.drawSequenceBlend(
          ctx,
          SHRINK_DISC_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 6,
          fy
        );
        break;
      }

      case 'giantStomp': {
        this.drawSequenceBlend(ctx, GIANT_STOMP_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'teleport': {
        this.drawSequenceBlend(ctx, QUANTUM_ARRIVAL_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'victory': {
        if (idx < 9) {
          const p = easeOutCubic((idx + 1) / 9);
          this.drawRawPose(ctx, 'a4_r4_c5', ax, fy, { alpha: 1 - p });
          this.drawRawPose(ctx, 'a4_r4_c7', ax, fy, { alpha: p });
        } else {
          const loopP = ((idx - 9) / (count - 9)) * Math.PI * 2;
          const pulse = Math.sin(loopP);
          this.drawRawPose(ctx, 'a4_r4_c7', ax, fy, {
            bobY: pulse * 1.6,
            scaleY: 1 + pulse * 0.012,
          });
        }
        break;
      }
    }
  }
}

export const antManSpriteSheet = new AntManSpriteSheetCache();
