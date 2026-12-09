import { ActiveFighterBody, FighterBattleState } from './types';

export type CyclopsSheetId = 'c1' | 'c2' | 'c3' | 'c4' | 'c5' | 'c6' | 'c7' | 'c8' | 'c9';

export const CYCLOPS_SHEET_URLS: Record<CyclopsSheetId, string> = {
  c1: '/assets/aistudio/Gemini_Generated_Image_nmp9vmnmp9vmnmp9_4c8f2e16.jpeg',
  c2: '/assets/aistudio/Gemini_Generated_Image_awoyg5awoyg5awoy_780ba2f7.jpeg',
  c3: '/assets/aistudio/Gemini_Generated_Image_p68d0ep68d0ep68d_0018bd3f.jpeg',
  c4: '/assets/aistudio/Gemini_Generated_Image_oca9m0oca9m0oca9_277cae4e.jpeg',
  c5: '/assets/aistudio/Gemini_Generated_Image_7scupp7scupp7scu_12085b84.jpeg',
  c6: '/assets/aistudio/Gemini_Generated_Image_88q3fe88q3fe88q3_cb5fb71b.jpeg',
  c7: '/assets/aistudio/Gemini_Generated_Image_5e9ni15e9ni15e9n_60e5a53d.jpeg',
  c8: '/assets/aistudio/Gemini_Generated_Image_4svrok4svrok4svr_b59064ae.jpeg',
  c9: '/assets/aistudio/Gemini_Generated_Image_95ku3895ku3895ku_57d43861.jpeg',
};

export const CYCLOPS_SHEET_URL = CYCLOPS_SHEET_URLS.c1;

export const CYCLOPS_SHEET_DIMENSIONS: Record<CyclopsSheetId, { width: number; height: number }> = {
  c1: { width: 1344, height: 756 },
  c2: { width: 1344, height: 756 },
  c3: { width: 1493, height: 640 },
  c4: { width: 1493, height: 640 },
  c5: { width: 1344, height: 756 },
  c6: { width: 1344, height: 756 },
  c7: { width: 1344, height: 756 },
  c8: { width: 1344, height: 756 },
  c9: { width: 1493, height: 640 },
};

const CYCLOPS_SHEET_SCALE: Record<CyclopsSheetId, number> = {
  c1: 1.0,
  c2: 1.039,
  c3: 0.670,
  c4: 0.735,
  c5: 0.950,
  c6: 0.930,
  c7: 0.930,
  c8: 0.855,
  c9: 0.741,
};

