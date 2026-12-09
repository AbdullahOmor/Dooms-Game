import { ActiveFighterBody, FighterBattleState } from './types';

export type HulkSheetId = 'h1' | 'h2' | 'h3' | 'h4' | 'h5';

export const HULK_SHEET_URLS: Record<HulkSheetId, string> = {
  h1: '/assets/aistudio/Gamma_Brute_Landing_Animation_Sheet_161a2afe.png',
  h2: '/assets/aistudio/Green_Brute_Battle_Sprite_Sheet_fee32062.png',
  h3: '/assets/aistudio/Green_Muscle_Fighter_Sprite_Sheet_1a82d85b.png',
  h4: '/assets/aistudio/Hulk-Style_Roar_and_Fighting_Stance_Sprite_Sheet_65a45d6f.png',
  h5: '/assets/aistudio/Gamma_Brute_Action_Sprite_Sheet_06192fad.png',
};

export const HULK_SHEET_URL = HULK_SHEET_URLS.h3;

export const HULK_SHEET_WIDTH = 1536;
export const HULK_SHEET_HEIGHT = 1024;

export type HulkSpriteKey =
  | 'front'
  | 'back'
  | 'side'
  | 'worldBreaker'
  | `h1_r0_c${1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `h1_r${1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `h2_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `h3_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `h4_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `h5_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`;

export type HulkAnimationKey =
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
  | 'groundSmash'
  | 'hulkLeap'
  | 'rageMode'
  | 'worldBreaker'
  | 'teleport'
  | 'victory';

export interface HulkSpriteSpec {
  sheet: HulkSheetId;
  x: number;
  y: number;
  w: number;
  h: number;
  anchorOffsetX: number;
  footTrimY: number;
}

const RAW_CELLS = {
  // Sheet 1: Gamma_Brute_Landing_Animation_Sheet_161a2afe.png (Crater Impact, Ground Emergence, Meteor Drop, Gamma Crater Slam)
  h1_r0_c1: { sheet: 'h1', x: 222, y: 187, w: 133, h: 28, anchorOffsetX: 71, footTrimY: 1 },
  h1_r0_c2: { sheet: 'h1', x: 409, y: 180, w: 141, h: 38, anchorOffsetX: 69, footTrimY: 1 },
  h1_r0_c3: { sheet: 'h1', x: 597, y: 149, w: 154, h: 69, anchorOffsetX: 79, footTrimY: 1 },
  h1_r0_c4: { sheet: 'h1', x: 777, y: 135, w: 169, h: 83, anchorOffsetX: 90, footTrimY: 1 },
  h1_r0_c5: { sheet: 'h1', x: 964, y: 131, w: 185, h: 87, anchorOffsetX: 93, footTrimY: 1 },
  h1_r0_c6: { sheet: 'h1', x: 1155, y: 95, w: 185, h: 123, anchorOffsetX: 98, footTrimY: 1 },
  h1_r0_c7: { sheet: 'h1', x: 1346, y: 83, w: 186, h: 135, anchorOffsetX: 91, footTrimY: 1 },
  h1_r1_c0: { sheet: 'h1', x: 48, y: 301, w: 87, h: 82, anchorOffsetX: 42, footTrimY: 1 },
  h1_r1_c1: { sheet: 'h1', x: 220, y: 301, w: 141, h: 83, anchorOffsetX: 59, footTrimY: 1 },
  h1_r1_c2: { sheet: 'h1', x: 402, y: 293, w: 153, h: 59, anchorOffsetX: 76, footTrimY: 1 },
  h1_r1_c3: { sheet: 'h1', x: 595, y: 297, w: 159, h: 56, anchorOffsetX: 80, footTrimY: 1 },
  h1_r1_c4: { sheet: 'h1', x: 782, y: 300, w: 167, h: 59, anchorOffsetX: 84, footTrimY: 1 },
  h1_r1_c5: { sheet: 'h1', x: 972, y: 303, w: 171, h: 64, anchorOffsetX: 85, footTrimY: 1 },
  h1_r1_c6: { sheet: 'h1', x: 1161, y: 298, w: 178, h: 78, anchorOffsetX: 88, footTrimY: 1 },
  h1_r1_c7: { sheet: 'h1', x: 1354, y: 302, w: 172, h: 80, anchorOffsetX: 86, footTrimY: 1 },
  h1_r2_c0: { sheet: 'h1', x: 13, y: 489, w: 167, h: 115, anchorOffsetX: 83, footTrimY: -120 },
  h1_r2_c1: { sheet: 'h1', x: 205, y: 499, w: 167, h: 138, anchorOffsetX: 82, footTrimY: -80 },
  h1_r2_c2: { sheet: 'h1', x: 405, y: 496, w: 151, h: 164, anchorOffsetX: 75, footTrimY: -40 },
  h1_r2_c3: { sheet: 'h1', x: 598, y: 481, w: 153, h: 162, anchorOffsetX: 75, footTrimY: -26 },
  h1_r2_c4: { sheet: 'h1', x: 792, y: 477, w: 150, h: 163, anchorOffsetX: 72, footTrimY: -24 },
  h1_r2_c5: { sheet: 'h1', x: 982, y: 481, w: 138, h: 153, anchorOffsetX: 70, footTrimY: -26 },
  h1_r2_c6: { sheet: 'h1', x: 1176, y: 507, w: 144, h: 155, anchorOffsetX: 69, footTrimY: 1 },
  h1_r2_c7: { sheet: 'h1', x: 1365, y: 507, w: 153, h: 155, anchorOffsetX: 76, footTrimY: 1 },
  h1_r3_c0: { sheet: 'h1', x: 0, y: 757, w: 192, h: 165, anchorOffsetX: 97, footTrimY: 6 },
  h1_r3_c1: { sheet: 'h1', x: 192, y: 762, w: 192, h: 163, anchorOffsetX: 96, footTrimY: 12 },
  h1_r3_c2: { sheet: 'h1', x: 384, y: 748, w: 192, h: 178, anchorOffsetX: 97, footTrimY: 12 },
  h1_r3_c3: { sheet: 'h1', x: 576, y: 750, w: 192, h: 180, anchorOffsetX: 98, footTrimY: 12 },
  h1_r3_c4: { sheet: 'h1', x: 768, y: 738, w: 192, h: 191, anchorOffsetX: 98, footTrimY: 12 },
  h1_r3_c5: { sheet: 'h1', x: 960, y: 744, w: 192, h: 185, anchorOffsetX: 97, footTrimY: 12 },
  h1_r3_c6: { sheet: 'h1', x: 1152, y: 772, w: 191, h: 148, anchorOffsetX: 97, footTrimY: 4 },
  h1_r3_c7: { sheet: 'h1', x: 1351, y: 800, w: 178, h: 113, anchorOffsetX: 89, footTrimY: 1 },

  // Sheet 2: Green_Brute_Battle_Sprite_Sheet_fee32062.png (Ground Smash, Overhead Gamma Smash, Ready, Block/Hurt, Defeat/Victory)
  h2_r0_c0: { sheet: 'h2', x: 26, y: 29, w: 154, h: 164, anchorOffsetX: 77, footTrimY: 1 },
  h2_r0_c1: { sheet: 'h2', x: 226, y: 22, w: 148, h: 172, anchorOffsetX: 70, footTrimY: 1 },
  h2_r0_c2: { sheet: 'h2', x: 422, y: 22, w: 121, h: 171, anchorOffsetX: 61, footTrimY: 1 },
  h2_r0_c3: { sheet: 'h2', x: 610, y: 64, w: 137, h: 130, anchorOffsetX: 64, footTrimY: 1 },
  h2_r0_c4: { sheet: 'h2', x: 781, y: 80, w: 176, h: 114, anchorOffsetX: 81, footTrimY: 1 },
  h2_r0_c5: { sheet: 'h2', x: 962, y: 83, w: 190, h: 115, anchorOffsetX: 92, footTrimY: 1 },
  h2_r0_c6: { sheet: 'h2', x: 1152, y: 84, w: 191, h: 116, anchorOffsetX: 93, footTrimY: 1 },
  h2_r0_c7: { sheet: 'h2', x: 1382, y: 54, w: 123, h: 143, anchorOffsetX: 58, footTrimY: 1 },
  h2_r1_c0: { sheet: 'h2', x: 14, y: 309, w: 164, h: 95, anchorOffsetX: 86, footTrimY: 1 },
  h2_r1_c1: { sheet: 'h2', x: 202, y: 286, w: 154, h: 116, anchorOffsetX: 85, footTrimY: 1 },
  h2_r1_c2: { sheet: 'h2', x: 432, y: 241, w: 131, h: 138, anchorOffsetX: 59, footTrimY: -28 },
  h2_r1_c3: { sheet: 'h2', x: 638, y: 219, w: 77, h: 157, anchorOffsetX: 35, footTrimY: -32 },
  h2_r1_c4: { sheet: 'h2', x: 820, y: 224, w: 140, h: 178, anchorOffsetX: 42, footTrimY: -8 },
  h2_r1_c5: { sheet: 'h2', x: 960, y: 287, w: 192, h: 126, anchorOffsetX: 91, footTrimY: 1 },
  h2_r1_c6: { sheet: 'h2', x: 1152, y: 307, w: 192, h: 108, anchorOffsetX: 94, footTrimY: 6 },
  h2_r1_c7: { sheet: 'h2', x: 1344, y: 262, w: 184, h: 146, anchorOffsetX: 95, footTrimY: 1 },
  h2_r2_c0: { sheet: 'h2', x: 29, y: 449, w: 139, h: 140, anchorOffsetX: 63, footTrimY: 1 },
  h2_r2_c1: { sheet: 'h2', x: 218, y: 448, w: 150, h: 140, anchorOffsetX: 68, footTrimY: 1 },
  h2_r2_c2: { sheet: 'h2', x: 397, y: 449, w: 174, h: 139, anchorOffsetX: 80, footTrimY: 1 },
  h2_r2_c3: { sheet: 'h2', x: 604, y: 415, w: 138, h: 173, anchorOffsetX: 71, footTrimY: 1 },
  h2_r2_c4: { sheet: 'h2', x: 794, y: 445, w: 131, h: 145, anchorOffsetX: 62, footTrimY: 1 },
  h2_r2_c5: { sheet: 'h2', x: 986, y: 454, w: 130, h: 135, anchorOffsetX: 68, footTrimY: 1 },
  h2_r2_c6: { sheet: 'h2', x: 1180, y: 452, w: 138, h: 137, anchorOffsetX: 75, footTrimY: 1 },
  h2_r2_c7: { sheet: 'h2', x: 1384, y: 445, w: 116, h: 145, anchorOffsetX: 58, footTrimY: 1 },
  h2_r3_c0: { sheet: 'h2', x: 28, y: 638, w: 125, h: 145, anchorOffsetX: 69, footTrimY: 1 },
  h2_r3_c1: { sheet: 'h2', x: 222, y: 663, w: 123, h: 123, anchorOffsetX: 69, footTrimY: 1 },
  h2_r3_c2: { sheet: 'h2', x: 414, y: 676, w: 121, h: 111, anchorOffsetX: 67, footTrimY: 1 },
  h2_r3_c3: { sheet: 'h2', x: 603, y: 635, w: 133, h: 153, anchorOffsetX: 67, footTrimY: 1 },
  h2_r3_c4: { sheet: 'h2', x: 784, y: 631, w: 158, h: 158, anchorOffsetX: 75, footTrimY: 1 },
  h2_r3_c5: { sheet: 'h2', x: 977, y: 632, w: 147, h: 151, anchorOffsetX: 70, footTrimY: 1 },
  h2_r3_c6: { sheet: 'h2', x: 1176, y: 629, w: 147, h: 155, anchorOffsetX: 66, footTrimY: 1 },
  h2_r3_c7: { sheet: 'h2', x: 1364, y: 645, w: 160, h: 138, anchorOffsetX: 78, footTrimY: 1 },
  h2_r4_c0: { sheet: 'h2', x: 5, y: 911, w: 175, h: 64, anchorOffsetX: 88, footTrimY: 1 },
  h2_r4_c1: { sheet: 'h2', x: 198, y: 907, w: 181, h: 67, anchorOffsetX: 92, footTrimY: 1 },
  h2_r4_c2: { sheet: 'h2', x: 399, y: 913, w: 165, h: 62, anchorOffsetX: 88, footTrimY: 1 },
  h2_r4_c3: { sheet: 'h2', x: 583, y: 886, w: 166, h: 96, anchorOffsetX: 91, footTrimY: 1 },
  h2_r4_c4: { sheet: 'h2', x: 799, y: 856, w: 135, h: 127, anchorOffsetX: 70, footTrimY: 1 },
  h2_r4_c5: { sheet: 'h2', x: 992, y: 827, w: 138, h: 153, anchorOffsetX: 66, footTrimY: 1 },
  h2_r4_c6: { sheet: 'h2', x: 1184, y: 824, w: 135, h: 156, anchorOffsetX: 67, footTrimY: 1 },
  h2_r4_c7: { sheet: 'h2', x: 1370, y: 821, w: 145, h: 161, anchorOffsetX: 72, footTrimY: 1 },

  // Sheet 3: Green_Muscle_Fighter_Sprite_Sheet_1a82d85b.png (Turnaround, Walk Cycle, Combat March, Charge Run, Crouch)
  h3_r0_c0: { sheet: 'h3', x: 25, y: 22, w: 156, h: 170, anchorOffsetX: 78, footTrimY: 1 },
  h3_r0_c1: { sheet: 'h3', x: 226, y: 21, w: 145, h: 171, anchorOffsetX: 72, footTrimY: 1 },
  h3_r0_c2: { sheet: 'h3', x: 444, y: 18, w: 80, h: 175, anchorOffsetX: 41, footTrimY: 1 },
  h3_r0_c3: { sheet: 'h3', x: 608, y: 22, w: 138, h: 170, anchorOffsetX: 66, footTrimY: 1 },
  h3_r0_c4: { sheet: 'h3', x: 790, y: 39, w: 146, h: 154, anchorOffsetX: 75, footTrimY: 1 },
  h3_r0_c5: { sheet: 'h3', x: 982, y: 34, w: 143, h: 158, anchorOffsetX: 75, footTrimY: 1 },
  h3_r0_c6: { sheet: 'h3', x: 1174, y: 31, w: 153, h: 161, anchorOffsetX: 77, footTrimY: 1 },
  h3_r0_c7: { sheet: 'h3', x: 1367, y: 26, w: 156, h: 166, anchorOffsetX: 72, footTrimY: 1 },
  h3_r1_c0: { sheet: 'h3', x: 23, y: 227, w: 126, h: 156, anchorOffsetX: 72, footTrimY: 1 },
  h3_r1_c1: { sheet: 'h3', x: 213, y: 224, w: 136, h: 159, anchorOffsetX: 77, footTrimY: 1 },
  h3_r1_c2: { sheet: 'h3', x: 416, y: 225, w: 130, h: 157, anchorOffsetX: 69, footTrimY: 1 },
  h3_r1_c3: { sheet: 'h3', x: 612, y: 226, w: 126, h: 157, anchorOffsetX: 63, footTrimY: 1 },
  h3_r1_c4: { sheet: 'h3', x: 796, y: 227, w: 137, h: 158, anchorOffsetX: 72, footTrimY: 1 },
  h3_r1_c5: { sheet: 'h3', x: 988, y: 227, w: 138, h: 161, anchorOffsetX: 73, footTrimY: 1 },
  h3_r1_c6: { sheet: 'h3', x: 1174, y: 223, w: 145, h: 165, anchorOffsetX: 77, footTrimY: 1 },
  h3_r1_c7: { sheet: 'h3', x: 1371, y: 230, w: 140, h: 157, anchorOffsetX: 70, footTrimY: 1 },
  h3_r2_c0: { sheet: 'h3', x: 34, y: 417, w: 124, h: 164, anchorOffsetX: 64, footTrimY: 1 },
  h3_r2_c1: { sheet: 'h3', x: 219, y: 417, w: 132, h: 163, anchorOffsetX: 72, footTrimY: 1 },
  h3_r2_c2: { sheet: 'h3', x: 412, y: 417, w: 130, h: 163, anchorOffsetX: 72, footTrimY: 1 },
  h3_r2_c3: { sheet: 'h3', x: 602, y: 417, w: 128, h: 164, anchorOffsetX: 71, footTrimY: 1 },
  h3_r2_c4: { sheet: 'h3', x: 794, y: 417, w: 129, h: 164, anchorOffsetX: 72, footTrimY: 1 },
  h3_r2_c5: { sheet: 'h3', x: 986, y: 418, w: 128, h: 163, anchorOffsetX: 72, footTrimY: 1 },
  h3_r2_c6: { sheet: 'h3', x: 1178, y: 417, w: 130, h: 164, anchorOffsetX: 72, footTrimY: 1 },
  h3_r2_c7: { sheet: 'h3', x: 1388, y: 418, w: 111, h: 163, anchorOffsetX: 57, footTrimY: 1 },
  h3_r3_c0: { sheet: 'h3', x: 3, y: 624, w: 173, h: 146, anchorOffsetX: 92, footTrimY: 1 },
  h3_r3_c1: { sheet: 'h3', x: 205, y: 623, w: 170, h: 149, anchorOffsetX: 88, footTrimY: 1 },
  h3_r3_c2: { sheet: 'h3', x: 401, y: 621, w: 171, h: 151, anchorOffsetX: 85, footTrimY: 1 },
  h3_r3_c3: { sheet: 'h3', x: 590, y: 620, w: 178, h: 153, anchorOffsetX: 94, footTrimY: 1 },
  h3_r3_c4: { sheet: 'h3', x: 768, y: 620, w: 192, h: 152, anchorOffsetX: 110, footTrimY: 1 },
  h3_r3_c5: { sheet: 'h3', x: 960, y: 620, w: 192, h: 152, anchorOffsetX: 107, footTrimY: 1 },
  h3_r3_c6: { sheet: 'h3', x: 1152, y: 619, w: 192, h: 154, anchorOffsetX: 106, footTrimY: 1 },
  h3_r3_c7: { sheet: 'h3', x: 1344, y: 620, w: 189, h: 152, anchorOffsetX: 102, footTrimY: 1 },
  h3_r4_c0: { sheet: 'h3', x: 0, y: 809, w: 157, h: 163, anchorOffsetX: 87, footTrimY: 1 },
  h3_r4_c1: { sheet: 'h3', x: 203, y: 803, w: 148, h: 169, anchorOffsetX: 80, footTrimY: 1 },
  h3_r4_c2: { sheet: 'h3', x: 401, y: 796, w: 175, h: 179, anchorOffsetX: 79, footTrimY: 1 },
  h3_r4_c3: { sheet: 'h3', x: 576, y: 809, w: 169, h: 168, anchorOffsetX: 97, footTrimY: 1 },
  h3_r4_c4: { sheet: 'h3', x: 792, y: 810, w: 145, h: 167, anchorOffsetX: 70, footTrimY: 1 },
  h3_r4_c5: { sheet: 'h3', x: 971, y: 838, w: 164, h: 139, anchorOffsetX: 82, footTrimY: 1 },
  h3_r4_c6: { sheet: 'h3', x: 1163, y: 853, w: 165, h: 124, anchorOffsetX: 86, footTrimY: 1 },
  h3_r4_c7: { sheet: 'h3', x: 1355, y: 854, w: 164, h: 123, anchorOffsetX: 86, footTrimY: 1 },

  // Sheet 4: Hulk-Style_Roar_and_Fighting_Stance_Sprite_Sheet_65a45d6f.png (Rise from Crater, Gamma Roar, Thunderclap, Idle Guard, Low Stance)
  h4_r0_c0: { sheet: 'h4', x: 8, y: 110, w: 180, h: 97, anchorOffsetX: 91, footTrimY: 1 },
  h4_r0_c1: { sheet: 'h4', x: 204, y: 108, w: 169, h: 99, anchorOffsetX: 85, footTrimY: 1 },
  h4_r0_c2: { sheet: 'h4', x: 390, y: 108, w: 179, h: 99, anchorOffsetX: 88, footTrimY: 1 },
  h4_r0_c3: { sheet: 'h4', x: 586, y: 108, w: 168, h: 99, anchorOffsetX: 83, footTrimY: 1 },
  h4_r0_c4: { sheet: 'h4', x: 775, y: 84, w: 175, h: 124, anchorOffsetX: 85, footTrimY: 1 },
  h4_r0_c5: { sheet: 'h4', x: 970, y: 69, w: 167, h: 141, anchorOffsetX: 80, footTrimY: 1 },
  h4_r0_c6: { sheet: 'h4', x: 1162, y: 52, w: 161, h: 159, anchorOffsetX: 80, footTrimY: 1 },
  h4_r0_c7: { sheet: 'h4', x: 1361, y: 27, w: 139, h: 184, anchorOffsetX: 75, footTrimY: 1 },
  h4_r1_c0: { sheet: 'h4', x: 11, y: 269, w: 159, h: 162, anchorOffsetX: 80, footTrimY: 1 },
  h4_r1_c1: { sheet: 'h4', x: 213, y: 270, w: 156, h: 162, anchorOffsetX: 75, footTrimY: 1 },
  h4_r1_c2: { sheet: 'h4', x: 406, y: 261, w: 158, h: 172, anchorOffsetX: 75, footTrimY: 1 },
  h4_r1_c3: { sheet: 'h4', x: 590, y: 258, w: 169, h: 176, anchorOffsetX: 84, footTrimY: 1 },
  h4_r1_c4: { sheet: 'h4', x: 783, y: 268, w: 166, h: 167, anchorOffsetX: 83, footTrimY: 1 },
  h4_r1_c5: { sheet: 'h4', x: 972, y: 262, w: 171, h: 174, anchorOffsetX: 87, footTrimY: 1 },
  h4_r1_c6: { sheet: 'h4', x: 1164, y: 261, w: 174, h: 175, anchorOffsetX: 89, footTrimY: 1 },
  h4_r1_c7: { sheet: 'h4', x: 1365, y: 268, w: 160, h: 165, anchorOffsetX: 76, footTrimY: 1 },
  h4_r2_c0: { sheet: 'h4', x: 23, y: 482, w: 137, h: 170, anchorOffsetX: 71, footTrimY: 1 },
  h4_r2_c1: { sheet: 'h4', x: 214, y: 485, w: 134, h: 167, anchorOffsetX: 71, footTrimY: 1 },
  h4_r2_c2: { sheet: 'h4', x: 402, y: 481, w: 146, h: 172, anchorOffsetX: 77, footTrimY: 1 },
  h4_r2_c3: { sheet: 'h4', x: 594, y: 481, w: 153, h: 173, anchorOffsetX: 80, footTrimY: 1 },
  h4_r2_c4: { sheet: 'h4', x: 784, y: 481, w: 150, h: 173, anchorOffsetX: 78, footTrimY: 1 },
  h4_r2_c5: { sheet: 'h4', x: 978, y: 481, w: 150, h: 174, anchorOffsetX: 78, footTrimY: 1 },
  h4_r2_c6: { sheet: 'h4', x: 1170, y: 482, w: 153, h: 172, anchorOffsetX: 81, footTrimY: 1 },
  h4_r2_c7: { sheet: 'h4', x: 1365, y: 489, w: 150, h: 165, anchorOffsetX: 77, footTrimY: 1 },
  h4_r3_c0: { sheet: 'h4', x: 11, y: 708, w: 166, h: 140, anchorOffsetX: 83, footTrimY: 1 },
  h4_r3_c1: { sheet: 'h4', x: 208, y: 715, w: 156, h: 132, anchorOffsetX: 76, footTrimY: 1 },
  h4_r3_c2: { sheet: 'h4', x: 398, y: 721, w: 156, h: 126, anchorOffsetX: 79, footTrimY: 1 },
  h4_r3_c3: { sheet: 'h4', x: 588, y: 721, w: 148, h: 127, anchorOffsetX: 81, footTrimY: 1 },
  h4_r3_c4: { sheet: 'h4', x: 797, y: 713, w: 127, h: 134, anchorOffsetX: 66, footTrimY: 1 },
  h4_r3_c5: { sheet: 'h4', x: 988, y: 712, w: 128, h: 135, anchorOffsetX: 66, footTrimY: 1 },
  h4_r3_c6: { sheet: 'h4', x: 1181, y: 712, w: 127, h: 135, anchorOffsetX: 65, footTrimY: 1 },
  h4_r3_c7: { sheet: 'h4', x: 1373, y: 712, w: 127, h: 135, anchorOffsetX: 65, footTrimY: 1 },
  h4_r4_c0: { sheet: 'h4', x: 15, y: 899, w: 145, h: 99, anchorOffsetX: 81, footTrimY: 1 },
  h4_r4_c1: { sheet: 'h4', x: 207, y: 899, w: 144, h: 99, anchorOffsetX: 82, footTrimY: 1 },
  h4_r4_c2: { sheet: 'h4', x: 399, y: 894, w: 144, h: 104, anchorOffsetX: 81, footTrimY: 1 },
  h4_r4_c3: { sheet: 'h4', x: 591, y: 894, w: 144, h: 104, anchorOffsetX: 81, footTrimY: 1 },
  h4_r4_c4: { sheet: 'h4', x: 801, y: 888, w: 124, h: 115, anchorOffsetX: 61, footTrimY: 1 },
  h4_r4_c5: { sheet: 'h4', x: 996, y: 887, w: 121, h: 116, anchorOffsetX: 59, footTrimY: 1 },
  h4_r4_c6: { sheet: 'h4', x: 1189, y: 887, w: 120, h: 116, anchorOffsetX: 58, footTrimY: 1 },
  h4_r4_c7: { sheet: 'h4', x: 1382, y: 887, w: 119, h: 116, anchorOffsetX: 57, footTrimY: 1 },

  // Sheet 5: Gamma_Brute_Action_Sprite_Sheet_06192fad.png (Jump & Land, Hulk Leap Dash, Air Hop, Heavy Fist & Haymaker, Knee & Gamma Stomp)
  h5_r0_c0: { sheet: 'h5', x: 11, y: 85, w: 169, h: 118, anchorOffsetX: 93, footTrimY: 1 },
  h5_r0_c1: { sheet: 'h5', x: 219, y: 75, w: 146, h: 127, anchorOffsetX: 72, footTrimY: 1 },
  h5_r0_c2: { sheet: 'h5', x: 408, y: 37, w: 143, h: 165, anchorOffsetX: 69, footTrimY: 1 },
  h5_r0_c3: { sheet: 'h5', x: 606, y: 19, w: 148, h: 160, anchorOffsetX: 74, footTrimY: -24 },
  h5_r0_c4: { sheet: 'h5', x: 789, y: 20, w: 164, h: 153, anchorOffsetX: 76, footTrimY: -30 },
  h5_r0_c5: { sheet: 'h5', x: 983, y: 39, w: 149, h: 141, anchorOffsetX: 72, footTrimY: -22 },
  h5_r0_c6: { sheet: 'h5', x: 1156, y: 73, w: 187, h: 131, anchorOffsetX: 95, footTrimY: 1 },
  h5_r0_c7: { sheet: 'h5', x: 1380, y: 61, w: 125, h: 142, anchorOffsetX: 60, footTrimY: 1 },
  h5_r1_c0: { sheet: 'h5', x: 13, y: 249, w: 140, h: 139, anchorOffsetX: 77, footTrimY: 1 },
  h5_r1_c1: { sheet: 'h5', x: 215, y: 248, w: 145, h: 141, anchorOffsetX: 76, footTrimY: 1 },
  h5_r1_c2: { sheet: 'h5', x: 405, y: 237, w: 171, h: 150, anchorOffsetX: 84, footTrimY: 1 },
  h5_r1_c3: { sheet: 'h5', x: 576, y: 230, w: 192, h: 154, anchorOffsetX: 112, footTrimY: -4 },
  h5_r1_c4: { sheet: 'h5', x: 768, y: 232, w: 192, h: 148, anchorOffsetX: 114, footTrimY: -8 },
  h5_r1_c5: { sheet: 'h5', x: 960, y: 239, w: 192, h: 145, anchorOffsetX: 107, footTrimY: -4 },
  h5_r1_c6: { sheet: 'h5', x: 1152, y: 239, w: 192, h: 146, anchorOffsetX: 104, footTrimY: -3 },
  h5_r1_c7: { sheet: 'h5', x: 1344, y: 251, w: 173, h: 138, anchorOffsetX: 98, footTrimY: 1 },
  h5_r2_c0: { sheet: 'h5', x: 13, y: 436, w: 142, h: 143, anchorOffsetX: 82, footTrimY: 1 },
  h5_r2_c1: { sheet: 'h5', x: 224, y: 425, w: 132, h: 153, anchorOffsetX: 66, footTrimY: 1 },
  h5_r2_c2: { sheet: 'h5', x: 426, y: 423, w: 113, h: 156, anchorOffsetX: 55, footTrimY: 1 },
  h5_r2_c3: { sheet: 'h5', x: 623, y: 422, w: 117, h: 156, anchorOffsetX: 54, footTrimY: 1 },
  h5_r2_c4: { sheet: 'h5', x: 811, y: 421, w: 125, h: 158, anchorOffsetX: 61, footTrimY: 1 },
  h5_r2_c5: { sheet: 'h5', x: 993, y: 422, w: 128, h: 157, anchorOffsetX: 65, footTrimY: 1 },
  h5_r2_c6: { sheet: 'h5', x: 1158, y: 427, w: 179, h: 156, anchorOffsetX: 95, footTrimY: 1 },
  h5_r2_c7: { sheet: 'h5', x: 1388, y: 421, w: 112, h: 159, anchorOffsetX: 56, footTrimY: 1 },
  h5_r3_c0: { sheet: 'h5', x: 22, y: 622, w: 134, h: 150, anchorOffsetX: 70, footTrimY: 1 },
  h5_r3_c1: { sheet: 'h5', x: 215, y: 622, w: 144, h: 149, anchorOffsetX: 71, footTrimY: 1 },
  h5_r3_c2: { sheet: 'h5', x: 407, y: 622, w: 169, h: 150, anchorOffsetX: 79, footTrimY: 1 },
  h5_r3_c3: { sheet: 'h5', x: 576, y: 621, w: 158, h: 150, anchorOffsetX: 91, footTrimY: 1 },
  h5_r3_c4: { sheet: 'h5', x: 789, y: 614, w: 154, h: 157, anchorOffsetX: 78, footTrimY: 1 },
  h5_r3_c5: { sheet: 'h5', x: 981, y: 617, w: 171, h: 154, anchorOffsetX: 84, footTrimY: 1 },
  h5_r3_c6: { sheet: 'h5', x: 1152, y: 622, w: 192, h: 150, anchorOffsetX: 102, footTrimY: 1 },
  h5_r3_c7: { sheet: 'h5', x: 1344, y: 620, w: 172, h: 151, anchorOffsetX: 93, footTrimY: 1 },
  h5_r4_c0: { sheet: 'h5', x: 11, y: 808, w: 144, h: 169, anchorOffsetX: 78, footTrimY: 1 },
  h5_r4_c1: { sheet: 'h5', x: 219, y: 805, w: 135, h: 172, anchorOffsetX: 68, footTrimY: 1 },
  h5_r4_c2: { sheet: 'h5', x: 412, y: 802, w: 156, h: 175, anchorOffsetX: 62, footTrimY: 1 },
  h5_r4_c3: { sheet: 'h5', x: 594, y: 808, w: 138, h: 169, anchorOffsetX: 71, footTrimY: 1 },
  h5_r4_c4: { sheet: 'h5', x: 791, y: 805, w: 151, h: 172, anchorOffsetX: 75, footTrimY: 1 },
  h5_r4_c5: { sheet: 'h5', x: 961, y: 813, w: 191, h: 177, anchorOffsetX: 92, footTrimY: 10 },
  h5_r4_c6: { sheet: 'h5', x: 1165, y: 828, w: 175, h: 163, anchorOffsetX: 98, footTrimY: 10 },
  h5_r4_c7: { sheet: 'h5', x: 1381, y: 837, w: 132, h: 140, anchorOffsetX: 63, footTrimY: 1 },
} as const satisfies Record<string, HulkSpriteSpec>;

export const HULK_SPRITE_RECTS: Record<HulkSpriteKey, HulkSpriteSpec> = {
  ...RAW_CELLS,
  front: RAW_CELLS.h3_r0_c0,
  back: RAW_CELLS.h3_r0_c1,
  side: RAW_CELLS.h3_r0_c2,
  worldBreaker: RAW_CELLS.h1_r3_c3,
};

/** Combined with characters.ts visual.scale (1.24): 155 * 1.24 * 0.78 ≈ 150 arena units tall, towering over Doom (130) */
export const HULK_SPRITE_WORLD_SCALE = 0.78;

/** Every movement & combat animation has 15–30 smooth baked frames across all 5 Hulk sprite sheets */
export const HULK_ANIMATION_FRAME_COUNTS: Record<HulkAnimationKey, number> = {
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
  groundSmash: 22,
  hulkLeap: 20,
  rageMode: 24,
  worldBreaker: 28,
  teleport: 30,
  victory: 24,
};

const PRIORITY_BAKE_ORDER: HulkAnimationKey[] = [
  'teleport',
  'idle',
  'walk',
  'run',
  'attackLight',
  'attackHeavy',
  'groundSmash',
  'hulkLeap',
  'rageMode',
  'worldBreaker',
  'jump',
  'fall',
  'land',
  'block',
  'hurt',
  'dash',
  'crouch',
  'victory',
  'defeated',
];

const IDLE_SEQUENCE: HulkSpriteKey[] = [
  'h4_r3_c4',
  'h4_r3_c5',
  'h4_r3_c6',
  'h4_r3_c7',
  'h4_r3_c6',
  'h4_r3_c5',
];

const WALK_SEQUENCE: HulkSpriteKey[] = [
  'h3_r1_c0',
  'h3_r1_c1',
  'h3_r1_c2',
  'h3_r1_c3',
  'h3_r1_c4',
  'h3_r1_c5',
  'h3_r1_c6',
  'h3_r1_c7',
];

const RUN_SEQUENCE: HulkSpriteKey[] = [
  'h3_r3_c0',
  'h3_r3_c1',
  'h3_r3_c2',
  'h3_r3_c3',
  'h3_r3_c4',
  'h3_r3_c5',
  'h3_r3_c6',
  'h3_r3_c7',
];

const DASH_SEQUENCE: HulkSpriteKey[] = [
  'h5_r1_c0',
  'h5_r1_c1',
  'h5_r1_c2',
  'h5_r1_c3',
  'h5_r1_c4',
  'h5_r1_c5',
  'h5_r1_c6',
  'h5_r1_c7',
];

const JUMP_SEQUENCE: HulkSpriteKey[] = [
  'h5_r0_c0',
  'h5_r0_c1',
  'h5_r0_c2',
  'h5_r0_c3',
  'h5_r0_c4',
];

const FALL_SEQUENCE: HulkSpriteKey[] = [
  'h5_r0_c3',
  'h5_r0_c4',
  'h5_r0_c5',
];

const LAND_SEQUENCE: HulkSpriteKey[] = [
  'h5_r0_c6',
  'h5_r0_c7',
  'h4_r0_c5',
  'h4_r0_c6',
  'h4_r0_c7',
];

const CROUCH_SEQUENCE: HulkSpriteKey[] = [
  'h3_r4_c4',
  'h3_r4_c5',
  'h3_r4_c6',
  'h3_r4_c7',
];

const BLOCK_SEQUENCE: HulkSpriteKey[] = [
  'h2_r3_c0',
  'h2_r3_c1',
  'h2_r3_c2',
];

const HURT_SEQUENCE: HulkSpriteKey[] = [
  'h2_r3_c3',
  'h2_r3_c4',
  'h2_r3_c5',
  'h2_r3_c6',
  'h2_r3_c7',
];

const DEFEATED_SEQUENCE: HulkSpriteKey[] = [
  'h2_r3_c5',
  'h2_r3_c6',
  'h2_r4_c3',
  'h2_r4_c2',
  'h2_r4_c1',
  'h2_r4_c0',
];

const HEAVY_FIST_SEQUENCE: HulkSpriteKey[] = [
  'h5_r3_c0',
  'h5_r3_c1',
  'h5_r3_c2',
  'h5_r3_c3',
  'h5_r3_c4',
  'h5_r3_c5',
  'h5_r3_c6',
  'h5_r3_c7',
];

const GAMMA_SMASH_SEQUENCE: HulkSpriteKey[] = [
  'h2_r1_c1',
  'h2_r1_c2',
  'h2_r1_c3',
  'h2_r1_c4',
  'h2_r1_c5',
  'h2_r1_c6',
  'h2_r1_c7',
];

const GROUND_SMASH_SEQUENCE: HulkSpriteKey[] = [
  'h2_r0_c3',
  'h2_r0_c4',
  'h2_r0_c5',
  'h2_r0_c6',
  'h2_r0_c6',
  'h2_r0_c7',
];

const HULK_LEAP_SEQUENCE: HulkSpriteKey[] = [
  'h5_r1_c0',
  'h5_r1_c2',
  'h5_r1_c3',
  'h5_r1_c4',
  'h5_r1_c5',
  'h5_r1_c6',
  'h5_r1_c7',
];

const RAGE_MODE_SEQUENCE: HulkSpriteKey[] = [
  'h4_r1_c0',
  'h4_r1_c1',
  'h4_r1_c2',
  'h4_r1_c3',
  'h4_r1_c4',
  'h4_r1_c5',
  'h4_r1_c6',
  'h4_r1_c7',
];

const WORLD_BREAKER_SEQUENCE: HulkSpriteKey[] = [
  'h5_r4_c0',
  'h5_r4_c4',
  'h5_r4_c5',
  'h5_r4_c6',
  'h1_r3_c1',
  'h1_r3_c2',
  'h1_r3_c3',
  'h1_r3_c4',
  'h1_r3_c5',
  'h1_r3_c6',
  'h1_r3_c7',
];

const METEOR_ARRIVAL_SEQUENCE: HulkSpriteKey[] = [
  'h1_r2_c0',
  'h1_r2_c1',
  'h1_r2_c2',
  'h1_r2_c3',
  'h1_r2_c4',
  'h1_r2_c5',
  'h1_r2_c6',
  'h1_r2_c7',
  'h1_r3_c0',
  'h1_r3_c1',
  'h1_r3_c2',
  'h1_r3_c3',
  'h1_r3_c4',
  'h1_r3_c5',
  'h1_r3_c6',
  'h1_r3_c7',
  'h4_r0_c4',
  'h4_r0_c5',
  'h4_r0_c6',
  'h4_r0_c7',
];

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

export function selectHulkAnimationKey(
  body: Pick<ActiveFighterBody, 'animState' | 'attackPhase' | 'currentAbility' | 'vy' | 'vx'>,
  _state?: Pick<FighterBattleState, 'buffs'> | null
): HulkAnimationKey {
  switch (body.animState) {
    case 'walk':
      return 'walk';
    case 'run':
      return Math.abs(body.vx) > 360 ? 'dash' : 'run';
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
      if (slot === 'special1') return 'groundSmash';
      if (slot === 'special2') return 'hulkLeap';
      if (slot === 'special3') return 'rageMode';
      if (slot === 'heavy') return 'attackHeavy';
      return 'groundSmash';
    }
    case 'ultimate':
      return 'worldBreaker';
    case 'idle':
    default:
      return 'idle';
  }
}

export function selectHulkAnimationSpec(
  body: Pick<
    ActiveFighterBody,
    'animState' | 'animTimerMs' | 'walkDistance' | 'attackPhase' | 'attackTimerMs' | 'currentAbility' | 'vy' | 'vx'
  >,
  state?: Pick<FighterBattleState, 'buffs'> | null
): { key: HulkAnimationKey; frameIndex: number; frameCount: number } {
  const key = selectHulkAnimationKey(body, state);
  const frameCount = HULK_ANIMATION_FRAME_COUNTS[key];

  if (key === 'walk' || key === 'run') {
    const cycleDist = key === 'run' ? 210 : 165;
    const dist = Math.abs(body.walkDistance);
    const phase = dist > 0 ? (dist % cycleDist) / cycleDist : (body.animTimerMs % 640) / 640;
    return {
      key,
      frameIndex: Math.floor(phase * frameCount) % frameCount,
      frameCount,
    };
  }

  if (key === 'idle' || key === 'fall' || key === 'block') {
    const cycleMs = key === 'fall' ? 500 : key === 'block' ? 660 : 1200;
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
      key === 'groundSmash' ||
      key === 'hulkLeap' ||
      key === 'rageMode' ||
      key === 'worldBreaker')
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
    const settledLoopFrames = 14;
    if (body.animTimerMs < 550) {
      const p = body.animTimerMs / 550;
      return { key, frameIndex: Math.min(9, Math.floor(p * 10)), frameCount };
    }
    const loopPhase = ((body.animTimerMs - 550) % 980) / 980;
    return {
      key,
      frameIndex: 10 + (Math.floor(loopPhase * settledLoopFrames) % settledLoopFrames),
      frameCount,
    };
  }

  const oneshotMs =
    key === 'dash'
      ? 260
      : key === 'jump'
      ? 350
      : key === 'land'
      ? 200
      : key === 'hurt'
      ? 250
      : key === 'defeated'
      ? 520
      : 300;
  const p = Math.max(0, Math.min(0.999, body.animTimerMs / oneshotMs));
  return {
    key,
    frameIndex: Math.min(frameCount - 1, Math.floor(p * frameCount)),
    frameCount,
  };
}

export interface HulkBakedAnimation {
  frames: HTMLCanvasElement[];
  canvasWidth: number;
  canvasHeight: number;
  anchorX: number;
  footY: number;
}

class HulkSpriteSheetCache {
  private loading = false;
  private spritesReady = false;
  private ready = false;
  private bakeQueue: HulkAnimationKey[] = [];
  private bakeScheduled = false;
  private loadingSheets = new Set<HulkSheetId>();
  private images = new Map<HulkSheetId, HTMLImageElement>();
  private rawSprites = new Map<HulkSpriteKey, HTMLCanvasElement>();
  private animations = new Map<HulkAnimationKey, HulkBakedAnimation>();

  private loadSheet(sheetId: HulkSheetId, onReady?: () => void): void {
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
        this.images.size === Object.keys(HULK_SHEET_URLS).length
      ) {
        this.prepareAllSprites();
      }
    };
    img.onerror = () => {
      this.loadingSheets.delete(sheetId);
      this.loading = false;
    };
    img.src = HULK_SHEET_URLS[sheetId];
  }

  public ensurePortraitLoaded(): void {
    if (this.rawSprites.has('front') || typeof Image === 'undefined' || typeof document === 'undefined') {
      return;
    }
    const portraitSheet = HULK_SPRITE_RECTS.front.sheet;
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

    const sheetIds = Object.keys(HULK_SHEET_URLS) as HulkSheetId[];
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

  private ensureRawSprite(key: HulkSpriteKey): HTMLCanvasElement | null {
    const existing = this.rawSprites.get(key);
    if (existing) return existing;
    const spec = HULK_SPRITE_RECTS[key];
    if (!spec) return null;
    const img = this.images.get(spec.sheet);
    if (!img) return null;
    const sliced = this.sliceAndKeyBluescreenSprite(img, spec);
    if (sliced) {
      this.rawSprites.set(key, sliced);
      return sliced;
    }
    return null;
  }

  public getRawSprite(key: HulkSpriteKey): HTMLCanvasElement | null {
    this.ensureLoaded();
    return this.ensureRawSprite(key);
  }

  public getAnimationFrame(
    key: HulkAnimationKey,
    frameIndex: number
  ): { canvas: HTMLCanvasElement; anchorX: number; footY: number } | null {
    this.ensureLoaded();
    if (!this.spritesReady) return null;

    let anim = this.animations.get(key);
    if (!anim) {
      this.bakeAnimationSet(key, HULK_ANIMATION_FRAME_COUNTS[key]);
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

    this.spritesReady = true;
    this.bakeAnimationSet('teleport', HULK_ANIMATION_FRAME_COUNTS.teleport);
    this.bakeAnimationSet('idle', HULK_ANIMATION_FRAME_COUNTS.idle);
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
        this.bakeAnimationSet(nextKey, HULK_ANIMATION_FRAME_COUNTS[nextKey]);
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
   * Keys out the #0108f8 bluescreen cleanly (border flood-fill + enclosed pockets) while
   * preserving Hulk's green skin, purple shorts, black ink lines, dust plumes, and green gamma FX.
   */
  private sliceAndKeyBluescreenSprite(
    img: HTMLImageElement,
    spec: HulkSpriteSpec
  ): HTMLCanvasElement | null {
    const pad = 1;
    const cw = spec.w + pad * 2;
    const ch = spec.h + pad * 2;
    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;

    ctx.fillStyle = '#0108f8';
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

    const isChromaBlue = (idx: number) => {
      const p = idx * 4;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      return b >= 172 && r <= 90 && g <= 90 && b - (r > g ? r : g) >= 102;
    };

    const tryEnqueue = (idx: number) => {
      if (visited[idx]) return;
      if (isChromaBlue(idx)) {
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

    // Clear enclosed bluescreen pockets between arms, legs, dust clouds, and gamma shockwaves
    const compVis = new Uint8Array(total);
    for (let i = 0; i < total; i++) {
      if (cleared[i] || compVis[i] || !isChromaBlue(i)) continue;
      const stack = [i];
      const members: number[] = [];
      compVis[i] = 1;
      let sumB = 0;
      let sumRG = 0;

      while (stack.length > 0) {
        const cur = stack.pop()!;
        members.push(cur);
        const p = cur * 4;
        sumB += data[p + 2];
        sumRG += Math.max(data[p], data[p + 1]);

        const cx = cur % cw;
        const neighbors = [cur - 1, cur + 1, cur - cw, cur + cw];
        for (let n = 0; n < neighbors.length; n++) {
          const ni = neighbors[n];
          if (ni < 0 || ni >= total || cleared[ni] || compVis[ni]) continue;
          const nx = ni % cw;
          if (Math.abs(nx - cx) > 1) continue;
          if (isChromaBlue(ni)) {
            compVis[ni] = 1;
            stack.push(ni);
          }
        }
      }

      const cnt = members.length;
      const avgB = sumB / cnt;
      const avgRG = sumRG / cnt;
      if (cnt >= 4 && avgB >= 186 && avgRG <= 84) {
        for (let m = 0; m < cnt; m++) {
          cleared[members[m]] = 1;
        }
      }
    }

    // Un-premultiply semi-transparent blue rim bleed while leaving Hulk's purple shorts untouched
    for (let idx = 0; idx < total; idx++) {
      const p = idx * 4;
      if (cleared[idx]) {
        data[p + 3] = 0;
        continue;
      }

      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];

      const isPurpleShorts = r > g + 20 && b <= 178 && r >= 48;
      if (!isPurpleShorts && b > r + 52 && b > g + 52) {
        const expectedB = Math.max(r, g);
        const bgFrac = Math.min(1, Math.max(0, (b - expectedB) / 242));
        const nextAlpha = Math.round((1 - bgFrac) * 255);
        if (nextAlpha <= 18) {
          data[p + 3] = 0;
        } else {
          const alphaF = nextAlpha / 255;
          data[p] = Math.min(255, Math.max(0, Math.round((r - bgFrac * 2) / alphaF)));
          data[p + 1] = Math.min(255, Math.max(0, Math.round((g - bgFrac * 6) / alphaF)));
          data[p + 2] = Math.min(255, expectedB);
          data[p + 3] = nextAlpha;
        }
      }
    }

    ctx.putImageData(imageData, 0, 0);
    return canvas;
  }

  private bakeAnimationSet(key: HulkAnimationKey, count: number): void {
    if (this.animations.has(key)) return;
    const canvasWidth = 300;
    const canvasHeight = 270;
    const anchorX = 150;
    const footY = 248;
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
    spriteKey: HulkSpriteKey,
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
    const spec = HULK_SPRITE_RECTS[spriteKey];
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
    sequence: HulkSpriteKey[],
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
    if (idxA === idxB || frac <= 0.38) {
      this.drawRawPose(ctx, sequence[idxA], destAnchorX, destFootY, {
        ...opts,
        alpha: baseAlpha,
      });
    } else if (frac >= 0.62) {
      this.drawRawPose(ctx, sequence[idxB], destAnchorX, destFootY, {
        ...opts,
        alpha: baseAlpha,
      });
    } else {
      const blendT = (frac - 0.38) / 0.24;
      this.drawRawPose(ctx, sequence[idxA], destAnchorX, destFootY, {
        ...opts,
        alpha: baseAlpha * (1 - blendT),
      });
      this.drawRawPose(ctx, sequence[idxB], destAnchorX, destFootY, {
        ...opts,
        alpha: baseAlpha * blendT,
      });
    }
  }

  private renderSynthesizedFrame(
    ctx: CanvasRenderingContext2D,
    key: HulkAnimationKey,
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
        const stepBob = -Math.abs(Math.sin(cycle * 2)) * 3.4;
        this.drawSequenceBlend(ctx, RUN_SEQUENCE, idx / count, true, ax, fy, {
          bobY: stepBob,
          leanRad: 0.03 + Math.sin(cycle * 2) * 0.014,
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
          scaleY: norm < 0.4 ? 1 - Math.sin(norm * Math.PI) * 0.05 : 1,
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
          bobY: norm >= 0.35 ? Math.sin(((norm - 0.35) / 0.65) * Math.PI * 2) * 1.0 : 0,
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
          HEAVY_FIST_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 10,
          fy
        );
        break;
      }

      case 'attackHeavy': {
        this.drawSequenceBlend(
          ctx,
          GAMMA_SMASH_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 12,
          fy
        );
        break;
      }

      case 'groundSmash': {
        this.drawSequenceBlend(ctx, GROUND_SMASH_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'hulkLeap': {
        this.drawSequenceBlend(
          ctx,
          HULK_LEAP_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 10,
          fy
        );
        break;
      }

      case 'rageMode': {
        this.drawSequenceBlend(ctx, RAGE_MODE_SEQUENCE, norm, false, ax, fy, {
          scaleX: 1 + Math.sin(norm * Math.PI) * 0.04,
          scaleY: 1 + Math.sin(norm * Math.PI) * 0.04,
        });
        break;
      }

      case 'worldBreaker': {
        this.drawSequenceBlend(ctx, WORLD_BREAKER_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'teleport': {
        this.drawSequenceBlend(ctx, METEOR_ARRIVAL_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'victory': {
        if (idx < 10) {
          const p = easeOutCubic((idx + 1) / 10);
          this.drawRawPose(ctx, 'h2_r4_c5', ax, fy, { alpha: 1 - p });
          this.drawRawPose(ctx, 'h4_r1_c5', ax, fy, { alpha: p });
        } else {
          const loopP = ((idx - 10) / (count - 10)) * Math.PI * 2;
          const pulse = Math.sin(loopP);
          const keyPose = Math.floor(((idx - 10) / (count - 10)) * 3) % 3;
          const poseKey: HulkSpriteKey =
            keyPose === 0 ? 'h4_r1_c4' : keyPose === 1 ? 'h4_r1_c5' : 'h4_r1_c6';
          this.drawRawPose(ctx, poseKey, ax, fy, {
            bobY: pulse * 1.4,
            scaleY: 1 + pulse * 0.012,
          });
        }
        break;
      }
    }
  }
}

export const hulkSpriteSheet = new HulkSpriteSheetCache();
