import { ActiveFighterBody, FighterBattleState } from './types';

export type SentrySheetId = 's1' | 's2' | 's3' | 's4' | 's5' | 's6' | 's7' | 's8' | 's9';

export const SENTRY_SHEET_URLS: Record<SentrySheetId, string> = {
  s1: '/assets/aistudio/Gemini_Generated_Image_j2hhbrj2hhbrj2hh_9ca0aa49.jpeg',
  s2: '/assets/aistudio/Gemini_Generated_Image_lvu04qlvu04qlvu0_5539c52a.jpeg',
  s3: '/assets/aistudio/Gemini_Generated_Image_oitrlyoitrlyoitr_92efac85.jpeg',
  s4: '/assets/aistudio/Gemini_Generated_Image_tbiyzytbiyzytbiy_405e16d6.jpeg',
  s5: '/assets/aistudio/Gemini_Generated_Image_xyzwsnxyzwsnxyzw_021a4403.jpeg',
  s6: '/assets/aistudio/Gemini_Generated_Image_gepasrgepasrgepa_e4c196d5.jpeg',
  s7: '/assets/aistudio/Gemini_Generated_Image_amrl03amrl03amrl_6a86f140.jpeg',
  s8: '/assets/aistudio/Gemini_Generated_Image_cxz4etcxz4etcxz4_99c0831a.jpeg',
  s9: '/assets/aistudio/Gemini_Generated_Image_4iwv5d4iwv5d4iwv_4d7dd2d2.jpeg',
};

export const SENTRY_SHEET_URL = SENTRY_SHEET_URLS.s1;

export const SENTRY_SHEET_DIMENSIONS: Record<SentrySheetId, { width: number; height: number }> = {
  s1: { width: 1344, height: 756 },
  s2: { width: 1344, height: 756 },
  s3: { width: 1493, height: 640 },
  s4: { width: 1493, height: 640 },
  s5: { width: 1493, height: 640 },
  s6: { width: 2048, height: 512 },
  s7: { width: 1493, height: 640 },
  s8: { width: 1493, height: 640 },
  s9: { width: 1493, height: 640 },
};

const SENTRY_SHEET_SCALE: Record<SentrySheetId, number> = {
  s1: 1.0,
  s2: 1.025,
  s3: 0.968,
  s4: 0.855,
  s5: 0.965,
  s6: 0.662,
  s7: 0.958,
  s8: 0.965,
  s9: 0.961,
};

export type SentrySpriteKey =
  | 'front'
  | 'back'
  | 'side'
  | 'voidForm'
  | `s1_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s2_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s3_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s4_r${0 | 1 | 2}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s5_r0_c${1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s5_r${1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s6_r${0 | 1}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s7_r${0 | 1 | 2}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s7_r3_c${0 | 1 | 2 | 3 | 4 | 5}`
  | `s8_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s9_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`;

export type SentryAnimationKey =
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
  | 'solarFlare'
  | 'voidCollapse'
  | 'teleport'
  | 'victory';

export interface SentrySpriteSpec {
  sheet: SentrySheetId;
  x: number;
  y: number;
  w: number;
  h: number;
  anchorOffsetX: number;
  footTrimY: number;
}

