import { ActiveFighterBody, FighterBattleState } from './types';

export type InvisibleWomanSheetId = 'iw1' | 'iw2' | 'iw3' | 'iw4' | 'iw5' | 'iw6' | 'iw7' | 'iw8' | 'iw9';

export const INVISIBLE_WOMAN_SHEET_URLS: Record<InvisibleWomanSheetId, string> = {
  iw1: '/assets/aistudio/Gemini_Generated_Image_xb0v2xb0v2xb0v2x_3658ae78.jpeg',
  iw2: '/assets/aistudio/Gemini_Generated_Image_on8k33on8k33on8k_a907a3b8.jpeg',
  iw3: '/assets/aistudio/Gemini_Generated_Image_c77p00c77p00c77p_57dbadcb.jpeg',
  iw4: '/assets/aistudio/Gemini_Generated_Image_2iay6n2iay6n2iay_a47355d4.jpeg',
  iw5: '/assets/aistudio/Gemini_Generated_Image_24j5zq24j5zq24j5_880e20c8.jpeg',
  iw6: '/assets/aistudio/Gemini_Generated_Image_giavkjgiavkjgiav_494be625.jpeg',
  iw7: '/assets/aistudio/Gemini_Generated_Image_v77pr0v77pr0v77p_56ec50d3.jpeg',
  iw8: '/assets/aistudio/Gemini_Generated_Image_hadk87hadk87hadk_1c8ec357.jpeg',
  iw9: '/assets/aistudio/Gemini_Generated_Image_zggrn5zggrn5zggr_de454ecd.jpeg',
};

export const INVISIBLE_WOMAN_SHEET_URL = INVISIBLE_WOMAN_SHEET_URLS.iw6;

export const INVISIBLE_WOMAN_SHEET_DIMENSIONS: Record<InvisibleWomanSheetId, { width: number; height: number }> = {
  iw1: { width: 1493, height: 640 },
  iw2: { width: 1493, height: 640 },
  iw3: { width: 1493, height: 640 },
  iw4: { width: 1344, height: 756 },
  iw5: { width: 1493, height: 640 },
  iw6: { width: 1344, height: 756 },
  iw7: { width: 1493, height: 640 },
  iw8: { width: 1493, height: 640 },
  iw9: { width: 1493, height: 640 },
};

const INVISIBLE_WOMAN_SHEET_SCALE: Record<InvisibleWomanSheetId, number> = {
  iw1: 1.057,
  iw2: 0.991,
  iw3: 1.005,
  iw4: 1.042,
  iw5: 0.944,
  iw6: 1.0,
  iw7: 1.066,
  iw8: 1.017,
  iw9: 0.953,
};

export type InvisibleWomanSpriteKey =
  | 'front'
  | 'back'
  | 'side'
  | 'threeQuarter'
  | `iw1_r0_c${2 | 3 | 4 | 5 | 6 | 7}`
  | `iw1_r${1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `iw2_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `iw3_r${0 | 1 | 2}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `iw3_r3_c${0 | 1 | 2 | 3 | 4 | 5}`
  | `iw4_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `iw5_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `iw6_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `iw7_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `iw8_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `iw9_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`;

export type InvisibleWomanAnimationKey =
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
  | 'psionicDart'
  | 'forceDisk'
  | 'forceDome'
  | 'shockwavePush'
  | 'psionicVortex'
  | 'teleport'
  | 'victory';

export interface InvisibleWomanSpriteSpec {
  sheet: InvisibleWomanSheetId;
  x: number;
  y: number;
  w: number;
  h: number;
  anchorOffsetX: number;
  footTrimY: number;
}

