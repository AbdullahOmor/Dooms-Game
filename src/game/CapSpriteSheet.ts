import { ActiveFighterBody, FighterBattleState } from './types';

export type CapSheetId = 'c1' | 'c2' | 'c3' | 'c4' | 'c5' | 'c6' | 'c7' | 'c8';

export const CAP_SHEET_URLS: Record<CapSheetId, string> = {
  c1: '/assets/aistudio/Gemini_Generated_Image_qvk63wqvk63wqvk6_734bbb32.jpeg',
  c2: '/assets/aistudio/Gemini_Generated_Image_k0l68bk0l68bk0l6_d446834c.jpeg',
  c3: '/assets/aistudio/Gemini_Generated_Image_4l5q2b4l5q2b4l5q_92979543.jpeg',
  c4: '/assets/aistudio/Gemini_Generated_Image_26n1b226n1b226n1_3cf704c7.jpeg',
  c5: '/assets/aistudio/Gemini_Generated_Image_c4busmc4busmc4bu_41d40281.jpeg',
  c6: '/assets/aistudio/Gemini_Generated_Image_k43sljk43sljk43s_dcbc6d71.jpeg',
  c7: '/assets/aistudio/Gemini_Generated_Image_i9kwmhi9kwmhi9kw_dfb8ce9a.jpeg',
  c8: '/assets/aistudio/Gemini_Generated_Image_ea86i5ea86i5ea86_7e698832.jpeg',
};

export const CAP_SHEET_URL = CAP_SHEET_URLS.c6;

export const CAP_SHEET_DIMENSIONS: Record<CapSheetId, { width: number; height: number }> = {
  c1: { width: 1408, height: 704 },
  c2: { width: 1408, height: 704 },
  c3: { width: 1408, height: 704 },
  c4: { width: 1408, height: 704 },
  c5: { width: 1621, height: 608 },
  c6: { width: 1344, height: 756 },
  c7: { width: 1280, height: 800 },
  c8: { width: 1433, height: 672 },
};

const CAP_SHEET_SCALE: Record<CapSheetId, number> = {
  c1: 1.0,
  c2: 1.0,
  c3: 1.0,
  c4: 1.0,
  c5: 0.863,
  c6: 1.082,
  c7: 1.082,
  c8: 0.992,
};