const RAW_CELLS = {
  s1_r0_c0: { sheet: 's1', x: 44, y: 10, w: 80, h: 136, anchorOffsetX: 39, footTrimY: 1 },
  s1_r0_c1: { sheet: 's1', x: 216, y: 10, w: 71, h: 135, anchorOffsetX: 35, footTrimY: 1 },
  s1_r0_c2: { sheet: 's1', x: 388, y: 10, w: 51, h: 136, anchorOffsetX: 24, footTrimY: 1 },
  s1_r0_c3: { sheet: 's1', x: 558, y: 10, w: 58, h: 136, anchorOffsetX: 30, footTrimY: 1 },
  s1_r0_c4: { sheet: 's1', x: 698, y: 12, w: 117, h: 134, anchorOffsetX: 42, footTrimY: -3 },
  s1_r0_c5: { sheet: 's1', x: 871, y: 8, w: 104, h: 137, anchorOffsetX: 39, footTrimY: -5 },
  s1_r0_c6: { sheet: 's1', x: 1039, y: 8, w: 104, h: 137, anchorOffsetX: 40, footTrimY: -5 },
  s1_r0_c7: { sheet: 's1', x: 1207, y: 8, w: 106, h: 137, anchorOffsetX: 41, footTrimY: -5 },
  s1_r1_c0: { sheet: 's1', x: 30, y: 163, w: 88, h: 133, anchorOffsetX: 41, footTrimY: 1 },
  s1_r1_c1: { sheet: 's1', x: 199, y: 163, w: 88, h: 132, anchorOffsetX: 40, footTrimY: 1 },
  s1_r1_c2: { sheet: 's1', x: 368, y: 164, w: 87, h: 131, anchorOffsetX: 40, footTrimY: 1 },
  s1_r1_c3: { sheet: 's1', x: 537, y: 163, w: 85, h: 132, anchorOffsetX: 38, footTrimY: 1 },
  s1_r1_c4: { sheet: 's1', x: 702, y: 164, w: 91, h: 131, anchorOffsetX: 42, footTrimY: 1 },
  s1_r1_c5: { sheet: 's1', x: 870, y: 163, w: 88, h: 132, anchorOffsetX: 41, footTrimY: 1 },
  s1_r1_c6: { sheet: 's1', x: 1039, y: 164, w: 89, h: 131, anchorOffsetX: 41, footTrimY: 1 },
  s1_r1_c7: { sheet: 's1', x: 1206, y: 163, w: 90, h: 132, anchorOffsetX: 42, footTrimY: 1 },
  s1_r2_c0: { sheet: 's1', x: 42, y: 315, w: 95, h: 132, anchorOffsetX: 54, footTrimY: 1 },
  s1_r2_c1: { sheet: 's1', x: 210, y: 315, w: 95, h: 132, anchorOffsetX: 53, footTrimY: 1 },
  s1_r2_c2: { sheet: 's1', x: 377, y: 315, w: 96, h: 132, anchorOffsetX: 55, footTrimY: 1 },
  s1_r2_c3: { sheet: 's1', x: 545, y: 315, w: 97, h: 132, anchorOffsetX: 54, footTrimY: 1 },
  s1_r2_c4: { sheet: 's1', x: 714, y: 315, w: 95, h: 132, anchorOffsetX: 54, footTrimY: 1 },
  s1_r2_c5: { sheet: 's1', x: 882, y: 315, w: 96, h: 132, anchorOffsetX: 54, footTrimY: 1 },
  s1_r2_c6: { sheet: 's1', x: 1050, y: 315, w: 95, h: 132, anchorOffsetX: 55, footTrimY: 1 },
  s1_r2_c7: { sheet: 's1', x: 1218, y: 315, w: 96, h: 132, anchorOffsetX: 53, footTrimY: 1 },
  s1_r3_c0: { sheet: 's1', x: 16, y: 477, w: 128, h: 118, anchorOffsetX: 71, footTrimY: 1 },
  s1_r3_c1: { sheet: 's1', x: 184, y: 477, w: 128, h: 118, anchorOffsetX: 71, footTrimY: 1 },
  s1_r3_c2: { sheet: 's1', x: 352, y: 477, w: 128, h: 117, anchorOffsetX: 58, footTrimY: 1 },
  s1_r3_c3: { sheet: 's1', x: 520, y: 477, w: 128, h: 117, anchorOffsetX: 58, footTrimY: 1 },
  s1_r3_c4: { sheet: 's1', x: 687, y: 477, w: 128, h: 117, anchorOffsetX: 58, footTrimY: 1 },
  s1_r3_c5: { sheet: 's1', x: 855, y: 477, w: 130, h: 118, anchorOffsetX: 72, footTrimY: 1 },
  s1_r3_c6: { sheet: 's1', x: 1023, y: 478, w: 130, h: 116, anchorOffsetX: 60, footTrimY: 1 },
  s1_r3_c7: { sheet: 's1', x: 1192, y: 477, w: 128, h: 118, anchorOffsetX: 71, footTrimY: 1 },
  s1_r4_c0: { sheet: 's1', x: 36, y: 623, w: 93, h: 124, anchorOffsetX: 50, footTrimY: 1 },
  s1_r4_c1: { sheet: 's1', x: 206, y: 623, w: 92, h: 125, anchorOffsetX: 50, footTrimY: 1 },
  s1_r4_c2: { sheet: 's1', x: 372, y: 623, w: 94, h: 124, anchorOffsetX: 51, footTrimY: 1 },
  s1_r4_c3: { sheet: 's1', x: 523, y: 623, w: 111, h: 125, anchorOffsetX: 57, footTrimY: 1 },
  s1_r4_c4: { sheet: 's1', x: 705, y: 617, w: 87, h: 132, anchorOffsetX: 40, footTrimY: 1 },
  s1_r4_c5: { sheet: 's1', x: 871, y: 635, w: 94, h: 113, anchorOffsetX: 43, footTrimY: 1 },
  s1_r4_c6: { sheet: 's1', x: 1023, y: 651, w: 127, h: 98, anchorOffsetX: 62, footTrimY: 1 },
  s1_r4_c7: { sheet: 's1', x: 1192, y: 651, w: 128, h: 98, anchorOffsetX: 63, footTrimY: 1 },
  s2_r0_c0: { sheet: 's2', x: 30, y: 25, w: 101, h: 123, anchorOffsetX: 46, footTrimY: 1 },
  s2_r0_c1: { sheet: 's2', x: 201, y: 18, w: 90, h: 128, anchorOffsetX: 41, footTrimY: -6 },
  s2_r0_c2: { sheet: 's2', x: 376, y: 9, w: 76, h: 136, anchorOffsetX: 37, footTrimY: -14 },
  s2_r0_c3: { sheet: 's2', x: 536, y: 8, w: 99, h: 137, anchorOffsetX: 45, footTrimY: -14 },
  s2_r0_c4: { sheet: 's2', x: 703, y: 14, w: 94, h: 132, anchorOffsetX: 42, footTrimY: -10 },
  s2_r0_c5: { sheet: 's2', x: 870, y: 19, w: 91, h: 128, anchorOffsetX: 42, footTrimY: -4 },
  s2_r0_c6: { sheet: 's2', x: 1028, y: 38, w: 112, h: 109, anchorOffsetX: 57, footTrimY: 1 },
  s2_r0_c7: { sheet: 's2', x: 1211, y: 13, w: 81, h: 133, anchorOffsetX: 42, footTrimY: 1 },
  s2_r1_c0: { sheet: 's2', x: 28, y: 175, w: 106, h: 120, anchorOffsetX: 43, footTrimY: 1 },
  s2_r1_c1: { sheet: 's2', x: 192, y: 170, w: 106, h: 124, anchorOffsetX: 48, footTrimY: 1 },
  s2_r1_c2: { sheet: 's2', x: 350, y: 169, w: 140, h: 114, anchorOffsetX: 56, footTrimY: -12 },
  s2_r1_c3: { sheet: 's2', x: 512, y: 165, w: 137, h: 113, anchorOffsetX: 58, footTrimY: -17 },
  s2_r1_c4: { sheet: 's2', x: 693, y: 170, w: 115, h: 119, anchorOffsetX: 73, footTrimY: -6 },
  s2_r1_c5: { sheet: 's2', x: 863, y: 175, w: 112, h: 121, anchorOffsetX: 69, footTrimY: 1 },
  s2_r1_c6: { sheet: 's2', x: 1032, y: 182, w: 112, h: 113, anchorOffsetX: 51, footTrimY: 1 },
  s2_r1_c7: { sheet: 's2', x: 1211, y: 164, w: 82, h: 132, anchorOffsetX: 41, footTrimY: 1 },
  s2_r2_c0: { sheet: 's2', x: 27, y: 325, w: 109, h: 121, anchorOffsetX: 44, footTrimY: 1 },
  s2_r2_c1: { sheet: 's2', x: 216, y: 320, w: 81, h: 127, anchorOffsetX: 39, footTrimY: 1 },
  s2_r2_c2: { sheet: 's2', x: 361, y: 316, w: 114, h: 130, anchorOffsetX: 45, footTrimY: 1 },
  s2_r2_c3: { sheet: 's2', x: 542, y: 312, w: 106, h: 127, anchorOffsetX: 55, footTrimY: -7 },
  s2_r2_c4: { sheet: 's2', x: 712, y: 320, w: 93, h: 124, anchorOffsetX: 44, footTrimY: -2 },
  s2_r2_c5: { sheet: 's2', x: 878, y: 327, w: 92, h: 120, anchorOffsetX: 44, footTrimY: 1 },
  s2_r2_c6: { sheet: 's2', x: 1033, y: 336, w: 104, h: 111, anchorOffsetX: 48, footTrimY: 1 },
  s2_r2_c7: { sheet: 's2', x: 1211, y: 316, w: 81, h: 132, anchorOffsetX: 41, footTrimY: 1 },
  s2_r3_c0: { sheet: 's2', x: 26, y: 471, w: 102, h: 127, anchorOffsetX: 46, footTrimY: 1 },
  s2_r3_c1: { sheet: 's2', x: 187, y: 472, w: 142, h: 126, anchorOffsetX: 49, footTrimY: 1 },
  s2_r3_c2: { sheet: 's2', x: 358, y: 474, w: 122, h: 123, anchorOffsetX: 53, footTrimY: 1 },
  s2_r3_c3: { sheet: 's2', x: 529, y: 471, w: 100, h: 127, anchorOffsetX: 46, footTrimY: 1 },
  s2_r3_c4: { sheet: 's2', x: 690, y: 474, w: 110, h: 123, anchorOffsetX: 59, footTrimY: 1 },
  s2_r3_c5: { sheet: 's2', x: 847, y: 472, w: 159, h: 124, anchorOffsetX: 59, footTrimY: 1 },
  s2_r3_c6: { sheet: 's2', x: 1017, y: 478, w: 147, h: 118, anchorOffsetX: 62, footTrimY: 1 },
  s2_r3_c7: { sheet: 's2', x: 1211, y: 468, w: 82, h: 131, anchorOffsetX: 42, footTrimY: 1 },
  s2_r4_c0: { sheet: 's2', x: 37, y: 620, w: 86, h: 129, anchorOffsetX: 38, footTrimY: 1 },
  s2_r4_c1: { sheet: 's2', x: 201, y: 620, w: 126, h: 129, anchorOffsetX: 35, footTrimY: 1 },
  s2_r4_c2: { sheet: 's2', x: 371, y: 619, w: 107, h: 130, anchorOffsetX: 36, footTrimY: 1 },
  s2_r4_c3: { sheet: 's2', x: 536, y: 618, w: 87, h: 131, anchorOffsetX: 39, footTrimY: 1 },
  s2_r4_c4: { sheet: 's2', x: 711, y: 621, w: 86, h: 129, anchorOffsetX: 37, footTrimY: 1 },
  s2_r4_c5: { sheet: 's2', x: 865, y: 619, w: 130, h: 122, anchorOffsetX: 49, footTrimY: -8 },
  s2_r4_c6: { sheet: 's2', x: 1040, y: 622, w: 100, h: 126, anchorOffsetX: 46, footTrimY: 1 },
  s2_r4_c7: { sheet: 's2', x: 1212, y: 618, w: 80, h: 131, anchorOffsetX: 41, footTrimY: 1 },
  s3_r0_c0: { sheet: 's3', x: 16, y: 23, w: 145, h: 129, anchorOffsetX: 76, footTrimY: -8 },
  s3_r0_c1: { sheet: 's3', x: 205, y: 40, w: 146, h: 113, anchorOffsetX: 71, footTrimY: 1 },
  s3_r0_c2: { sheet: 's3', x: 393, y: 50, w: 143, h: 102, anchorOffsetX: 71, footTrimY: 1 },
  s3_r0_c3: { sheet: 's3', x: 581, y: 36, w: 135, h: 116, anchorOffsetX: 68, footTrimY: 1 },
  s3_r0_c4: { sheet: 's3', x: 774, y: 26, w: 111, h: 127, anchorOffsetX: 54, footTrimY: 1 },
  s3_r0_c5: { sheet: 's3', x: 967, y: 16, w: 96, h: 140, anchorOffsetX: 49, footTrimY: 1 },
  s3_r0_c6: { sheet: 's3', x: 1155, y: 16, w: 95, h: 140, anchorOffsetX: 49, footTrimY: 1 },
  s3_r0_c7: { sheet: 's3', x: 1344, y: 15, w: 89, h: 141, anchorOffsetX: 45, footTrimY: 1 },
  s3_r1_c0: { sheet: 's3', x: 37, y: 176, w: 94, h: 139, anchorOffsetX: 47, footTrimY: 1 },
  s3_r1_c1: { sheet: 's3', x: 224, y: 176, w: 98, h: 139, anchorOffsetX: 46, footTrimY: 1 },
  s3_r1_c2: { sheet: 's3', x: 409, y: 176, w: 100, h: 139, anchorOffsetX: 47, footTrimY: 1 },
  s3_r1_c3: { sheet: 's3', x: 595, y: 176, w: 104, h: 139, anchorOffsetX: 48, footTrimY: 1 },
  s3_r1_c4: { sheet: 's3', x: 782, y: 176, w: 101, h: 139, anchorOffsetX: 47, footTrimY: 1 },
  s3_r1_c5: { sheet: 's3', x: 967, y: 176, w: 103, h: 139, anchorOffsetX: 48, footTrimY: 1 },
  s3_r1_c6: { sheet: 's3', x: 1142, y: 175, w: 116, h: 140, anchorOffsetX: 60, footTrimY: 1 },
  s3_r1_c7: { sheet: 's3', x: 1337, y: 175, w: 102, h: 140, anchorOffsetX: 51, footTrimY: 1 },
  s3_r2_c0: { sheet: 's3', x: 31, y: 335, w: 100, h: 139, anchorOffsetX: 52, footTrimY: 1 },
  s3_r2_c1: { sheet: 's3', x: 216, y: 335, w: 114, h: 140, anchorOffsetX: 52, footTrimY: 1 },
  s3_r2_c2: { sheet: 's3', x: 401, y: 334, w: 117, h: 140, anchorOffsetX: 53, footTrimY: 1 },
  s3_r2_c3: { sheet: 's3', x: 587, y: 334, w: 118, h: 140, anchorOffsetX: 54, footTrimY: 1 },
  s3_r2_c4: { sheet: 's3', x: 774, y: 333, w: 119, h: 141, anchorOffsetX: 53, footTrimY: 1 },
  s3_r2_c5: { sheet: 's3', x: 957, y: 332, w: 122, h: 141, anchorOffsetX: 57, footTrimY: 1 },
  s3_r2_c6: { sheet: 's3', x: 1143, y: 332, w: 118, h: 142, anchorOffsetX: 58, footTrimY: 1 },
  s3_r2_c7: { sheet: 's3', x: 1333, y: 332, w: 116, h: 142, anchorOffsetX: 54, footTrimY: 1 },
  s3_r3_c0: { sheet: 's3', x: 29, y: 493, w: 102, h: 140, anchorOffsetX: 53, footTrimY: 1 },
  s3_r3_c1: { sheet: 's3', x: 215, y: 493, w: 102, h: 141, anchorOffsetX: 53, footTrimY: 1 },
  s3_r3_c2: { sheet: 's3', x: 401, y: 493, w: 103, h: 141, anchorOffsetX: 54, footTrimY: 1 },
  s3_r3_c3: { sheet: 's3', x: 589, y: 493, w: 102, h: 141, anchorOffsetX: 53, footTrimY: 1 },
  s3_r3_c4: { sheet: 's3', x: 776, y: 493, w: 102, h: 141, anchorOffsetX: 53, footTrimY: 1 },
  s3_r3_c5: { sheet: 's3', x: 963, y: 493, w: 101, h: 141, anchorOffsetX: 52, footTrimY: 1 },
  s3_r3_c6: { sheet: 's3', x: 1151, y: 493, w: 99, h: 141, anchorOffsetX: 51, footTrimY: 1 },
  s3_r3_c7: { sheet: 's3', x: 1336, y: 493, w: 100, h: 141, anchorOffsetX: 52, footTrimY: 1 },
  s4_r0_c0: { sheet: 's4', x: 22, y: 33, w: 123, h: 159, anchorOffsetX: 56, footTrimY: 1 },
  s4_r0_c1: { sheet: 's4', x: 204, y: 34, w: 166, h: 158, anchorOffsetX: 57, footTrimY: 1 },
  s4_r0_c2: { sheet: 's4', x: 389, y: 35, w: 155, h: 157, anchorOffsetX: 65, footTrimY: 1 },
  s4_r0_c3: { sheet: 's4', x: 576, y: 35, w: 165, h: 156, anchorOffsetX: 59, footTrimY: 1 },
  s4_r0_c4: { sheet: 's4', x: 763, y: 40, w: 144, h: 151, anchorOffsetX: 70, footTrimY: 1 },
  s4_r0_c5: { sheet: 's4', x: 954, y: 31, w: 150, h: 160, anchorOffsetX: 49, footTrimY: 1 },
  s4_r0_c6: { sheet: 's4', x: 1130, y: 34, w: 174, h: 158, anchorOffsetX: 66, footTrimY: 1 },
  s4_r0_c7: { sheet: 's4', x: 1333, y: 33, w: 127, h: 159, anchorOffsetX: 53, footTrimY: 1 },
  s4_r1_c0: { sheet: 's4', x: 31, y: 246, w: 112, h: 158, anchorOffsetX: 51, footTrimY: 1 },
  s4_r1_c1: { sheet: 's4', x: 214, y: 243, w: 134, h: 161, anchorOffsetX: 52, footTrimY: 1 },
  s4_r1_c2: { sheet: 's4', x: 390, y: 276, w: 121, h: 128, anchorOffsetX: 67, footTrimY: 1 },
  s4_r1_c3: { sheet: 's4', x: 578, y: 275, w: 135, h: 128, anchorOffsetX: 66, footTrimY: 1 },
  s4_r1_c4: { sheet: 's4', x: 788, y: 242, w: 112, h: 163, anchorOffsetX: 51, footTrimY: 1 },
  s4_r1_c5: { sheet: 's4', x: 963, y: 244, w: 115, h: 160, anchorOffsetX: 52, footTrimY: 1 },
  s4_r1_c6: { sheet: 's4', x: 1135, y: 244, w: 149, h: 161, anchorOffsetX: 74, footTrimY: 1 },
  s4_r1_c7: { sheet: 's4', x: 1343, y: 242, w: 116, h: 163, anchorOffsetX: 53, footTrimY: 1 },
  s4_r2_c0: { sheet: 's4', x: 14, y: 462, w: 160, h: 150, anchorOffsetX: 92, footTrimY: -7 },
  s4_r2_c1: { sheet: 's4', x: 199, y: 500, w: 160, h: 120, anchorOffsetX: 82, footTrimY: 1 },
  s4_r2_c2: { sheet: 's4', x: 394, y: 524, w: 148, h: 101, anchorOffsetX: 78, footTrimY: 1 },
  s4_r2_c3: { sheet: 's4', x: 591, y: 447, w: 113, h: 176, anchorOffsetX: 55, footTrimY: -8 },
  s4_r2_c4: { sheet: 's4', x: 780, y: 445, w: 110, h: 182, anchorOffsetX: 53, footTrimY: -8 },
  s4_r2_c5: { sheet: 's4', x: 945, y: 544, w: 165, h: 83, anchorOffsetX: 93, footTrimY: 1 },
  s4_r2_c6: { sheet: 's4', x: 1138, y: 441, w: 153, h: 185, anchorOffsetX: 72, footTrimY: -8 },
  s4_r2_c7: { sheet: 's4', x: 1336, y: 446, w: 126, h: 177, anchorOffsetX: 56, footTrimY: -8 },
  s5_r0_c1: { sheet: 's5', x: 269, y: 5, w: 22, h: 35, anchorOffsetX: 13, footTrimY: -113 },
  s5_r0_c2: { sheet: 's5', x: 438, y: 19, w: 58, h: 49, anchorOffsetX: 47, footTrimY: -85 },
  s5_r0_c3: { sheet: 's5', x: 615, y: 15, w: 79, h: 81, anchorOffsetX: 48, footTrimY: -57 },
  s5_r0_c4: { sheet: 's5', x: 793, y: 11, w: 92, h: 95, anchorOffsetX: 53, footTrimY: -47 },
  s5_r0_c5: { sheet: 's5', x: 978, y: 3, w: 94, h: 115, anchorOffsetX: 47, footTrimY: -35 },
  s5_r0_c6: { sheet: 's5', x: 1165, y: 3, w: 97, h: 123, anchorOffsetX: 49, footTrimY: -27 },
  s5_r0_c7: { sheet: 's5', x: 1352, y: 22, w: 93, h: 105, anchorOffsetX: 45, footTrimY: -26 },
  s5_r1_c0: { sheet: 's5', x: 47, y: 189, w: 93, h: 104, anchorOffsetX: 45, footTrimY: -20 },
  s5_r1_c1: { sheet: 's5', x: 233, y: 175, w: 95, h: 130, anchorOffsetX: 45, footTrimY: -8 },
  s5_r1_c2: { sheet: 's5', x: 418, y: 162, w: 98, h: 150, anchorOffsetX: 46, footTrimY: 1 },
  s5_r1_c3: { sheet: 's5', x: 602, y: 162, w: 107, h: 151, anchorOffsetX: 50, footTrimY: 1 },
  s5_r1_c4: { sheet: 's5', x: 784, y: 162, w: 113, h: 151, anchorOffsetX: 54, footTrimY: 1 },
  s5_r1_c5: { sheet: 's5', x: 972, y: 162, w: 112, h: 152, anchorOffsetX: 54, footTrimY: 1 },
  s5_r1_c6: { sheet: 's5', x: 1154, y: 162, w: 115, h: 151, anchorOffsetX: 58, footTrimY: 1 },
  s5_r1_c7: { sheet: 's5', x: 1344, y: 162, w: 111, h: 151, anchorOffsetX: 55, footTrimY: 1 },
  s5_r2_c0: { sheet: 's5', x: 38, y: 322, w: 111, h: 150, anchorOffsetX: 54, footTrimY: 1 },
  s5_r2_c1: { sheet: 's5', x: 219, y: 322, w: 116, h: 150, anchorOffsetX: 60, footTrimY: 1 },
  s5_r2_c2: { sheet: 's5', x: 405, y: 339, w: 116, h: 133, anchorOffsetX: 61, footTrimY: 1 },
  s5_r2_c3: { sheet: 's5', x: 592, y: 339, w: 122, h: 131, anchorOffsetX: 57, footTrimY: -3 },
  s5_r2_c4: { sheet: 's5', x: 764, y: 338, w: 135, h: 129, anchorOffsetX: 70, footTrimY: -6 },
  s5_r2_c5: { sheet: 's5', x: 960, y: 338, w: 122, h: 126, anchorOffsetX: 66, footTrimY: -9 },
  s5_r2_c6: { sheet: 's5', x: 1152, y: 331, w: 114, h: 126, anchorOffsetX: 60, footTrimY: -16 },
  s5_r2_c7: { sheet: 's5', x: 1339, y: 328, w: 114, h: 145, anchorOffsetX: 54, footTrimY: 1 },
  s5_r3_c0: { sheet: 's5', x: 33, y: 488, w: 117, h: 145, anchorOffsetX: 54, footTrimY: 1 },
  s5_r3_c1: { sheet: 's5', x: 217, y: 488, w: 114, h: 145, anchorOffsetX: 55, footTrimY: 1 },
  s5_r3_c2: { sheet: 's5', x: 402, y: 489, w: 115, h: 145, anchorOffsetX: 57, footTrimY: 1 },
  s5_r3_c3: { sheet: 's5', x: 586, y: 489, w: 116, h: 145, anchorOffsetX: 59, footTrimY: 1 },
  s5_r3_c4: { sheet: 's5', x: 772, y: 492, w: 114, h: 141, anchorOffsetX: 57, footTrimY: 1 },
  s5_r3_c5: { sheet: 's5', x: 959, y: 492, w: 104, h: 141, anchorOffsetX: 56, footTrimY: 1 },
  s5_r3_c6: { sheet: 's5', x: 1149, y: 493, w: 101, h: 141, anchorOffsetX: 53, footTrimY: 1 },
  s5_r3_c7: { sheet: 's5', x: 1344, y: 493, w: 95, h: 141, anchorOffsetX: 46, footTrimY: 1 },
  s6_r0_c0: { sheet: 's6', x: 29, y: 48, w: 160, h: 190, anchorOffsetX: 84, footTrimY: 1 },
  s6_r0_c1: { sheet: 's6', x: 279, y: 46, w: 164, h: 192, anchorOffsetX: 94, footTrimY: 1 },
  s6_r0_c2: { sheet: 's6', x: 535, y: 46, w: 164, h: 192, anchorOffsetX: 94, footTrimY: 1 },
  s6_r0_c3: { sheet: 's6', x: 783, y: 40, w: 239, h: 198, anchorOffsetX: 89, footTrimY: 1 },
  s6_r0_c4: { sheet: 's6', x: 1037, y: 46, w: 240, h: 192, anchorOffsetX: 88, footTrimY: 1 },
  s6_r0_c5: { sheet: 's6', x: 1292, y: 46, w: 242, h: 192, anchorOffsetX: 88, footTrimY: 1 },
  s6_r0_c6: { sheet: 's6', x: 1569, y: 47, w: 181, h: 191, anchorOffsetX: 74, footTrimY: 1 },
  s6_r0_c7: { sheet: 's6', x: 1847, y: 35, w: 121, h: 205, anchorOffsetX: 62, footTrimY: 1 },
  s6_r1_c0: { sheet: 's6', x: 42, y: 299, w: 153, h: 195, anchorOffsetX: 73, footTrimY: 1 },
  s6_r1_c1: { sheet: 's6', x: 301, y: 275, w: 151, h: 223, anchorOffsetX: 77, footTrimY: -8 },
  s6_r1_c2: { sheet: 's6', x: 535, y: 271, w: 210, h: 224, anchorOffsetX: 101, footTrimY: -10 },
  s6_r1_c3: { sheet: 's6', x: 770, y: 258, w: 252, h: 252, anchorOffsetX: 125, footTrimY: 8 },
  s6_r1_c4: { sheet: 's6', x: 1029, y: 277, w: 247, h: 219, anchorOffsetX: 119, footTrimY: -8 },
  s6_r1_c5: { sheet: 's6', x: 1320, y: 283, w: 165, h: 213, anchorOffsetX: 78, footTrimY: -6 },
  s6_r1_c6: { sheet: 's6', x: 1587, y: 286, w: 138, h: 210, anchorOffsetX: 65, footTrimY: -2 },
  s6_r1_c7: { sheet: 's6', x: 1847, y: 288, w: 121, h: 206, anchorOffsetX: 62, footTrimY: 1 },
  s7_r0_c0: { sheet: 's7', x: 38, y: 10, w: 105, h: 145, anchorOffsetX: 49, footTrimY: -6 },
  s7_r0_c1: { sheet: 's7', x: 225, y: 12, w: 106, h: 144, anchorOffsetX: 49, footTrimY: -3 },
  s7_r0_c2: { sheet: 's7', x: 410, y: 16, w: 109, h: 140, anchorOffsetX: 51, footTrimY: 1 },
  s7_r0_c3: { sheet: 's7', x: 597, y: 19, w: 101, h: 136, anchorOffsetX: 49, footTrimY: 1 },
  s7_r0_c4: { sheet: 's7', x: 785, y: 17, w: 92, h: 139, anchorOffsetX: 47, footTrimY: 1 },
  s7_r0_c5: { sheet: 's7', x: 972, y: 13, w: 90, h: 142, anchorOffsetX: 46, footTrimY: 1 },
  s7_r0_c6: { sheet: 's7', x: 1159, y: 13, w: 89, h: 142, anchorOffsetX: 46, footTrimY: 1 },
  s7_r0_c7: { sheet: 's7', x: 1346, y: 13, w: 108, h: 142, anchorOffsetX: 45, footTrimY: 1 },
  s7_r1_c0: { sheet: 's7', x: 38, y: 173, w: 101, h: 142, anchorOffsetX: 46, footTrimY: 1 },
  s7_r1_c1: { sheet: 's7', x: 226, y: 173, w: 101, h: 142, anchorOffsetX: 45, footTrimY: 1 },
  s7_r1_c2: { sheet: 's7', x: 412, y: 173, w: 110, h: 142, anchorOffsetX: 46, footTrimY: 1 },
  s7_r1_c3: { sheet: 's7', x: 599, y: 173, w: 104, h: 142, anchorOffsetX: 46, footTrimY: 1 },
  s7_r1_c4: { sheet: 's7', x: 785, y: 173, w: 107, h: 142, anchorOffsetX: 46, footTrimY: 1 },
  s7_r1_c5: { sheet: 's7', x: 973, y: 173, w: 99, h: 142, anchorOffsetX: 45, footTrimY: 1 },
  s7_r1_c6: { sheet: 's7', x: 1159, y: 173, w: 90, h: 142, anchorOffsetX: 46, footTrimY: 1 },
  s7_r1_c7: { sheet: 's7', x: 1346, y: 173, w: 90, h: 142, anchorOffsetX: 46, footTrimY: 1 },
  s7_r2_c0: { sheet: 's7', x: 39, y: 333, w: 90, h: 141, anchorOffsetX: 46, footTrimY: 1 },
  s7_r2_c1: { sheet: 's7', x: 225, y: 333, w: 103, h: 141, anchorOffsetX: 47, footTrimY: 1 },
  s7_r2_c2: { sheet: 's7', x: 412, y: 333, w: 92, h: 141, anchorOffsetX: 46, footTrimY: 1 },
  s7_r2_c3: { sheet: 's7', x: 599, y: 333, w: 93, h: 141, anchorOffsetX: 46, footTrimY: 1 },
  s7_r2_c4: { sheet: 's7', x: 785, y: 333, w: 95, h: 141, anchorOffsetX: 46, footTrimY: 1 },
  s7_r2_c5: { sheet: 's7', x: 973, y: 333, w: 98, h: 141, anchorOffsetX: 47, footTrimY: 1 },
  s7_r2_c6: { sheet: 's7', x: 1156, y: 334, w: 107, h: 139, anchorOffsetX: 50, footTrimY: 1 },
  s7_r2_c7: { sheet: 's7', x: 1341, y: 335, w: 115, h: 138, anchorOffsetX: 50, footTrimY: 1 },
  s7_r3_c0: { sheet: 's7', x: 35, y: 494, w: 116, h: 138, anchorOffsetX: 50, footTrimY: 1 },
  s7_r3_c1: { sheet: 's7', x: 220, y: 495, w: 124, h: 137, anchorOffsetX: 49, footTrimY: 1 },
  s7_r3_c2: { sheet: 's7', x: 407, y: 495, w: 114, h: 137, anchorOffsetX: 48, footTrimY: 1 },
  s7_r3_c3: { sheet: 's7', x: 593, y: 495, w: 115, h: 137, anchorOffsetX: 49, footTrimY: 1 },
  s7_r3_c4: { sheet: 's7', x: 780, y: 495, w: 112, h: 137, anchorOffsetX: 48, footTrimY: 1 },
  s7_r3_c5: { sheet: 's7', x: 968, y: 495, w: 107, h: 137, anchorOffsetX: 48, footTrimY: 1 },
  s8_r0_c0: { sheet: 's8', x: 53, y: 31, w: 83, h: 123, anchorOffsetX: 39, footTrimY: 1 },
  s8_r0_c1: { sheet: 's8', x: 238, y: 33, w: 82, h: 121, anchorOffsetX: 39, footTrimY: 1 },
  s8_r0_c2: { sheet: 's8', x: 419, y: 35, w: 89, h: 119, anchorOffsetX: 46, footTrimY: 1 },
  s8_r0_c3: { sheet: 's8', x: 609, y: 34, w: 86, h: 120, anchorOffsetX: 43, footTrimY: 1 },
  s8_r0_c4: { sheet: 's8', x: 772, y: 34, w: 117, h: 120, anchorOffsetX: 58, footTrimY: 1 },
  s8_r0_c5: { sheet: 's8', x: 961, y: 34, w: 113, h: 120, anchorOffsetX: 56, footTrimY: 1 },
  s8_r0_c6: { sheet: 's8', x: 1154, y: 31, w: 102, h: 123, anchorOffsetX: 48, footTrimY: 1 },
  s8_r0_c7: { sheet: 's8', x: 1359, y: 25, w: 82, h: 129, anchorOffsetX: 39, footTrimY: 1 },
  s8_r1_c0: { sheet: 's8', x: 46, y: 184, w: 94, h: 131, anchorOffsetX: 46, footTrimY: 1 },
  s8_r1_c1: { sheet: 's8', x: 230, y: 178, w: 98, h: 137, anchorOffsetX: 49, footTrimY: 1 },
  s8_r1_c2: { sheet: 's8', x: 416, y: 178, w: 104, h: 137, anchorOffsetX: 49, footTrimY: 1 },
  s8_r1_c3: { sheet: 's8', x: 598, y: 177, w: 108, h: 138, anchorOffsetX: 54, footTrimY: 1 },
  s8_r1_c4: { sheet: 's8', x: 787, y: 177, w: 105, h: 137, anchorOffsetX: 52, footTrimY: 1 },
  s8_r1_c5: { sheet: 's8', x: 972, y: 176, w: 108, h: 139, anchorOffsetX: 52, footTrimY: 1 },
  s8_r1_c6: { sheet: 's8', x: 1158, y: 176, w: 111, h: 138, anchorOffsetX: 52, footTrimY: 1 },
  s8_r1_c7: { sheet: 's8', x: 1343, y: 174, w: 112, h: 140, anchorOffsetX: 56, footTrimY: 1 },
  s8_r2_c0: { sheet: 's8', x: 34, y: 336, w: 116, h: 138, anchorOffsetX: 57, footTrimY: 1 },
  s8_r2_c1: { sheet: 's8', x: 209, y: 334, w: 137, h: 142, anchorOffsetX: 64, footTrimY: -7 },
  s8_r2_c2: { sheet: 's8', x: 394, y: 336, w: 146, h: 140, anchorOffsetX: 70, footTrimY: -7 },
  s8_r2_c3: { sheet: 's8', x: 581, y: 336, w: 145, h: 140, anchorOffsetX: 68, footTrimY: -7 },
  s8_r2_c4: { sheet: 's8', x: 767, y: 336, w: 143, h: 140, anchorOffsetX: 69, footTrimY: -7 },
  s8_r2_c5: { sheet: 's8', x: 959, y: 332, w: 129, h: 143, anchorOffsetX: 65, footTrimY: -7 },
  s8_r2_c6: { sheet: 's8', x: 1136, y: 333, w: 151, h: 143, anchorOffsetX: 73, footTrimY: -7 },
  s8_r2_c7: { sheet: 's8', x: 1324, y: 329, w: 150, h: 144, anchorOffsetX: 73, footTrimY: -7 },
  s8_r3_c0: { sheet: 's8', x: 9, y: 489, w: 169, h: 145, anchorOffsetX: 82, footTrimY: -6 },
  s8_r3_c1: { sheet: 's8', x: 200, y: 488, w: 160, h: 147, anchorOffsetX: 79, footTrimY: -6 },
  s8_r3_c2: { sheet: 's8', x: 378, y: 490, w: 177, h: 144, anchorOffsetX: 87, footTrimY: -6 },
  s8_r3_c3: { sheet: 's8', x: 562, y: 482, w: 182, h: 156, anchorOffsetX: 89, footTrimY: 4 },
  s8_r3_c4: { sheet: 's8', x: 753, y: 489, w: 175, h: 145, anchorOffsetX: 85, footTrimY: -6 },
  s8_r3_c5: { sheet: 's8', x: 954, y: 492, w: 145, h: 142, anchorOffsetX: 70, footTrimY: -6 },
  s8_r3_c6: { sheet: 's8', x: 1127, y: 492, w: 172, h: 142, anchorOffsetX: 85, footTrimY: -6 },
  s8_r3_c7: { sheet: 's8', x: 1326, y: 492, w: 148, h: 142, anchorOffsetX: 67, footTrimY: -6 },
  s9_r0_c0: { sheet: 's9', x: 34, y: 18, w: 116, h: 136, anchorOffsetX: 57, footTrimY: -5 },
  s9_r0_c1: { sheet: 's9', x: 209, y: 16, w: 137, h: 141, anchorOffsetX: 64, footTrimY: -5 },
  s9_r0_c2: { sheet: 's9', x: 393, y: 17, w: 148, h: 140, anchorOffsetX: 70, footTrimY: -5 },
  s9_r0_c3: { sheet: 's9', x: 580, y: 18, w: 146, h: 139, anchorOffsetX: 67, footTrimY: -5 },
  s9_r0_c4: { sheet: 's9', x: 761, y: 17, w: 158, h: 140, anchorOffsetX: 75, footTrimY: -5 },
  s9_r0_c5: { sheet: 's9', x: 935, y: 3, w: 181, h: 154, anchorOffsetX: 89, footTrimY: 4 },
  s9_r0_c6: { sheet: 's9', x: 1124, y: 3, w: 177, h: 154, anchorOffsetX: 87, footTrimY: 4 },
  s9_r0_c7: { sheet: 's9', x: 1320, y: 3, w: 158, h: 153, anchorOffsetX: 78, footTrimY: -5 },
  s9_r1_c0: { sheet: 's9', x: 3, y: 162, w: 181, h: 156, anchorOffsetX: 89, footTrimY: 4 },
  s9_r1_c1: { sheet: 's9', x: 189, y: 162, w: 181, h: 156, anchorOffsetX: 89, footTrimY: 4 },
  s9_r1_c2: { sheet: 's9', x: 375, y: 162, w: 182, h: 156, anchorOffsetX: 91, footTrimY: 4 },
  s9_r1_c3: { sheet: 's9', x: 562, y: 162, w: 182, h: 156, anchorOffsetX: 89, footTrimY: 4 },
  s9_r1_c4: { sheet: 's9', x: 749, y: 162, w: 181, h: 156, anchorOffsetX: 89, footTrimY: 4 },
  s9_r1_c5: { sheet: 's9', x: 935, y: 165, w: 178, h: 152, anchorOffsetX: 88, footTrimY: -5 },
  s9_r1_c6: { sheet: 's9', x: 1146, y: 176, w: 136, h: 140, anchorOffsetX: 61, footTrimY: -5 },
  s9_r1_c7: { sheet: 's9', x: 1336, y: 176, w: 124, h: 141, anchorOffsetX: 56, footTrimY: -5 },
  s9_r2_c0: { sheet: 's9', x: 32, y: 335, w: 117, h: 141, anchorOffsetX: 54, footTrimY: -5 },
  s9_r2_c1: { sheet: 's9', x: 219, y: 334, w: 115, h: 142, anchorOffsetX: 53, footTrimY: -5 },
  s9_r2_c2: { sheet: 's9', x: 406, y: 335, w: 112, h: 141, anchorOffsetX: 53, footTrimY: -5 },
  s9_r2_c3: { sheet: 's9', x: 593, y: 336, w: 112, h: 140, anchorOffsetX: 53, footTrimY: -3 },
  s9_r2_c4: { sheet: 's9', x: 780, y: 334, w: 112, h: 142, anchorOffsetX: 54, footTrimY: -3 },
  s9_r2_c5: { sheet: 's9', x: 968, y: 332, w: 112, h: 143, anchorOffsetX: 52, footTrimY: -3 },
  s9_r2_c6: { sheet: 's9', x: 1157, y: 332, w: 102, h: 143, anchorOffsetX: 49, footTrimY: 1 },
  s9_r2_c7: { sheet: 's9', x: 1346, y: 332, w: 100, h: 144, anchorOffsetX: 47, footTrimY: 1 },
  s9_r3_c0: { sheet: 's9', x: 40, y: 492, w: 103, h: 143, anchorOffsetX: 49, footTrimY: 1 },
  s9_r3_c1: { sheet: 's9', x: 227, y: 493, w: 94, h: 141, anchorOffsetX: 47, footTrimY: 1 },
  s9_r3_c2: { sheet: 's9', x: 414, y: 493, w: 94, h: 141, anchorOffsetX: 47, footTrimY: 1 },
  s9_r3_c3: { sheet: 's9', x: 599, y: 493, w: 94, h: 141, anchorOffsetX: 47, footTrimY: 1 },
  s9_r3_c4: { sheet: 's9', x: 788, y: 492, w: 88, h: 142, anchorOffsetX: 45, footTrimY: 1 },
  s9_r3_c5: { sheet: 's9', x: 974, y: 493, w: 89, h: 141, anchorOffsetX: 45, footTrimY: 1 },
  s9_r3_c6: { sheet: 's9', x: 1161, y: 492, w: 89, h: 142, anchorOffsetX: 45, footTrimY: 1 },
  s9_r3_c7: { sheet: 's9', x: 1350, y: 492, w: 84, h: 142, anchorOffsetX: 43, footTrimY: 1 },
} satisfies Record<string, SentrySpriteSpec>;