const RAW_CELLS = {
  iw1_r0_c2: { sheet: 'iw1', x: 452, y: 66, w: 28, h: 28, anchorOffsetX: 14, footTrimY: -61 },
  iw1_r0_c3: { sheet: 'iw1', x: 630, y: 58, w: 46, h: 44, anchorOffsetX: 22, footTrimY: -53 },
  iw1_r0_c4: { sheet: 'iw1', x: 806, y: 52, w: 66, h: 56, anchorOffsetX: 34, footTrimY: -47 },
  iw1_r0_c5: { sheet: 'iw1', x: 988, y: 44, w: 70, h: 72, anchorOffsetX: 36, footTrimY: -39 },
  iw1_r0_c6: { sheet: 'iw1', x: 1168, y: 40, w: 86, h: 80, anchorOffsetX: 44, footTrimY: -35 },
  iw1_r0_c7: { sheet: 'iw1', x: 1358, y: 38, w: 86, h: 88, anchorOffsetX: 42, footTrimY: -29 },
  iw1_r1_c0: { sheet: 'iw1', x: 52, y: 196, w: 86, h: 88, anchorOffsetX: 41, footTrimY: -32 },
  iw1_r1_c1: { sheet: 'iw1', x: 234, y: 196, w: 90, h: 90, anchorOffsetX: 45, footTrimY: -30 },
  iw1_r1_c2: { sheet: 'iw1', x: 422, y: 198, w: 88, h: 88, anchorOffsetX: 45, footTrimY: -30 },
  iw1_r1_c3: { sheet: 'iw1', x: 590, y: 180, w: 126, h: 122, anchorOffsetX: 64, footTrimY: -14 },
  iw1_r1_c4: { sheet: 'iw1', x: 794, y: 184, w: 90, h: 126, anchorOffsetX: 45, footTrimY: 0 },
  iw1_r1_c5: { sheet: 'iw1', x: 980, y: 182, w: 96, h: 130, anchorOffsetX: 44, footTrimY: 0 },
  iw1_r1_c6: { sheet: 'iw1', x: 1158, y: 180, w: 110, h: 132, anchorOffsetX: 53, footTrimY: 0 },
  iw1_r1_c7: { sheet: 'iw1', x: 1345, y: 180, w: 111, h: 132, anchorOffsetX: 52, footTrimY: 4 },
  iw1_r2_c0: { sheet: 'iw1', x: 38, y: 386, w: 110, h: 64, anchorOffsetX: 53, footTrimY: -22 },
  iw1_r2_c1: { sheet: 'iw1', x: 224, y: 344, w: 110, h: 128, anchorOffsetX: 47, footTrimY: 0 },
  iw1_r2_c2: { sheet: 'iw1', x: 412, y: 342, w: 108, h: 130, anchorOffsetX: 47, footTrimY: 4 },
  iw1_r2_c3: { sheet: 'iw1', x: 596, y: 340, w: 112, h: 132, anchorOffsetX: 57, footTrimY: 4 },
  iw1_r2_c4: { sheet: 'iw1', x: 780, y: 340, w: 118, h: 132, anchorOffsetX: 60, footTrimY: 4 },
  iw1_r2_c5: { sheet: 'iw1', x: 966, y: 340, w: 124, h: 132, anchorOffsetX: 62, footTrimY: 0 },
  iw1_r2_c6: { sheet: 'iw1', x: 1152, y: 340, w: 124, h: 132, anchorOffsetX: 63, footTrimY: 4 },
  iw1_r2_c7: { sheet: 'iw1', x: 1336, y: 340, w: 128, h: 132, anchorOffsetX: 62, footTrimY: 4 },
  iw1_r3_c0: { sheet: 'iw1', x: 29, y: 501, w: 127, h: 133, anchorOffsetX: 60, footTrimY: 3 },
  iw1_r3_c1: { sheet: 'iw1', x: 214, y: 501, w: 132, h: 133, anchorOffsetX: 64, footTrimY: 4 },
  iw1_r3_c2: { sheet: 'iw1', x: 400, y: 497, w: 132, h: 137, anchorOffsetX: 62, footTrimY: 3 },
  iw1_r3_c3: { sheet: 'iw1', x: 586, y: 498, w: 132, h: 136, anchorOffsetX: 67, footTrimY: 3 },
  iw1_r3_c4: { sheet: 'iw1', x: 770, y: 500, w: 138, h: 134, anchorOffsetX: 68, footTrimY: 3 },
  iw1_r3_c5: { sheet: 'iw1', x: 962, y: 500, w: 130, h: 134, anchorOffsetX: 63, footTrimY: 3 },
  iw1_r3_c6: { sheet: 'iw1', x: 1146, y: 500, w: 134, h: 134, anchorOffsetX: 66, footTrimY: 3 },
  iw1_r3_c7: { sheet: 'iw1', x: 1332, y: 500, w: 132, h: 134, anchorOffsetX: 64, footTrimY: 3 },
  iw2_r0_c0: { sheet: 'iw2', x: 48, y: 12, w: 78, h: 140, anchorOffsetX: 41, footTrimY: 0 },
  iw2_r0_c1: { sheet: 'iw2', x: 223, y: 12, w: 89, h: 140, anchorOffsetX: 51, footTrimY: 0 },
  iw2_r0_c2: { sheet: 'iw2', x: 411, y: 12, w: 93, h: 140, anchorOffsetX: 51, footTrimY: 0 },
  iw2_r0_c3: { sheet: 'iw2', x: 596, y: 12, w: 98, h: 140, anchorOffsetX: 52, footTrimY: 0 },
  iw2_r0_c4: { sheet: 'iw2', x: 794, y: 12, w: 85, h: 140, anchorOffsetX: 43, footTrimY: 0 },
  iw2_r0_c5: { sheet: 'iw2', x: 980, y: 12, w: 88, h: 140, anchorOffsetX: 43, footTrimY: 0 },
  iw2_r0_c6: { sheet: 'iw2', x: 1167, y: 12, w: 91, h: 140, anchorOffsetX: 43, footTrimY: 0 },
  iw2_r0_c7: { sheet: 'iw2', x: 1354, y: 12, w: 92, h: 140, anchorOffsetX: 42, footTrimY: 0 },
  iw2_r1_c0: { sheet: 'iw2', x: 48, y: 173, w: 92, h: 139, anchorOffsetX: 42, footTrimY: 0 },
  iw2_r1_c1: { sheet: 'iw2', x: 234, y: 173, w: 96, h: 139, anchorOffsetX: 43, footTrimY: 0 },
  iw2_r1_c2: { sheet: 'iw2', x: 420, y: 172, w: 98, h: 140, anchorOffsetX: 44, footTrimY: 0 },
  iw2_r1_c3: { sheet: 'iw2', x: 608, y: 174, w: 100, h: 138, anchorOffsetX: 44, footTrimY: 0 },
  iw2_r1_c4: { sheet: 'iw2', x: 794, y: 172, w: 104, h: 140, anchorOffsetX: 46, footTrimY: 0 },
  iw2_r1_c5: { sheet: 'iw2', x: 980, y: 172, w: 112, h: 140, anchorOffsetX: 47, footTrimY: 0 },
  iw2_r1_c6: { sheet: 'iw2', x: 1168, y: 173, w: 114, h: 139, anchorOffsetX: 48, footTrimY: 0 },
  iw2_r1_c7: { sheet: 'iw2', x: 1354, y: 172, w: 110, h: 140, anchorOffsetX: 48, footTrimY: 0 },
  iw2_r2_c0: { sheet: 'iw2', x: 47, y: 334, w: 121, h: 138, anchorOffsetX: 48, footTrimY: 0 },
  iw2_r2_c1: { sheet: 'iw2', x: 234, y: 334, w: 127, h: 138, anchorOffsetX: 50, footTrimY: 0 },
  iw2_r2_c2: { sheet: 'iw2', x: 420, y: 334, w: 132, h: 138, anchorOffsetX: 52, footTrimY: 0 },
  iw2_r2_c3: { sheet: 'iw2', x: 608, y: 334, w: 132, h: 138, anchorOffsetX: 52, footTrimY: 0 },
  iw2_r2_c4: { sheet: 'iw2', x: 794, y: 333, w: 130, h: 139, anchorOffsetX: 53, footTrimY: 0 },
  iw2_r2_c5: { sheet: 'iw2', x: 980, y: 334, w: 130, h: 138, anchorOffsetX: 53, footTrimY: 0 },
  iw2_r2_c6: { sheet: 'iw2', x: 1168, y: 334, w: 118, h: 138, anchorOffsetX: 44, footTrimY: 0 },
  iw2_r2_c7: { sheet: 'iw2', x: 1356, y: 354, w: 94, h: 94, anchorOffsetX: 46, footTrimY: -28 },
  iw2_r3_c0: { sheet: 'iw2', x: 47, y: 494, w: 115, h: 138, anchorOffsetX: 42, footTrimY: 0 },
  iw2_r3_c1: { sheet: 'iw2', x: 234, y: 494, w: 87, h: 139, anchorOffsetX: 42, footTrimY: 3 },
  iw2_r3_c2: { sheet: 'iw2', x: 420, y: 494, w: 88, h: 139, anchorOffsetX: 42, footTrimY: 0 },
  iw2_r3_c3: { sheet: 'iw2', x: 608, y: 494, w: 84, h: 140, anchorOffsetX: 41, footTrimY: 0 },
  iw2_r3_c4: { sheet: 'iw2', x: 794, y: 494, w: 86, h: 140, anchorOffsetX: 42, footTrimY: 0 },
  iw2_r3_c5: { sheet: 'iw2', x: 980, y: 494, w: 84, h: 139, anchorOffsetX: 42, footTrimY: 0 },
  iw2_r3_c6: { sheet: 'iw2', x: 1168, y: 494, w: 80, h: 139, anchorOffsetX: 41, footTrimY: 0 },
  iw2_r3_c7: { sheet: 'iw2', x: 1354, y: 493, w: 80, h: 141, anchorOffsetX: 42, footTrimY: 4 },
  iw3_r0_c0: { sheet: 'iw3', x: 36, y: 12, w: 117, h: 142, anchorOffsetX: 56, footTrimY: 3 },
  iw3_r0_c1: { sheet: 'iw3', x: 237, y: 12, w: 103, h: 141, anchorOffsetX: 41, footTrimY: 0 },
  iw3_r0_c2: { sheet: 'iw3', x: 424, y: 12, w: 76, h: 142, anchorOffsetX: 39, footTrimY: 3 },
  iw3_r0_c3: { sheet: 'iw3', x: 610, y: 12, w: 76, h: 142, anchorOffsetX: 40, footTrimY: 0 },
  iw3_r0_c4: { sheet: 'iw3', x: 795, y: 12, w: 79, h: 142, anchorOffsetX: 41, footTrimY: 0 },
  iw3_r0_c5: { sheet: 'iw3', x: 982, y: 12, w: 78, h: 142, anchorOffsetX: 41, footTrimY: 0 },
  iw3_r0_c6: { sheet: 'iw3', x: 1168, y: 12, w: 80, h: 142, anchorOffsetX: 42, footTrimY: 0 },
  iw3_r0_c7: { sheet: 'iw3', x: 1356, y: 12, w: 78, h: 142, anchorOffsetX: 41, footTrimY: 0 },
  iw3_r1_c0: { sheet: 'iw3', x: 48, y: 174, w: 80, h: 140, anchorOffsetX: 41, footTrimY: 3 },
  iw3_r1_c1: { sheet: 'iw3', x: 234, y: 174, w: 82, h: 139, anchorOffsetX: 41, footTrimY: 0 },
  iw3_r1_c2: { sheet: 'iw3', x: 422, y: 174, w: 81, h: 140, anchorOffsetX: 40, footTrimY: 3 },
  iw3_r1_c3: { sheet: 'iw3', x: 608, y: 174, w: 82, h: 138, anchorOffsetX: 41, footTrimY: 0 },
  iw3_r1_c4: { sheet: 'iw3', x: 796, y: 174, w: 78, h: 138, anchorOffsetX: 40, footTrimY: 0 },
  iw3_r1_c5: { sheet: 'iw3', x: 982, y: 174, w: 78, h: 138, anchorOffsetX: 40, footTrimY: 0 },
  iw3_r1_c6: { sheet: 'iw3', x: 1168, y: 174, w: 80, h: 138, anchorOffsetX: 41, footTrimY: 0 },
  iw3_r1_c7: { sheet: 'iw3', x: 1356, y: 174, w: 80, h: 138, anchorOffsetX: 40, footTrimY: 0 },
  iw3_r2_c0: { sheet: 'iw3', x: 48, y: 334, w: 86, h: 138, anchorOffsetX: 42, footTrimY: 0 },
  iw3_r2_c1: { sheet: 'iw3', x: 234, y: 334, w: 88, h: 140, anchorOffsetX: 43, footTrimY: 3 },
  iw3_r2_c2: { sheet: 'iw3', x: 422, y: 334, w: 88, h: 139, anchorOffsetX: 42, footTrimY: 3 },
  iw3_r2_c3: { sheet: 'iw3', x: 608, y: 334, w: 91, h: 139, anchorOffsetX: 43, footTrimY: 3 },
  iw3_r2_c4: { sheet: 'iw3', x: 794, y: 334, w: 92, h: 139, anchorOffsetX: 44, footTrimY: 3 },
  iw3_r2_c5: { sheet: 'iw3', x: 982, y: 334, w: 90, h: 139, anchorOffsetX: 42, footTrimY: 3 },
  iw3_r2_c6: { sheet: 'iw3', x: 1168, y: 334, w: 92, h: 139, anchorOffsetX: 43, footTrimY: 3 },
  iw3_r2_c7: { sheet: 'iw3', x: 1355, y: 334, w: 92, h: 139, anchorOffsetX: 43, footTrimY: 3 },
  iw3_r3_c0: { sheet: 'iw3', x: 48, y: 495, w: 92, h: 139, anchorOffsetX: 43, footTrimY: 4 },
  iw3_r3_c1: { sheet: 'iw3', x: 234, y: 494, w: 92, h: 140, anchorOffsetX: 43, footTrimY: 4 },
  iw3_r3_c2: { sheet: 'iw3', x: 422, y: 495, w: 92, h: 139, anchorOffsetX: 42, footTrimY: 3 },
  iw3_r3_c3: { sheet: 'iw3', x: 608, y: 495, w: 92, h: 139, anchorOffsetX: 43, footTrimY: 4 },
  iw3_r3_c4: { sheet: 'iw3', x: 794, y: 495, w: 93, h: 139, anchorOffsetX: 43, footTrimY: 4 },
  iw3_r3_c5: { sheet: 'iw3', x: 981, y: 495, w: 93, h: 139, anchorOffsetX: 43, footTrimY: 3 },
  iw4_r0_c0: { sheet: 'iw4', x: 42, y: 20, w: 82, h: 126, anchorOffsetX: 42, footTrimY: 0 },
  iw4_r0_c1: { sheet: 'iw4', x: 208, y: 10, w: 94, h: 137, anchorOffsetX: 42, footTrimY: 3 },
  iw4_r0_c2: { sheet: 'iw4', x: 374, y: 6, w: 96, h: 139, anchorOffsetX: 44, footTrimY: -8 },
  iw4_r0_c3: { sheet: 'iw4', x: 540, y: 4, w: 97, h: 128, anchorOffsetX: 47, footTrimY: -22 },
  iw4_r0_c4: { sheet: 'iw4', x: 708, y: 10, w: 92, h: 136, anchorOffsetX: 46, footTrimY: -10 },
  iw4_r0_c5: { sheet: 'iw4', x: 876, y: 18, w: 86, h: 130, anchorOffsetX: 46, footTrimY: 0 },
  iw4_r0_c6: { sheet: 'iw4', x: 1044, y: 28, w: 86, h: 118, anchorOffsetX: 45, footTrimY: 0 },
  iw4_r0_c7: { sheet: 'iw4', x: 1216, y: 10, w: 86, h: 136, anchorOffsetX: 40, footTrimY: 0 },
  iw4_r1_c0: { sheet: 'iw4', x: 42, y: 174, w: 84, h: 123, anchorOffsetX: 43, footTrimY: 3 },
  iw4_r1_c1: { sheet: 'iw4', x: 210, y: 166, w: 92, h: 130, anchorOffsetX: 44, footTrimY: 0 },
  iw4_r1_c2: { sheet: 'iw4', x: 373, y: 162, w: 91, h: 132, anchorOffsetX: 46, footTrimY: 4 },
  iw4_r1_c3: { sheet: 'iw4', x: 540, y: 159, w: 94, h: 132, anchorOffsetX: 48, footTrimY: 3 },
  iw4_r1_c4: { sheet: 'iw4', x: 704, y: 161, w: 96, h: 131, anchorOffsetX: 52, footTrimY: 0 },
  iw4_r1_c5: { sheet: 'iw4', x: 877, y: 168, w: 88, h: 130, anchorOffsetX: 46, footTrimY: 0 },
  iw4_r1_c6: { sheet: 'iw4', x: 1044, y: 174, w: 87, h: 122, anchorOffsetX: 46, footTrimY: 0 },
  iw4_r1_c7: { sheet: 'iw4', x: 1218, y: 162, w: 84, h: 135, anchorOffsetX: 40, footTrimY: 3 },
  iw4_r2_c0: { sheet: 'iw4', x: 42, y: 322, w: 84, h: 126, anchorOffsetX: 43, footTrimY: 0 },
  iw4_r2_c1: { sheet: 'iw4', x: 208, y: 316, w: 94, h: 132, anchorOffsetX: 44, footTrimY: 3 },
  iw4_r2_c2: { sheet: 'iw4', x: 373, y: 312, w: 95, h: 134, anchorOffsetX: 45, footTrimY: 0 },
  iw4_r2_c3: { sheet: 'iw4', x: 540, y: 306, w: 95, h: 138, anchorOffsetX: 45, footTrimY: 4 },
  iw4_r2_c4: { sheet: 'iw4', x: 706, y: 312, w: 96, h: 136, anchorOffsetX: 46, footTrimY: 3 },
  iw4_r2_c5: { sheet: 'iw4', x: 874, y: 317, w: 94, h: 131, anchorOffsetX: 45, footTrimY: 0 },
  iw4_r2_c6: { sheet: 'iw4', x: 1042, y: 322, w: 95, h: 128, anchorOffsetX: 45, footTrimY: 0 },
  iw4_r2_c7: { sheet: 'iw4', x: 1216, y: 312, w: 86, h: 136, anchorOffsetX: 40, footTrimY: 0 },
  iw4_r3_c0: { sheet: 'iw4', x: 32, y: 466, w: 94, h: 134, anchorOffsetX: 48, footTrimY: 4 },
  iw4_r3_c1: { sheet: 'iw4', x: 200, y: 466, w: 110, h: 132, anchorOffsetX: 48, footTrimY: 0 },
  iw4_r3_c2: { sheet: 'iw4', x: 369, y: 466, w: 119, h: 132, anchorOffsetX: 49, footTrimY: 0 },
  iw4_r3_c3: { sheet: 'iw4', x: 537, y: 466, w: 92, h: 134, anchorOffsetX: 46, footTrimY: 4 },
  iw4_r3_c4: { sheet: 'iw4', x: 702, y: 466, w: 104, h: 133, anchorOffsetX: 48, footTrimY: 3 },
  iw4_r3_c5: { sheet: 'iw4', x: 872, y: 466, w: 110, h: 132, anchorOffsetX: 47, footTrimY: 0 },
  iw4_r3_c6: { sheet: 'iw4', x: 1034, y: 466, w: 132, h: 132, anchorOffsetX: 53, footTrimY: 0 },
  iw4_r3_c7: { sheet: 'iw4', x: 1210, y: 466, w: 92, h: 134, anchorOffsetX: 46, footTrimY: 4 },
  iw4_r4_c0: { sheet: 'iw4', x: 34, y: 614, w: 88, h: 138, anchorOffsetX: 46, footTrimY: 0 },
  iw4_r4_c1: { sheet: 'iw4', x: 198, y: 616, w: 104, h: 136, anchorOffsetX: 49, footTrimY: 3 },
  iw4_r4_c2: { sheet: 'iw4', x: 360, y: 614, w: 130, h: 138, anchorOffsetX: 52, footTrimY: 3 },
  iw4_r4_c3: { sheet: 'iw4', x: 536, y: 616, w: 96, h: 135, anchorOffsetX: 47, footTrimY: 0 },
  iw4_r4_c4: { sheet: 'iw4', x: 698, y: 616, w: 108, h: 136, anchorOffsetX: 49, footTrimY: 0 },
  iw4_r4_c5: { sheet: 'iw4', x: 864, y: 616, w: 114, h: 136, anchorOffsetX: 49, footTrimY: 0 },
  iw4_r4_c6: { sheet: 'iw4', x: 1026, y: 616, w: 138, h: 136, anchorOffsetX: 54, footTrimY: 0 },
  iw4_r4_c7: { sheet: 'iw4', x: 1218, y: 616, w: 84, h: 136, anchorOffsetX: 40, footTrimY: 4 },
  iw5_r0_c0: { sheet: 'iw5', x: 46, y: 12, w: 108, h: 144, anchorOffsetX: 44, footTrimY: 0 },
  iw5_r0_c1: { sheet: 'iw5', x: 232, y: 12, w: 112, h: 144, anchorOffsetX: 45, footTrimY: 0 },
  iw5_r0_c2: { sheet: 'iw5', x: 419, y: 13, w: 87, h: 143, anchorOffsetX: 44, footTrimY: 3 },
  iw5_r0_c3: { sheet: 'iw5', x: 602, y: 12, w: 118, h: 144, anchorOffsetX: 48, footTrimY: 0 },
  iw5_r0_c4: { sheet: 'iw5', x: 782, y: 12, w: 116, h: 144, anchorOffsetX: 50, footTrimY: 0 },
  iw5_r0_c5: { sheet: 'iw5', x: 974, y: 8, w: 104, h: 148, anchorOffsetX: 49, footTrimY: 0 },
  iw5_r0_c6: { sheet: 'iw5', x: 1145, y: 12, w: 137, h: 144, anchorOffsetX: 61, footTrimY: 0 },
  iw5_r0_c7: { sheet: 'iw5', x: 1352, y: 11, w: 84, h: 145, anchorOffsetX: 42, footTrimY: 0 },
  iw5_r1_c0: { sheet: 'iw5', x: 42, y: 171, w: 108, h: 145, anchorOffsetX: 45, footTrimY: 0 },
  iw5_r1_c1: { sheet: 'iw5', x: 229, y: 171, w: 115, h: 145, anchorOffsetX: 46, footTrimY: 0 },
  iw5_r1_c2: { sheet: 'iw5', x: 418, y: 172, w: 88, h: 144, anchorOffsetX: 42, footTrimY: 0 },
  iw5_r1_c3: { sheet: 'iw5', x: 604, y: 175, w: 91, h: 140, anchorOffsetX: 45, footTrimY: 3 },
  iw5_r1_c4: { sheet: 'iw5', x: 784, y: 172, w: 98, h: 144, anchorOffsetX: 49, footTrimY: 0 },
  iw5_r1_c5: { sheet: 'iw5', x: 965, y: 172, w: 99, h: 144, anchorOffsetX: 47, footTrimY: 0 },
  iw5_r1_c6: { sheet: 'iw5', x: 1142, y: 172, w: 126, h: 144, anchorOffsetX: 58, footTrimY: 3 },
  iw5_r1_c7: { sheet: 'iw5', x: 1355, y: 173, w: 83, h: 143, anchorOffsetX: 42, footTrimY: 0 },
  iw5_r2_c0: { sheet: 'iw5', x: 44, y: 332, w: 103, h: 144, anchorOffsetX: 50, footTrimY: 3 },
  iw5_r2_c1: { sheet: 'iw5', x: 230, y: 332, w: 122, h: 143, anchorOffsetX: 53, footTrimY: 3 },
  iw5_r2_c2: { sheet: 'iw5', x: 418, y: 352, w: 105, h: 122, anchorOffsetX: 52, footTrimY: 0 },
  iw5_r2_c3: { sheet: 'iw5', x: 601, y: 352, w: 122, h: 123, anchorOffsetX: 53, footTrimY: 3 },
  iw5_r2_c4: { sheet: 'iw5', x: 778, y: 336, w: 109, h: 138, anchorOffsetX: 52, footTrimY: 0 },
  iw5_r2_c5: { sheet: 'iw5', x: 964, y: 336, w: 111, h: 140, anchorOffsetX: 51, footTrimY: 3 },
  iw5_r2_c6: { sheet: 'iw5', x: 1148, y: 334, w: 127, h: 138, anchorOffsetX: 55, footTrimY: 0 },
  iw5_r2_c7: { sheet: 'iw5', x: 1332, y: 348, w: 130, h: 119, anchorOffsetX: 56, footTrimY: 3 },
  iw5_r3_c0: { sheet: 'iw5', x: 22, y: 528, w: 134, h: 99, anchorOffsetX: 60, footTrimY: 0 },
  iw5_r3_c1: { sheet: 'iw5', x: 201, y: 544, w: 155, h: 86, anchorOffsetX: 67, footTrimY: 0 },
  iw5_r3_c2: { sheet: 'iw5', x: 390, y: 546, w: 151, h: 85, anchorOffsetX: 64, footTrimY: 0 },
  iw5_r3_c3: { sheet: 'iw5', x: 598, y: 518, w: 114, h: 114, anchorOffsetX: 61, footTrimY: 0 },
  iw5_r3_c4: { sheet: 'iw5', x: 796, y: 504, w: 94, h: 128, anchorOffsetX: 49, footTrimY: 0 },
  iw5_r3_c5: { sheet: 'iw5', x: 948, y: 548, w: 158, h: 85, anchorOffsetX: 68, footTrimY: 4 },
  iw5_r3_c6: { sheet: 'iw5', x: 1154, y: 488, w: 96, h: 148, anchorOffsetX: 54, footTrimY: 0 },
  iw5_r3_c7: { sheet: 'iw5', x: 1354, y: 488, w: 82, h: 148, anchorOffsetX: 43, footTrimY: 0 },
  iw6_r0_c0: { sheet: 'iw6', x: 47, y: 8, w: 73, h: 138, anchorOffsetX: 36, footTrimY: 0 },
  iw6_r0_c1: { sheet: 'iw6', x: 218, y: 8, w: 68, h: 138, anchorOffsetX: 33, footTrimY: 0 },
  iw6_r0_c2: { sheet: 'iw6', x: 382, y: 8, w: 70, h: 138, anchorOffsetX: 35, footTrimY: 0 },
  iw6_r0_c3: { sheet: 'iw6', x: 548, y: 7, w: 72, h: 139, anchorOffsetX: 37, footTrimY: 0 },
  iw6_r0_c4: { sheet: 'iw6', x: 712, y: 8, w: 88, h: 138, anchorOffsetX: 41, footTrimY: 0 },
  iw6_r0_c5: { sheet: 'iw6', x: 880, y: 8, w: 88, h: 138, anchorOffsetX: 41, footTrimY: 0 },
  iw6_r0_c6: { sheet: 'iw6', x: 1049, y: 8, w: 87, h: 138, anchorOffsetX: 40, footTrimY: 0 },
  iw6_r0_c7: { sheet: 'iw6', x: 1216, y: 9, w: 86, h: 137, anchorOffsetX: 40, footTrimY: 0 },
  iw6_r1_c0: { sheet: 'iw6', x: 42, y: 160, w: 76, h: 138, anchorOffsetX: 38, footTrimY: 0 },
  iw6_r1_c1: { sheet: 'iw6', x: 212, y: 160, w: 76, h: 138, anchorOffsetX: 37, footTrimY: 0 },
  iw6_r1_c2: { sheet: 'iw6', x: 380, y: 160, w: 76, h: 138, anchorOffsetX: 37, footTrimY: 3 },
  iw6_r1_c3: { sheet: 'iw6', x: 548, y: 160, w: 74, h: 138, anchorOffsetX: 37, footTrimY: 3 },
  iw6_r1_c4: { sheet: 'iw6', x: 715, y: 160, w: 75, h: 138, anchorOffsetX: 38, footTrimY: 4 },
  iw6_r1_c5: { sheet: 'iw6', x: 883, y: 160, w: 77, h: 137, anchorOffsetX: 38, footTrimY: 3 },
  iw6_r1_c6: { sheet: 'iw6', x: 1050, y: 160, w: 76, h: 138, anchorOffsetX: 39, footTrimY: 0 },
  iw6_r1_c7: { sheet: 'iw6', x: 1220, y: 160, w: 76, h: 136, anchorOffsetX: 37, footTrimY: 0 },
  iw6_r2_c0: { sheet: 'iw6', x: 42, y: 310, w: 84, h: 138, anchorOffsetX: 40, footTrimY: 0 },
  iw6_r2_c1: { sheet: 'iw6', x: 210, y: 311, w: 85, h: 137, anchorOffsetX: 40, footTrimY: 0 },
  iw6_r2_c2: { sheet: 'iw6', x: 378, y: 310, w: 84, h: 138, anchorOffsetX: 39, footTrimY: 0 },
  iw6_r2_c3: { sheet: 'iw6', x: 545, y: 310, w: 85, h: 138, anchorOffsetX: 40, footTrimY: 0 },
  iw6_r2_c4: { sheet: 'iw6', x: 714, y: 310, w: 84, h: 138, anchorOffsetX: 39, footTrimY: 0 },
  iw6_r2_c5: { sheet: 'iw6', x: 882, y: 310, w: 84, h: 138, anchorOffsetX: 39, footTrimY: 0 },
  iw6_r2_c6: { sheet: 'iw6', x: 1050, y: 310, w: 84, h: 138, anchorOffsetX: 39, footTrimY: 0 },
  iw6_r2_c7: { sheet: 'iw6', x: 1217, y: 310, w: 85, h: 138, anchorOffsetX: 40, footTrimY: 0 },
  iw6_r3_c0: { sheet: 'iw6', x: 36, y: 464, w: 96, h: 136, anchorOffsetX: 50, footTrimY: 3 },
  iw6_r3_c1: { sheet: 'iw6', x: 204, y: 464, w: 96, h: 136, anchorOffsetX: 50, footTrimY: 3 },
  iw6_r3_c2: { sheet: 'iw6', x: 374, y: 464, w: 94, h: 136, anchorOffsetX: 48, footTrimY: 3 },
  iw6_r3_c3: { sheet: 'iw6', x: 542, y: 464, w: 94, h: 136, anchorOffsetX: 49, footTrimY: 3 },
  iw6_r3_c4: { sheet: 'iw6', x: 708, y: 464, w: 96, h: 135, anchorOffsetX: 50, footTrimY: 0 },
  iw6_r3_c5: { sheet: 'iw6', x: 876, y: 464, w: 96, h: 134, anchorOffsetX: 49, footTrimY: 0 },
  iw6_r3_c6: { sheet: 'iw6', x: 1044, y: 464, w: 94, h: 135, anchorOffsetX: 49, footTrimY: 3 },
  iw6_r3_c7: { sheet: 'iw6', x: 1212, y: 464, w: 95, h: 136, anchorOffsetX: 50, footTrimY: 3 },
  iw6_r4_c0: { sheet: 'iw6', x: 36, y: 615, w: 95, h: 135, anchorOffsetX: 49, footTrimY: 0 },
  iw6_r4_c1: { sheet: 'iw6', x: 206, y: 615, w: 95, h: 135, anchorOffsetX: 49, footTrimY: 0 },
  iw6_r4_c2: { sheet: 'iw6', x: 374, y: 614, w: 96, h: 138, anchorOffsetX: 49, footTrimY: 3 },
  iw6_r4_c3: { sheet: 'iw6', x: 541, y: 614, w: 96, h: 136, anchorOffsetX: 47, footTrimY: 3 },
  iw6_r4_c4: { sheet: 'iw6', x: 714, y: 626, w: 84, h: 124, anchorOffsetX: 41, footTrimY: 0 },
  iw6_r4_c5: { sheet: 'iw6', x: 883, y: 628, w: 84, h: 122, anchorOffsetX: 41, footTrimY: 0 },
  iw6_r4_c6: { sheet: 'iw6', x: 1051, y: 630, w: 83, h: 120, anchorOffsetX: 41, footTrimY: 0 },
  iw6_r4_c7: { sheet: 'iw6', x: 1218, y: 632, w: 84, h: 119, anchorOffsetX: 41, footTrimY: 0 },
  iw7_r0_c0: { sheet: 'iw7', x: 30, y: 22, w: 128, h: 112, anchorOffsetX: 63, footTrimY: 0 },
  iw7_r0_c1: { sheet: 'iw7', x: 216, y: 22, w: 128, h: 130, anchorOffsetX: 62, footTrimY: 0 },
  iw7_r0_c2: { sheet: 'iw7', x: 404, y: 22, w: 128, h: 129, anchorOffsetX: 59, footTrimY: 0 },
  iw7_r0_c3: { sheet: 'iw7', x: 590, y: 22, w: 128, h: 130, anchorOffsetX: 60, footTrimY: 0 },
  iw7_r0_c4: { sheet: 'iw7', x: 778, y: 22, w: 126, h: 130, anchorOffsetX: 59, footTrimY: 3 },
  iw7_r0_c5: { sheet: 'iw7', x: 964, y: 22, w: 126, h: 130, anchorOffsetX: 59, footTrimY: 0 },
  iw7_r0_c6: { sheet: 'iw7', x: 1150, y: 22, w: 126, h: 130, anchorOffsetX: 60, footTrimY: 0 },
  iw7_r0_c7: { sheet: 'iw7', x: 1336, y: 22, w: 128, h: 130, anchorOffsetX: 61, footTrimY: 3 },
  iw7_r1_c0: { sheet: 'iw7', x: 30, y: 182, w: 126, h: 130, anchorOffsetX: 60, footTrimY: 0 },
  iw7_r1_c1: { sheet: 'iw7', x: 214, y: 182, w: 132, h: 130, anchorOffsetX: 62, footTrimY: 3 },
  iw7_r1_c2: { sheet: 'iw7', x: 406, y: 182, w: 126, h: 130, anchorOffsetX: 57, footTrimY: 4 },
  iw7_r1_c3: { sheet: 'iw7', x: 592, y: 182, w: 126, h: 130, anchorOffsetX: 57, footTrimY: 3 },
  iw7_r1_c4: { sheet: 'iw7', x: 780, y: 182, w: 122, h: 130, anchorOffsetX: 55, footTrimY: 0 },
  iw7_r1_c5: { sheet: 'iw7', x: 966, y: 181, w: 112, h: 131, anchorOffsetX: 56, footTrimY: 0 },
  iw7_r1_c6: { sheet: 'iw7', x: 1154, y: 181, w: 114, h: 131, anchorOffsetX: 55, footTrimY: 0 },
  iw7_r1_c7: { sheet: 'iw7', x: 1346, y: 181, w: 110, h: 131, anchorOffsetX: 50, footTrimY: 0 },
  iw7_r2_c0: { sheet: 'iw7', x: 38, y: 341, w: 110, h: 131, anchorOffsetX: 51, footTrimY: 0 },
  iw7_r2_c1: { sheet: 'iw7', x: 224, y: 341, w: 115, h: 131, anchorOffsetX: 52, footTrimY: 0 },
  iw7_r2_c2: { sheet: 'iw7', x: 412, y: 341, w: 114, h: 131, anchorOffsetX: 51, footTrimY: 0 },
  iw7_r2_c3: { sheet: 'iw7', x: 590, y: 341, w: 121, h: 132, anchorOffsetX: 59, footTrimY: 3 },
  iw7_r2_c4: { sheet: 'iw7', x: 772, y: 341, w: 128, h: 131, anchorOffsetX: 64, footTrimY: 0 },
  iw7_r2_c5: { sheet: 'iw7', x: 960, y: 341, w: 130, h: 131, anchorOffsetX: 64, footTrimY: 0 },
  iw7_r2_c6: { sheet: 'iw7', x: 1148, y: 341, w: 128, h: 131, anchorOffsetX: 63, footTrimY: 0 },
  iw7_r2_c7: { sheet: 'iw7', x: 1334, y: 341, w: 134, h: 131, anchorOffsetX: 63, footTrimY: 0 },
  iw7_r3_c0: { sheet: 'iw7', x: 28, y: 502, w: 132, h: 132, anchorOffsetX: 62, footTrimY: 3 },
  iw7_r3_c1: { sheet: 'iw7', x: 216, y: 502, w: 122, h: 132, anchorOffsetX: 60, footTrimY: 3 },
  iw7_r3_c2: { sheet: 'iw7', x: 420, y: 502, w: 82, h: 132, anchorOffsetX: 43, footTrimY: 3 },
  iw7_r3_c3: { sheet: 'iw7', x: 607, y: 502, w: 81, h: 132, anchorOffsetX: 42, footTrimY: 3 },
  iw7_r3_c4: { sheet: 'iw7', x: 794, y: 502, w: 82, h: 132, anchorOffsetX: 42, footTrimY: 3 },
  iw7_r3_c5: { sheet: 'iw7', x: 980, y: 502, w: 82, h: 132, anchorOffsetX: 43, footTrimY: 3 },
  iw7_r3_c6: { sheet: 'iw7', x: 1168, y: 502, w: 82, h: 132, anchorOffsetX: 42, footTrimY: 3 },
  iw7_r3_c7: { sheet: 'iw7', x: 1354, y: 502, w: 82, h: 132, anchorOffsetX: 42, footTrimY: 3 },
  iw8_r0_c0: { sheet: 'iw8', x: 42, y: 13, w: 102, h: 141, anchorOffsetX: 47, footTrimY: 4 },
  iw8_r0_c1: { sheet: 'iw8', x: 220, y: 12, w: 120, h: 144, anchorOffsetX: 56, footTrimY: 7 },
  iw8_r0_c2: { sheet: 'iw8', x: 404, y: 13, w: 126, h: 143, anchorOffsetX: 59, footTrimY: 7 },
  iw8_r0_c3: { sheet: 'iw8', x: 588, y: 12, w: 130, h: 144, anchorOffsetX: 62, footTrimY: 7 },
  iw8_r0_c4: { sheet: 'iw8', x: 770, y: 13, w: 140, h: 143, anchorOffsetX: 66, footTrimY: 7 },
  iw8_r0_c5: { sheet: 'iw8', x: 958, y: 13, w: 136, h: 143, anchorOffsetX: 66, footTrimY: 7 },
  iw8_r0_c6: { sheet: 'iw8', x: 1144, y: 13, w: 138, h: 143, anchorOffsetX: 67, footTrimY: 7 },
  iw8_r0_c7: { sheet: 'iw8', x: 1332, y: 13, w: 136, h: 143, anchorOffsetX: 66, footTrimY: 7 },
  iw8_r1_c0: { sheet: 'iw8', x: 24, y: 174, w: 138, h: 142, anchorOffsetX: 67, footTrimY: 5 },
  iw8_r1_c1: { sheet: 'iw8', x: 210, y: 174, w: 138, h: 142, anchorOffsetX: 69, footTrimY: 5 },
  iw8_r1_c2: { sheet: 'iw8', x: 396, y: 182, w: 140, h: 134, anchorOffsetX: 70, footTrimY: 5 },
  iw8_r1_c3: { sheet: 'iw8', x: 582, y: 178, w: 142, h: 138, anchorOffsetX: 71, footTrimY: 5 },
  iw8_r1_c4: { sheet: 'iw8', x: 766, y: 176, w: 146, h: 140, anchorOffsetX: 73, footTrimY: 5 },
  iw8_r1_c5: { sheet: 'iw8', x: 952, y: 174, w: 148, h: 142, anchorOffsetX: 74, footTrimY: 5 },
  iw8_r1_c6: { sheet: 'iw8', x: 1140, y: 174, w: 148, h: 142, anchorOffsetX: 73, footTrimY: 5 },
  iw8_r1_c7: { sheet: 'iw8', x: 1326, y: 174, w: 148, h: 142, anchorOffsetX: 74, footTrimY: 5 },
  iw8_r2_c0: { sheet: 'iw8', x: 20, y: 334, w: 146, h: 142, anchorOffsetX: 73, footTrimY: 5 },
  iw8_r2_c1: { sheet: 'iw8', x: 206, y: 334, w: 148, h: 142, anchorOffsetX: 73, footTrimY: 5 },
  iw8_r2_c2: { sheet: 'iw8', x: 392, y: 334, w: 148, h: 142, anchorOffsetX: 74, footTrimY: 5 },
  iw8_r2_c3: { sheet: 'iw8', x: 580, y: 334, w: 148, h: 142, anchorOffsetX: 71, footTrimY: 5 },
  iw8_r2_c4: { sheet: 'iw8', x: 766, y: 335, w: 147, h: 140, anchorOffsetX: 70, footTrimY: 5 },
  iw8_r2_c5: { sheet: 'iw8', x: 954, y: 336, w: 144, h: 139, anchorOffsetX: 69, footTrimY: 5 },
  iw8_r2_c6: { sheet: 'iw8', x: 1142, y: 334, w: 142, h: 138, anchorOffsetX: 69, footTrimY: 5 },
  iw8_r2_c7: { sheet: 'iw8', x: 1330, y: 334, w: 140, h: 138, anchorOffsetX: 67, footTrimY: 5 },
  iw8_r3_c0: { sheet: 'iw8', x: 24, y: 494, w: 138, h: 139, anchorOffsetX: 66, footTrimY: 0 },
  iw8_r3_c1: { sheet: 'iw8', x: 214, y: 495, w: 131, h: 139, anchorOffsetX: 62, footTrimY: 3 },
  iw8_r3_c2: { sheet: 'iw8', x: 404, y: 495, w: 124, h: 138, anchorOffsetX: 58, footTrimY: 0 },
  iw8_r3_c3: { sheet: 'iw8', x: 601, y: 494, w: 111, h: 140, anchorOffsetX: 48, footTrimY: 3 },
  iw8_r3_c4: { sheet: 'iw8', x: 794, y: 495, w: 99, h: 139, anchorOffsetX: 41, footTrimY: 3 },
  iw8_r3_c5: { sheet: 'iw8', x: 980, y: 495, w: 80, h: 139, anchorOffsetX: 42, footTrimY: 3 },
  iw8_r3_c6: { sheet: 'iw8', x: 1168, y: 495, w: 82, h: 139, anchorOffsetX: 42, footTrimY: 3 },
  iw8_r3_c7: { sheet: 'iw8', x: 1354, y: 494, w: 82, h: 140, anchorOffsetX: 42, footTrimY: 3 },
  iw9_r0_c0: { sheet: 'iw9', x: 46, y: 11, w: 93, h: 145, anchorOffsetX: 43, footTrimY: 0 },
  iw9_r0_c1: { sheet: 'iw9', x: 232, y: 12, w: 84, h: 144, anchorOffsetX: 42, footTrimY: 0 },
  iw9_r0_c2: { sheet: 'iw9', x: 418, y: 12, w: 94, h: 144, anchorOffsetX: 43, footTrimY: 0 },
  iw9_r0_c3: { sheet: 'iw9', x: 602, y: 12, w: 108, h: 144, anchorOffsetX: 48, footTrimY: 0 },
  iw9_r0_c4: { sheet: 'iw9', x: 784, y: 11, w: 126, h: 145, anchorOffsetX: 53, footTrimY: 0 },
  iw9_r0_c5: { sheet: 'iw9', x: 956, y: 11, w: 156, h: 145, anchorOffsetX: 61, footTrimY: 0 },
  iw9_r0_c6: { sheet: 'iw9', x: 1146, y: 12, w: 158, h: 144, anchorOffsetX: 63, footTrimY: 0 },
  iw9_r0_c7: { sheet: 'iw9', x: 1352, y: 10, w: 94, h: 146, anchorOffsetX: 44, footTrimY: 0 },
  iw9_r1_c0: { sheet: 'iw9', x: 46, y: 171, w: 92, h: 145, anchorOffsetX: 44, footTrimY: 0 },
  iw9_r1_c1: { sheet: 'iw9', x: 233, y: 171, w: 91, h: 145, anchorOffsetX: 44, footTrimY: 3 },
  iw9_r1_c2: { sheet: 'iw9', x: 418, y: 172, w: 96, h: 143, anchorOffsetX: 45, footTrimY: 3 },
  iw9_r1_c3: { sheet: 'iw9', x: 604, y: 172, w: 110, h: 144, anchorOffsetX: 48, footTrimY: 3 },
  iw9_r1_c4: { sheet: 'iw9', x: 784, y: 171, w: 130, h: 144, anchorOffsetX: 56, footTrimY: 3 },
  iw9_r1_c5: { sheet: 'iw9', x: 962, y: 172, w: 152, h: 143, anchorOffsetX: 61, footTrimY: 0 },
  iw9_r1_c6: { sheet: 'iw9', x: 1147, y: 171, w: 154, h: 144, anchorOffsetX: 64, footTrimY: 3 },
  iw9_r1_c7: { sheet: 'iw9', x: 1354, y: 172, w: 92, h: 144, anchorOffsetX: 44, footTrimY: 0 },
  iw9_r2_c0: { sheet: 'iw9', x: 43, y: 331, w: 97, h: 145, anchorOffsetX: 45, footTrimY: 3 },
  iw9_r2_c1: { sheet: 'iw9', x: 226, y: 330, w: 110, h: 145, anchorOffsetX: 50, footTrimY: 3 },
  iw9_r2_c2: { sheet: 'iw9', x: 398, y: 334, w: 136, h: 140, anchorOffsetX: 64, footTrimY: 5 },
  iw9_r2_c3: { sheet: 'iw9', x: 576, y: 338, w: 154, h: 138, anchorOffsetX: 74, footTrimY: 5 },
  iw9_r2_c4: { sheet: 'iw9', x: 760, y: 350, w: 158, h: 126, anchorOffsetX: 78, footTrimY: 5 },
  iw9_r2_c5: { sheet: 'iw9', x: 940, y: 328, w: 172, h: 150, anchorOffsetX: 86, footTrimY: 5 },
  iw9_r2_c6: { sheet: 'iw9', x: 1126, y: 340, w: 175, h: 134, anchorOffsetX: 84, footTrimY: 5 },
  iw9_r2_c7: { sheet: 'iw9', x: 1353, y: 332, w: 93, h: 144, anchorOffsetX: 44, footTrimY: 0 },
  iw9_r3_c0: { sheet: 'iw9', x: 46, y: 491, w: 94, h: 145, anchorOffsetX: 44, footTrimY: 3 },
  iw9_r3_c1: { sheet: 'iw9', x: 226, y: 491, w: 100, h: 145, anchorOffsetX: 49, footTrimY: 3 },
  iw9_r3_c2: { sheet: 'iw9', x: 412, y: 491, w: 102, h: 145, anchorOffsetX: 50, footTrimY: 4 },
  iw9_r3_c3: { sheet: 'iw9', x: 599, y: 491, w: 101, h: 145, anchorOffsetX: 50, footTrimY: 3 },
  iw9_r3_c4: { sheet: 'iw9', x: 791, y: 491, w: 95, h: 145, anchorOffsetX: 45, footTrimY: 3 },
  iw9_r3_c5: { sheet: 'iw9', x: 978, y: 491, w: 95, h: 145, anchorOffsetX: 45, footTrimY: 0 },
  iw9_r3_c6: { sheet: 'iw9', x: 1164, y: 491, w: 94, h: 145, anchorOffsetX: 45, footTrimY: 0 },
  iw9_r3_c7: { sheet: 'iw9', x: 1354, y: 491, w: 92, h: 145, anchorOffsetX: 43, footTrimY: 0 },
} satisfies Record<string, InvisibleWomanSpriteSpec>;