export type CapSpriteKey =
  | 'front'
  | 'back'
  | 'side'
  | 'shieldSlam'
  | `c1_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `c2_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `c3_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `c4_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `c5_r${0 | 1}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `c5_r2_c${0 | 1 | 2 | 3 | 4 | 5}`
  | `c6_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `c7_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `c8_r${0 | 1 | 2}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`;

export type CapAnimationKey =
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
  | 'shieldThrow'
  | 'vibraniumGuard'
  | 'finalStand'
  | 'teleport'
  | 'victory';

export interface CapSpriteSpec {
  sheet: CapSheetId;
  x: number;
  y: number;
  w: number;
  h: number;
  anchorOffsetX: number;
  footTrimY: number;
}

const RAW_CELLS = {
c1_r0_c0: { sheet: 'c1', x: 37, y: 48, w: 127, h: 114, anchorOffsetX: 94, footTrimY: 1 },
  c1_r0_c1: { sheet: 'c1', x: 216, y: 46, w: 122, h: 116, anchorOffsetX: 87, footTrimY: 1 },
  c1_r0_c2: { sheet: 'c1', x: 387, y: 43, w: 129, h: 119, anchorOffsetX: 89, footTrimY: 1 },
  c1_r0_c3: { sheet: 'c1', x: 559, y: 35, w: 79, h: 61, anchorOffsetX: 44, footTrimY: -64 },
  c1_r0_c4: { sheet: 'c1', x: 726, y: 34, w: 103, h: 83, anchorOffsetX: 57, footTrimY: -43 },
  c1_r0_c5: { sheet: 'c1', x: 901, y: 41, w: 123, h: 105, anchorOffsetX: 64, footTrimY: -14 },
  c1_r0_c6: { sheet: 'c1', x: 1075, y: 40, w: 140, h: 105, anchorOffsetX: 63, footTrimY: -15 },
  c1_r0_c7: { sheet: 'c1', x: 1253, y: 37, w: 140, h: 111, anchorOffsetX: 58, footTrimY: -12 },
  c1_r1_c0: { sheet: 'c1', x: 21, y: 213, w: 139, h: 110, anchorOffsetX: 58, footTrimY: -13 },
  c1_r1_c1: { sheet: 'c1', x: 199, y: 214, w: 139, h: 108, anchorOffsetX: 57, footTrimY: -14 },
  c1_r1_c2: { sheet: 'c1', x: 370, y: 216, w: 144, h: 103, anchorOffsetX: 64, footTrimY: -17 },
  c1_r1_c3: { sheet: 'c1', x: 546, y: 214, w: 143, h: 104, anchorOffsetX: 62, footTrimY: -18 },
  c1_r1_c4: { sheet: 'c1', x: 726, y: 212, w: 138, h: 112, anchorOffsetX: 50, footTrimY: -12 },
  c1_r1_c5: { sheet: 'c1', x: 912, y: 208, w: 124, h: 124, anchorOffsetX: 36, footTrimY: -4 },
  c1_r1_c6: { sheet: 'c1', x: 1091, y: 205, w: 118, h: 130, anchorOffsetX: 38, footTrimY: 1 },
  c1_r1_c7: { sheet: 'c1', x: 1267, y: 200, w: 116, h: 135, anchorOffsetX: 42, footTrimY: 1 },
  c1_r2_c0: { sheet: 'c1', x: 34, y: 376, w: 116, h: 138, anchorOffsetX: 44, footTrimY: 1 },
  c1_r2_c1: { sheet: 'c1', x: 210, y: 375, w: 115, h: 140, anchorOffsetX: 45, footTrimY: 1 },
  c1_r2_c2: { sheet: 'c1', x: 385, y: 374, w: 115, h: 132, anchorOffsetX: 51, footTrimY: -5 },
  c1_r2_c3: { sheet: 'c1', x: 560, y: 373, w: 115, h: 128, anchorOffsetX: 51, footTrimY: -10 },
  c1_r2_c4: { sheet: 'c1', x: 759, y: 373, w: 90, h: 125, anchorOffsetX: 28, footTrimY: -13 },
  c1_r2_c5: { sheet: 'c1', x: 918, y: 375, w: 106, h: 124, anchorOffsetX: 42, footTrimY: -12 },
  c1_r2_c6: { sheet: 'c1', x: 1094, y: 376, w: 106, h: 124, anchorOffsetX: 41, footTrimY: -11 },
  c1_r2_c7: { sheet: 'c1', x: 1259, y: 385, w: 122, h: 119, anchorOffsetX: 55, footTrimY: -7 },
  c1_r3_c0: { sheet: 'c1', x: 27, y: 560, w: 121, h: 119, anchorOffsetX: 55, footTrimY: -9 },
  c1_r3_c1: { sheet: 'c1', x: 204, y: 558, w: 118, h: 120, anchorOffsetX: 56, footTrimY: -10 },
  c1_r3_c2: { sheet: 'c1', x: 383, y: 553, w: 113, h: 132, anchorOffsetX: 66, footTrimY: -3 },
  c1_r3_c3: { sheet: 'c1', x: 559, y: 552, w: 110, h: 133, anchorOffsetX: 64, footTrimY: -3 },
  c1_r3_c4: { sheet: 'c1', x: 738, y: 555, w: 108, h: 133, anchorOffsetX: 63, footTrimY: 1 },
  c1_r3_c5: { sheet: 'c1', x: 914, y: 558, w: 105, h: 130, anchorOffsetX: 61, footTrimY: 1 },
  c1_r3_c6: { sheet: 'c1', x: 1090, y: 561, w: 104, h: 127, anchorOffsetX: 60, footTrimY: 1 },
  c1_r3_c7: { sheet: 'c1', x: 1267, y: 561, w: 104, h: 128, anchorOffsetX: 58, footTrimY: 1 },
  c2_r0_c0: { sheet: 'c2', x: 28, y: 22, w: 117, h: 129, anchorOffsetX: 61, footTrimY: -9 },
  c2_r0_c1: { sheet: 'c2', x: 205, y: 25, w: 115, h: 129, anchorOffsetX: 62, footTrimY: -6 },
  c2_r0_c2: { sheet: 'c2', x: 381, y: 29, w: 114, h: 129, anchorOffsetX: 67, footTrimY: 1 },
  c2_r0_c3: { sheet: 'c2', x: 559, y: 31, w: 112, h: 128, anchorOffsetX: 66, footTrimY: 1 },
  c2_r0_c4: { sheet: 'c2', x: 735, y: 35, w: 112, h: 125, anchorOffsetX: 66, footTrimY: 1 },
  c2_r0_c5: { sheet: 'c2', x: 913, y: 38, w: 110, h: 122, anchorOffsetX: 62, footTrimY: 1 },
  c2_r0_c6: { sheet: 'c2', x: 1085, y: 44, w: 115, h: 116, anchorOffsetX: 62, footTrimY: 1 },
  c2_r0_c7: { sheet: 'c2', x: 1248, y: 58, w: 130, h: 101, anchorOffsetX: 73, footTrimY: 1 },
  c2_r1_c0: { sheet: 'c2', x: 10, y: 235, w: 153, h: 109, anchorOffsetX: 77, footTrimY: 1 },
  c2_r1_c1: { sheet: 'c2', x: 182, y: 239, w: 162, h: 102, anchorOffsetX: 82, footTrimY: 1 },
  c2_r1_c2: { sheet: 'c2', x: 362, y: 239, w: 156, h: 96, anchorOffsetX: 80, footTrimY: 1 },
  c2_r1_c3: { sheet: 'c2', x: 536, y: 239, w: 159, h: 99, anchorOffsetX: 80, footTrimY: 1 },
  c2_r1_c4: { sheet: 'c2', x: 714, y: 239, w: 156, h: 100, anchorOffsetX: 77, footTrimY: 1 },
  c2_r1_c5: { sheet: 'c2', x: 893, y: 236, w: 149, h: 101, anchorOffsetX: 74, footTrimY: 1 },
  c2_r1_c6: { sheet: 'c2', x: 1070, y: 236, w: 147, h: 100, anchorOffsetX: 72, footTrimY: 1 },
  c2_r1_c7: { sheet: 'c2', x: 1247, y: 236, w: 138, h: 100, anchorOffsetX: 72, footTrimY: 1 },
  c2_r2_c0: { sheet: 'c2', x: 14, y: 412, w: 142, h: 100, anchorOffsetX: 72, footTrimY: 1 },
  c2_r2_c1: { sheet: 'c2', x: 194, y: 412, w: 139, h: 100, anchorOffsetX: 71, footTrimY: 1 },
  c2_r2_c2: { sheet: 'c2', x: 397, y: 412, w: 95, h: 100, anchorOffsetX: 46, footTrimY: 1 },
  c2_r2_c3: { sheet: 'c2', x: 545, y: 412, w: 134, h: 101, anchorOffsetX: 71, footTrimY: 1 },
  c2_r2_c4: { sheet: 'c2', x: 721, y: 412, w: 124, h: 102, anchorOffsetX: 68, footTrimY: 1 },
  c2_r2_c5: { sheet: 'c2', x: 923, y: 410, w: 99, h: 104, anchorOffsetX: 46, footTrimY: 1 },
  c2_r2_c6: { sheet: 'c2', x: 1099, y: 410, w: 100, h: 104, anchorOffsetX: 46, footTrimY: 1 },
  c2_r2_c7: { sheet: 'c2', x: 1268, y: 404, w: 108, h: 107, anchorOffsetX: 53, footTrimY: 1 },
  c2_r3_c0: { sheet: 'c2', x: 25, y: 577, w: 129, h: 109, anchorOffsetX: 64, footTrimY: 1 },
  c2_r3_c1: { sheet: 'c2', x: 213, y: 568, w: 109, h: 119, anchorOffsetX: 52, footTrimY: 1 },
  c2_r3_c2: { sheet: 'c2', x: 391, y: 563, w: 106, h: 125, anchorOffsetX: 49, footTrimY: 1 },
  c2_r3_c3: { sheet: 'c2', x: 569, y: 557, w: 102, h: 131, anchorOffsetX: 46, footTrimY: 1 },
  c2_r3_c4: { sheet: 'c2', x: 752, y: 556, w: 91, h: 132, anchorOffsetX: 39, footTrimY: 1 },
  c2_r3_c5: { sheet: 'c2', x: 930, y: 556, w: 88, h: 132, anchorOffsetX: 38, footTrimY: 1 },
  c2_r3_c6: { sheet: 'c2', x: 1082, y: 556, w: 112, h: 132, anchorOffsetX: 58, footTrimY: 1 },
  c2_r3_c7: { sheet: 'c2', x: 1283, y: 556, w: 87, h: 132, anchorOffsetX: 37, footTrimY: 1 },
  c3_r0_c0: { sheet: 'c3', x: 52, y: 29, w: 88, h: 132, anchorOffsetX: 38, footTrimY: 1 },
  c3_r0_c1: { sheet: 'c3', x: 227, y: 29, w: 89, h: 132, anchorOffsetX: 39, footTrimY: 1 },
  c3_r0_c2: { sheet: 'c3', x: 403, y: 29, w: 89, h: 132, anchorOffsetX: 39, footTrimY: 1 },
  c3_r0_c3: { sheet: 'c3', x: 579, y: 29, w: 89, h: 132, anchorOffsetX: 39, footTrimY: 1 },
  c3_r0_c4: { sheet: 'c3', x: 755, y: 29, w: 89, h: 132, anchorOffsetX: 39, footTrimY: 1 },
  c3_r0_c5: { sheet: 'c3', x: 931, y: 29, w: 89, h: 132, anchorOffsetX: 39, footTrimY: 1 },
  c3_r0_c6: { sheet: 'c3', x: 1107, y: 29, w: 89, h: 132, anchorOffsetX: 39, footTrimY: 1 },
  c3_r0_c7: { sheet: 'c3', x: 1283, y: 29, w: 89, h: 132, anchorOffsetX: 39, footTrimY: 1 },
  c3_r1_c0: { sheet: 'c3', x: 51, y: 205, w: 89, h: 132, anchorOffsetX: 38, footTrimY: 1 },
  c3_r1_c1: { sheet: 'c3', x: 227, y: 205, w: 89, h: 132, anchorOffsetX: 39, footTrimY: 1 },
  c3_r1_c2: { sheet: 'c3', x: 403, y: 205, w: 89, h: 132, anchorOffsetX: 39, footTrimY: 1 },
  c3_r1_c3: { sheet: 'c3', x: 579, y: 205, w: 89, h: 132, anchorOffsetX: 38, footTrimY: 1 },
  c3_r1_c4: { sheet: 'c3', x: 754, y: 205, w: 90, h: 132, anchorOffsetX: 39, footTrimY: 1 },
  c3_r1_c5: { sheet: 'c3', x: 930, y: 205, w: 102, h: 132, anchorOffsetX: 34, footTrimY: 1 },
  c3_r1_c6: { sheet: 'c3', x: 1106, y: 205, w: 102, h: 132, anchorOffsetX: 33, footTrimY: 1 },
  c3_r1_c7: { sheet: 'c3', x: 1281, y: 205, w: 102, h: 132, anchorOffsetX: 34, footTrimY: 1 },
  c3_r2_c0: { sheet: 'c3', x: 49, y: 381, w: 102, h: 132, anchorOffsetX: 34, footTrimY: 1 },
  c3_r2_c1: { sheet: 'c3', x: 224, y: 381, w: 102, h: 132, anchorOffsetX: 34, footTrimY: 1 },
  c3_r2_c2: { sheet: 'c3', x: 401, y: 381, w: 101, h: 132, anchorOffsetX: 33, footTrimY: 1 },
  c3_r2_c3: { sheet: 'c3', x: 576, y: 381, w: 110, h: 132, anchorOffsetX: 34, footTrimY: 1 },
  c3_r2_c4: { sheet: 'c3', x: 753, y: 381, w: 108, h: 132, anchorOffsetX: 34, footTrimY: 1 },
  c3_r2_c5: { sheet: 'c3', x: 928, y: 381, w: 110, h: 132, anchorOffsetX: 34, footTrimY: 1 },
  c3_r2_c6: { sheet: 'c3', x: 1105, y: 381, w: 110, h: 132, anchorOffsetX: 33, footTrimY: 1 },
  c3_r2_c7: { sheet: 'c3', x: 1280, y: 375, w: 110, h: 138, anchorOffsetX: 34, footTrimY: 1 },
  c3_r3_c0: { sheet: 'c3', x: 49, y: 550, w: 109, h: 138, anchorOffsetX: 33, footTrimY: 1 },
  c3_r3_c1: { sheet: 'c3', x: 224, y: 542, w: 109, h: 146, anchorOffsetX: 34, footTrimY: 1 },
  c3_r3_c2: { sheet: 'c3', x: 400, y: 537, w: 110, h: 151, anchorOffsetX: 33, footTrimY: 1 },
  c3_r3_c3: { sheet: 'c3', x: 576, y: 536, w: 111, h: 152, anchorOffsetX: 33, footTrimY: 1 },
  c3_r3_c4: { sheet: 'c3', x: 752, y: 531, w: 113, h: 157, anchorOffsetX: 33, footTrimY: 1 },
  c3_r3_c5: { sheet: 'c3', x: 928, y: 531, w: 116, h: 157, anchorOffsetX: 33, footTrimY: 1 },
  c3_r3_c6: { sheet: 'c3', x: 1104, y: 531, w: 120, h: 157, anchorOffsetX: 33, footTrimY: 1 },
  c3_r3_c7: { sheet: 'c3', x: 1280, y: 531, w: 122, h: 157, anchorOffsetX: 33, footTrimY: 1 },
  c4_r0_c0: { sheet: 'c4', x: 34, y: 9, w: 132, h: 152, anchorOffsetX: 40, footTrimY: 1 },
  c4_r0_c1: { sheet: 'c4', x: 210, y: 9, w: 128, h: 152, anchorOffsetX: 40, footTrimY: 1 },
  c4_r0_c2: { sheet: 'c4', x: 386, y: 13, w: 125, h: 148, anchorOffsetX: 40, footTrimY: 1 },
  c4_r0_c3: { sheet: 'c4', x: 561, y: 15, w: 127, h: 146, anchorOffsetX: 41, footTrimY: 1 },
  c4_r0_c4: { sheet: 'c4', x: 737, y: 14, w: 134, h: 147, anchorOffsetX: 41, footTrimY: 1 },
  c4_r0_c5: { sheet: 'c4', x: 913, y: 14, w: 133, h: 147, anchorOffsetX: 41, footTrimY: 1 },
  c4_r0_c6: { sheet: 'c4', x: 1089, y: 18, w: 131, h: 143, anchorOffsetX: 41, footTrimY: 1 },
  c4_r0_c7: { sheet: 'c4', x: 1265, y: 17, w: 130, h: 144, anchorOffsetX: 41, footTrimY: 1 },
  c4_r1_c0: { sheet: 'c4', x: 33, y: 189, w: 132, h: 148, anchorOffsetX: 41, footTrimY: 1 },
  c4_r1_c1: { sheet: 'c4', x: 209, y: 192, w: 132, h: 145, anchorOffsetX: 41, footTrimY: 1 },
  c4_r1_c2: { sheet: 'c4', x: 385, y: 192, w: 133, h: 145, anchorOffsetX: 41, footTrimY: 1 },
  c4_r1_c3: { sheet: 'c4', x: 561, y: 192, w: 133, h: 145, anchorOffsetX: 41, footTrimY: 1 },
  c4_r1_c4: { sheet: 'c4', x: 737, y: 192, w: 134, h: 145, anchorOffsetX: 41, footTrimY: 1 },
  c4_r1_c5: { sheet: 'c4', x: 913, y: 196, w: 133, h: 141, anchorOffsetX: 41, footTrimY: 1 },
  c4_r1_c6: { sheet: 'c4', x: 1088, y: 196, w: 133, h: 141, anchorOffsetX: 42, footTrimY: 1 },
  c4_r1_c7: { sheet: 'c4', x: 1264, y: 196, w: 132, h: 141, anchorOffsetX: 41, footTrimY: 1 },
  c4_r2_c0: { sheet: 'c4', x: 31, y: 371, w: 130, h: 142, anchorOffsetX: 42, footTrimY: 1 },
  c4_r2_c1: { sheet: 'c4', x: 207, y: 367, w: 129, h: 146, anchorOffsetX: 41, footTrimY: 1 },
  c4_r2_c2: { sheet: 'c4', x: 383, y: 370, w: 127, h: 143, anchorOffsetX: 42, footTrimY: 1 },
  c4_r2_c3: { sheet: 'c4', x: 559, y: 381, w: 130, h: 132, anchorOffsetX: 43, footTrimY: 1 },
  c4_r2_c4: { sheet: 'c4', x: 735, y: 374, w: 134, h: 139, anchorOffsetX: 42, footTrimY: 1 },
  c4_r2_c5: { sheet: 'c4', x: 911, y: 381, w: 129, h: 132, anchorOffsetX: 43, footTrimY: 1 },
  c4_r2_c6: { sheet: 'c4', x: 1087, y: 380, w: 128, h: 133, anchorOffsetX: 42, footTrimY: 1 },
  c4_r2_c7: { sheet: 'c4', x: 1263, y: 381, w: 132, h: 132, anchorOffsetX: 42, footTrimY: 1 },
  c4_r3_c0: { sheet: 'c4', x: 31, y: 543, w: 138, h: 145, anchorOffsetX: 44, footTrimY: 1 },
  c4_r3_c1: { sheet: 'c4', x: 207, y: 549, w: 141, h: 140, anchorOffsetX: 43, footTrimY: 1 },
  c4_r3_c2: { sheet: 'c4', x: 375, y: 556, w: 138, h: 133, anchorOffsetX: 49, footTrimY: 1 },
  c4_r3_c3: { sheet: 'c4', x: 559, y: 556, w: 131, h: 133, anchorOffsetX: 44, footTrimY: 1 },
  c4_r3_c4: { sheet: 'c4', x: 735, y: 556, w: 127, h: 133, anchorOffsetX: 44, footTrimY: 1 },
  c4_r3_c5: { sheet: 'c4', x: 911, y: 556, w: 125, h: 133, anchorOffsetX: 44, footTrimY: 1 },
  c4_r3_c6: { sheet: 'c4', x: 1087, y: 556, w: 121, h: 132, anchorOffsetX: 45, footTrimY: 1 },
  c4_r3_c7: { sheet: 'c4', x: 1263, y: 556, w: 120, h: 132, anchorOffsetX: 45, footTrimY: 1 },
  c5_r0_c0: { sheet: 'c5', x: 15, y: 31, w: 165, h: 156, anchorOffsetX: 92, footTrimY: 1 },
  c5_r0_c1: { sheet: 'c5', x: 215, y: 31, w: 165, h: 156, anchorOffsetX: 95, footTrimY: 1 },
  c5_r0_c2: { sheet: 'c5', x: 420, y: 31, w: 150, h: 155, anchorOffsetX: 89, footTrimY: 1 },
  c5_r0_c3: { sheet: 'c5', x: 624, y: 31, w: 147, h: 155, anchorOffsetX: 88, footTrimY: 1 },
  c5_r0_c4: { sheet: 'c5', x: 829, y: 32, w: 145, h: 155, anchorOffsetX: 88, footTrimY: 1 },
  c5_r0_c5: { sheet: 'c5', x: 1036, y: 32, w: 139, h: 154, anchorOffsetX: 83, footTrimY: 1 },
  c5_r0_c6: { sheet: 'c5', x: 1238, y: 32, w: 141, h: 154, anchorOffsetX: 86, footTrimY: 1 },
  c5_r0_c7: { sheet: 'c5', x: 1442, y: 32, w: 139, h: 155, anchorOffsetX: 82, footTrimY: 1 },
  c5_r1_c0: { sheet: 'c5', x: 18, y: 235, w: 144, h: 154, anchorOffsetX: 87, footTrimY: 1 },
  c5_r1_c1: { sheet: 'c5', x: 218, y: 235, w: 146, h: 154, anchorOffsetX: 89, footTrimY: 1 },
  c5_r1_c2: { sheet: 'c5', x: 422, y: 235, w: 145, h: 154, anchorOffsetX: 86, footTrimY: 1 },
  c5_r1_c3: { sheet: 'c5', x: 675, y: 235, w: 101, h: 155, anchorOffsetX: 37, footTrimY: 1 },
  c5_r1_c4: { sheet: 'c5', x: 876, y: 235, w: 97, h: 155, anchorOffsetX: 38, footTrimY: 1 },
  c5_r1_c5: { sheet: 'c5', x: 1052, y: 235, w: 124, h: 155, anchorOffsetX: 60, footTrimY: 1 },
  c5_r1_c6: { sheet: 'c5', x: 1254, y: 235, w: 124, h: 155, anchorOffsetX: 60, footTrimY: 1 },
  c5_r1_c7: { sheet: 'c5', x: 1458, y: 236, w: 123, h: 154, anchorOffsetX: 60, footTrimY: 1 },
  c5_r2_c0: { sheet: 'c5', x: 36, y: 439, w: 128, h: 153, anchorOffsetX: 62, footTrimY: 1 },
  c5_r2_c1: { sheet: 'c5', x: 235, y: 439, w: 132, h: 153, anchorOffsetX: 65, footTrimY: 1 },
  c5_r2_c2: { sheet: 'c5', x: 438, y: 439, w: 132, h: 152, anchorOffsetX: 66, footTrimY: 1 },
  c5_r2_c3: { sheet: 'c5', x: 641, y: 439, w: 132, h: 153, anchorOffsetX: 65, footTrimY: 1 },
  c5_r2_c4: { sheet: 'c5', x: 843, y: 439, w: 132, h: 152, anchorOffsetX: 66, footTrimY: 1 },
  c5_r2_c5: { sheet: 'c5', x: 1047, y: 439, w: 132, h: 153, anchorOffsetX: 65, footTrimY: 1 },
  c6_r0_c0: { sheet: 'c6', x: 40, y: 18, w: 89, h: 122, anchorOffsetX: 45, footTrimY: 1 },
  c6_r0_c1: { sheet: 'c6', x: 212, y: 19, w: 92, h: 120, anchorOffsetX: 44, footTrimY: 1 },
  c6_r0_c2: { sheet: 'c6', x: 382, y: 18, w: 74, h: 122, anchorOffsetX: 38, footTrimY: 1 },
  c6_r0_c3: { sheet: 'c6', x: 541, y: 19, w: 94, h: 121, anchorOffsetX: 47, footTrimY: 1 },
  c6_r0_c4: { sheet: 'c6', x: 694, y: 21, w: 112, h: 119, anchorOffsetX: 68, footTrimY: 1 },
  c6_r0_c5: { sheet: 'c6', x: 878, y: 17, w: 93, h: 123, anchorOffsetX: 45, footTrimY: 1 },
  c6_r0_c6: { sheet: 'c6', x: 1027, y: 18, w: 116, h: 121, anchorOffsetX: 72, footTrimY: 1 },
  c6_r0_c7: { sheet: 'c6', x: 1228, y: 18, w: 81, h: 121, anchorOffsetX: 35, footTrimY: 1 },
  c6_r1_c0: { sheet: 'c6', x: 38, y: 168, w: 90, h: 124, anchorOffsetX: 44, footTrimY: 1 },
  c6_r1_c1: { sheet: 'c6', x: 206, y: 168, w: 90, h: 122, anchorOffsetX: 45, footTrimY: 1 },
  c6_r1_c2: { sheet: 'c6', x: 374, y: 168, w: 90, h: 124, anchorOffsetX: 45, footTrimY: 1 },
  c6_r1_c3: { sheet: 'c6', x: 541, y: 168, w: 91, h: 122, anchorOffsetX: 46, footTrimY: 1 },
  c6_r1_c4: { sheet: 'c6', x: 709, y: 168, w: 92, h: 122, anchorOffsetX: 46, footTrimY: 1 },
  c6_r1_c5: { sheet: 'c6', x: 878, y: 168, w: 91, h: 123, anchorOffsetX: 44, footTrimY: 1 },
  c6_r1_c6: { sheet: 'c6', x: 1046, y: 168, w: 91, h: 122, anchorOffsetX: 46, footTrimY: 1 },
  c6_r1_c7: { sheet: 'c6', x: 1214, y: 168, w: 91, h: 124, anchorOffsetX: 44, footTrimY: 1 },
  c6_r2_c0: { sheet: 'c6', x: 35, y: 320, w: 97, h: 122, anchorOffsetX: 46, footTrimY: 1 },
  c6_r2_c1: { sheet: 'c6', x: 202, y: 320, w: 99, h: 122, anchorOffsetX: 46, footTrimY: 1 },
  c6_r2_c2: { sheet: 'c6', x: 371, y: 320, w: 98, h: 122, anchorOffsetX: 45, footTrimY: 1 },
  c6_r2_c3: { sheet: 'c6', x: 538, y: 320, w: 99, h: 122, anchorOffsetX: 48, footTrimY: 1 },
  c6_r2_c4: { sheet: 'c6', x: 706, y: 320, w: 98, h: 122, anchorOffsetX: 47, footTrimY: 1 },
  c6_r2_c5: { sheet: 'c6', x: 874, y: 320, w: 99, h: 122, anchorOffsetX: 48, footTrimY: 1 },
  c6_r2_c6: { sheet: 'c6', x: 1043, y: 320, w: 99, h: 122, anchorOffsetX: 47, footTrimY: 1 },
  c6_r2_c7: { sheet: 'c6', x: 1210, y: 320, w: 99, h: 122, anchorOffsetX: 49, footTrimY: 1 },
  c6_r3_c0: { sheet: 'c6', x: 28, y: 475, w: 115, h: 119, anchorOffsetX: 57, footTrimY: 1 },
  c6_r3_c1: { sheet: 'c6', x: 195, y: 474, w: 116, h: 120, anchorOffsetX: 58, footTrimY: 1 },
  c6_r3_c2: { sheet: 'c6', x: 354, y: 474, w: 125, h: 120, anchorOffsetX: 64, footTrimY: 1 },
  c6_r3_c3: { sheet: 'c6', x: 525, y: 475, w: 122, h: 117, anchorOffsetX: 54, footTrimY: 1 },
  c6_r3_c4: { sheet: 'c6', x: 693, y: 475, w: 122, h: 117, anchorOffsetX: 54, footTrimY: 1 },
  c6_r3_c5: { sheet: 'c6', x: 858, y: 475, w: 126, h: 119, anchorOffsetX: 65, footTrimY: 1 },
  c6_r3_c6: { sheet: 'c6', x: 1027, y: 474, w: 124, h: 119, anchorOffsetX: 55, footTrimY: 1 },
  c6_r3_c7: { sheet: 'c6', x: 1195, y: 475, w: 125, h: 117, anchorOffsetX: 56, footTrimY: 1 },
  c6_r4_c0: { sheet: 'c6', x: 36, y: 622, w: 94, h: 122, anchorOffsetX: 45, footTrimY: 1 },
  c6_r4_c1: { sheet: 'c6', x: 209, y: 621, w: 87, h: 122, anchorOffsetX: 46, footTrimY: 1 },
  c6_r4_c2: { sheet: 'c6', x: 377, y: 622, w: 88, h: 121, anchorOffsetX: 51, footTrimY: 1 },
  c6_r4_c3: { sheet: 'c6', x: 545, y: 622, w: 89, h: 121, anchorOffsetX: 51, footTrimY: 1 },
  c6_r4_c4: { sheet: 'c6', x: 704, y: 628, w: 100, h: 115, anchorOffsetX: 52, footTrimY: 1 },
  c6_r4_c5: { sheet: 'c6', x: 872, y: 637, w: 102, h: 105, anchorOffsetX: 55, footTrimY: 1 },
  c6_r4_c6: { sheet: 'c6', x: 1047, y: 647, w: 95, h: 97, anchorOffsetX: 49, footTrimY: 1 },
  c6_r4_c7: { sheet: 'c6', x: 1213, y: 644, w: 95, h: 99, anchorOffsetX: 48, footTrimY: 1 },
  c7_r0_c0: { sheet: 'c7', x: 27, y: 33, w: 104, h: 115, anchorOffsetX: 53, footTrimY: 1 },
  c7_r0_c1: { sheet: 'c7', x: 180, y: 22, w: 104, h: 126, anchorOffsetX: 48, footTrimY: 1 },
  c7_r0_c2: { sheet: 'c7', x: 342, y: 12, w: 112, h: 136, anchorOffsetX: 49, footTrimY: 1 },
  c7_r0_c3: { sheet: 'c7', x: 494, y: 18, w: 122, h: 114, anchorOffsetX: 63, footTrimY: 1 },
  c7_r0_c4: { sheet: 'c7', x: 670, y: 9, w: 106, h: 138, anchorOffsetX: 53, footTrimY: 1 },
  c7_r0_c5: { sheet: 'c7', x: 821, y: 29, w: 112, h: 122, anchorOffsetX: 63, footTrimY: 1 },
  c7_r0_c6: { sheet: 'c7', x: 979, y: 51, w: 113, h: 96, anchorOffsetX: 63, footTrimY: 1 },
  c7_r0_c7: { sheet: 'c7', x: 1148, y: 25, w: 101, h: 123, anchorOffsetX: 50, footTrimY: 1 },
  c7_r1_c0: { sheet: 'c7', x: 14, y: 192, w: 125, h: 115, anchorOffsetX: 57, footTrimY: 1 },
  c7_r1_c1: { sheet: 'c7', x: 179, y: 180, w: 117, h: 124, anchorOffsetX: 48, footTrimY: 1 },
  c7_r1_c2: { sheet: 'c7', x: 337, y: 180, w: 125, h: 115, anchorOffsetX: 44, footTrimY: 1 },
  c7_r1_c3: { sheet: 'c7', x: 500, y: 181, w: 126, h: 113, anchorOffsetX: 48, footTrimY: 1 },
  c7_r1_c4: { sheet: 'c7', x: 662, y: 185, w: 116, h: 112, anchorOffsetX: 53, footTrimY: 1 },
  c7_r1_c5: { sheet: 'c7', x: 819, y: 194, w: 115, h: 114, anchorOffsetX: 66, footTrimY: 1 },
  c7_r1_c6: { sheet: 'c7', x: 980, y: 212, w: 113, h: 96, anchorOffsetX: 61, footTrimY: 1 },
  c7_r1_c7: { sheet: 'c7', x: 1148, y: 185, w: 101, h: 123, anchorOffsetX: 50, footTrimY: 1 },
  c7_r2_c0: { sheet: 'c7', x: 25, y: 347, w: 108, h: 121, anchorOffsetX: 51, footTrimY: 1 },
  c7_r2_c1: { sheet: 'c7', x: 181, y: 334, w: 110, h: 134, anchorOffsetX: 49, footTrimY: 1 },
  c7_r2_c2: { sheet: 'c7', x: 343, y: 338, w: 110, h: 128, anchorOffsetX: 49, footTrimY: 1 },
  c7_r2_c3: { sheet: 'c7', x: 496, y: 336, w: 113, h: 119, anchorOffsetX: 72, footTrimY: 1 },
  c7_r2_c4: { sheet: 'c7', x: 660, y: 342, w: 110, h: 123, anchorOffsetX: 59, footTrimY: 1 },
  c7_r2_c5: { sheet: 'c7', x: 832, y: 347, w: 99, h: 121, anchorOffsetX: 52, footTrimY: 1 },
  c7_r2_c6: { sheet: 'c7', x: 980, y: 358, w: 111, h: 107, anchorOffsetX: 58, footTrimY: 1 },
  c7_r2_c7: { sheet: 'c7', x: 1148, y: 345, w: 100, h: 123, anchorOffsetX: 48, footTrimY: 1 },
  c7_r3_c0: { sheet: 'c7', x: 23, y: 504, w: 113, h: 122, anchorOffsetX: 61, footTrimY: 1 },
  c7_r3_c1: { sheet: 'c7', x: 188, y: 505, w: 124, h: 121, anchorOffsetX: 34, footTrimY: 1 },
  c7_r3_c2: { sheet: 'c7', x: 348, y: 505, w: 124, h: 120, anchorOffsetX: 34, footTrimY: 1 },
  c7_r3_c3: { sheet: 'c7', x: 509, y: 504, w: 102, h: 122, anchorOffsetX: 49, footTrimY: 1 },
  c7_r3_c4: { sheet: 'c7', x: 648, y: 504, w: 129, h: 122, anchorOffsetX: 76, footTrimY: 1 },
  c7_r3_c5: { sheet: 'c7', x: 810, y: 506, w: 128, h: 120, anchorOffsetX: 65, footTrimY: 1 },
  c7_r3_c6: { sheet: 'c7', x: 977, y: 507, w: 136, h: 118, anchorOffsetX: 54, footTrimY: 1 },
  c7_r3_c7: { sheet: 'c7', x: 1144, y: 504, w: 105, h: 122, anchorOffsetX: 52, footTrimY: 1 },
  c7_r4_c0: { sheet: 'c7', x: 25, y: 660, w: 102, h: 126, anchorOffsetX: 47, footTrimY: 1 },
  c7_r4_c1: { sheet: 'c7', x: 177, y: 660, w: 126, h: 126, anchorOffsetX: 54, footTrimY: 1 },
  c7_r4_c2: { sheet: 'c7', x: 338, y: 661, w: 112, h: 125, anchorOffsetX: 56, footTrimY: 1 },
  c7_r4_c3: { sheet: 'c7', x: 508, y: 664, w: 101, h: 122, anchorOffsetX: 49, footTrimY: 1 },
  c7_r4_c4: { sheet: 'c7', x: 649, y: 663, w: 123, h: 123, anchorOffsetX: 75, footTrimY: 1 },
  c7_r4_c5: { sheet: 'c7', x: 815, y: 665, w: 136, h: 121, anchorOffsetX: 50, footTrimY: 1 },
  c7_r4_c6: { sheet: 'c7', x: 980, y: 666, w: 118, h: 120, anchorOffsetX: 60, footTrimY: 1 },
  c7_r4_c7: { sheet: 'c7', x: 1148, y: 664, w: 101, h: 122, anchorOffsetX: 49, footTrimY: 1 },
  c8_r0_c0: { sheet: 'c8', x: 14, y: 49, w: 138, h: 140, anchorOffsetX: 81, footTrimY: 1 },
  c8_r0_c1: { sheet: 'c8', x: 209, y: 53, w: 139, h: 135, anchorOffsetX: 48, footTrimY: 1 },
  c8_r0_c2: { sheet: 'c8', x: 366, y: 52, w: 146, h: 137, anchorOffsetX: 82, footTrimY: 1 },
  c8_r0_c3: { sheet: 'c8', x: 564, y: 56, w: 143, h: 132, anchorOffsetX: 39, footTrimY: 1 },
  c8_r0_c4: { sheet: 'c8', x: 753, y: 50, w: 95, h: 140, anchorOffsetX: 52, footTrimY: 1 },
  c8_r0_c5: { sheet: 'c8', x: 911, y: 51, w: 154, h: 138, anchorOffsetX: 47, footTrimY: 1 },
  c8_r0_c6: { sheet: 'c8', x: 1103, y: 36, w: 97, h: 153, anchorOffsetX: 64, footTrimY: 1 },
  c8_r0_c7: { sheet: 'c8', x: 1278, y: 69, w: 137, h: 130, anchorOffsetX: 71, footTrimY: 1 },
  c8_r1_c0: { sheet: 'c8', x: 41, y: 273, w: 105, h: 141, anchorOffsetX: 40, footTrimY: 1 },
  c8_r1_c1: { sheet: 'c8', x: 215, y: 273, w: 121, h: 140, anchorOffsetX: 42, footTrimY: 1 },
  c8_r1_c2: { sheet: 'c8', x: 386, y: 298, w: 118, h: 116, anchorOffsetX: 62, footTrimY: 1 },
  c8_r1_c3: { sheet: 'c8', x: 582, y: 311, w: 104, h: 103, anchorOffsetX: 46, footTrimY: 1 },
  c8_r1_c4: { sheet: 'c8', x: 748, y: 271, w: 116, h: 142, anchorOffsetX: 52, footTrimY: 1 },
  c8_r1_c5: { sheet: 'c8', x: 929, y: 271, w: 114, h: 142, anchorOffsetX: 56, footTrimY: 1 },
  c8_r1_c6: { sheet: 'c8', x: 1095, y: 272, w: 137, h: 141, anchorOffsetX: 67, footTrimY: 1 },
  c8_r1_c7: { sheet: 'c8', x: 1286, y: 274, w: 117, h: 140, anchorOffsetX: 58, footTrimY: 1 },
  c8_r2_c0: { sheet: 'c8', x: 14, y: 497, w: 144, h: 139, anchorOffsetX: 67, footTrimY: 1 },
  c8_r2_c1: { sheet: 'c8', x: 191, y: 538, w: 157, h: 111, anchorOffsetX: 75, footTrimY: 1 },
  c8_r2_c2: { sheet: 'c8', x: 372, y: 599, w: 149, h: 50, anchorOffsetX: 77, footTrimY: 1 },
  c8_r2_c3: { sheet: 'c8', x: 557, y: 548, w: 147, h: 108, anchorOffsetX: 74, footTrimY: 1 },
  c8_r2_c4: { sheet: 'c8', x: 742, y: 517, w: 122, h: 133, anchorOffsetX: 62, footTrimY: 1 },
  c8_r2_c5: { sheet: 'c8', x: 908, y: 584, w: 155, h: 77, anchorOffsetX: 93, footTrimY: 1 },
  c8_r2_c6: { sheet: 'c8', x: 1108, y: 506, w: 124, h: 151, anchorOffsetX: 48, footTrimY: 1 },
  c8_r2_c7: { sheet: 'c8', x: 1288, y: 467, w: 116, h: 190, anchorOffsetX: 68, footTrimY: 1 },
} satisfies Record<string, CapSpriteSpec>;

export const CAP_SPRITE_RECTS: Record<CapSpriteKey, CapSpriteSpec> = {
  ...RAW_CELLS,
  front: RAW_CELLS.c6_r0_c0,
  back: RAW_CELLS.c6_r0_c1,
  side: RAW_CELLS.c6_r0_c2,
  shieldSlam: RAW_CELLS.c8_r0_c7,
};

export const SHIELD_THROW_VFX_SPEC: CapSpriteSpec = {
  sheet: 'c6',
  x: 222,
  y: 45,
  w: 50,
  h: 50,
  anchorOffsetX: 25,
  footTrimY: 0,
};

export const CAP_SPRITE_WORLD_SCALE = 1.03;

export const CAP_ENTRY_FRAME_COUNT = 150;

export const CAP_ANIMATION_FRAME_COUNTS: Record<CapAnimationKey, number> = {
  idle: 24,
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
  shieldThrow: 22,
  vibraniumGuard: 20,
  finalStand: 28,
  teleport: CAP_ENTRY_FRAME_COUNT,
  victory: 24,
};

const PRIORITY_BAKE_ORDER: CapAnimationKey[] = [
  'teleport',
  'idle',
  'walk',
  'run',
  'dash',
  'attackLight',
  'attackHeavy',
  'shieldThrow',
  'vibraniumGuard',
  'finalStand',
  'jump',
  'fall',
  'land',
  'crouch',
  'block',
  'hurt',
  'defeated',
  'victory',
];

const ENTRY_SEQUENCE: CapSpriteKey[] = [
  // c1 (32 frames): distant sky speck arrival + high-speed shield swoop descent
  'c1_r0_c0', 'c1_r0_c1', 'c1_r0_c2', 'c1_r0_c3', 'c1_r0_c4', 'c1_r0_c5', 'c1_r0_c6', 'c1_r0_c7',
  'c1_r1_c0', 'c1_r1_c1', 'c1_r1_c2', 'c1_r1_c3', 'c1_r1_c4', 'c1_r1_c5', 'c1_r1_c6', 'c1_r1_c7',
  'c1_r2_c0', 'c1_r2_c1', 'c1_r2_c2', 'c1_r2_c3', 'c1_r2_c4', 'c1_r2_c5', 'c1_r2_c6', 'c1_r2_c7',
  'c1_r3_c0', 'c1_r3_c1', 'c1_r3_c2', 'c1_r3_c3', 'c1_r3_c4', 'c1_r3_c5', 'c1_r3_c6', 'c1_r3_c7',
  // c2 (32 frames): kneeling superhero crater landing shockwave -> rising upright stance
  'c2_r0_c0', 'c2_r0_c1', 'c2_r0_c2', 'c2_r0_c3', 'c2_r0_c4', 'c2_r0_c5', 'c2_r0_c6', 'c2_r0_c7',
  'c2_r1_c0', 'c2_r1_c1', 'c2_r1_c2', 'c2_r1_c3', 'c2_r1_c4', 'c2_r1_c5', 'c2_r1_c6', 'c2_r1_c7',
  'c2_r2_c0', 'c2_r2_c1', 'c2_r2_c2', 'c2_r2_c3', 'c2_r2_c4', 'c2_r2_c5', 'c2_r2_c6', 'c2_r2_c7',
  'c2_r3_c0', 'c2_r3_c1', 'c2_r3_c2', 'c2_r3_c3', 'c2_r3_c4', 'c2_r3_c5', 'c2_r3_c6', 'c2_r3_c7',
  // c3 (32 frames): standing gaze -> extends open left hand -> summoning lightning sparks
  'c3_r0_c0', 'c3_r0_c1', 'c3_r0_c2', 'c3_r0_c3', 'c3_r0_c4', 'c3_r0_c5', 'c3_r0_c6', 'c3_r0_c7',
  'c3_r1_c0', 'c3_r1_c1', 'c3_r1_c2', 'c3_r1_c3', 'c3_r1_c4', 'c3_r1_c5', 'c3_r1_c6', 'c3_r1_c7',
  'c3_r2_c0', 'c3_r2_c1', 'c3_r2_c2', 'c3_r2_c3', 'c3_r2_c4', 'c3_r2_c5', 'c3_r2_c6', 'c3_r2_c7',
  'c3_r3_c0', 'c3_r3_c1', 'c3_r3_c2', 'c3_r3_c3', 'c3_r3_c4', 'c3_r3_c5', 'c3_r3_c6', 'c3_r3_c7',
  // c4 (32 frames): Mjolnir streaks from upper sky into Cap's palm -> lightning catch burst
  'c4_r0_c0', 'c4_r0_c1', 'c4_r0_c2', 'c4_r0_c3', 'c4_r0_c4', 'c4_r0_c5', 'c4_r0_c6', 'c4_r0_c7',
  'c4_r1_c0', 'c4_r1_c1', 'c4_r1_c2', 'c4_r1_c3', 'c4_r1_c4', 'c4_r1_c5', 'c4_r1_c6', 'c4_r1_c7',
  'c4_r2_c0', 'c4_r2_c1', 'c4_r2_c2', 'c4_r2_c3', 'c4_r2_c4', 'c4_r2_c5', 'c4_r2_c6', 'c4_r2_c7',
  'c4_r3_c0', 'c4_r3_c1', 'c4_r3_c2', 'c4_r3_c3', 'c4_r3_c4', 'c4_r3_c5', 'c4_r3_c6', 'c4_r3_c7',
  // c5 (22 frames): Mjolnir-to-shield clash spark -> locked dual-wield combat ready (total = 150 frames)
  'c5_r0_c0', 'c5_r0_c1', 'c5_r0_c2', 'c5_r0_c3', 'c5_r0_c4', 'c5_r0_c5', 'c5_r0_c6', 'c5_r0_c7',
  'c5_r1_c0', 'c5_r1_c1', 'c5_r1_c2', 'c5_r1_c3', 'c5_r1_c4', 'c5_r1_c5', 'c5_r1_c6', 'c5_r1_c7',
  'c5_r2_c0', 'c5_r2_c1', 'c5_r2_c2', 'c5_r2_c3', 'c5_r2_c4', 'c5_r2_c5',
];

const IDLE_SEQUENCE: CapSpriteKey[] = [
  'c6_r2_c0', 'c6_r2_c1', 'c6_r2_c2', 'c6_r2_c3', 'c6_r2_c4', 'c6_r2_c5', 'c6_r2_c6', 'c6_r2_c7',
];

const WALK_SEQUENCE: CapSpriteKey[] = [
  'c6_r1_c0', 'c6_r1_c1', 'c6_r1_c2', 'c6_r1_c3', 'c6_r1_c4', 'c6_r1_c5', 'c6_r1_c6', 'c6_r1_c7',
];

const RUN_SEQUENCE: CapSpriteKey[] = [
  'c6_r3_c0', 'c6_r3_c1', 'c6_r3_c2', 'c6_r3_c3', 'c6_r3_c4', 'c6_r3_c5', 'c6_r3_c6', 'c6_r3_c7',
  'c6_r4_c0', 'c6_r4_c1', 'c6_r4_c2',
];

const DASH_SEQUENCE: CapSpriteKey[] = [
  'c7_r1_c0', 'c7_r1_c1', 'c7_r1_c2', 'c7_r1_c3', 'c7_r1_c4', 'c7_r1_c5', 'c7_r1_c6',
];

const JUMP_SEQUENCE: CapSpriteKey[] = [
  'c7_r0_c0', 'c7_r0_c1', 'c7_r0_c2', 'c7_r0_c3', 'c7_r0_c4',
];

const FALL_SEQUENCE: CapSpriteKey[] = [
  'c7_r2_c3', 'c7_r2_c4', 'c7_r2_c5',
];

const LAND_SEQUENCE: CapSpriteKey[] = [
  'c7_r2_c5', 'c7_r2_c6', 'c7_r0_c6', 'c7_r2_c7', 'c7_r0_c7',
];

const CROUCH_SEQUENCE: CapSpriteKey[] = ['c6_r4_c4', 'c6_r4_c5', 'c6_r4_c6', 'c6_r4_c7'];

const BLOCK_SEQUENCE: CapSpriteKey[] = [
  'c8_r1_c0', 'c8_r1_c1', 'c8_r1_c2', 'c8_r1_c3',
];

const HURT_SEQUENCE: CapSpriteKey[] = ['c8_r1_c4', 'c8_r1_c5', 'c8_r1_c6', 'c8_r1_c7'];

const DEFEATED_SEQUENCE: CapSpriteKey[] = [
  'c8_r1_c7', 'c8_r2_c0', 'c8_r2_c1', 'c8_r2_c2',
];

const SHIELD_JAB_SEQUENCE: CapSpriteKey[] = [
  'c8_r0_c0', 'c8_r0_c1', 'c8_r0_c2', 'c7_r4_c1', 'c7_r4_c2', 'c7_r4_c5', 'c7_r4_c6', 'c7_r4_c7',
];

const CHARGING_STAR_SEQUENCE: CapSpriteKey[] = [
  'c6_r0_c6', 'c8_r0_c3', 'c7_r3_c0', 'c7_r3_c1', 'c7_r3_c2', 'c7_r3_c5', 'c7_r3_c6', 'c7_r3_c7',
];

const SHIELD_THROW_SEQUENCE: CapSpriteKey[] = [
  'c6_r0_c5', 'c8_r0_c1', 'c7_r3_c1', 'c7_r3_c2', 'c7_r3_c3', 'c7_r4_c6', 'c7_r4_c7',
];

const VIBRANIUM_GUARD_SEQUENCE: CapSpriteKey[] = [
  'c5_r1_c1', 'c5_r1_c2', 'c5_r1_c3', 'c5_r1_c4', 'c8_r1_c0', 'c8_r1_c1', 'c8_r1_c3', 'c5_r1_c6',
];

const FINAL_STAND_SEQUENCE: CapSpriteKey[] = [
  'c6_r0_c4', 'c8_r0_c6', 'c8_r0_c7', 'c7_r3_c4', 'c7_r3_c5', 'c7_r3_c6', 'c5_r1_c3', 'c5_r1_c4', 'c8_r2_c6',
];

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

export function selectCapAnimationKey(
  body: Pick<ActiveFighterBody, 'animState' | 'attackPhase' | 'currentAbility' | 'vy' | 'vx'>,
  _state?: Pick<FighterBattleState, 'buffs'> | null
): CapAnimationKey {
  switch (body.animState) {
    case 'walk':
      return 'walk';
    case 'run':
      return Math.abs(body.vx) > 395 ? 'dash' : 'run';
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
      if (slot === 'special1') return 'shieldThrow';
      if (slot === 'special2') return 'vibraniumGuard';
      if (slot === 'heavy') return 'attackHeavy';
      return 'shieldThrow';
    }
    case 'ultimate':
      return 'finalStand';
    case 'idle':
    default:
      return 'idle';
  }
}

export function selectCapAnimationSpec(
  body: Pick<
    ActiveFighterBody,
    'animState' | 'animTimerMs' | 'walkDistance' | 'attackPhase' | 'attackTimerMs' | 'currentAbility' | 'vy' | 'vx'
  >,
  state?: Pick<FighterBattleState, 'buffs'> | null
): { key: CapAnimationKey; frameIndex: number; frameCount: number } {
  const key = selectCapAnimationKey(body, state);
  const frameCount = CAP_ANIMATION_FRAME_COUNTS[key];

  if (key === 'walk' || key === 'run') {
    const cycleDist = key === 'run' ? 205 : 155;
    const dist = Math.abs(body.walkDistance);
    const phase = dist > 0 ? (dist % cycleDist) / cycleDist : (body.animTimerMs % 620) / 620;
    return {
      key,
      frameIndex: Math.floor(phase * frameCount) % frameCount,
      frameCount,
    };
  }

  if (key === 'idle' || key === 'fall' || key === 'block') {
    const cycleMs = key === 'fall' ? 480 : key === 'block' ? 620 : 1200;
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
      key === 'shieldThrow' ||
      key === 'vibraniumGuard' ||
      key === 'finalStand')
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
      ? 240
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

export interface CapBakedAnimation {
  frames: HTMLCanvasElement[];
  canvasWidth: number;
  canvasHeight: number;
  anchorX: number;
  footY: number;
}

export interface CapBakedVfx {
  canvas: HTMLCanvasElement;
  spec: CapSpriteSpec;
}

class CapSpriteSheetCache {
  private loading = false;
  private spritesReady = false;
  private ready = false;
  private bakeQueue: CapAnimationKey[] = [];
  private bakeScheduled = false;
  private loadingSheets = new Set<CapSheetId>();
  private images = new Map<CapSheetId, HTMLImageElement>();
  private rawSprites = new Map<CapSpriteKey, HTMLCanvasElement>();
  private animations = new Map<CapAnimationKey, CapBakedAnimation>();
  private vfxSprites = new Map<string, CapBakedVfx>();

  private loadSheet(sheetId: CapSheetId, onReady?: () => void): void {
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
        this.images.size === Object.keys(CAP_SHEET_URLS).length
      ) {
        this.prepareAllSprites();
      }
    };
    img.onerror = () => {
      this.loadingSheets.delete(sheetId);
      this.loading = false;
    };
    img.src = CAP_SHEET_URLS[sheetId];
  }

  public ensurePortraitLoaded(): void {
    if (this.rawSprites.has('front') || typeof Image === 'undefined' || typeof document === 'undefined') {
      return;
    }
    const portraitSheet = CAP_SPRITE_RECTS.front.sheet;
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

    const sheetIds = Object.keys(CAP_SHEET_URLS) as CapSheetId[];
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

  private ensureRawSprite(key: CapSpriteKey): HTMLCanvasElement | null {
    const existing = this.rawSprites.get(key);
    if (existing) return existing;
    const spec = CAP_SPRITE_RECTS[key];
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

  public getRawSprite(key: CapSpriteKey): HTMLCanvasElement | null {
    this.ensureLoaded();
    return this.ensureRawSprite(key);
  }

  public getVfxSprite(key: 'shieldThrowVfx'): CapBakedVfx | null {
    this.ensureLoaded();
    return this.vfxSprites.get(key) ?? null;
  }

  public getAnimationFrame(
    key: CapAnimationKey,
    frameIndex: number
  ): { canvas: HTMLCanvasElement; anchorX: number; footY: number } | null {
    this.ensureLoaded();
    if (!this.spritesReady) return null;

    let anim = this.animations.get(key);
    if (!anim) {
      this.bakeAnimationSet(key, CAP_ANIMATION_FRAME_COUNTS[key]);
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

    const shieldImg = this.images.get(SHIELD_THROW_VFX_SPEC.sheet);
    if (shieldImg) {
      const shieldCanvas = this.sliceCircularShieldSprite(shieldImg, SHIELD_THROW_VFX_SPEC);
      if (shieldCanvas) {
        this.vfxSprites.set('shieldThrowVfx', {
          canvas: shieldCanvas,
          spec: SHIELD_THROW_VFX_SPEC,
        });
      }
    }

    this.spritesReady = true;
    this.bakeAnimationSet('teleport', CAP_ANIMATION_FRAME_COUNTS.teleport);
    this.bakeAnimationSet('idle', CAP_ANIMATION_FRAME_COUNTS.idle);
    this.bakeQueue = PRIORITY_BAKE_ORDER.filter((k) => !this.animations.has(k));
    this.scheduleNextBakeBatch();
  }

  private sliceCircularShieldSprite(
    img: HTMLImageElement,
    spec: CapSpriteSpec
  ): HTMLCanvasElement | null {
    const canvas = document.createElement('canvas');
    canvas.width = spec.w;
    canvas.height = spec.h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;

    const cx = spec.w * 0.5;
    const cy = spec.h * 0.5;
    const rad = Math.min(cx, cy) - 1;

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(img, spec.x, spec.y, spec.w, spec.h, 0, 0, spec.w, spec.h);
    ctx.restore();
    return canvas;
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
        this.bakeAnimationSet(nextKey, CAP_ANIMATION_FRAME_COUNTS[nextKey]);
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
   * Keys out the #03FC12 greenscreen cleanly (border flood-fill + enclosed pockets + JPEG edge un-premultiply)
   * while preserving Captain America's classic blue suit, red/white stripes, Vibranium shield,
   * dust clouds, and cyan Mjolnir lightning arcs.
   */
  private sliceAndKeyGreenscreenSprite(
    img: HTMLImageElement,
    spec: CapSpriteSpec
  ): HTMLCanvasElement | null {
    const pad = 1;
    const cw = spec.w + pad * 2;
    const ch = spec.h + pad * 2;
    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;

    ctx.fillStyle = '#03fc12';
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
      return g >= 145 && r <= 110 && b <= 110 && g - (r > b ? r : b) >= 62;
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

    // Clear enclosed greenscreen pockets between arms, shield rim, Mjolnir strap, and lightning arcs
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
      if (cnt >= 4 && avgG >= 165 && avgRB <= 95) {
        for (let m = 0; m < cnt; m++) {
          cleared[members[m]] = 1;
        }
      }
    }

    // Un-premultiply semi-transparent green rim bleed while preserving bright cyan lightning energy
    for (let idx = 0; idx < total; idx++) {
      const p = idx * 4;
      if (cleared[idx]) {
        data[p + 3] = 0;
        continue;
      }

      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];

      if (g > r + 18 && g > b + 30) {
        const isCyanEnergy = b >= 115 && r <= 125;
        const expectedG = isCyanEnergy
          ? Math.round(b * 0.92 + r * 0.08)
          : Math.max(r, b);
        const bgFrac = Math.min(1, Math.max(0, (g - expectedG) / (isCyanEnergy ? 225 : 238)));
        const nextAlpha = Math.round((1 - bgFrac) * 255);
        if (nextAlpha <= 20) {
          data[p + 3] = 0;
        } else {
          const alphaF = nextAlpha / 255;
          data[p] = Math.min(255, Math.max(0, Math.round((r - bgFrac * 12) / alphaF)));
          data[p + 1] = Math.min(
            255,
            isCyanEnergy ? Math.round((expectedG * 0.96) / alphaF) : expectedG
          );
          data[p + 2] = Math.min(
            255,
            Math.max(0, Math.round((isCyanEnergy ? b : b - bgFrac * 10) / alphaF))
          );
          data[p + 3] = nextAlpha;
        }
      }
    }

    ctx.putImageData(imageData, 0, 0);
    return canvas;
  }

  private bakeAnimationSet(key: CapAnimationKey, count: number): void {
    if (this.animations.has(key)) return;
    const canvasWidth = 240;
    const canvasHeight = 220;
    const anchorX = 120;
    const footY = 200;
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
    spriteKey: CapSpriteKey,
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
    const spec = CAP_SPRITE_RECTS[spriteKey];
    if (!src) return;

    const alpha = opts?.alpha ?? 1;
    if (alpha <= 0.01) return;

    const sheetScale = CAP_SHEET_SCALE[spec.sheet] ?? 1;
    const sx = (opts?.scaleX ?? 1) * sheetScale;
    const sy = (opts?.scaleY ?? 1) * sheetScale;
    const bobY = opts?.bobY ?? 0;
    const leanRad = opts?.leanRad ?? 0;
    const srcAnchor = spec.anchorOffsetX + 1;
    const srcFoot = spec.h + 1 - spec.footTrimY;

    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.translate(destAnchorX, destFootY + bobY);
    if (Math.abs(leanRad) > 0.001) {
      ctx.translate(0, -58);
      ctx.rotate(leanRad);
      ctx.translate(0, 58);
    }
    ctx.scale(sx, sy);
    ctx.drawImage(src, -srcAnchor, -srcFoot);
    ctx.restore();
  }

  private drawSequenceBlend(
    ctx: CanvasRenderingContext2D,
    sequence: CapSpriteKey[],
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
    key: CapAnimationKey,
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
          bobY: breath * 1.1,
          scaleY: 1 + breath * 0.01,
        });
        break;
      }

      case 'walk': {
        const stepBob = -Math.abs(Math.sin(cycle * 2)) * 2.0;
        this.drawSequenceBlend(ctx, WALK_SEQUENCE, idx / count, true, ax, fy, {
          bobY: stepBob,
          leanRad: 0.014 + Math.sin(cycle * 2) * 0.01,
        });
        break;
      }

      case 'run': {
        const stepBob = -Math.abs(Math.sin(cycle * 2)) * 3.0;
        this.drawSequenceBlend(ctx, RUN_SEQUENCE, idx / count, true, ax, fy, {
          bobY: stepBob,
          leanRad: 0.03 + Math.sin(cycle * 2) * 0.014,
        });
        break;
      }

      case 'dash': {
        this.drawSequenceBlend(ctx, DASH_SEQUENCE, norm, false, ax - 12, fy, {
          alpha: 0.22,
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
          bobY: Math.sin(cycle) * 2.2,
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
          bobY: norm >= 0.35 ? Math.sin(((norm - 0.35) / 0.65) * Math.PI * 2) * 0.9 : 0,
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
          SHIELD_JAB_SEQUENCE,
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
          CHARGING_STAR_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 12,
          fy
        );
        break;
      }

      case 'shieldThrow': {
        this.drawSequenceBlend(ctx, SHIELD_THROW_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'vibraniumGuard': {
        this.drawSequenceBlend(ctx, VIBRANIUM_GUARD_SEQUENCE, norm, false, ax, fy, {
          scaleX: 1 + Math.sin(norm * Math.PI) * 0.03,
          scaleY: 1 + Math.sin(norm * Math.PI) * 0.03,
        });
        break;
      }

      case 'finalStand': {
        this.drawSequenceBlend(ctx, FINAL_STAND_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'teleport': {
        const entryKey = ENTRY_SEQUENCE[Math.min(ENTRY_SEQUENCE.length - 1, idx)];
        this.drawRawPose(ctx, entryKey, ax, fy);
        break;
      }

      case 'victory': {
        if (idx < 10) {
          const p = easeOutCubic((idx + 1) / 10);
          this.drawRawPose(ctx, 'c8_r2_c6', ax, fy, { alpha: 1 - p });
          this.drawRawPose(ctx, 'c8_r2_c7', ax, fy, { alpha: p });
        } else {
          const loopP = ((idx - 10) / (count - 10)) * Math.PI * 2;
          const pulse = Math.sin(loopP);
          this.drawRawPose(ctx, 'c8_r2_c7', ax, fy, {
            bobY: pulse * 1.2,
            scaleY: 1 + pulse * 0.01,
          });
        }
        break;
      }
    }
  }
}

export const capSpriteSheet = new CapSpriteSheetCache();