export const SENTRY_SPRITE_RECTS: Record<SentrySpriteKey, SentrySpriteSpec> = {
  ...RAW_CELLS,
  front: RAW_CELLS.s1_r0_c0,
  back: RAW_CELLS.s1_r0_c1,
  side: RAW_CELLS.s1_r0_c2,
  voidForm: RAW_CELLS.s3_r1_c4,
};

export const SENTRY_SPRITE_WORLD_SCALE = 0.92;

export const SENTRY_ENTRY_FRAME_COUNT = 150;

export const SENTRY_ANIMATION_FRAME_COUNTS: Record<SentryAnimationKey, number> = {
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
  solarFlare: 22,
  voidCollapse: 28,
  teleport: SENTRY_ENTRY_FRAME_COUNT,
  victory: 24,
};

const PRIORITY_BAKE_ORDER: SentryAnimationKey[] = [
  'teleport',
  'idle',
  'walk',
  'run',
  'dash',
  'attackLight',
  'attackHeavy',
  'solarFlare',
  'voidCollapse',
  'jump',
  'fall',
  'land',
  'crouch',
  'block',
  'hurt',
  'defeated',
  'victory',
];

const ENTRY_SEQUENCE: SentrySpriteKey[] = [
  // s5 (28 frames): Dark Void smoke wisps swirl -> purple shadow tornado -> Void materializes
  's5_r0_c1', 's5_r0_c1', 's5_r0_c2', 's5_r0_c2', 's5_r0_c3', 's5_r0_c4', 's5_r0_c5', 's5_r0_c6', 's5_r0_c7',
  's5_r1_c0', 's5_r1_c1', 's5_r1_c2', 's5_r1_c3', 's5_r1_c3', 's5_r1_c4', 's5_r1_c5', 's5_r1_c6', 's5_r1_c7',
  's5_r2_c0', 's5_r2_c1', 's5_r2_c2', 's5_r2_c3', 's5_r2_c4', 's5_r2_c4', 's5_r2_c5', 's5_r2_c5', 's5_r2_c6', 's5_r2_c6',
  // s3 (38 frames): Void drops into shadow wave -> stands with shadow aura -> eyes flare -> golden light fissures crack
  's3_r0_c0', 's3_r0_c1', 's3_r0_c2', 's3_r0_c3', 's3_r0_c4', 's3_r0_c5', 's3_r0_c6', 's3_r0_c7',
  's3_r1_c0', 's3_r1_c1', 's3_r1_c2', 's3_r1_c3', 's3_r1_c4', 's3_r1_c5', 's3_r1_c6', 's3_r1_c7',
  's3_r2_c0', 's3_r2_c1', 's3_r2_c2', 's3_r2_c3', 's3_r2_c4', 's3_r2_c4', 's3_r2_c5', 's3_r2_c5', 's3_r2_c6', 's3_r2_c7',
  's3_r3_c0', 's3_r3_c1', 's3_r3_c2', 's3_r3_c3', 's3_r3_c4', 's3_r3_c4', 's3_r3_c5', 's3_r3_c5', 's3_r3_c6', 's3_r3_c7', 's3_r3_c7', 's3_r3_c7',
  // s8 (42 frames): Void clutches head -> golden solar core erupts from chest -> Void shell shatters -> blinding star flash
  's8_r0_c0', 's8_r0_c1', 's8_r0_c2', 's8_r0_c3', 's8_r0_c4', 's8_r0_c5', 's8_r0_c6', 's8_r0_c7', 's8_r0_c7',
  's8_r1_c0', 's8_r1_c1', 's8_r1_c2', 's8_r1_c3', 's8_r1_c4', 's8_r1_c5', 's8_r1_c6', 's8_r1_c7', 's8_r1_c7', 's8_r1_c7',
  's8_r2_c0', 's8_r2_c0', 's8_r2_c1', 's8_r2_c1', 's8_r2_c2', 's8_r2_c3', 's8_r2_c4', 's8_r2_c5', 's8_r2_c6', 's8_r2_c7',
  's8_r3_c0', 's8_r3_c1', 's8_r3_c1', 's8_r3_c2', 's8_r3_c3', 's8_r3_c3', 's8_r3_c3', 's8_r3_c4', 's8_r3_c4', 's8_r3_c5', 's8_r3_c6', 's8_r3_c7', 's8_r3_c7',
  // s9 (42 frames): Void shards dissolve -> Sentry unleashes sunburst rings -> gentle descent -> heroic battle stance
  's9_r0_c0', 's9_r0_c1', 's9_r0_c2', 's9_r0_c3', 's9_r0_c4', 's9_r0_c5', 's9_r0_c6', 's9_r0_c7',
  's9_r1_c0', 's9_r1_c1', 's9_r1_c2', 's9_r1_c2', 's9_r1_c3', 's9_r1_c3', 's9_r1_c4', 's9_r1_c5', 's9_r1_c6', 's9_r1_c7',
  's9_r2_c0', 's9_r2_c1', 's9_r2_c2', 's9_r2_c3', 's9_r2_c4', 's9_r2_c5', 's9_r2_c6', 's9_r2_c7',
  's9_r3_c0', 's9_r3_c1', 's9_r3_c1', 's9_r3_c2', 's9_r3_c2', 's9_r3_c3', 's9_r3_c3', 's9_r3_c4', 's9_r3_c4', 's9_r3_c5', 's9_r3_c5', 's9_r3_c6', 's9_r3_c6', 's9_r3_c7', 's9_r3_c7', 's9_r3_c7',
];