export const INVISIBLE_WOMAN_SPRITE_RECTS: Record<InvisibleWomanSpriteKey, InvisibleWomanSpriteSpec> = {
  ...RAW_CELLS,
  front: RAW_CELLS.iw6_r0_c0,
  back: RAW_CELLS.iw6_r0_c1,
  side: RAW_CELLS.iw6_r0_c2,
  threeQuarter: RAW_CELLS.iw6_r0_c3,
};

export const INVISIBLE_WOMAN_SPRITE_WORLD_SCALE = 0.83;

export const INVISIBLE_WOMAN_ANIMATION_FRAME_COUNTS: Record<InvisibleWomanAnimationKey, number> = {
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
  psionicDart: 20,
  forceDisk: 24,
  forceDome: 24,
  shockwavePush: 24,
  psionicVortex: 28,
  teleport: 150,
  victory: 24,
};

export interface InvisibleWomanAnimationFrame {
  canvas: HTMLCanvasElement;
  anchorX: number;
  footY: number;
}

interface BakedInvisibleWomanSequence {
  frames: HTMLCanvasElement[];
  canvasWidth: number;
  canvasHeight: number;
  anchorX: number;
  footY: number;
}

const ALL_SPRITE_KEYS = Object.keys(INVISIBLE_WOMAN_SPRITE_RECTS) as InvisibleWomanSpriteKey[];