export type CyclopsSpriteKey =
  | 'front'
  | 'back'
  | 'side'
  | 'visorReady'
  | `c1_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `c2_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `c3_r${0 | 1}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `c4_r${0 | 1 | 2}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `c5_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `c6_r0_c${2 | 3 | 4 | 5 | 6 | 7}`
  | `c6_r${1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `c7_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `c8_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `c9_r${0 | 1}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `c9_r2_c${0 | 1 | 2 | 3 | 4 | 5}`;

export type CyclopsAnimationKey =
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
  | 'opticPulse'
  | 'concussiveBeam'
  | 'tacticalKick'
  | 'megaOpticBlast'
  | 'teleport'
  | 'victory';

export interface CyclopsSpriteSpec {
  sheet: CyclopsSheetId;
  x: number;
  y: number;
  w: number;
  h: number;
  anchorOffsetX: number;
  footTrimY: number;
}

const RAW_CELLS = {
  c1_r0_c0: { sheet: 'c1', x: 49, y: 13, w: 70, h: 135, anchorOffsetX: 35, footTrimY: 1 },
  c1_r0_c1: { sheet: 'c1', x: 218, y: 14, w: 68, h: 133, anchorOffsetX: 33, footTrimY: 1 },
  c1_r0_c2: { sheet: 'c1', x: 386, y: 14, w: 62, h: 134, anchorOffsetX: 33, footTrimY: 1 },
  c1_r0_c3: { sheet: 'c1', x: 554, y: 14, w: 64, h: 134, anchorOffsetX: 32, footTrimY: 1 },
  c1_r0_c4: { sheet: 'c1', x: 718, y: 14, w: 78, h: 134, anchorOffsetX: 33, footTrimY: 1 },
  c1_r0_c5: { sheet: 'c1', x: 886, y: 14, w: 78, h: 134, anchorOffsetX: 33, footTrimY: 1 },
  c1_r0_c6: { sheet: 'c1', x: 1054, y: 14, w: 78, h: 134, anchorOffsetX: 33, footTrimY: 1 },
  c1_r0_c7: { sheet: 'c1', x: 1222, y: 14, w: 78, h: 134, anchorOffsetX: 32, footTrimY: 1 },
  c1_r1_c0: { sheet: 'c1', x: 49, y: 166, w: 72, h: 133, anchorOffsetX: 34, footTrimY: 1 },
  c1_r1_c1: { sheet: 'c1', x: 221, y: 166, w: 64, h: 133, anchorOffsetX: 29, footTrimY: 1 },
  c1_r1_c2: { sheet: 'c1', x: 383, y: 166, w: 70, h: 132, anchorOffsetX: 35, footTrimY: 1 },
  c1_r1_c3: { sheet: 'c1', x: 557, y: 166, w: 65, h: 133, anchorOffsetX: 30, footTrimY: 1 },
  c1_r1_c4: { sheet: 'c1', x: 725, y: 166, w: 63, h: 133, anchorOffsetX: 32, footTrimY: 1 },
  c1_r1_c5: { sheet: 'c1', x: 893, y: 166, w: 63, h: 132, anchorOffsetX: 28, footTrimY: 1 },
  c1_r1_c6: { sheet: 'c1', x: 1054, y: 166, w: 70, h: 132, anchorOffsetX: 35, footTrimY: 1 },
  c1_r1_c7: { sheet: 'c1', x: 1222, y: 166, w: 74, h: 133, anchorOffsetX: 36, footTrimY: 1 },
  c1_r2_c0: { sheet: 'c1', x: 52, y: 316, w: 73, h: 134, anchorOffsetX: 29, footTrimY: 1 },
  c1_r2_c1: { sheet: 'c1', x: 220, y: 316, w: 72, h: 134, anchorOffsetX: 28, footTrimY: 1 },
  c1_r2_c2: { sheet: 'c1', x: 386, y: 316, w: 75, h: 134, anchorOffsetX: 30, footTrimY: 1 },
  c1_r2_c3: { sheet: 'c1', x: 555, y: 316, w: 74, h: 134, anchorOffsetX: 29, footTrimY: 1 },
  c1_r2_c4: { sheet: 'c1', x: 724, y: 316, w: 73, h: 134, anchorOffsetX: 29, footTrimY: 1 },
  c1_r2_c5: { sheet: 'c1', x: 892, y: 316, w: 72, h: 134, anchorOffsetX: 29, footTrimY: 1 },
  c1_r2_c6: { sheet: 'c1', x: 1060, y: 316, w: 73, h: 134, anchorOffsetX: 28, footTrimY: 1 },
  c1_r2_c7: { sheet: 'c1', x: 1226, y: 316, w: 74, h: 134, anchorOffsetX: 29, footTrimY: 1 },
  c1_r3_c0: { sheet: 'c1', x: 38, y: 470, w: 94, h: 131, anchorOffsetX: 41, footTrimY: 1 },
  c1_r3_c1: { sheet: 'c1', x: 209, y: 470, w: 90, h: 130, anchorOffsetX: 37, footTrimY: 1 },
  c1_r3_c2: { sheet: 'c1', x: 376, y: 470, w: 92, h: 131, anchorOffsetX: 37, footTrimY: 1 },
  c1_r3_c3: { sheet: 'c1', x: 542, y: 470, w: 94, h: 131, anchorOffsetX: 41, footTrimY: 1 },
  c1_r3_c4: { sheet: 'c1', x: 713, y: 470, w: 89, h: 130, anchorOffsetX: 37, footTrimY: 1 },
  c1_r3_c5: { sheet: 'c1', x: 879, y: 470, w: 87, h: 128, anchorOffsetX: 39, footTrimY: 1 },
  c1_r3_c6: { sheet: 'c1', x: 1046, y: 470, w: 88, h: 130, anchorOffsetX: 41, footTrimY: 1 },
  c1_r3_c7: { sheet: 'c1', x: 1213, y: 470, w: 94, h: 131, anchorOffsetX: 41, footTrimY: 1 },
  c1_r4_c0: { sheet: 'c1', x: 28, y: 614, w: 94, h: 134, anchorOffsetX: 67, footTrimY: -4 },
  c1_r4_c1: { sheet: 'c1', x: 199, y: 615, w: 93, h: 134, anchorOffsetX: 66, footTrimY: 1 },
  c1_r4_c2: { sheet: 'c1', x: 368, y: 618, w: 89, h: 132, anchorOffsetX: 60, footTrimY: 1 },
  c1_r4_c3: { sheet: 'c1', x: 536, y: 618, w: 96, h: 132, anchorOffsetX: 61, footTrimY: 1 },
  c1_r4_c4: { sheet: 'c1', x: 718, y: 632, w: 76, h: 118, anchorOffsetX: 34, footTrimY: 1 },
  c1_r4_c5: { sheet: 'c1', x: 889, y: 634, w: 74, h: 116, anchorOffsetX: 29, footTrimY: 1 },
  c1_r4_c6: { sheet: 'c1', x: 1052, y: 642, w: 82, h: 111, anchorOffsetX: 35, footTrimY: 1 },
  c1_r4_c7: { sheet: 'c1', x: 1224, y: 634, w: 77, h: 116, anchorOffsetX: 33, footTrimY: 1 },
  c2_r0_c0: { sheet: 'c2', x: 49, y: 26, w: 79, h: 122, anchorOffsetX: 34, footTrimY: 1 },
  c2_r0_c1: { sheet: 'c2', x: 211, y: 18, w: 85, h: 130, anchorOffsetX: 37, footTrimY: 1 },
  c2_r0_c2: { sheet: 'c2', x: 372, y: 12, w: 91, h: 134, anchorOffsetX: 42, footTrimY: 1 },
  c2_r0_c3: { sheet: 'c2', x: 538, y: 7, w: 96, h: 135, anchorOffsetX: 49, footTrimY: -5 },
  c2_r0_c4: { sheet: 'c2', x: 706, y: 8, w: 95, h: 133, anchorOffsetX: 53, footTrimY: -6 },
  c2_r0_c5: { sheet: 'c2', x: 873, y: 20, w: 97, h: 128, anchorOffsetX: 61, footTrimY: 1 },
  c2_r0_c6: { sheet: 'c2', x: 1053, y: 36, w: 79, h: 112, anchorOffsetX: 35, footTrimY: 1 },
  c2_r0_c7: { sheet: 'c2', x: 1219, y: 20, w: 82, h: 128, anchorOffsetX: 35, footTrimY: 1 },
  c2_r1_c0: { sheet: 'c2', x: 50, y: 177, w: 78, h: 122, anchorOffsetX: 33, footTrimY: 1 },
  c2_r1_c1: { sheet: 'c2', x: 202, y: 170, w: 101, h: 128, anchorOffsetX: 38, footTrimY: 1 },
  c2_r1_c2: { sheet: 'c2', x: 366, y: 164, w: 106, h: 128, anchorOffsetX: 40, footTrimY: -6 },
  c2_r1_c3: { sheet: 'c2', x: 536, y: 159, w: 103, h: 127, anchorOffsetX: 41, footTrimY: -12 },
  c2_r1_c4: { sheet: 'c2', x: 703, y: 166, w: 98, h: 127, anchorOffsetX: 48, footTrimY: -5 },
  c2_r1_c5: { sheet: 'c2', x: 872, y: 173, w: 97, h: 126, anchorOffsetX: 57, footTrimY: 1 },
  c2_r1_c6: { sheet: 'c2', x: 1034, y: 185, w: 101, h: 114, anchorOffsetX: 52, footTrimY: 1 },
  c2_r1_c7: { sheet: 'c2', x: 1219, y: 171, w: 82, h: 128, anchorOffsetX: 35, footTrimY: 1 },
  c2_r2_c0: { sheet: 'c2', x: 48, y: 326, w: 80, h: 125, anchorOffsetX: 34, footTrimY: 1 },
  c2_r2_c1: { sheet: 'c2', x: 199, y: 326, w: 99, h: 125, anchorOffsetX: 40, footTrimY: 1 },
  c2_r2_c2: { sheet: 'c2', x: 378, y: 321, w: 91, h: 130, anchorOffsetX: 35, footTrimY: 1 },
  c2_r2_c3: { sheet: 'c2', x: 542, y: 310, w: 88, h: 130, anchorOffsetX: 51, footTrimY: -10 },
  c2_r2_c4: { sheet: 'c2', x: 712, y: 315, w: 86, h: 135, anchorOffsetX: 55, footTrimY: 1 },
  c2_r2_c5: { sheet: 'c2', x: 880, y: 320, w: 89, h: 131, anchorOffsetX: 54, footTrimY: 1 },
  c2_r2_c6: { sheet: 'c2', x: 1044, y: 328, w: 88, h: 123, anchorOffsetX: 52, footTrimY: 1 },
  c2_r2_c7: { sheet: 'c2', x: 1219, y: 321, w: 82, h: 130, anchorOffsetX: 34, footTrimY: 1 },
  c2_r3_c0: { sheet: 'c2', x: 45, y: 471, w: 83, h: 129, anchorOffsetX: 34, footTrimY: 1 },
  c2_r3_c1: { sheet: 'c2', x: 196, y: 472, w: 128, h: 128, anchorOffsetX: 35, footTrimY: 1 },
  c2_r3_c2: { sheet: 'c2', x: 373, y: 473, w: 112, h: 127, anchorOffsetX: 36, footTrimY: 1 },
  c2_r3_c3: { sheet: 'c2', x: 548, y: 471, w: 83, h: 129, anchorOffsetX: 34, footTrimY: 1 },
  c2_r3_c4: { sheet: 'c2', x: 710, y: 472, w: 92, h: 128, anchorOffsetX: 39, footTrimY: 1 },
  c2_r3_c5: { sheet: 'c2', x: 868, y: 471, w: 134, h: 128, anchorOffsetX: 39, footTrimY: 1 },
  c2_r3_c6: { sheet: 'c2', x: 1044, y: 472, w: 112, h: 128, anchorOffsetX: 39, footTrimY: 1 },
  c2_r3_c7: { sheet: 'c2', x: 1221, y: 471, w: 82, h: 129, anchorOffsetX: 34, footTrimY: 1 },
  c2_r4_c0: { sheet: 'c2', x: 31, y: 618, w: 89, h: 133, anchorOffsetX: 50, footTrimY: 1 },
  c2_r4_c1: { sheet: 'c2', x: 189, y: 620, w: 129, h: 130, anchorOffsetX: 58, footTrimY: 1 },
  c2_r4_c2: { sheet: 'c2', x: 364, y: 620, w: 108, h: 130, anchorOffsetX: 60, footTrimY: 1 },
  c2_r4_c3: { sheet: 'c2', x: 533, y: 619, w: 110, h: 131, anchorOffsetX: 51, footTrimY: 1 },
  c2_r4_c4: { sheet: 'c2', x: 700, y: 618, w: 96, h: 132, anchorOffsetX: 56, footTrimY: 1 },
  c2_r4_c5: { sheet: 'c2', x: 858, y: 619, w: 144, h: 131, anchorOffsetX: 52, footTrimY: 1 },
  c2_r4_c6: { sheet: 'c2', x: 1048, y: 622, w: 86, h: 128, anchorOffsetX: 37, footTrimY: 1 },
  c2_r4_c7: { sheet: 'c2', x: 1220, y: 621, w: 82, h: 129, anchorOffsetX: 34, footTrimY: 1 },
  c3_r0_c0: { sheet: 'c3', x: 39, y: 67, w: 115, h: 198, anchorOffsetX: 49, footTrimY: 1 },
  c3_r0_c1: { sheet: 'c3', x: 232, y: 67, w: 98, h: 199, anchorOffsetX: 47, footTrimY: 1 },
  c3_r0_c2: { sheet: 'c3', x: 412, y: 67, w: 100, h: 199, anchorOffsetX: 51, footTrimY: 1 },
  c3_r0_c3: { sheet: 'c3', x: 582, y: 74, w: 154, h: 191, anchorOffsetX: 52, footTrimY: 1 },
  c3_r0_c4: { sheet: 'c3', x: 764, y: 73, w: 166, h: 192, anchorOffsetX: 55, footTrimY: 1 },
  c3_r0_c5: { sheet: 'c3', x: 944, y: 73, w: 173, h: 192, anchorOffsetX: 55, footTrimY: 1 },
  c3_r0_c6: { sheet: 'c3', x: 1138, y: 71, w: 162, h: 194, anchorOffsetX: 54, footTrimY: 1 },
  c3_r0_c7: { sheet: 'c3', x: 1342, y: 66, w: 116, h: 199, anchorOffsetX: 49, footTrimY: 1 },
  c3_r1_c0: { sheet: 'c3', x: 24, y: 387, w: 130, h: 197, anchorOffsetX: 62, footTrimY: 1 },
  c3_r1_c1: { sheet: 'c3', x: 210, y: 387, w: 138, h: 197, anchorOffsetX: 61, footTrimY: 1 },
  c3_r1_c2: { sheet: 'c3', x: 394, y: 386, w: 137, h: 198, anchorOffsetX: 76, footTrimY: 1 },
  c3_r1_c3: { sheet: 'c3', x: 579, y: 393, w: 164, h: 191, anchorOffsetX: 57, footTrimY: 1 },
  c3_r1_c4: { sheet: 'c3', x: 760, y: 391, w: 170, h: 193, anchorOffsetX: 58, footTrimY: 1 },
  c3_r1_c5: { sheet: 'c3', x: 944, y: 392, w: 173, h: 192, anchorOffsetX: 57, footTrimY: 1 },
  c3_r1_c6: { sheet: 'c3', x: 1140, y: 392, w: 158, h: 192, anchorOffsetX: 57, footTrimY: 1 },
  c3_r1_c7: { sheet: 'c3', x: 1344, y: 387, w: 114, h: 198, anchorOffsetX: 48, footTrimY: 1 },
  c4_r0_c0: { sheet: 'c4', x: 44, y: 20, w: 124, h: 182, anchorOffsetX: 42, footTrimY: 1 },
  c4_r0_c1: { sheet: 'c4', x: 228, y: 20, w: 124, h: 181, anchorOffsetX: 43, footTrimY: 1 },
  c4_r0_c2: { sheet: 'c4', x: 417, y: 20, w: 103, h: 182, anchorOffsetX: 43, footTrimY: 1 },
  c4_r0_c3: { sheet: 'c4', x: 585, y: 20, w: 143, h: 181, anchorOffsetX: 44, footTrimY: 1 },
  c4_r0_c4: { sheet: 'c4', x: 761, y: 21, w: 163, h: 181, anchorOffsetX: 79, footTrimY: 1 },
  c4_r0_c5: { sheet: 'c4', x: 972, y: 14, w: 113, h: 187, anchorOffsetX: 52, footTrimY: 1 },
  c4_r0_c6: { sheet: 'c4', x: 1140, y: 20, w: 154, h: 181, anchorOffsetX: 64, footTrimY: 1 },
  c4_r0_c7: { sheet: 'c4', x: 1348, y: 20, w: 105, h: 182, anchorOffsetX: 45, footTrimY: 1 },
  c4_r1_c0: { sheet: 'c4', x: 47, y: 234, w: 100, h: 180, anchorOffsetX: 40, footTrimY: 1 },
  c4_r1_c1: { sheet: 'c4', x: 232, y: 234, w: 122, h: 180, anchorOffsetX: 41, footTrimY: 1 },
  c4_r1_c2: { sheet: 'c4', x: 418, y: 258, w: 98, h: 154, anchorOffsetX: 41, footTrimY: 1 },
  c4_r1_c3: { sheet: 'c4', x: 605, y: 258, w: 101, h: 154, anchorOffsetX: 40, footTrimY: 1 },
  c4_r1_c4: { sheet: 'c4', x: 772, y: 233, w: 128, h: 181, anchorOffsetX: 73, footTrimY: 1 },
  c4_r1_c5: { sheet: 'c4', x: 959, y: 232, w: 129, h: 182, anchorOffsetX: 68, footTrimY: 1 },
  c4_r1_c6: { sheet: 'c4', x: 1142, y: 234, w: 136, h: 180, anchorOffsetX: 77, footTrimY: 1 },
  c4_r1_c7: { sheet: 'c4', x: 1324, y: 234, w: 137, h: 180, anchorOffsetX: 80, footTrimY: 1 },
  c4_r2_c0: { sheet: 'c4', x: 13, y: 464, w: 157, h: 158, anchorOffsetX: 86, footTrimY: -6 },
  c4_r2_c1: { sheet: 'c4', x: 197, y: 493, w: 164, h: 135, anchorOffsetX: 89, footTrimY: 1 },
  c4_r2_c2: { sheet: 'c4', x: 381, y: 530, w: 175, h: 98, anchorOffsetX: 108, footTrimY: 1 },
  c4_r2_c3: { sheet: 'c4', x: 591, y: 490, w: 130, h: 141, anchorOffsetX: 55, footTrimY: 1 },
  c4_r2_c4: { sheet: 'c4', x: 790, y: 469, w: 102, h: 157, anchorOffsetX: 46, footTrimY: 1 },
  c4_r2_c5: { sheet: 'c4', x: 938, y: 544, w: 177, h: 86, anchorOffsetX: 100, footTrimY: 1 },
  c4_r2_c6: { sheet: 'c4', x: 1155, y: 445, w: 115, h: 184, anchorOffsetX: 56, footTrimY: 1 },
  c4_r2_c7: { sheet: 'c4', x: 1348, y: 445, w: 108, h: 183, anchorOffsetX: 47, footTrimY: 1 },
  c5_r0_c0: { sheet: 'c5', x: 43, y: 35, w: 80, h: 140, anchorOffsetX: 37, footTrimY: 1 },
  c5_r0_c1: { sheet: 'c5', x: 211, y: 35, w: 80, h: 140, anchorOffsetX: 37, footTrimY: 1 },
  c5_r0_c2: { sheet: 'c5', x: 378, y: 36, w: 84, h: 139, anchorOffsetX: 38, footTrimY: 1 },
  c5_r0_c3: { sheet: 'c5', x: 546, y: 36, w: 86, h: 139, anchorOffsetX: 38, footTrimY: 1 },
  c5_r0_c4: { sheet: 'c5', x: 704, y: 36, w: 102, h: 139, anchorOffsetX: 47, footTrimY: 1 },
  c5_r0_c5: { sheet: 'c5', x: 872, y: 36, w: 98, h: 139, anchorOffsetX: 47, footTrimY: 1 },
  c5_r0_c6: { sheet: 'c5', x: 1038, y: 36, w: 102, h: 139, anchorOffsetX: 50, footTrimY: 1 },
  c5_r0_c7: { sheet: 'c5', x: 1206, y: 36, w: 102, h: 139, anchorOffsetX: 50, footTrimY: 1 },
  c5_r1_c0: { sheet: 'c5', x: 30, y: 225, w: 102, h: 139, anchorOffsetX: 50, footTrimY: 1 },
  c5_r1_c1: { sheet: 'c5', x: 198, y: 226, w: 102, h: 138, anchorOffsetX: 50, footTrimY: 1 },
  c5_r1_c2: { sheet: 'c5', x: 364, y: 226, w: 106, h: 138, anchorOffsetX: 52, footTrimY: 1 },
  c5_r1_c3: { sheet: 'c5', x: 530, y: 227, w: 110, h: 137, anchorOffsetX: 54, footTrimY: 1 },
  c5_r1_c4: { sheet: 'c5', x: 698, y: 227, w: 110, h: 137, anchorOffsetX: 53, footTrimY: 1 },
  c5_r1_c5: { sheet: 'c5', x: 866, y: 228, w: 110, h: 137, anchorOffsetX: 54, footTrimY: 1 },
  c5_r1_c6: { sheet: 'c5', x: 1034, y: 229, w: 110, h: 136, anchorOffsetX: 53, footTrimY: 1 },
  c5_r1_c7: { sheet: 'c5', x: 1202, y: 229, w: 110, h: 136, anchorOffsetX: 52, footTrimY: 1 },
  c5_r2_c0: { sheet: 'c5', x: 34, y: 419, w: 131, h: 135, anchorOffsetX: 43, footTrimY: 1 },
  c5_r2_c1: { sheet: 'c5', x: 202, y: 419, w: 131, h: 135, anchorOffsetX: 42, footTrimY: 1 },
  c5_r2_c2: { sheet: 'c5', x: 370, y: 420, w: 131, h: 134, anchorOffsetX: 42, footTrimY: 1 },
  c5_r2_c3: { sheet: 'c5', x: 537, y: 420, w: 132, h: 134, anchorOffsetX: 43, footTrimY: 1 },
  c5_r2_c4: { sheet: 'c5', x: 705, y: 420, w: 132, h: 134, anchorOffsetX: 43, footTrimY: 1 },
  c5_r2_c5: { sheet: 'c5', x: 874, y: 420, w: 131, h: 134, anchorOffsetX: 42, footTrimY: 1 },
  c5_r2_c6: { sheet: 'c5', x: 1041, y: 420, w: 132, h: 134, anchorOffsetX: 43, footTrimY: 1 },
  c5_r2_c7: { sheet: 'c5', x: 1209, y: 420, w: 132, h: 134, anchorOffsetX: 43, footTrimY: 1 },
  c5_r3_c0: { sheet: 'c5', x: 32, y: 609, w: 133, h: 135, anchorOffsetX: 44, footTrimY: 1 },
  c5_r3_c1: { sheet: 'c5', x: 201, y: 609, w: 132, h: 135, anchorOffsetX: 43, footTrimY: 1 },
  c5_r3_c2: { sheet: 'c5', x: 370, y: 608, w: 131, h: 136, anchorOffsetX: 42, footTrimY: 1 },
  c5_r3_c3: { sheet: 'c5', x: 537, y: 608, w: 132, h: 136, anchorOffsetX: 43, footTrimY: 1 },
  c5_r3_c4: { sheet: 'c5', x: 690, y: 608, w: 144, h: 136, anchorOffsetX: 58, footTrimY: 1 },
  c5_r3_c5: { sheet: 'c5', x: 860, y: 608, w: 136, h: 136, anchorOffsetX: 56, footTrimY: 1 },
  c5_r3_c6: { sheet: 'c5', x: 1034, y: 608, w: 126, h: 136, anchorOffsetX: 51, footTrimY: 1 },
  c5_r3_c7: { sheet: 'c5', x: 1206, y: 608, w: 112, h: 136, anchorOffsetX: 49, footTrimY: 1 },
  c6_r0_c2: { sheet: 'c6', x: 414, y: 92, w: 12, h: 10, anchorOffsetX: 6, footTrimY: -83 },
  c6_r0_c3: { sheet: 'c6', x: 572, y: 82, w: 32, h: 30, anchorOffsetX: 16, footTrimY: -73 },
  c6_r0_c4: { sheet: 'c6', x: 730, y: 74, w: 54, h: 44, anchorOffsetX: 26, footTrimY: -67 },
  c6_r0_c5: { sheet: 'c6', x: 876, y: 84, w: 96, h: 26, anchorOffsetX: 48, footTrimY: -75 },
  c6_r0_c6: { sheet: 'c6', x: 1022, y: 80, w: 140, h: 34, anchorOffsetX: 70, footTrimY: -71 },
  c6_r0_c7: { sheet: 'c6', x: 1180, y: 80, w: 161, h: 34, anchorOffsetX: 80, footTrimY: -71 },
  c6_r1_c0: { sheet: 'c6', x: 6, y: 272, w: 156, h: 28, anchorOffsetX: 78, footTrimY: -74 },
  c6_r1_c1: { sheet: 'c6', x: 171, y: 268, w: 162, h: 36, anchorOffsetX: 81, footTrimY: -70 },
  c6_r1_c2: { sheet: 'c6', x: 339, y: 266, w: 162, h: 40, anchorOffsetX: 81, footTrimY: -68 },
  c6_r1_c3: { sheet: 'c6', x: 507, y: 264, w: 162, h: 44, anchorOffsetX: 81, footTrimY: -66 },
  c6_r1_c4: { sheet: 'c6', x: 675, y: 262, w: 162, h: 48, anchorOffsetX: 81, footTrimY: -64 },
  c6_r1_c5: { sheet: 'c6', x: 843, y: 258, w: 162, h: 54, anchorOffsetX: 81, footTrimY: -62 },
  c6_r1_c6: { sheet: 'c6', x: 1011, y: 258, w: 162, h: 56, anchorOffsetX: 81, footTrimY: -60 },
  c6_r1_c7: { sheet: 'c6', x: 1179, y: 258, w: 162, h: 56, anchorOffsetX: 81, footTrimY: -60 },
  c6_r2_c0: { sheet: 'c6', x: 3, y: 444, w: 162, h: 64, anchorOffsetX: 81, footTrimY: -55 },
  c6_r2_c1: { sheet: 'c6', x: 171, y: 446, w: 162, h: 56, anchorOffsetX: 81, footTrimY: -61 },
  c6_r2_c2: { sheet: 'c6', x: 339, y: 440, w: 162, h: 66, anchorOffsetX: 81, footTrimY: -57 },
  c6_r2_c3: { sheet: 'c6', x: 507, y: 444, w: 162, h: 58, anchorOffsetX: 81, footTrimY: -61 },
  c6_r2_c4: { sheet: 'c6', x: 675, y: 442, w: 162, h: 66, anchorOffsetX: 81, footTrimY: -55 },
  c6_r2_c5: { sheet: 'c6', x: 843, y: 446, w: 162, h: 56, anchorOffsetX: 81, footTrimY: -61 },
  c6_r2_c6: { sheet: 'c6', x: 1011, y: 440, w: 162, h: 66, anchorOffsetX: 81, footTrimY: -57 },
  c6_r2_c7: { sheet: 'c6', x: 1179, y: 442, w: 162, h: 62, anchorOffsetX: 81, footTrimY: -59 },
  c6_r3_c0: { sheet: 'c6', x: 3, y: 626, w: 162, h: 74, anchorOffsetX: 81, footTrimY: -52 },
  c6_r3_c1: { sheet: 'c6', x: 204, y: 614, w: 96, h: 96, anchorOffsetX: 48, footTrimY: -42 },
  c6_r3_c2: { sheet: 'c6', x: 374, y: 620, w: 91, h: 88, anchorOffsetX: 46, footTrimY: -44 },
  c6_r3_c3: { sheet: 'c6', x: 534, y: 614, w: 102, h: 99, anchorOffsetX: 54, footTrimY: -39 },
  c6_r3_c4: { sheet: 'c6', x: 698, y: 606, w: 114, h: 113, anchorOffsetX: 58, footTrimY: -33 },
  c6_r3_c5: { sheet: 'c6', x: 858, y: 598, w: 130, h: 130, anchorOffsetX: 66, footTrimY: -24 },
  c6_r3_c6: { sheet: 'c6', x: 1016, y: 588, w: 151, h: 152, anchorOffsetX: 76, footTrimY: -12 },
  c6_r3_c7: { sheet: 'c6', x: 1179, y: 576, w: 162, h: 176, anchorOffsetX: 81, footTrimY: 1 },
  c7_r0_c0: { sheet: 'c7', x: 3, y: 6, w: 162, h: 180, anchorOffsetX: 82, footTrimY: 1 },
  c7_r0_c1: { sheet: 'c7', x: 171, y: 16, w: 162, h: 166, anchorOffsetX: 84, footTrimY: 1 },
  c7_r0_c2: { sheet: 'c7', x: 340, y: 27, w: 152, h: 148, anchorOffsetX: 82, footTrimY: -6 },
  c7_r0_c3: { sheet: 'c7', x: 516, y: 30, w: 142, h: 148, anchorOffsetX: 70, footTrimY: 1 },
  c7_r0_c4: { sheet: 'c7', x: 688, y: 33, w: 136, h: 146, anchorOffsetX: 65, footTrimY: 1 },
  c7_r0_c5: { sheet: 'c7', x: 862, y: 42, w: 122, h: 138, anchorOffsetX: 57, footTrimY: 1 },
  c7_r0_c6: { sheet: 'c7', x: 1041, y: 56, w: 106, h: 124, anchorOffsetX: 46, footTrimY: 1 },
  c7_r0_c7: { sheet: 'c7', x: 1208, y: 58, w: 102, h: 122, anchorOffsetX: 47, footTrimY: 1 },
  c7_r1_c0: { sheet: 'c7', x: 30, y: 248, w: 106, h: 121, anchorOffsetX: 48, footTrimY: 1 },
  c7_r1_c1: { sheet: 'c7', x: 190, y: 248, w: 118, h: 122, anchorOffsetX: 57, footTrimY: 1 },
  c7_r1_c2: { sheet: 'c7', x: 358, y: 250, w: 118, h: 120, anchorOffsetX: 57, footTrimY: 1 },
  c7_r1_c3: { sheet: 'c7', x: 532, y: 255, w: 110, h: 114, anchorOffsetX: 52, footTrimY: 1 },
  c7_r1_c4: { sheet: 'c7', x: 698, y: 255, w: 110, h: 114, anchorOffsetX: 53, footTrimY: 1 },
  c7_r1_c5: { sheet: 'c7', x: 880, y: 256, w: 90, h: 114, anchorOffsetX: 38, footTrimY: 1 },
  c7_r1_c6: { sheet: 'c7', x: 1052, y: 256, w: 81, h: 114, anchorOffsetX: 31, footTrimY: 1 },
  c7_r1_c7: { sheet: 'c7', x: 1224, y: 254, w: 77, h: 115, anchorOffsetX: 31, footTrimY: 1 },
  c7_r2_c0: { sheet: 'c7', x: 48, y: 441, w: 76, h: 117, anchorOffsetX: 31, footTrimY: 1 },
  c7_r2_c1: { sheet: 'c7', x: 216, y: 440, w: 74, h: 118, anchorOffsetX: 32, footTrimY: 1 },
  c7_r2_c2: { sheet: 'c7', x: 374, y: 435, w: 85, h: 123, anchorOffsetX: 42, footTrimY: 1 },
  c7_r2_c3: { sheet: 'c7', x: 541, y: 430, w: 87, h: 129, anchorOffsetX: 43, footTrimY: 1 },
  c7_r2_c4: { sheet: 'c7', x: 711, y: 426, w: 91, h: 133, anchorOffsetX: 41, footTrimY: 1 },
  c7_r2_c5: { sheet: 'c7', x: 882, y: 423, w: 86, h: 137, anchorOffsetX: 37, footTrimY: 1 },
  c7_r2_c6: { sheet: 'c7', x: 1052, y: 420, w: 76, h: 140, anchorOffsetX: 36, footTrimY: 1 },
  c7_r2_c7: { sheet: 'c7', x: 1222, y: 419, w: 76, h: 141, anchorOffsetX: 35, footTrimY: 1 },
  c7_r3_c0: { sheet: 'c7', x: 45, y: 608, w: 77, h: 142, anchorOffsetX: 36, footTrimY: 1 },
  c7_r3_c1: { sheet: 'c7', x: 214, y: 606, w: 88, h: 144, anchorOffsetX: 34, footTrimY: 1 },
  c7_r3_c2: { sheet: 'c7', x: 382, y: 606, w: 80, h: 144, anchorOffsetX: 33, footTrimY: 1 },
  c7_r3_c3: { sheet: 'c7', x: 551, y: 606, w: 78, h: 144, anchorOffsetX: 33, footTrimY: 1 },
  c7_r3_c4: { sheet: 'c7', x: 719, y: 607, w: 79, h: 143, anchorOffsetX: 33, footTrimY: 1 },
  c7_r3_c5: { sheet: 'c7', x: 887, y: 607, w: 78, h: 143, anchorOffsetX: 33, footTrimY: 1 },
  c7_r3_c6: { sheet: 'c7', x: 1055, y: 607, w: 67, h: 143, anchorOffsetX: 34, footTrimY: 1 },
  c7_r3_c7: { sheet: 'c7', x: 1224, y: 607, w: 68, h: 143, anchorOffsetX: 33, footTrimY: 1 },
  c8_r0_c0: { sheet: 'c8', x: 43, y: 21, w: 78, h: 156, anchorOffsetX: 39, footTrimY: 1 },
  c8_r0_c1: { sheet: 'c8', x: 212, y: 22, w: 77, h: 155, anchorOffsetX: 36, footTrimY: 1 },
  c8_r0_c2: { sheet: 'c8', x: 379, y: 22, w: 80, h: 155, anchorOffsetX: 39, footTrimY: 1 },
  c8_r0_c3: { sheet: 'c8', x: 547, y: 21, w: 85, h: 156, anchorOffsetX: 38, footTrimY: 1 },
  c8_r0_c4: { sheet: 'c8', x: 712, y: 21, w: 87, h: 155, anchorOffsetX: 38, footTrimY: 1 },
  c8_r0_c5: { sheet: 'c8', x: 879, y: 21, w: 91, h: 155, anchorOffsetX: 38, footTrimY: 1 },
  c8_r0_c6: { sheet: 'c8', x: 1049, y: 22, w: 91, h: 154, anchorOffsetX: 38, footTrimY: 1 },
  c8_r0_c7: { sheet: 'c8', x: 1215, y: 21, w: 91, h: 155, anchorOffsetX: 38, footTrimY: 1 },
  c8_r1_c0: { sheet: 'c8', x: 40, y: 211, w: 88, h: 155, anchorOffsetX: 38, footTrimY: 1 },
  c8_r1_c1: { sheet: 'c8', x: 209, y: 213, w: 89, h: 153, anchorOffsetX: 37, footTrimY: 1 },
  c8_r1_c2: { sheet: 'c8', x: 371, y: 219, w: 101, h: 147, anchorOffsetX: 38, footTrimY: 1 },
  c8_r1_c3: { sheet: 'c8', x: 537, y: 220, w: 111, h: 146, anchorOffsetX: 37, footTrimY: 1 },
  c8_r1_c4: { sheet: 'c8', x: 702, y: 222, w: 118, h: 144, anchorOffsetX: 38, footTrimY: 1 },
  c8_r1_c5: { sheet: 'c8', x: 870, y: 220, w: 122, h: 146, anchorOffsetX: 38, footTrimY: 1 },
  c8_r1_c6: { sheet: 'c8', x: 1038, y: 219, w: 135, h: 147, anchorOffsetX: 38, footTrimY: 1 },
  c8_r1_c7: { sheet: 'c8', x: 1205, y: 219, w: 136, h: 147, anchorOffsetX: 38, footTrimY: 1 },
  c8_r2_c0: { sheet: 'c8', x: 27, y: 407, w: 138, h: 147, anchorOffsetX: 39, footTrimY: 1 },
  c8_r2_c1: { sheet: 'c8', x: 196, y: 407, w: 137, h: 147, anchorOffsetX: 38, footTrimY: 1 },
  c8_r2_c2: { sheet: 'c8', x: 364, y: 407, w: 137, h: 147, anchorOffsetX: 38, footTrimY: 1 },
  c8_r2_c3: { sheet: 'c8', x: 532, y: 407, w: 137, h: 147, anchorOffsetX: 38, footTrimY: 1 },
  c8_r2_c4: { sheet: 'c8', x: 699, y: 407, w: 138, h: 147, anchorOffsetX: 38, footTrimY: 1 },
  c8_r2_c5: { sheet: 'c8', x: 868, y: 407, w: 137, h: 147, anchorOffsetX: 38, footTrimY: 1 },
  c8_r2_c6: { sheet: 'c8', x: 1036, y: 407, w: 108, h: 147, anchorOffsetX: 38, footTrimY: 1 },
  c8_r2_c7: { sheet: 'c8', x: 1204, y: 407, w: 106, h: 147, anchorOffsetX: 38, footTrimY: 1 },
  c8_r3_c0: { sheet: 'c8', x: 31, y: 594, w: 93, h: 149, anchorOffsetX: 41, footTrimY: 1 },
  c8_r3_c1: { sheet: 'c8', x: 205, y: 594, w: 91, h: 149, anchorOffsetX: 40, footTrimY: 1 },
  c8_r3_c2: { sheet: 'c8', x: 375, y: 590, w: 92, h: 154, anchorOffsetX: 41, footTrimY: 1 },
  c8_r3_c3: { sheet: 'c8', x: 546, y: 588, w: 83, h: 156, anchorOffsetX: 40, footTrimY: 1 },
  c8_r3_c4: { sheet: 'c8', x: 711, y: 589, w: 85, h: 155, anchorOffsetX: 41, footTrimY: 1 },
  c8_r3_c5: { sheet: 'c8', x: 884, y: 589, w: 82, h: 155, anchorOffsetX: 38, footTrimY: 1 },
  c8_r3_c6: { sheet: 'c8', x: 1052, y: 589, w: 78, h: 155, anchorOffsetX: 38, footTrimY: 1 },
  c8_r3_c7: { sheet: 'c8', x: 1220, y: 588, w: 78, h: 156, anchorOffsetX: 39, footTrimY: 1 },
  c9_r0_c0: { sheet: 'c9', x: 36, y: 25, w: 112, h: 174, anchorOffsetX: 53, footTrimY: 1 },
  c9_r0_c1: { sheet: 'c9', x: 225, y: 24, w: 108, h: 174, anchorOffsetX: 49, footTrimY: 1 },
  c9_r0_c2: { sheet: 'c9', x: 424, y: 22, w: 92, h: 178, anchorOffsetX: 41, footTrimY: 1 },
  c9_r0_c3: { sheet: 'c9', x: 611, y: 20, w: 83, h: 180, anchorOffsetX: 41, footTrimY: 1 },
  c9_r0_c4: { sheet: 'c9', x: 797, y: 20, w: 83, h: 180, anchorOffsetX: 40, footTrimY: 1 },
  c9_r0_c5: { sheet: 'c9', x: 984, y: 20, w: 83, h: 180, anchorOffsetX: 40, footTrimY: 1 },
  c9_r0_c6: { sheet: 'c9', x: 1171, y: 20, w: 83, h: 180, anchorOffsetX: 39, footTrimY: 1 },
  c9_r0_c7: { sheet: 'c9', x: 1358, y: 20, w: 83, h: 180, anchorOffsetX: 39, footTrimY: 1 },
  c9_r1_c0: { sheet: 'c9', x: 47, y: 234, w: 98, h: 179, anchorOffsetX: 43, footTrimY: 1 },
  c9_r1_c1: { sheet: 'c9', x: 235, y: 234, w: 98, h: 179, anchorOffsetX: 40, footTrimY: 1 },
  c9_r1_c2: { sheet: 'c9', x: 420, y: 238, w: 99, h: 175, anchorOffsetX: 41, footTrimY: 1 },
  c9_r1_c3: { sheet: 'c9', x: 608, y: 234, w: 98, h: 180, anchorOffsetX: 39, footTrimY: 1 },
  c9_r1_c4: { sheet: 'c9', x: 795, y: 235, w: 98, h: 178, anchorOffsetX: 39, footTrimY: 1 },
  c9_r1_c5: { sheet: 'c9', x: 982, y: 234, w: 98, h: 180, anchorOffsetX: 39, footTrimY: 1 },
  c9_r1_c6: { sheet: 'c9', x: 1169, y: 235, w: 97, h: 179, anchorOffsetX: 38, footTrimY: 1 },
  c9_r1_c7: { sheet: 'c9', x: 1355, y: 235, w: 99, h: 179, anchorOffsetX: 39, footTrimY: 1 },
  c9_r2_c0: { sheet: 'c9', x: 48, y: 448, w: 98, h: 179, anchorOffsetX: 39, footTrimY: 1 },
  c9_r2_c1: { sheet: 'c9', x: 235, y: 448, w: 98, h: 179, anchorOffsetX: 38, footTrimY: 1 },
  c9_r2_c2: { sheet: 'c9', x: 420, y: 448, w: 100, h: 179, anchorOffsetX: 40, footTrimY: 1 },
  c9_r2_c3: { sheet: 'c9', x: 604, y: 448, w: 102, h: 179, anchorOffsetX: 43, footTrimY: 1 },
  c9_r2_c4: { sheet: 'c9', x: 790, y: 448, w: 104, h: 179, anchorOffsetX: 43, footTrimY: 1 },
  c9_r2_c5: { sheet: 'c9', x: 977, y: 448, w: 103, h: 179, anchorOffsetX: 43, footTrimY: 1 },
} satisfies Record<string, CyclopsSpriteSpec>;

export const CYCLOPS_SPRITE_RECTS: Record<CyclopsSpriteKey, CyclopsSpriteSpec> = {
  ...RAW_CELLS,
  front: RAW_CELLS.c1_r0_c0,
  back: RAW_CELLS.c1_r0_c1,
  side: RAW_CELLS.c1_r0_c2,
  visorReady: RAW_CELLS.c3_r0_c1,
};

export const CYCLOPS_SPRITE_WORLD_SCALE = 0.90;

export const CYCLOPS_ENTRY_FRAME_COUNT = 150;

export const CYCLOPS_ANIMATION_FRAME_COUNTS: Record<CyclopsAnimationKey, number> = {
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
  opticPulse: 20,
  concussiveBeam: 24,
  tacticalKick: 22,
  megaOpticBlast: 28,
  teleport: CYCLOPS_ENTRY_FRAME_COUNT,
  victory: 24,
};

const PRIORITY_BAKE_ORDER: CyclopsAnimationKey[] = [
  'teleport',
  'idle',
  'walk',
  'run',
  'dash',
  'attackLight',
  'opticPulse',
  'concussiveBeam',
  'tacticalKick',
  'megaOpticBlast',
  'jump',
  'fall',
  'land',
  'crouch',
  'block',
  'hurt',
  'defeated',
  'victory',
];

const ENTRY_SEQUENCE: CyclopsSpriteKey[] = [
  // c6 (34 frames): Ruby optic pinpoint -> sweeping horizontal beam -> expanding starburst blast
  'c6_r0_c2', 'c6_r0_c3', 'c6_r0_c4', 'c6_r0_c5', 'c6_r0_c6', 'c6_r0_c7',
  'c6_r1_c0', 'c6_r1_c1', 'c6_r1_c2', 'c6_r1_c3', 'c6_r1_c4', 'c6_r1_c5', 'c6_r1_c6', 'c6_r1_c7',
  'c6_r2_c0', 'c6_r2_c1', 'c6_r2_c2', 'c6_r2_c3', 'c6_r2_c4', 'c6_r2_c5', 'c6_r2_c6', 'c6_r2_c7',
  'c6_r3_c0', 'c6_r3_c1', 'c6_r3_c2', 'c6_r3_c3', 'c6_r3_c4', 'c6_r3_c5', 'c6_r3_c6', 'c6_r3_c6',
  'c6_r3_c7', 'c6_r3_c7', 'c6_r3_c7', 'c6_r3_c7',
  // c7 (42 frames): Starburst parts -> shadowed silhouette kneeling -> emerges & stands -> visor check
  'c7_r0_c0', 'c7_r0_c0', 'c7_r0_c1', 'c7_r0_c2', 'c7_r0_c3', 'c7_r0_c4', 'c7_r0_c4', 'c7_r0_c5', 'c7_r0_c6', 'c7_r0_c7',
  'c7_r1_c0', 'c7_r1_c1', 'c7_r1_c2', 'c7_r1_c2', 'c7_r1_c3', 'c7_r1_c4', 'c7_r1_c4', 'c7_r1_c5', 'c7_r1_c6', 'c7_r1_c7',
  'c7_r2_c0', 'c7_r2_c1', 'c7_r2_c2', 'c7_r2_c3', 'c7_r2_c4', 'c7_r2_c4', 'c7_r2_c5', 'c7_r2_c5', 'c7_r2_c6', 'c7_r2_c7',
  'c7_r3_c0', 'c7_r3_c1', 'c7_r3_c2', 'c7_r3_c3', 'c7_r3_c4', 'c7_r3_c4', 'c7_r3_c5', 'c7_r3_c5', 'c7_r3_c6', 'c7_r3_c6', 'c7_r3_c7', 'c7_r3_c7',
  // c8 (42 frames): Touches ruby visor -> charges optic beam -> snaps calibration blast -> lowers hand
  'c8_r0_c0', 'c8_r0_c1', 'c8_r0_c2', 'c8_r0_c3', 'c8_r0_c4', 'c8_r0_c5', 'c8_r0_c6', 'c8_r0_c6', 'c8_r0_c7', 'c8_r0_c7',
  'c8_r1_c0', 'c8_r1_c1', 'c8_r1_c2', 'c8_r1_c3', 'c8_r1_c4', 'c8_r1_c5', 'c8_r1_c6', 'c8_r1_c6', 'c8_r1_c7', 'c8_r1_c7',
  'c8_r2_c0', 'c8_r2_c0', 'c8_r2_c1', 'c8_r2_c1', 'c8_r2_c2', 'c8_r2_c2', 'c8_r2_c3', 'c8_r2_c4', 'c8_r2_c5', 'c8_r2_c5', 'c8_r2_c6', 'c8_r2_c7',
  'c8_r3_c0', 'c8_r3_c1', 'c8_r3_c2', 'c8_r3_c3', 'c8_r3_c4', 'c8_r3_c5', 'c8_r3_c6', 'c8_r3_c6', 'c8_r3_c7', 'c8_r3_c7',
  // c9 (32 frames): Optic sparks fade -> crisp step forward -> settles into commanding X-Men battle stance
  'c9_r0_c0', 'c9_r0_c1', 'c9_r0_c2', 'c9_r0_c3', 'c9_r0_c4', 'c9_r0_c5', 'c9_r0_c6', 'c9_r0_c7', 'c9_r0_c7',
  'c9_r1_c0', 'c9_r1_c1', 'c9_r1_c2', 'c9_r1_c3', 'c9_r1_c4', 'c9_r1_c5', 'c9_r1_c6', 'c9_r1_c7', 'c9_r1_c7',
  'c9_r2_c0', 'c9_r2_c0', 'c9_r2_c1', 'c9_r2_c1', 'c9_r2_c2', 'c9_r2_c2', 'c9_r2_c3', 'c9_r2_c3',
  'c9_r2_c4', 'c9_r2_c4', 'c9_r2_c5', 'c9_r2_c5', 'c9_r2_c5', 'c9_r2_c5',
];

const IDLE_SEQUENCE: CyclopsSpriteKey[] = [
  'c1_r0_c4', 'c1_r0_c5', 'c1_r0_c6', 'c1_r0_c7', 'c9_r1_c4', 'c9_r1_c5', 'c9_r1_c6', 'c9_r1_c7',
  'c9_r1_c6', 'c9_r1_c5', 'c1_r0_c7', 'c1_r0_c6',
];

const WALK_SEQUENCE: CyclopsSpriteKey[] = [
  'c1_r1_c0', 'c1_r1_c1', 'c1_r1_c2', 'c1_r1_c3', 'c1_r1_c4', 'c1_r1_c5', 'c1_r1_c6', 'c1_r1_c7',
];

const RUN_SEQUENCE: CyclopsSpriteKey[] = [
  'c1_r3_c0', 'c1_r3_c1', 'c1_r3_c2', 'c1_r3_c3', 'c1_r3_c4', 'c1_r3_c5', 'c1_r3_c6', 'c1_r3_c7',
];

const DASH_SEQUENCE: CyclopsSpriteKey[] = [
  'c2_r1_c0', 'c2_r1_c1', 'c2_r1_c2', 'c2_r1_c3', 'c2_r1_c4', 'c2_r1_c5', 'c2_r1_c6',
];

const JUMP_SEQUENCE: CyclopsSpriteKey[] = [
  'c2_r0_c0', 'c2_r0_c1', 'c2_r0_c2', 'c2_r0_c3', 'c2_r0_c4',
];

const FALL_SEQUENCE: CyclopsSpriteKey[] = [
  'c1_r4_c0', 'c1_r4_c1', 'c1_r4_c2', 'c1_r4_c3',
];

const LAND_SEQUENCE: CyclopsSpriteKey[] = [
  'c2_r0_c5', 'c2_r0_c6', 'c2_r0_c7', 'c2_r2_c5', 'c2_r2_c6', 'c2_r2_c7',
];

const CROUCH_SEQUENCE: CyclopsSpriteKey[] = [
  'c1_r4_c4', 'c1_r4_c5', 'c1_r4_c6', 'c1_r4_c7',
];

const BLOCK_SEQUENCE: CyclopsSpriteKey[] = [
  'c4_r1_c0', 'c4_r1_c1', 'c4_r1_c2', 'c4_r1_c3',
];

const HURT_SEQUENCE: CyclopsSpriteKey[] = [
  'c4_r1_c4', 'c4_r1_c5', 'c4_r1_c6', 'c4_r1_c7',
];

const DEFEATED_SEQUENCE: CyclopsSpriteKey[] = [
  'c4_r1_c7', 'c4_r2_c0', 'c4_r2_c1', 'c4_r2_c2', 'c4_r2_c5',
];

const ATTACK_LIGHT_SEQUENCE: CyclopsSpriteKey[] = [
  'c2_r3_c0', 'c2_r3_c1', 'c2_r3_c2', 'c2_r3_c4', 'c2_r3_c5', 'c2_r3_c6', 'c4_r0_c1', 'c4_r0_c3',
];

const OPTIC_PULSE_SEQUENCE: CyclopsSpriteKey[] = [
  'c3_r0_c0', 'c3_r0_c1', 'c3_r0_c2', 'c3_r0_c3', 'c3_r0_c4', 'c3_r0_c5', 'c3_r0_c6', 'c3_r0_c7',
];

const CONCUSSIVE_BEAM_SEQUENCE: CyclopsSpriteKey[] = [
  'c3_r1_c0', 'c3_r1_c1', 'c3_r1_c2', 'c3_r1_c3', 'c3_r1_c4', 'c3_r1_c5', 'c3_r1_c6', 'c3_r1_c7',
];

const TACTICAL_KICK_SEQUENCE: CyclopsSpriteKey[] = [
  'c2_r4_c0', 'c2_r4_c1', 'c2_r4_c2', 'c2_r4_c4', 'c2_r4_c5', 'c2_r4_c6', 'c4_r0_c5', 'c4_r0_c6',
];

const MEGA_OPTIC_BLAST_SEQUENCE: CyclopsSpriteKey[] = [
  'c5_r0_c0', 'c5_r0_c2', 'c5_r0_c4', 'c5_r0_c6',
  'c5_r1_c0', 'c5_r1_c2', 'c5_r1_c4', 'c5_r1_c6',
  'c5_r2_c0', 'c5_r2_c2', 'c5_r2_c4', 'c5_r2_c6',
  'c5_r3_c0', 'c5_r3_c2', 'c5_r3_c4', 'c5_r3_c5', 'c5_r3_c6', 'c5_r3_c7',
];

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

export function selectCyclopsAnimationKey(
  body: Pick<ActiveFighterBody, 'animState' | 'attackPhase' | 'currentAbility' | 'vy' | 'vx'>,
  _state?: Pick<FighterBattleState, 'buffs'> | null
): CyclopsAnimationKey {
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
      return body.currentAbility?.id === 'cyc-light' || body.currentAbility?.type === 'projectile'
        ? 'opticPulse'
        : 'attackLight';
    case 'heavyAttack':
      return body.currentAbility?.id === 'cyc-heavy' || body.currentAbility?.type === 'projectile'
        ? 'concussiveBeam'
        : 'tacticalKick';
    case 'specialAttack': {
      const id = body.currentAbility?.id;
      if (id === 'cyc-special1' || body.currentAbility?.type === 'melee') return 'tacticalKick';
      if (id === 'cyc-heavy') return 'concussiveBeam';
      return 'opticPulse';
    }
    case 'ultimate':
      return 'megaOpticBlast';
    case 'idle':
    default:
      return 'idle';
  }
}

export function selectCyclopsAnimationSpec(
  body: Pick<
    ActiveFighterBody,
    'animState' | 'animTimerMs' | 'walkDistance' | 'attackPhase' | 'attackTimerMs' | 'currentAbility' | 'vy' | 'vx'
  >,
  state?: Pick<FighterBattleState, 'buffs'> | null
): { key: CyclopsAnimationKey; frameIndex: number; frameCount: number } {
  const key = selectCyclopsAnimationKey(body, state);
  const frameCount = CYCLOPS_ANIMATION_FRAME_COUNTS[key];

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
    (key === 'attackLight' ||
      key === 'opticPulse' ||
      key === 'concussiveBeam' ||
      key === 'tacticalKick' ||
      key === 'megaOpticBlast')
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
    if (body.animTimerMs < 520) {
      const p = body.animTimerMs / 520;
      return { key, frameIndex: Math.min(9, Math.floor(p * 10)), frameCount };
    }
    const loopPhase = ((body.animTimerMs - 520) % 980) / 980;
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

export interface CyclopsBakedAnimation {
  frames: HTMLCanvasElement[];
  canvasWidth: number;
  canvasHeight: number;
  anchorX: number;
  footY: number;
}

class CyclopsSpriteSheetCache {
  private loading = false;
  private spritesReady = false;
  private ready = false;
  private bakeQueue: CyclopsAnimationKey[] = [];
  private bakeScheduled = false;
  private loadingSheets = new Set<CyclopsSheetId>();
  private images = new Map<CyclopsSheetId, HTMLImageElement>();
  private rawSprites = new Map<CyclopsSpriteKey, HTMLCanvasElement>();
  private animations = new Map<CyclopsAnimationKey, CyclopsBakedAnimation>();
  private teleportFrames: (HTMLCanvasElement | null)[] = new Array(
    CYCLOPS_ANIMATION_FRAME_COUNTS.teleport
  ).fill(null);

  private loadSheet(sheetId: CyclopsSheetId, onReady?: () => void): void {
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
        this.images.size === Object.keys(CYCLOPS_SHEET_URLS).length
      ) {
        this.prepareAllSprites();
      }
    };
    img.onerror = () => {
      this.loadingSheets.delete(sheetId);
      this.loading = false;
    };
    img.src = CYCLOPS_SHEET_URLS[sheetId];
  }

  public ensurePortraitLoaded(): void {
    if (this.rawSprites.has('front') || typeof Image === 'undefined' || typeof document === 'undefined') {
      return;
    }
    const portraitSheet = CYCLOPS_SPRITE_RECTS.front.sheet;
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

    const sheetIds = Object.keys(CYCLOPS_SHEET_URLS) as CyclopsSheetId[];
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

  private ensureRawSprite(key: CyclopsSpriteKey): HTMLCanvasElement | null {
    const existing = this.rawSprites.get(key);
    if (existing) return existing;
    const spec = CYCLOPS_SPRITE_RECTS[key];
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

  public getRawSprite(key: CyclopsSpriteKey): HTMLCanvasElement | null {
    this.ensureLoaded();
    return this.ensureRawSprite(key);
  }

  public getAnimationFrame(
    key: CyclopsAnimationKey,
    frameIndex: number
  ): { canvas: HTMLCanvasElement; anchorX: number; footY: number } | null {
    this.ensureLoaded();
    if (!this.spritesReady) return null;

    if (key === 'teleport') {
      const count = CYCLOPS_ANIMATION_FRAME_COUNTS.teleport;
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
      this.bakeAnimationSet(key, CYCLOPS_ANIMATION_FRAME_COUNTS[key]);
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
    this.bakeAnimationSet('idle', CYCLOPS_ANIMATION_FRAME_COUNTS.idle);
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
        this.bakeAnimationSet(nextKey, CYCLOPS_ANIMATION_FRAME_COUNTS[nextKey]);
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
   * Keys out the #03FC12 greenscreen cleanly while preserving Cyclops's navy/slate X-Men suit,
   * ruby-quartz visor, crimson optic beams, and starburst explosions.
   */
  private sliceAndKeyGreenscreenSprite(
    img: HTMLImageElement,
    spec: CyclopsSpriteSpec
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

    // Clear enclosed greenscreen pockets between arms, legs, shock rings, and starburst rays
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

    // Un-premultiply semi-transparent green rim bleed while keeping optic glow and suit edges clean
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

  private bakeAnimationSet(key: CyclopsAnimationKey, count: number): void {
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
    spriteKey: CyclopsSpriteKey,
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
    const spec = CYCLOPS_SPRITE_RECTS[spriteKey];
    if (!src) return;

    const alpha = opts?.alpha ?? 1;
    if (alpha <= 0.01) return;

    const sheetScale = CYCLOPS_SHEET_SCALE[spec.sheet] ?? 1;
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
    sequence: CyclopsSpriteKey[],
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
    key: CyclopsAnimationKey,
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

      case 'attackLight': {
        this.drawSequenceBlend(
          ctx,
          ATTACK_LIGHT_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 8,
          fy
        );
        break;
      }

      case 'opticPulse': {
        this.drawSequenceBlend(ctx, OPTIC_PULSE_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'concussiveBeam': {
        this.drawSequenceBlend(ctx, CONCUSSIVE_BEAM_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'tacticalKick': {
        this.drawSequenceBlend(
          ctx,
          TACTICAL_KICK_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 12,
          fy
        );
        break;
      }

      case 'megaOpticBlast': {
        this.drawSequenceBlend(ctx, MEGA_OPTIC_BLAST_SEQUENCE, norm, false, ax, fy);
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
          this.drawRawPose(ctx, 'c4_r2_c7', ax, fy, { alpha: 1 - p });
          this.drawRawPose(ctx, 'c4_r2_c6', ax, fy, { alpha: p });
        } else {
          const loopP = ((idx - 10) / (count - 10)) * Math.PI * 2;
          const pulse = Math.sin(loopP);
          this.drawRawPose(ctx, 'c4_r2_c6', ax, fy, {
            bobY: pulse * 1.2,
            scaleY: 1 + pulse * 0.009,
          });
        }
        break;
      }
    }
  }
}

export const cyclopsSpriteSheet = new CyclopsSpriteSheetCache();