const IDLE_SEQUENCE: SentrySpriteKey[] = [
  's7_r1_c0', 's7_r1_c1', 's7_r1_c2', 's7_r1_c3', 's7_r1_c4', 's7_r1_c5', 's7_r1_c6', 's7_r1_c7',
  's7_r2_c6', 's7_r2_c7', 's7_r3_c1', 's7_r2_c7', 's7_r2_c6', 's7_r1_c7',
];

const WALK_SEQUENCE: SentrySpriteKey[] = [
  's1_r1_c0', 's1_r1_c1', 's1_r1_c2', 's1_r1_c3', 's1_r1_c4', 's1_r1_c5', 's1_r1_c6', 's1_r1_c7',
];

const RUN_SEQUENCE: SentrySpriteKey[] = [
  's1_r3_c0', 's1_r3_c1', 's1_r3_c2', 's1_r3_c3', 's1_r3_c4', 's1_r3_c5', 's1_r3_c6', 's1_r3_c7',
];

const DASH_SEQUENCE: SentrySpriteKey[] = [
  's2_r1_c0', 's2_r1_c1', 's2_r1_c2', 's2_r1_c3', 's2_r1_c4', 's2_r1_c5', 's2_r1_c6',
];

const JUMP_SEQUENCE: SentrySpriteKey[] = [
  's2_r0_c0', 's2_r0_c1', 's2_r0_c2', 's2_r0_c3', 's2_r0_c4',
];