const IDLE_SEQUENCE: InvisibleWomanSpriteKey[] = [
  'iw2_r0_c0',
  'iw2_r0_c1',
  'iw2_r0_c2',
  'iw2_r0_c3',
  'iw2_r0_c4',
  'iw2_r0_c5',
  'iw2_r0_c6',
  'iw2_r0_c7',
  'iw3_r2_c0',
  'iw3_r2_c1',
  'iw3_r2_c2',
  'iw3_r2_c3',
  'iw3_r2_c4',
  'iw3_r2_c5',
  'iw3_r2_c6',
  'iw3_r2_c7',
];

const WALK_SEQUENCE: InvisibleWomanSpriteKey[] = [
  'iw6_r1_c0',
  'iw6_r1_c1',
  'iw6_r1_c2',
  'iw6_r1_c3',
  'iw6_r1_c4',
  'iw6_r1_c5',
  'iw6_r1_c6',
  'iw6_r1_c7',
  'iw3_r1_c0',
  'iw3_r1_c1',
  'iw3_r1_c2',
  'iw3_r1_c3',
  'iw3_r1_c4',
  'iw3_r1_c5',
  'iw3_r1_c6',
  'iw3_r1_c7',
];

const RUN_SEQUENCE: InvisibleWomanSpriteKey[] = [
  'iw6_r3_c0',
  'iw6_r3_c1',
  'iw6_r3_c2',
  'iw6_r3_c3',
  'iw6_r3_c4',
  'iw6_r3_c5',
  'iw6_r3_c6',
  'iw6_r3_c7',
  'iw4_r1_c0',
  'iw4_r1_c1',
  'iw4_r1_c2',
  'iw4_r1_c3',
  'iw4_r1_c4',
  'iw4_r1_c5',
  'iw4_r1_c6',
  'iw4_r1_c7',
];