const FALL_SEQUENCE: SentrySpriteKey[] = [
  's2_r2_c2', 's2_r2_c3', 's2_r2_c4', 's2_r2_c5',
];

const LAND_SEQUENCE: SentrySpriteKey[] = [
  's2_r0_c4', 's2_r0_c5', 's2_r0_c6', 's2_r0_c7',
];

const CROUCH_SEQUENCE: SentrySpriteKey[] = [
  's1_r4_c4', 's1_r4_c5', 's1_r4_c6', 's1_r4_c7',
];

const BLOCK_SEQUENCE: SentrySpriteKey[] = [
  's4_r1_c0', 's4_r1_c1',
];

const HURT_SEQUENCE: SentrySpriteKey[] = [
  's4_r1_c4', 's4_r1_c5', 's4_r1_c6', 's4_r1_c7',
];

const DEFEATED_SEQUENCE: SentrySpriteKey[] = [
  's4_r1_c7', 's4_r2_c0', 's4_r2_c1', 's4_r2_c2', 's4_r2_c5',
];

const SOLAR_FIST_SEQUENCE: SentrySpriteKey[] = [
  's2_r3_c0', 's2_r3_c1', 's2_r3_c2', 's4_r0_c1', 's4_r0_c2', 's4_r0_c3', 's2_r3_c3',
];

const METEOR_DIVE_SEQUENCE: SentrySpriteKey[] = [
  's2_r3_c4', 's2_r3_c5', 's2_r3_c6', 's2_r4_c4', 's2_r4_c5', 's2_r4_c6', 's4_r0_c4', 's4_r0_c5', 's4_r0_c7',
];

const SOLAR_FLARE_SEQUENCE: SentrySpriteKey[] = [
  's6_r0_c0', 's6_r0_c1', 's6_r0_c2', 's6_r0_c3', 's6_r0_c4', 's6_r0_c5', 's6_r0_c6', 's6_r0_c7',
];

const VOID_COLLAPSE_SEQUENCE: SentrySpriteKey[] = [
  's3_r3_c2', 's3_r3_c5', 's8_r1_c4', 's8_r1_c7', 's6_r1_c0', 's6_r1_c1', 's6_r1_c2', 's6_r1_c3', 's6_r1_c4', 's6_r1_c5', 's6_r1_c6', 's6_r1_c7',
];

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

export function selectSentryAnimationKey(
  body: Pick<ActiveFighterBody, 'animState' | 'attackPhase' | 'currentAbility' | 'vy' | 'vx'>,
  _state?: Pick<FighterBattleState, 'buffs'> | null
): SentryAnimationKey {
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
      if (slot === 'special1') return 'solarFlare';
      if (slot === 'heavy') return 'attackHeavy';
      return 'solarFlare';
    }
    case 'ultimate':
      return 'voidCollapse';
    case 'idle':
    default:
      return 'idle';
  }
}