const DASH_SEQUENCE: InvisibleWomanSpriteKey[] = [
  'iw4_r2_c0',
  'iw4_r2_c1',
  'iw4_r2_c2',
  'iw4_r2_c3',
  'iw4_r2_c4',
  'iw4_r2_c5',
  'iw4_r2_c6',
  'iw4_r2_c7',
];

const JUMP_SEQUENCE: InvisibleWomanSpriteKey[] = [
  'iw4_r0_c0',
  'iw4_r0_c1',
  'iw4_r0_c2',
  'iw4_r0_c3',
];

const FALL_SEQUENCE: InvisibleWomanSpriteKey[] = [
  'iw4_r0_c4',
  'iw4_r0_c5',
];

const LAND_SEQUENCE: InvisibleWomanSpriteKey[] = [
  'iw4_r0_c6',
  'iw4_r0_c7',
  'iw3_r2_c0',
];

const CROUCH_SEQUENCE: InvisibleWomanSpriteKey[] = [
  'iw6_r4_c4',
  'iw6_r4_c5',
  'iw6_r4_c6',
  'iw6_r4_c7',
];

const BLOCK_SEQUENCE: InvisibleWomanSpriteKey[] = [
  'iw5_r2_c0',
  'iw5_r2_c1',
];

const HURT_SEQUENCE: InvisibleWomanSpriteKey[] = [
  'iw5_r2_c4',
  'iw5_r2_c5',
  'iw5_r2_c6',
  'iw5_r2_c7',
];

const DEFEATED_SEQUENCE: InvisibleWomanSpriteKey[] = [
  'iw5_r2_c6',
  'iw5_r2_c7',
  'iw5_r3_c0',
  'iw5_r3_c1',
  'iw5_r3_c2',
  'iw5_r3_c5',
];

const VICTORY_SEQUENCE: InvisibleWomanSpriteKey[] = [
  'iw6_r0_c7',
  'iw5_r3_c6',
  'iw5_r3_c7',
];

const PSIONIC_DART_SEQUENCE: InvisibleWomanSpriteKey[] = [
  'iw9_r0_c0',
  'iw9_r0_c1',
  'iw9_r0_c2',
  'iw9_r0_c3',
  'iw9_r0_c4',
  'iw9_r0_c5',
  'iw9_r0_c6',
  'iw9_r0_c7',
  'iw4_r3_c4',
  'iw4_r3_c5',
  'iw4_r3_c6',
  'iw4_r3_c7',
];

const FORCE_DISK_SEQUENCE: InvisibleWomanSpriteKey[] = [
  'iw2_r1_c0',
  'iw2_r1_c1',
  'iw2_r1_c2',
  'iw2_r1_c3',
  'iw2_r1_c4',
  'iw2_r1_c5',
  'iw2_r1_c6',
  'iw2_r1_c7',
  'iw2_r2_c0',
  'iw2_r2_c1',
  'iw2_r2_c2',
  'iw2_r2_c3',
  'iw2_r2_c4',
  'iw2_r2_c5',
  'iw2_r2_c6',
];