export function selectSentryAnimationSpec(
  body: Pick<
    ActiveFighterBody,
    'animState' | 'animTimerMs' | 'walkDistance' | 'attackPhase' | 'attackTimerMs' | 'currentAbility' | 'vy' | 'vx'
  >,
  state?: Pick<FighterBattleState, 'buffs'> | null
): { key: SentryAnimationKey; frameIndex: number; frameCount: number } {
  const key = selectSentryAnimationKey(body, state);
  const frameCount = SENTRY_ANIMATION_FRAME_COUNTS[key];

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
    const cycleMs = key === 'fall' ? 480 : key === 'block' ? 620 : 1280;
    const phase = (body.animTimerMs % cycleMs) / cycleMs;
    return {
      key,
      frameIndex: Math.floor(phase * frameCount) % frameCount,
      frameCount,
    };
  }

  if (
    body.currentAbility &&
    (key === 'attackLight' || key === 'attackHeavy' || key === 'solarFlare' || key === 'voidCollapse')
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

export interface SentryBakedAnimation {
  frames: HTMLCanvasElement[];
  canvasWidth: number;
  canvasHeight: number;
  anchorX: number;
  footY: number;
}

class SentrySpriteSheetCache {
  private loading = false;
  private spritesReady = false;
  private ready = false;
  private bakeQueue: SentryAnimationKey[] = [];
  private bakeScheduled = false;
  private loadingSheets = new Set<SentrySheetId>();
  private images = new Map<SentrySheetId, HTMLImageElement>();
  private rawSprites = new Map<SentrySpriteKey, HTMLCanvasElement>();
  private animations = new Map<SentryAnimationKey, SentryBakedAnimation>();
  private teleportFrames: (HTMLCanvasElement | null)[] = new Array(
    SENTRY_ANIMATION_FRAME_COUNTS.teleport
  ).fill(null);

  private loadSheet(sheetId: SentrySheetId, onReady?: () => void): void {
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
        this.images.size === Object.keys(SENTRY_SHEET_URLS).length
      ) {
        this.prepareAllSprites();
      }
    };
    img.onerror = () => {
      this.loadingSheets.delete(sheetId);
      this.loading = false;
    };
    img.src = SENTRY_SHEET_URLS[sheetId];
  }

  public ensurePortraitLoaded(): void {
    if (this.rawSprites.has('front') || typeof Image === 'undefined' || typeof document === 'undefined') {
      return;
    }
    const portraitSheet = SENTRY_SPRITE_RECTS.front.sheet;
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

    const sheetIds = Object.keys(SENTRY_SHEET_URLS) as SentrySheetId[];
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

  private ensureRawSprite(key: SentrySpriteKey): HTMLCanvasElement | null {
    const existing = this.rawSprites.get(key);
    if (existing) return existing;
    const spec = SENTRY_SPRITE_RECTS[key];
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

  public getRawSprite(key: SentrySpriteKey): HTMLCanvasElement | null {
    this.ensureLoaded();
    return this.ensureRawSprite(key);
  }

  public getAnimationFrame(
    key: SentryAnimationKey,
    frameIndex: number
  ): { canvas: HTMLCanvasElement; anchorX: number; footY: number } | null {
    this.ensureLoaded();
    if (!this.spritesReady) return null;

    if (key === 'teleport') {
      const count = SENTRY_ANIMATION_FRAME_COUNTS.teleport;
      const idx = ((frameIndex % count) + count) % count;
      let frameCanvas = this.teleportFrames[idx];
      if (!frameCanvas) {
        frameCanvas = document.createElement('canvas');
        frameCanvas.width = 240;
        frameCanvas.height = 220;
        const ctx = frameCanvas.getContext('2d');
        if (ctx) {
          this.renderSynthesizedFrame(ctx, 'teleport', idx, count, 120, 200);
        }
        this.teleportFrames[idx] = frameCanvas;
      }
      return {
        canvas: frameCanvas,
        anchorX: 120,
        footY: 200,
      };
    }

    let anim = this.animations.get(key);
    if (!anim) {
      this.bakeAnimationSet(key, SENTRY_ANIMATION_FRAME_COUNTS[key]);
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
    this.bakeAnimationSet('idle', SENTRY_ANIMATION_FRAME_COUNTS.idle);
    this.bakeQueue = PRIORITY_BAKE_ORDER.filter((k) => k !== 'teleport' && !this.animations.has(k));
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
        this.bakeAnimationSet(nextKey, SENTRY_ANIMATION_FRAME_COUNTS[nextKey]);
      }
      if (this.bakeQueue.length > 0) {
        this.scheduleNextBakeBatch();
      } else {
        this.ready = this.animations.size >= PRIORITY_BAKE_ORDER.length - 1;
      }
    };
    setTimeout(runBatch, 16);
  }

  /**
   * Keys out the #03FC12 greenscreen cleanly (border flood-fill + enclosed pockets + JPEG edge un-premultiply)
   * while preserving Sentry's golden suit, dark Void form, purple shadow tendrils, and solar aura blasts.
   */
  private sliceAndKeyGreenscreenSprite(
    img: HTMLImageElement,
    spec: SentrySpriteSpec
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

    // Clear enclosed greenscreen pockets between arms, billowing cape, shadow smoke tendrils, and sunburst rings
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
      if ((cnt >= 4 && avgG >= 165 && avgRB <= 95) || (cnt >= 2 && avgG >= 180 && avgRB <= 88)) {
        for (let m = 0; m < cnt; m++) {
          cleared[members[m]] = 1;
        }
      }
    }

    // Un-premultiply semi-transparent green rim bleed while keeping golden solar glow and dark smoke crisp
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
        const expectedG = Math.max(r, b);
        const bgFrac = Math.min(1, Math.max(0, (g - expectedG) / 238));
        const nextAlpha = Math.round((1 - bgFrac) * 255);
        if (nextAlpha <= 20) {
          data[p + 3] = 0;
        } else {
          const alphaF = nextAlpha / 255;
          data[p] = Math.min(255, Math.max(0, Math.round((r - bgFrac * 12) / alphaF)));
          data[p + 1] = Math.min(255, expectedG);
          data[p + 2] = Math.min(255, Math.max(0, Math.round((b - bgFrac * 10) / alphaF)));
          data[p + 3] = nextAlpha;
        }
      }
    }

    ctx.putImageData(imageData, 0, 0);
    return canvas;
  }

  private bakeAnimationSet(key: SentryAnimationKey, count: number): void {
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
    spriteKey: SentrySpriteKey,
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
    const spec = SENTRY_SPRITE_RECTS[spriteKey];
    if (!src) return;

    const alpha = opts?.alpha ?? 1;
    if (alpha <= 0.01) return;

    const sheetScale = SENTRY_SHEET_SCALE[spec.sheet] ?? 1;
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
    sequence: SentrySpriteKey[],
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
    key: SentryAnimationKey,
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
          bobY: Math.sin(cycle) * 2.4,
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
          SOLAR_FIST_SEQUENCE,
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
          METEOR_DIVE_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 12,
          fy
        );
        break;
      }

      case 'solarFlare': {
        this.drawSequenceBlend(ctx, SOLAR_FLARE_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'voidCollapse': {
        this.drawSequenceBlend(ctx, VOID_COLLAPSE_SEQUENCE, norm, false, ax, fy);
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
          this.drawRawPose(ctx, 's4_r2_c4', ax, fy, { alpha: 1 - p });
          this.drawRawPose(ctx, 's4_r2_c6', ax, fy, { alpha: p });
        } else {
          const loopP = ((idx - 10) / (count - 10)) * Math.PI * 2;
          const pulse = Math.sin(loopP);
          this.drawRawPose(ctx, 's4_r2_c6', ax, fy, {
            bobY: pulse * 1.4,
            scaleY: 1 + pulse * 0.01,
          });
        }
        break;
      }
    }
  }
}

export const sentrySpriteSheet = new SentrySpriteSheetCache();