const FORCE_DOME_SEQUENCE: InvisibleWomanSpriteKey[] = [
  'iw8_r0_c0',
  'iw8_r0_c1',
  'iw8_r0_c2',
  'iw8_r0_c3',
  'iw8_r0_c4',
  'iw8_r0_c5',
  'iw8_r0_c6',
  'iw8_r0_c7',
  'iw8_r1_c0',
  'iw8_r1_c1',
  'iw8_r1_c2',
  'iw8_r1_c3',
  'iw8_r1_c4',
  'iw8_r1_c5',
  'iw8_r1_c6',
  'iw8_r1_c7',
  'iw8_r2_c0',
  'iw8_r2_c1',
  'iw8_r2_c2',
  'iw8_r2_c3',
  'iw8_r2_c4',
  'iw8_r2_c5',
  'iw8_r2_c6',
  'iw8_r2_c7',
];

const SHOCKWAVE_PUSH_SEQUENCE: InvisibleWomanSpriteKey[] = [
  'iw4_r3_c3',
  'iw4_r3_c4',
  'iw4_r3_c5',
  'iw4_r3_c6',
  'iw9_r2_c0',
  'iw9_r2_c1',
  'iw9_r2_c2',
  'iw9_r2_c3',
  'iw9_r2_c4',
  'iw9_r2_c5',
  'iw9_r2_c6',
  'iw9_r2_c7',
];

const PSIONIC_VORTEX_SEQUENCE: InvisibleWomanSpriteKey[] = [
  'iw8_r0_c0',
  'iw8_r0_c2',
  'iw8_r0_c4',
  'iw8_r0_c6',
  'iw8_r1_c0',
  'iw8_r1_c2',
  'iw8_r1_c4',
  'iw8_r1_c6',
  'iw8_r2_c0',
  'iw8_r2_c2',
  'iw8_r2_c4',
  'iw8_r2_c6',
  'iw9_r2_c3',
  'iw9_r2_c4',
  'iw9_r2_c5',
  'iw9_r2_c6',
  'iw9_r2_c7',
  'iw8_r3_c2',
  'iw8_r3_c4',
  'iw8_r3_c7',
];

const ENTRY_KEYFRAMES: InvisibleWomanSpriteKey[] = [
  // Phase 1: Floating psionic orbs coalesce into a shimmering bubble silhouette (iw1 rows 0-1)
  'iw1_r0_c2',
  'iw1_r0_c3',
  'iw1_r0_c4',
  'iw1_r0_c5',
  'iw1_r0_c6',
  'iw1_r0_c7',
  'iw1_r1_c0',
  'iw1_r1_c1',
  'iw1_r1_c2',
  'iw1_r1_c3',
  'iw1_r1_c4',
  'iw1_r1_c5',
  'iw1_r1_c6',
  'iw1_r1_c7',
  // Phase 2: Stealth dashed silhouette wrapped in cyan psionic streams (iw1 rows 2-3)
  'iw1_r2_c0',
  'iw1_r2_c1',
  'iw1_r2_c2',
  'iw1_r2_c3',
  'iw1_r2_c4',
  'iw1_r2_c5',
  'iw1_r2_c6',
  'iw1_r2_c7',
  'iw1_r3_c0',
  'iw1_r3_c1',
  'iw1_r3_c2',
  'iw1_r3_c3',
  'iw1_r3_c4',
  'iw1_r3_c5',
  'iw1_r3_c6',
  'iw1_r3_c7',
  // Phase 3: Full invisibility uncloak materialization with sparkles & suit reveal (iw7 rows 0-3)
  'iw7_r0_c0',
  'iw7_r0_c1',
  'iw7_r0_c2',
  'iw7_r0_c3',
  'iw7_r0_c4',
  'iw7_r0_c5',
  'iw7_r0_c6',
  'iw7_r0_c7',
  'iw7_r1_c0',
  'iw7_r1_c1',
  'iw7_r1_c2',
  'iw7_r1_c3',
  'iw7_r1_c4',
  'iw7_r1_c5',
  'iw7_r1_c6',
  'iw7_r1_c7',
  'iw7_r2_c0',
  'iw7_r2_c1',
  'iw7_r2_c2',
  'iw7_r2_c3',
  'iw7_r2_c4',
  'iw7_r2_c5',
  'iw7_r2_c6',
  'iw7_r2_c7',
  'iw7_r3_c0',
  'iw7_r3_c1',
  'iw7_r3_c2',
  'iw7_r3_c3',
  'iw7_r3_c4',
  'iw7_r3_c5',
  'iw7_r3_c6',
  'iw7_r3_c7',
  // Phase 4: Turn toward camera & settle into combat stance (iw3 row 0)
  'iw3_r0_c0',
  'iw3_r0_c2',
  'iw3_r0_c5',
  'iw3_r0_c7',
];

export const INVISIBLE_WOMAN_ENTRY_FRAME_COUNT = 150;

const ENTRY_SEQUENCE: InvisibleWomanSpriteKey[] = Array.from(
  { length: INVISIBLE_WOMAN_ANIMATION_FRAME_COUNTS.teleport },
  (_, i) => {
    const idx = Math.min(
      ENTRY_KEYFRAMES.length - 1,
      Math.floor((i / INVISIBLE_WOMAN_ANIMATION_FRAME_COUNTS.teleport) * ENTRY_KEYFRAMES.length)
    );
    return ENTRY_KEYFRAMES[idx];
  }
);

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

export function selectInvisibleWomanAnimationKey(
  body: Pick<
    ActiveFighterBody,
    'animState' | 'vx' | 'vy' | 'attackPhase' | 'currentAbility'
  > & { blocking?: boolean },
  _state?: Pick<FighterBattleState, 'buffs'> | null
): InvisibleWomanAnimationKey {
  if (body.blocking && body.animState !== 'defeated' && body.animState !== 'victory') {
    return 'block';
  }

  switch (body.animState) {
    case 'defeated':
      return 'defeated';
    case 'victory':
      return 'victory';
    case 'hit':
    case 'knockback':
      return 'hurt';
    case 'block':
      return 'block';
    case 'crouch':
      return 'crouch';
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
    case 'lightAttack':
      return 'psionicDart';
    case 'heavyAttack':
      return 'forceDisk';
    case 'specialAttack': {
      const id = body.currentAbility?.id;
      if (id === 'sue-special2' || body.currentAbility?.type === 'area') return 'shockwavePush';
      return 'forceDome';
    }
    case 'ultimate':
      return 'psionicVortex';
    case 'idle':
    default:
      return 'idle';
  }
}

export function selectInvisibleWomanAnimationSpec(
  body: Pick<
    ActiveFighterBody,
    | 'animState'
    | 'animTimerMs'
    | 'walkDistance'
    | 'vx'
    | 'vy'
    | 'attackPhase'
    | 'attackTimerMs'
    | 'currentAbility'
  > & { blocking?: boolean },
  state?: Pick<FighterBattleState, 'buffs'> | null
): { key: InvisibleWomanAnimationKey; frameIndex: number; frameCount: number } {
  const key = selectInvisibleWomanAnimationKey(body, state);
  const frameCount = INVISIBLE_WOMAN_ANIMATION_FRAME_COUNTS[key];
  const tMs = Math.max(0, body.animTimerMs);

  if (key === 'walk' || key === 'run') {
    const cycleDist = key === 'run' ? 205 : 155;
    const dist = Math.abs(body.walkDistance);
    const phase = dist > 0 ? (dist % cycleDist) / cycleDist : (tMs % 620) / 620;
    return {
      key,
      frameIndex: Math.floor(phase * frameCount) % frameCount,
      frameCount,
    };
  }

  if (
    body.currentAbility &&
    (key === 'psionicDart' ||
      key === 'forceDisk' ||
      key === 'forceDome' ||
      key === 'shockwavePush' ||
      key === 'psionicVortex')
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

  if (key === 'block') {
    if (state && state.buffs.shieldMs > 0) {
      return {
        key: 'forceDome',
        frameIndex: 8 + (Math.floor(tMs / 44) % 10),
        frameCount: INVISIBLE_WOMAN_ANIMATION_FRAME_COUNTS.forceDome,
      };
    }
    return {
      key,
      frameIndex: Math.min(frameCount - 1, Math.floor(tMs / 28)),
      frameCount,
    };
  }

  if (key === 'idle' || key === 'fall') {
    const cycleMs = key === 'fall' ? 480 : 1280;
    const phase = (tMs % cycleMs) / cycleMs;
    return {
      key,
      frameIndex: Math.floor(phase * frameCount) % frameCount,
      frameCount,
    };
  }

  if (key === 'victory') {
    const raw = Math.floor(tMs / 42);
    return {
      key,
      frameIndex: raw < 10 ? raw : 10 + ((raw - 10) % (frameCount - 10)),
      frameCount,
    };
  }

  const oneshotMs =
    key === 'dash'
      ? 260
      : key === 'jump'
      ? 340
      : key === 'land'
      ? 200
      : key === 'hurt'
      ? 240
      : key === 'defeated'
      ? 520
      : 300;
  const p = Math.max(0, Math.min(0.999, tMs / oneshotMs));
  return {
    key,
    frameIndex: Math.min(frameCount - 1, Math.floor(p * frameCount)),
    frameCount,
  };
}

const PRIORITY_BAKE_ORDER: InvisibleWomanAnimationKey[] = [
  'idle',
  'walk',
  'run',
  'psionicDart',
  'forceDisk',
  'forceDome',
  'shockwavePush',
  'psionicVortex',
  'jump',
  'fall',
  'land',
  'crouch',
  'block',
  'hurt',
  'dash',
  'defeated',
  'victory',
];

class InvisibleWomanSpriteSheetCache {
  private images: Partial<Record<InvisibleWomanSheetId, HTMLImageElement>> = {};
  private loadedSheets = new Set<InvisibleWomanSheetId>();
  private loadingSheets = new Set<InvisibleWomanSheetId>();
  private loadingStarted = false;
  private ready = false;
  private bakeQueue: InvisibleWomanAnimationKey[] = [];
  private bakeScheduled = false;
  private rawSprites = new Map<InvisibleWomanSpriteKey, HTMLCanvasElement>();
  private animations = new Map<InvisibleWomanAnimationKey, BakedInvisibleWomanSequence>();
  private teleportFrames: (HTMLCanvasElement | null)[] = new Array(
    INVISIBLE_WOMAN_ANIMATION_FRAME_COUNTS.teleport
  ).fill(null);

  private loadSheet(sid: InvisibleWomanSheetId, onReady?: () => void): void {
    if (this.loadedSheets.has(sid)) {
      onReady?.();
      return;
    }
    if (this.loadingSheets.has(sid) || typeof Image === 'undefined') return;
    this.loadingSheets.add(sid);

    const img = new Image();
    img.decoding = 'async';
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      this.loadingSheets.delete(sid);
      this.images[sid] = img;
      this.loadedSheets.add(sid);
      onReady?.();
      if (
        this.loadingStarted &&
        !this.ready &&
        this.loadedSheets.size === Object.keys(INVISIBLE_WOMAN_SHEET_URLS).length
      ) {
        this.prepareAllSprites();
      }
    };
    img.onerror = () => {
      this.loadingSheets.delete(sid);
      this.loadingStarted = false;
    };
    img.src = INVISIBLE_WOMAN_SHEET_URLS[sid];
  }

  ensurePortraitLoaded(): void {
    if (this.rawSprites.has('front') || typeof Image === 'undefined' || typeof document === 'undefined') {
      return;
    }
    const portraitSheet = INVISIBLE_WOMAN_SPRITE_RECTS.front.sheet;
    this.loadSheet(portraitSheet, () => {
      this.ensureRawSprite('front');
    });
  }

  isPortraitReady(): boolean {
    return this.ready || this.rawSprites.has('front');
  }

  getPortraitSprite(): HTMLCanvasElement | null {
    this.ensurePortraitLoaded();
    return this.ensureRawSprite('front');
  }

  ensureLoaded(): void {
    if (this.loadingStarted || this.ready || typeof Image === 'undefined') return;
    this.loadingStarted = true;

    const sheetIds = Object.keys(INVISIBLE_WOMAN_SHEET_URLS) as InvisibleWomanSheetId[];
    if (this.loadedSheets.size === sheetIds.length) {
      this.prepareAllSprites();
      return;
    }
    for (const sid of sheetIds) {
      this.loadSheet(sid);
    }
  }

  isSpritesReady(): boolean {
    return this.ready;
  }

  private ensureRawSprite(key: InvisibleWomanSpriteKey): HTMLCanvasElement | null {
    const existing = this.rawSprites.get(key);
    if (existing) return existing;
    const spec = INVISIBLE_WOMAN_SPRITE_RECTS[key];
    if (!spec) return null;
    const img = this.images[spec.sheet];
    if (!img) return null;
    const sliced = this.extractCleanSprite(img, spec);
    this.rawSprites.set(key, sliced);
    return sliced;
  }

  getRawSprite(key: InvisibleWomanSpriteKey): HTMLCanvasElement | null {
    this.ensureLoaded();
    return this.ensureRawSprite(key);
  }

  getAnimationFrame(
    key: InvisibleWomanAnimationKey,
    frameIndex: number
  ): InvisibleWomanAnimationFrame | null {
    this.ensureLoaded();
    if (!this.ready) return null;

    if (key === 'teleport') {
      const count = INVISIBLE_WOMAN_ANIMATION_FRAME_COUNTS.teleport;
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

    let seq = this.animations.get(key);
    if (!seq) {
      this.bakeAnimationSet(key, INVISIBLE_WOMAN_ANIMATION_FRAME_COUNTS[key]);
      seq = this.animations.get(key);
    }
    if (!seq || seq.frames.length === 0) return null;
    const len = seq.frames.length;
    const idx = ((frameIndex % len) + len) % len;
    return {
      canvas: seq.frames[idx],
      anchorX: seq.anchorX,
      footY: seq.footY,
    };
  }

  private prepareAllSprites(): void {
    if (typeof document === 'undefined') return;

    this.ensureRawSprite('front');

    this.ready = true;
    this.bakeAnimationSet('idle', INVISIBLE_WOMAN_ANIMATION_FRAME_COUNTS.idle);
    this.bakeQueue = PRIORITY_BAKE_ORDER.filter((k) => !this.animations.has(k));
    this.scheduleNextBakeBatch();
  }

  private scheduleNextBakeBatch(): void {
    if (this.bakeScheduled || this.bakeQueue.length === 0) return;
    this.bakeScheduled = true;
    const runBatch = () => {
      this.bakeScheduled = false;
      const nextKey = this.bakeQueue.shift();
      if (nextKey && !this.animations.has(nextKey)) {
        this.bakeAnimationSet(nextKey, INVISIBLE_WOMAN_ANIMATION_FRAME_COUNTS[nextKey]);
      }
      if (this.bakeQueue.length > 0) {
        this.scheduleNextBakeBatch();
      }
    };
    setTimeout(runBatch, 16);
  }

  private extractCleanSprite(
    img: HTMLImageElement,
    spec: InvisibleWomanSpriteSpec
  ): HTMLCanvasElement {
    const pad = 1;
    const cw = spec.w + pad * 2;
    const ch = spec.h + pad * 2;
    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return canvas;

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

    // Careful threshold keeps emerald/teal hair bow & semi-translucent iw7 aura while removing greenscreen
    const isChromaGreen = (idx: number) => {
      const p = idx * 4;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      return g >= 155 && r <= 102 && b <= 102 && g - (r > b ? r : b) >= 74;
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

    // Clear enclosed bright greenscreen inside dashed stealth outlines & between limbs/hair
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
      if ((cnt >= 5 && avgG >= 180 && avgRB <= 80) || (cnt >= 2 && avgG >= 195 && avgRB <= 72)) {
        for (let m = 0; m < cnt; m++) {
          cleared[members[m]] = 1;
        }
      }
    }

    // Un-premultiply semi-transparent green rim bleed while keeping hair bow, suit blues, & cyan domes crisp
    for (let idx = 0; idx < total; idx++) {
      const p = idx * 4;
      if (cleared[idx]) {
        data[p + 3] = 0;
        continue;
      }

      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];

      if (g > r + 24 && g > b + 36) {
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

  private bakeAnimationSet(key: InvisibleWomanAnimationKey, count: number): void {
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
    spriteKey: InvisibleWomanSpriteKey,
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
    const spec = INVISIBLE_WOMAN_SPRITE_RECTS[spriteKey];
    if (!src) return;

    const alpha = opts?.alpha ?? 1;
    if (alpha <= 0.01) return;

    const sheetScale = INVISIBLE_WOMAN_SHEET_SCALE[spec.sheet] ?? 1;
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
      ctx.translate(0, -56);
      ctx.rotate(leanRad);
      ctx.translate(0, 56);
    }
    ctx.scale(sx, sy);
    ctx.drawImage(src, -srcAnchor, -srcFoot);
    ctx.restore();
  }

  private drawSequenceBlend(
    ctx: CanvasRenderingContext2D,
    sequence: InvisibleWomanSpriteKey[],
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
    key: InvisibleWomanAnimationKey,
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
          bobY: breath * 0.9,
          scaleY: 1 + breath * 0.008,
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
        const p = norm < 0.45 ? norm / 0.45 : 1;
        this.drawSequenceBlend(ctx, BLOCK_SEQUENCE, p, false, ax, fy, {
          bobY: norm >= 0.45 ? Math.sin(((norm - 0.45) / 0.55) * Math.PI * 2) * 0.8 : 0,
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

      case 'psionicDart': {
        this.drawSequenceBlend(
          ctx,
          PSIONIC_DART_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 8,
          fy
        );
        break;
      }

      case 'forceDisk': {
        this.drawSequenceBlend(ctx, FORCE_DISK_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'forceDome': {
        this.drawSequenceBlend(ctx, FORCE_DOME_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'shockwavePush': {
        this.drawSequenceBlend(ctx, SHOCKWAVE_PUSH_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'psionicVortex': {
        this.drawSequenceBlend(ctx, PSIONIC_VORTEX_SEQUENCE, norm, false, ax, fy);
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
          this.drawSequenceBlend(ctx, VICTORY_SEQUENCE, p, false, ax, fy);
        } else {
          const loopP = ((idx - 10) / (count - 10)) * Math.PI * 2;
          const pulse = Math.sin(loopP);
          this.drawRawPose(ctx, 'iw5_r3_c7', ax, fy, {
            bobY: pulse * 1.2,
            scaleY: 1 + pulse * 0.009,
          });
        }
        break;
      }
    }
  }
}

export const invisibleWomanSpriteSheet = new InvisibleWomanSpriteSheetCache();
