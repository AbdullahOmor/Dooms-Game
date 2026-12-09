import { ActiveFighterBody, FighterBattleState } from './types';

export type MagnetoSheetId = 'm1' | 'm2' | 'm3' | 'm4' | 'm5' | 'm6' | 'm7' | 'm8' | 'm9';

export const MAGNETO_SHEET_URLS: Record<MagnetoSheetId, string> = {
  m1: '/assets/aistudio/Gemini_Generated_Image_p2led4p2led4p2le_7f3308c1.jpeg',
  m2: '/assets/aistudio/Gemini_Generated_Image_v553rsv553rsv553_07429a54.jpeg',
  m3: '/assets/aistudio/Gemini_Generated_Image_5se5775se5775se5_203d9653.jpeg',
  m4: '/assets/aistudio/Gemini_Generated_Image_210uio210uio210u_aa573b64.jpeg',
  m5: '/assets/aistudio/Gemini_Generated_Image_g7ylzjg7ylzjg7yl_aab17ab5.jpeg',
  m6: '/assets/aistudio/Gemini_Generated_Image_ahs2toahs2toahs2_1a6e7970.jpeg',
  m7: '/assets/aistudio/Gemini_Generated_Image_lnl1axlnl1axlnl1_66b7b847.jpeg',
  m8: '/assets/aistudio/Gemini_Generated_Image_jw3ed4jw3ed4jw3e_ebc9470e.jpeg',
  m9: '/assets/aistudio/Gemini_Generated_Image_non8g2non8g2non8_3d3322cf.jpeg',
};

export const MAGNETO_SHEET_URL = MAGNETO_SHEET_URLS.m5;

export const MAGNETO_SHEET_DIMENSIONS: Record<MagnetoSheetId, { width: number; height: number }> = {
  m1: { width: 1493, height: 640 },
  m2: { width: 1408, height: 704 },
  m3: { width: 1408, height: 704 },
  m4: { width: 1408, height: 704 },
  m5: { width: 1344, height: 756 },
  m6: { width: 1344, height: 756 },
  m7: { width: 1493, height: 640 },
  m8: { width: 2048, height: 512 },
  m9: { width: 1408, height: 704 },
};

const MAGNETO_SHEET_SCALE: Record<MagnetoSheetId, number> = {
  m1: 0.745,
  m2: 0.952,
  m3: 0.979,
  m4: 0.979,
  m5: 1.0,
  m6: 1.045,
  m7: 0.86,
  m8: 0.647,
  m9: 0.939,
};

export type MagnetoSpriteKey =
  | 'front'
  | 'back'
  | 'side'
  | 'threeQuarter'
  | `m1_r${0 | 1}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `m1_r2_c${0 | 1 | 2 | 3 | 4 | 5}`
  | `m2_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `m3_r0_c${2 | 3 | 4 | 5 | 6 | 7}`
  | `m3_r${1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `m4_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `m5_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `m6_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `m7_r${0 | 1 | 2}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `m8_r${0 | 1}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `m9_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`;

export type MagnetoAnimationKey =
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
  | 'ironFist'
  | 'shrapnelBolt'
  | 'steelBarrier'
  | 'magneticVortex'
  | 'metallicMaelstrom'
  | 'teleport'
  | 'victory';

export interface MagnetoSpriteSpec {
  sheet: MagnetoSheetId;
  x: number;
  y: number;
  w: number;
  h: number;
  anchorOffsetX: number;
  footTrimY: number;
}

const RAW_CELLS = {
  m1_r0_c0: { sheet: 'm1', x: 23, y: 24, w: 127, h: 181, anchorOffsetX: 62, footTrimY: 3 },
  m1_r0_c1: { sheet: 'm1', x: 211, y: 23, w: 123, h: 181, anchorOffsetX: 60, footTrimY: 3 },
  m1_r0_c2: { sheet: 'm1', x: 408, y: 19, w: 100, h: 187, anchorOffsetX: 52, footTrimY: 2 },
  m1_r0_c3: { sheet: 'm1', x: 596, y: 17, w: 101, h: 189, anchorOffsetX: 52, footTrimY: 2 },
  m1_r0_c4: { sheet: 'm1', x: 783, y: 17, w: 101, h: 189, anchorOffsetX: 52, footTrimY: 2 },
  m1_r0_c5: { sheet: 'm1', x: 968, y: 17, w: 102, h: 189, anchorOffsetX: 53, footTrimY: 2 },
  m1_r0_c6: { sheet: 'm1', x: 1154, y: 16, w: 102, h: 190, anchorOffsetX: 52, footTrimY: 2 },
  m1_r0_c7: { sheet: 'm1', x: 1341, y: 17, w: 101, h: 189, anchorOffsetX: 52, footTrimY: 2 },
  m1_r1_c0: { sheet: 'm1', x: 30, y: 230, w: 122, h: 189, anchorOffsetX: 54, footTrimY: 2 },
  m1_r1_c1: { sheet: 'm1', x: 206, y: 236, w: 139, h: 183, anchorOffsetX: 63, footTrimY: 3 },
  m1_r1_c2: { sheet: 'm1', x: 393, y: 237, w: 142, h: 183, anchorOffsetX: 64, footTrimY: 2 },
  m1_r1_c3: { sheet: 'm1', x: 579, y: 237, w: 143, h: 183, anchorOffsetX: 65, footTrimY: 2 },
  m1_r1_c4: { sheet: 'm1', x: 766, y: 237, w: 142, h: 183, anchorOffsetX: 65, footTrimY: 2 },
  m1_r1_c5: { sheet: 'm1', x: 953, y: 237, w: 142, h: 183, anchorOffsetX: 64, footTrimY: 2 },
  m1_r1_c6: { sheet: 'm1', x: 1140, y: 237, w: 141, h: 183, anchorOffsetX: 64, footTrimY: 2 },
  m1_r1_c7: { sheet: 'm1', x: 1327, y: 237, w: 141, h: 183, anchorOffsetX: 64, footTrimY: 2 },
  m1_r2_c0: { sheet: 'm1', x: 19, y: 451, w: 143, h: 182, anchorOffsetX: 65, footTrimY: 2 },
  m1_r2_c1: { sheet: 'm1', x: 206, y: 450, w: 142, h: 183, anchorOffsetX: 65, footTrimY: 2 },
  m1_r2_c2: { sheet: 'm1', x: 393, y: 450, w: 142, h: 183, anchorOffsetX: 64, footTrimY: 2 },
  m1_r2_c3: { sheet: 'm1', x: 580, y: 450, w: 142, h: 183, anchorOffsetX: 64, footTrimY: 2 },
  m1_r2_c4: { sheet: 'm1', x: 766, y: 450, w: 142, h: 183, anchorOffsetX: 65, footTrimY: 2 },
  m1_r2_c5: { sheet: 'm1', x: 953, y: 450, w: 142, h: 183, anchorOffsetX: 64, footTrimY: 2 },
  m2_r0_c0: { sheet: 'm2', x: 8, y: 18, w: 151, h: 148, anchorOffsetX: 96, footTrimY: 2 },
  m2_r0_c1: { sheet: 'm2', x: 182, y: 18, w: 148, h: 148, anchorOffsetX: 96, footTrimY: 2 },
  m2_r0_c2: { sheet: 'm2', x: 364, y: 18, w: 137, h: 148, anchorOffsetX: 90, footTrimY: 2 },
  m2_r0_c3: { sheet: 'm2', x: 541, y: 18, w: 124, h: 148, anchorOffsetX: 81, footTrimY: 2 },
  m2_r0_c4: { sheet: 'm2', x: 725, y: 18, w: 126, h: 148, anchorOffsetX: 70, footTrimY: 2 },
  m2_r0_c5: { sheet: 'm2', x: 918, y: 18, w: 103, h: 148, anchorOffsetX: 47, footTrimY: 2 },
  m2_r0_c6: { sheet: 'm2', x: 1093, y: 18, w: 90, h: 148, anchorOffsetX: 47, footTrimY: 2 },
  m2_r0_c7: { sheet: 'm2', x: 1266, y: 18, w: 92, h: 148, anchorOffsetX: 48, footTrimY: 2 },
  m2_r1_c0: { sheet: 'm2', x: 29, y: 194, w: 115, h: 148, anchorOffsetX: 51, footTrimY: 2 },
  m2_r1_c1: { sheet: 'm2', x: 199, y: 194, w: 143, h: 148, anchorOffsetX: 55, footTrimY: 2 },
  m2_r1_c2: { sheet: 'm2', x: 372, y: 194, w: 146, h: 148, anchorOffsetX: 59, footTrimY: 2 },
  m2_r1_c3: { sheet: 'm2', x: 548, y: 194, w: 145, h: 148, anchorOffsetX: 59, footTrimY: 2 },
  m2_r1_c4: { sheet: 'm2', x: 724, y: 194, w: 144, h: 148, anchorOffsetX: 59, footTrimY: 2 },
  m2_r1_c5: { sheet: 'm2', x: 900, y: 195, w: 144, h: 147, anchorOffsetX: 60, footTrimY: 2 },
  m2_r1_c6: { sheet: 'm2', x: 1076, y: 194, w: 142, h: 148, anchorOffsetX: 59, footTrimY: 2 },
  m2_r1_c7: { sheet: 'm2', x: 1253, y: 194, w: 140, h: 148, anchorOffsetX: 59, footTrimY: 2 },
  m2_r2_c0: { sheet: 'm2', x: 21, y: 370, w: 146, h: 148, anchorOffsetX: 59, footTrimY: 3 },
  m2_r2_c1: { sheet: 'm2', x: 196, y: 371, w: 149, h: 147, anchorOffsetX: 60, footTrimY: 2 },
  m2_r2_c2: { sheet: 'm2', x: 369, y: 371, w: 151, h: 147, anchorOffsetX: 60, footTrimY: 3 },
  m2_r2_c3: { sheet: 'm2', x: 542, y: 371, w: 154, h: 147, anchorOffsetX: 57, footTrimY: 3 },
  m2_r2_c4: { sheet: 'm2', x: 718, y: 371, w: 156, h: 147, anchorOffsetX: 57, footTrimY: 3 },
  m2_r2_c5: { sheet: 'm2', x: 897, y: 371, w: 154, h: 147, anchorOffsetX: 61, footTrimY: 2 },
  m2_r2_c6: { sheet: 'm2', x: 1076, y: 371, w: 148, h: 147, anchorOffsetX: 57, footTrimY: 3 },
  m2_r2_c7: { sheet: 'm2', x: 1253, y: 370, w: 140, h: 148, anchorOffsetX: 56, footTrimY: 2 },
  m2_r3_c0: { sheet: 'm2', x: 20, y: 546, w: 140, h: 148, anchorOffsetX: 57, footTrimY: 2 },
  m2_r3_c1: { sheet: 'm2', x: 201, y: 546, w: 112, h: 148, anchorOffsetX: 53, footTrimY: 2 },
  m2_r3_c2: { sheet: 'm2', x: 379, y: 546, w: 101, h: 148, anchorOffsetX: 51, footTrimY: 2 },
  m2_r3_c3: { sheet: 'm2', x: 557, y: 545, w: 103, h: 150, anchorOffsetX: 49, footTrimY: 3 },
  m2_r3_c4: { sheet: 'm2', x: 725, y: 546, w: 117, h: 149, anchorOffsetX: 57, footTrimY: 3 },
  m2_r3_c5: { sheet: 'm2', x: 900, y: 546, w: 118, h: 149, anchorOffsetX: 59, footTrimY: 3 },
  m2_r3_c6: { sheet: 'm2', x: 1074, y: 548, w: 122, h: 146, anchorOffsetX: 60, footTrimY: 2 },
  m2_r3_c7: { sheet: 'm2', x: 1251, y: 548, w: 120, h: 146, anchorOffsetX: 59, footTrimY: 2 },
  m3_r0_c2: { sheet: 'm3', x: 427, y: 135, w: 25, h: 18, anchorOffsetX: 12, footTrimY: -14 },
  m3_r0_c3: { sheet: 'm3', x: 586, y: 119, w: 60, h: 33, anchorOffsetX: 25, footTrimY: -15 },
  m3_r0_c4: { sheet: 'm3', x: 750, y: 107, w: 84, h: 47, anchorOffsetX: 39, footTrimY: -13 },
  m3_r0_c5: { sheet: 'm3', x: 920, y: 93, w: 95, h: 60, anchorOffsetX: 46, footTrimY: -14 },
  m3_r0_c6: { sheet: 'm3', x: 1087, y: 72, w: 110, h: 81, anchorOffsetX: 55, footTrimY: -14 },
  m3_r0_c7: { sheet: 'm3', x: 1258, y: 62, w: 124, h: 88, anchorOffsetX: 61, footTrimY: -17 },
  m3_r1_c0: { sheet: 'm3', x: 30, y: 232, w: 120, h: 88, anchorOffsetX: 58, footTrimY: -23 },
  m3_r1_c1: { sheet: 'm3', x: 204, y: 230, w: 122, h: 90, anchorOffsetX: 60, footTrimY: -23 },
  m3_r1_c2: { sheet: 'm3', x: 375, y: 226, w: 130, h: 93, anchorOffsetX: 69, footTrimY: -24 },
  m3_r1_c3: { sheet: 'm3', x: 552, y: 225, w: 130, h: 95, anchorOffsetX: 67, footTrimY: -23 },
  m3_r1_c4: { sheet: 'm3', x: 726, y: 225, w: 131, h: 93, anchorOffsetX: 68, footTrimY: -25 },
  m3_r1_c5: { sheet: 'm3', x: 902, y: 226, w: 131, h: 91, anchorOffsetX: 68, footTrimY: -26 },
  m3_r1_c6: { sheet: 'm3', x: 1078, y: 224, w: 132, h: 88, anchorOffsetX: 67, footTrimY: -31 },
  m3_r1_c7: { sheet: 'm3', x: 1254, y: 228, w: 132, h: 83, anchorOffsetX: 67, footTrimY: -32 },
  m3_r2_c0: { sheet: 'm3', x: 22, y: 403, w: 132, h: 83, anchorOffsetX: 67, footTrimY: -33 },
  m3_r2_c1: { sheet: 'm3', x: 198, y: 406, w: 130, h: 78, anchorOffsetX: 67, footTrimY: -35 },
  m3_r2_c2: { sheet: 'm3', x: 377, y: 410, w: 127, h: 72, anchorOffsetX: 65, footTrimY: -37 },
  m3_r2_c3: { sheet: 'm3', x: 554, y: 415, w: 124, h: 65, anchorOffsetX: 62, footTrimY: -39 },
  m3_r2_c4: { sheet: 'm3', x: 730, y: 416, w: 124, h: 62, anchorOffsetX: 63, footTrimY: -41 },
  m3_r2_c5: { sheet: 'm3', x: 906, y: 416, w: 124, h: 62, anchorOffsetX: 63, footTrimY: -41 },
  m3_r2_c6: { sheet: 'm3', x: 1082, y: 417, w: 124, h: 60, anchorOffsetX: 63, footTrimY: -42 },
  m3_r2_c7: { sheet: 'm3', x: 1258, y: 417, w: 125, h: 59, anchorOffsetX: 63, footTrimY: -43 },
  m3_r3_c0: { sheet: 'm3', x: 25, y: 580, w: 125, h: 84, anchorOffsetX: 63, footTrimY: -31 },
  m3_r3_c1: { sheet: 'm3', x: 202, y: 578, w: 124, h: 87, anchorOffsetX: 63, footTrimY: -30 },
  m3_r3_c2: { sheet: 'm3', x: 378, y: 580, w: 124, h: 86, anchorOffsetX: 63, footTrimY: -29 },
  m3_r3_c3: { sheet: 'm3', x: 554, y: 574, w: 124, h: 94, anchorOffsetX: 62, footTrimY: -27 },
  m3_r3_c4: { sheet: 'm3', x: 730, y: 576, w: 124, h: 91, anchorOffsetX: 63, footTrimY: -28 },
  m3_r3_c5: { sheet: 'm3', x: 906, y: 572, w: 124, h: 98, anchorOffsetX: 63, footTrimY: -25 },
  m3_r3_c6: { sheet: 'm3', x: 1082, y: 568, w: 124, h: 94, anchorOffsetX: 62, footTrimY: -33 },
  m3_r3_c7: { sheet: 'm3', x: 1258, y: 560, w: 124, h: 99, anchorOffsetX: 62, footTrimY: -36 },
  m4_r0_c0: { sheet: 'm4', x: 25, y: 5, w: 125, h: 106, anchorOffsetX: 64, footTrimY: -56 },
  m4_r0_c1: { sheet: 'm4', x: 201, y: 12, w: 125, h: 119, anchorOffsetX: 61, footTrimY: -36 },
  m4_r0_c2: { sheet: 'm4', x: 378, y: 11, w: 124, h: 133, anchorOffsetX: 59, footTrimY: -23 },
  m4_r0_c3: { sheet: 'm4', x: 553, y: 6, w: 125, h: 148, anchorOffsetX: 59, footTrimY: -13 },
  m4_r0_c4: { sheet: 'm4', x: 720, y: 8, w: 140, h: 160, anchorOffsetX: 67, footTrimY: 1 },
  m4_r0_c5: { sheet: 'm4', x: 905, y: 10, w: 125, h: 151, anchorOffsetX: 59, footTrimY: -6 },
  m4_r0_c6: { sheet: 'm4', x: 1082, y: 13, w: 124, h: 151, anchorOffsetX: 58, footTrimY: -3 },
  m4_r0_c7: { sheet: 'm4', x: 1258, y: 14, w: 124, h: 152, anchorOffsetX: 58, footTrimY: -1 },
  m4_r1_c0: { sheet: 'm4', x: 16, y: 186, w: 144, h: 158, anchorOffsetX: 68, footTrimY: 9 },
  m4_r1_c1: { sheet: 'm4', x: 202, y: 188, w: 124, h: 152, anchorOffsetX: 57, footTrimY: 2 },
  m4_r1_c2: { sheet: 'm4', x: 378, y: 190, w: 124, h: 152, anchorOffsetX: 58, footTrimY: 2 },
  m4_r1_c3: { sheet: 'm4', x: 553, y: 191, w: 125, h: 153, anchorOffsetX: 59, footTrimY: 2 },
  m4_r1_c4: { sheet: 'm4', x: 730, y: 192, w: 124, h: 153, anchorOffsetX: 58, footTrimY: 3 },
  m4_r1_c5: { sheet: 'm4', x: 905, y: 192, w: 125, h: 153, anchorOffsetX: 59, footTrimY: 3 },
  m4_r1_c6: { sheet: 'm4', x: 1082, y: 192, w: 124, h: 153, anchorOffsetX: 58, footTrimY: 2 },
  m4_r1_c7: { sheet: 'm4', x: 1250, y: 192, w: 140, h: 156, anchorOffsetX: 66, footTrimY: 5 },
  m4_r2_c0: { sheet: 'm4', x: 15, y: 368, w: 145, h: 153, anchorOffsetX: 69, footTrimY: 3 },
  m4_r2_c1: { sheet: 'm4', x: 196, y: 368, w: 134, h: 153, anchorOffsetX: 64, footTrimY: 3 },
  m4_r2_c2: { sheet: 'm4', x: 378, y: 367, w: 124, h: 154, anchorOffsetX: 59, footTrimY: 3 },
  m4_r2_c3: { sheet: 'm4', x: 553, y: 366, w: 125, h: 155, anchorOffsetX: 60, footTrimY: 3 },
  m4_r2_c4: { sheet: 'm4', x: 730, y: 366, w: 124, h: 155, anchorOffsetX: 59, footTrimY: 3 },
  m4_r2_c5: { sheet: 'm4', x: 905, y: 366, w: 125, h: 155, anchorOffsetX: 60, footTrimY: 3 },
  m4_r2_c6: { sheet: 'm4', x: 1082, y: 366, w: 124, h: 155, anchorOffsetX: 59, footTrimY: 3 },
  m4_r2_c7: { sheet: 'm4', x: 1257, y: 367, w: 125, h: 154, anchorOffsetX: 59, footTrimY: 3 },
  m4_r3_c0: { sheet: 'm4', x: 26, y: 542, w: 124, h: 155, anchorOffsetX: 58, footTrimY: 2 },
  m4_r3_c1: { sheet: 'm4', x: 202, y: 542, w: 124, h: 155, anchorOffsetX: 58, footTrimY: 2 },
  m4_r3_c2: { sheet: 'm4', x: 378, y: 544, w: 124, h: 153, anchorOffsetX: 60, footTrimY: 2 },
  m4_r3_c3: { sheet: 'm4', x: 548, y: 546, w: 130, h: 151, anchorOffsetX: 69, footTrimY: 3 },
  m4_r3_c4: { sheet: 'm4', x: 714, y: 548, w: 158, h: 149, anchorOffsetX: 92, footTrimY: 3 },
  m4_r3_c5: { sheet: 'm4', x: 889, y: 550, w: 157, h: 147, anchorOffsetX: 97, footTrimY: 3 },
  m4_r3_c6: { sheet: 'm4', x: 1064, y: 550, w: 159, h: 147, anchorOffsetX: 101, footTrimY: 3 },
  m4_r3_c7: { sheet: 'm4', x: 1240, y: 550, w: 160, h: 150, anchorOffsetX: 102, footTrimY: 6 },
  m5_r0_c0: { sheet: 'm5', x: 39, y: 6, w: 89, h: 143, anchorOffsetX: 44, footTrimY: 3 },
  m5_r0_c1: { sheet: 'm5', x: 210, y: 7, w: 84, h: 141, anchorOffsetX: 41, footTrimY: 2 },
  m5_r0_c2: { sheet: 'm5', x: 380, y: 7, w: 62, h: 141, anchorOffsetX: 31, footTrimY: 2 },
  m5_r0_c3: { sheet: 'm5', x: 540, y: 7, w: 83, h: 142, anchorOffsetX: 43, footTrimY: 2 },
  m5_r0_c4: { sheet: 'm5', x: 690, y: 12, w: 128, h: 137, anchorOffsetX: 58, footTrimY: 3 },
  m5_r0_c5: { sheet: 'm5', x: 858, y: 12, w: 128, h: 137, anchorOffsetX: 59, footTrimY: 3 },
  m5_r0_c6: { sheet: 'm5', x: 1027, y: 11, w: 127, h: 138, anchorOffsetX: 58, footTrimY: 3 },
  m5_r0_c7: { sheet: 'm5', x: 1196, y: 12, w: 127, h: 136, anchorOffsetX: 57, footTrimY: 2 },
  m5_r1_c0: { sheet: 'm5', x: 26, y: 160, w: 100, h: 140, anchorOffsetX: 50, footTrimY: 3 },
  m5_r1_c1: { sheet: 'm5', x: 195, y: 160, w: 97, h: 140, anchorOffsetX: 50, footTrimY: 3 },
  m5_r1_c2: { sheet: 'm5', x: 367, y: 160, w: 94, h: 139, anchorOffsetX: 46, footTrimY: 2 },
  m5_r1_c3: { sheet: 'm5', x: 531, y: 160, w: 97, h: 139, anchorOffsetX: 50, footTrimY: 3 },
  m5_r1_c4: { sheet: 'm5', x: 700, y: 160, w: 93, h: 140, anchorOffsetX: 48, footTrimY: 3 },
  m5_r1_c5: { sheet: 'm5', x: 871, y: 160, w: 85, h: 139, anchorOffsetX: 45, footTrimY: 3 },
  m5_r1_c6: { sheet: 'm5', x: 1040, y: 160, w: 87, h: 140, anchorOffsetX: 45, footTrimY: 3 },
  m5_r1_c7: { sheet: 'm5', x: 1202, y: 160, w: 100, h: 139, anchorOffsetX: 51, footTrimY: 3 },
  m5_r2_c0: { sheet: 'm5', x: 24, y: 312, w: 114, h: 139, anchorOffsetX: 53, footTrimY: 2 },
  m5_r2_c1: { sheet: 'm5', x: 192, y: 312, w: 114, h: 140, anchorOffsetX: 54, footTrimY: 3 },
  m5_r2_c2: { sheet: 'm5', x: 361, y: 312, w: 113, h: 140, anchorOffsetX: 53, footTrimY: 3 },
  m5_r2_c3: { sheet: 'm5', x: 528, y: 312, w: 114, h: 140, anchorOffsetX: 54, footTrimY: 3 },
  m5_r2_c4: { sheet: 'm5', x: 696, y: 312, w: 115, h: 140, anchorOffsetX: 54, footTrimY: 3 },
  m5_r2_c5: { sheet: 'm5', x: 864, y: 312, w: 115, h: 140, anchorOffsetX: 54, footTrimY: 3 },
  m5_r2_c6: { sheet: 'm5', x: 1033, y: 312, w: 114, h: 140, anchorOffsetX: 53, footTrimY: 3 },
  m5_r2_c7: { sheet: 'm5', x: 1200, y: 312, w: 115, h: 140, anchorOffsetX: 53, footTrimY: 3 },
  m5_r3_c0: { sheet: 'm5', x: 10, y: 468, w: 138, h: 132, anchorOffsetX: 71, footTrimY: 2 },
  m5_r3_c1: { sheet: 'm5', x: 179, y: 470, w: 136, h: 131, anchorOffsetX: 71, footTrimY: 3 },
  m5_r3_c2: { sheet: 'm5', x: 347, y: 469, w: 135, h: 131, anchorOffsetX: 67, footTrimY: 2 },
  m5_r3_c3: { sheet: 'm5', x: 516, y: 469, w: 138, h: 132, anchorOffsetX: 70, footTrimY: 3 },
  m5_r3_c4: { sheet: 'm5', x: 684, y: 469, w: 134, h: 131, anchorOffsetX: 67, footTrimY: 2 },
  m5_r3_c5: { sheet: 'm5', x: 852, y: 470, w: 133, h: 130, anchorOffsetX: 67, footTrimY: 2 },
  m5_r3_c6: { sheet: 'm5', x: 1018, y: 469, w: 136, h: 131, anchorOffsetX: 70, footTrimY: 2 },
  m5_r3_c7: { sheet: 'm5', x: 1186, y: 468, w: 139, h: 133, anchorOffsetX: 71, footTrimY: 3 },
  m5_r4_c0: { sheet: 'm5', x: 12, y: 618, w: 137, h: 132, anchorOffsetX: 66, footTrimY: 2 },
  m5_r4_c1: { sheet: 'm5', x: 183, y: 620, w: 130, h: 132, anchorOffsetX: 64, footTrimY: 3 },
  m5_r4_c2: { sheet: 'm5', x: 348, y: 620, w: 132, h: 132, anchorOffsetX: 66, footTrimY: 3 },
  m5_r4_c3: { sheet: 'm5', x: 514, y: 620, w: 134, h: 131, anchorOffsetX: 66, footTrimY: 2 },
  m5_r4_c4: { sheet: 'm5', x: 685, y: 645, w: 127, h: 109, anchorOffsetX: 69, footTrimY: 2 },
  m5_r4_c5: { sheet: 'm5', x: 852, y: 646, w: 128, h: 109, anchorOffsetX: 69, footTrimY: 3 },
  m5_r4_c6: { sheet: 'm5', x: 1020, y: 645, w: 129, h: 109, anchorOffsetX: 70, footTrimY: 2 },
  m5_r4_c7: { sheet: 'm5', x: 1187, y: 644, w: 129, h: 110, anchorOffsetX: 70, footTrimY: 2 },
  m6_r0_c0: { sheet: 'm6', x: 26, y: 29, w: 105, h: 121, anchorOffsetX: 51, footTrimY: 3 },
  m6_r0_c1: { sheet: 'm6', x: 194, y: 12, w: 107, h: 137, anchorOffsetX: 51, footTrimY: 2 },
  m6_r0_c2: { sheet: 'm6', x: 361, y: 8, w: 107, h: 141, anchorOffsetX: 51, footTrimY: 3 },
  m6_r0_c3: { sheet: 'm6', x: 530, y: 5, w: 110, h: 143, anchorOffsetX: 52, footTrimY: 3 },
  m6_r0_c4: { sheet: 'm6', x: 698, y: 10, w: 114, h: 139, anchorOffsetX: 50, footTrimY: 3 },
  m6_r0_c5: { sheet: 'm6', x: 868, y: 20, w: 110, h: 129, anchorOffsetX: 49, footTrimY: 2 },
  m6_r0_c6: { sheet: 'm6', x: 1033, y: 31, w: 111, h: 119, anchorOffsetX: 51, footTrimY: 3 },
  m6_r0_c7: { sheet: 'm6', x: 1203, y: 13, w: 99, h: 136, anchorOffsetX: 49, footTrimY: 2 },
  m6_r1_c0: { sheet: 'm6', x: 26, y: 173, w: 106, h: 126, anchorOffsetX: 50, footTrimY: 2 },
  m6_r1_c1: { sheet: 'm6', x: 186, y: 170, w: 123, h: 128, anchorOffsetX: 58, footTrimY: 2 },
  m6_r1_c2: { sheet: 'm6', x: 355, y: 161, w: 126, h: 134, anchorOffsetX: 60, footTrimY: 3 },
  m6_r1_c3: { sheet: 'm6', x: 523, y: 156, w: 127, h: 133, anchorOffsetX: 60, footTrimY: 3 },
  m6_r1_c4: { sheet: 'm6', x: 688, y: 167, w: 128, h: 127, anchorOffsetX: 58, footTrimY: 3 },
  m6_r1_c5: { sheet: 'm6', x: 860, y: 180, w: 118, h: 120, anchorOffsetX: 59, footTrimY: 2 },
  m6_r1_c6: { sheet: 'm6', x: 1017, y: 198, w: 130, h: 104, anchorOffsetX: 72, footTrimY: 3 },
  m6_r1_c7: { sheet: 'm6', x: 1201, y: 164, w: 101, h: 136, anchorOffsetX: 51, footTrimY: 2 },
  m6_r2_c0: { sheet: 'm6', x: 24, y: 327, w: 107, h: 124, anchorOffsetX: 52, footTrimY: 2 },
  m6_r2_c1: { sheet: 'm6', x: 188, y: 320, w: 120, h: 131, anchorOffsetX: 56, footTrimY: 3 },
  m6_r2_c2: { sheet: 'm6', x: 370, y: 312, w: 100, h: 139, anchorOffsetX: 51, footTrimY: 3 },
  m6_r2_c3: { sheet: 'm6', x: 539, y: 310, w: 106, h: 138, anchorOffsetX: 51, footTrimY: 2 },
  m6_r2_c4: { sheet: 'm6', x: 699, y: 313, w: 112, h: 134, anchorOffsetX: 55, footTrimY: 2 },
  m6_r2_c5: { sheet: 'm6', x: 871, y: 325, w: 105, h: 127, anchorOffsetX: 47, footTrimY: 3 },
  m6_r2_c6: { sheet: 'm6', x: 1033, y: 332, w: 112, h: 120, anchorOffsetX: 51, footTrimY: 3 },
  m6_r2_c7: { sheet: 'm6', x: 1202, y: 313, w: 99, h: 139, anchorOffsetX: 50, footTrimY: 3 },
  m6_r3_c0: { sheet: 'm6', x: 20, y: 466, w: 115, h: 136, anchorOffsetX: 55, footTrimY: 3 },
  m6_r3_c1: { sheet: 'm6', x: 182, y: 466, w: 143, h: 135, anchorOffsetX: 62, footTrimY: 3 },
  m6_r3_c2: { sheet: 'm6', x: 345, y: 468, w: 149, h: 133, anchorOffsetX: 65, footTrimY: 2 },
  m6_r3_c3: { sheet: 'm6', x: 524, y: 466, w: 116, h: 135, anchorOffsetX: 55, footTrimY: 2 },
  m6_r3_c4: { sheet: 'm6', x: 680, y: 472, w: 150, h: 129, anchorOffsetX: 67, footTrimY: 2 },
  m6_r3_c5: { sheet: 'm6', x: 847, y: 470, w: 157, h: 131, anchorOffsetX: 61, footTrimY: 3 },
  m6_r3_c6: { sheet: 'm6', x: 1015, y: 469, w: 158, h: 132, anchorOffsetX: 62, footTrimY: 3 },
  m6_r3_c7: { sheet: 'm6', x: 1200, y: 466, w: 110, h: 135, anchorOffsetX: 52, footTrimY: 2 },
  m6_r4_c0: { sheet: 'm6', x: 31, y: 613, w: 97, h: 140, anchorOffsetX: 48, footTrimY: 2 },
  m6_r4_c1: { sheet: 'm6', x: 190, y: 614, w: 121, h: 138, anchorOffsetX: 52, footTrimY: 2 },
  m6_r4_c2: { sheet: 'm6', x: 353, y: 614, w: 143, h: 138, anchorOffsetX: 57, footTrimY: 2 },
  m6_r4_c3: { sheet: 'm6', x: 529, y: 615, w: 107, h: 138, anchorOffsetX: 50, footTrimY: 3 },
  m6_r4_c4: { sheet: 'm6', x: 698, y: 619, w: 126, h: 134, anchorOffsetX: 56, footTrimY: 3 },
  m6_r4_c5: { sheet: 'm6', x: 855, y: 616, w: 140, h: 137, anchorOffsetX: 62, footTrimY: 3 },
  m6_r4_c6: { sheet: 'm6', x: 1028, y: 616, w: 131, h: 137, anchorOffsetX: 56, footTrimY: 3 },
  m6_r4_c7: { sheet: 'm6', x: 1200, y: 616, w: 109, h: 137, anchorOffsetX: 52, footTrimY: 2 },
  m7_r0_c0: { sheet: 'm7', x: 10, y: 37, w: 164, h: 158, anchorOffsetX: 71, footTrimY: 3 },
  m7_r0_c1: { sheet: 'm7', x: 196, y: 38, w: 168, h: 157, anchorOffsetX: 74, footTrimY: 3 },
  m7_r0_c2: { sheet: 'm7', x: 392, y: 36, w: 134, h: 158, anchorOffsetX: 64, footTrimY: 2 },
  m7_r0_c3: { sheet: 'm7', x: 567, y: 42, w: 172, h: 153, anchorOffsetX: 66, footTrimY: 2 },
  m7_r0_c4: { sheet: 'm7', x: 770, y: 36, w: 146, h: 158, anchorOffsetX: 65, footTrimY: 2 },
  m7_r0_c5: { sheet: 'm7', x: 950, y: 20, w: 146, h: 175, anchorOffsetX: 68, footTrimY: 3 },
  m7_r0_c6: { sheet: 'm7', x: 1135, y: 32, w: 152, h: 162, anchorOffsetX: 66, footTrimY: 2 },
  m7_r0_c7: { sheet: 'm7', x: 1331, y: 32, w: 125, h: 163, anchorOffsetX: 58, footTrimY: 3 },
  m7_r1_c0: { sheet: 'm7', x: 25, y: 243, w: 135, h: 166, anchorOffsetX: 61, footTrimY: 3 },
  m7_r1_c1: { sheet: 'm7', x: 209, y: 244, w: 133, h: 164, anchorOffsetX: 63, footTrimY: 2 },
  m7_r1_c2: { sheet: 'm7', x: 384, y: 277, w: 157, h: 132, anchorOffsetX: 82, footTrimY: 3 },
  m7_r1_c3: { sheet: 'm7', x: 568, y: 281, w: 158, h: 128, anchorOffsetX: 81, footTrimY: 3 },
  m7_r1_c4: { sheet: 'm7', x: 778, y: 242, w: 126, h: 167, anchorOffsetX: 56, footTrimY: 3 },
  m7_r1_c5: { sheet: 'm7', x: 962, y: 240, w: 128, h: 169, anchorOffsetX: 58, footTrimY: 2 },
  m7_r1_c6: { sheet: 'm7', x: 1150, y: 242, w: 130, h: 167, anchorOffsetX: 59, footTrimY: 2 },
  m7_r1_c7: { sheet: 'm7', x: 1333, y: 257, w: 118, h: 152, anchorOffsetX: 59, footTrimY: 3 },
  m7_r2_c0: { sheet: 'm7', x: 21, y: 470, w: 154, h: 141, anchorOffsetX: 67, footTrimY: 3 },
  m7_r2_c1: { sheet: 'm7', x: 196, y: 495, w: 172, h: 125, anchorOffsetX: 82, footTrimY: 3 },
  m7_r2_c2: { sheet: 'm7', x: 390, y: 525, w: 156, h: 95, anchorOffsetX: 70, footTrimY: 4 },
  m7_r2_c3: { sheet: 'm7', x: 571, y: 499, w: 151, h: 122, anchorOffsetX: 82, footTrimY: 3 },
  m7_r2_c4: { sheet: 'm7', x: 762, y: 490, w: 131, h: 132, anchorOffsetX: 76, footTrimY: 2 },
  m7_r2_c5: { sheet: 'm7', x: 940, y: 548, w: 172, h: 77, anchorOffsetX: 87, footTrimY: 3 },
  m7_r2_c6: { sheet: 'm7', x: 1148, y: 445, w: 129, h: 179, anchorOffsetX: 59, footTrimY: 2 },
  m7_r2_c7: { sheet: 'm7', x: 1343, y: 449, w: 103, h: 175, anchorOffsetX: 53, footTrimY: 2 },
  m8_r0_c0: { sheet: 'm8', x: 32, y: 24, w: 171, h: 223, anchorOffsetX: 82, footTrimY: 2 },
  m8_r0_c1: { sheet: 'm8', x: 284, y: 26, w: 203, h: 220, anchorOffsetX: 84, footTrimY: 2 },
  m8_r0_c2: { sheet: 'm8', x: 527, y: 30, w: 207, h: 216, anchorOffsetX: 93, footTrimY: 2 },
  m8_r0_c3: { sheet: 'm8', x: 782, y: 29, w: 231, h: 217, anchorOffsetX: 91, footTrimY: 2 },
  m8_r0_c4: { sheet: 'm8', x: 1035, y: 33, w: 239, h: 213, anchorOffsetX: 97, footTrimY: 2 },
  m8_r0_c5: { sheet: 'm8', x: 1292, y: 32, w: 237, h: 214, anchorOffsetX: 92, footTrimY: 2 },
  m8_r0_c6: { sheet: 'm8', x: 1548, y: 31, w: 238, h: 215, anchorOffsetX: 94, footTrimY: 2 },
  m8_r0_c7: { sheet: 'm8', x: 1830, y: 24, w: 165, h: 223, anchorOffsetX: 78, footTrimY: 2 },
  m8_r1_c0: { sheet: 'm8', x: 28, y: 284, w: 182, h: 217, anchorOffsetX: 87, footTrimY: 3 },
  m8_r1_c1: { sheet: 'm8', x: 276, y: 279, w: 213, h: 222, anchorOffsetX: 99, footTrimY: 2 },
  m8_r1_c2: { sheet: 'm8', x: 534, y: 280, w: 210, h: 221, anchorOffsetX: 98, footTrimY: 2 },
  m8_r1_c3: { sheet: 'm8', x: 790, y: 279, w: 212, h: 223, anchorOffsetX: 96, footTrimY: 3 },
  m8_r1_c4: { sheet: 'm8', x: 1044, y: 283, w: 225, h: 219, anchorOffsetX: 100, footTrimY: 3 },
  m8_r1_c5: { sheet: 'm8', x: 1298, y: 282, w: 221, h: 219, anchorOffsetX: 100, footTrimY: 2 },
  m8_r1_c6: { sheet: 'm8', x: 1552, y: 282, w: 221, h: 219, anchorOffsetX: 102, footTrimY: 2 },
  m8_r1_c7: { sheet: 'm8', x: 1830, y: 278, w: 164, h: 224, anchorOffsetX: 77, footTrimY: 2 },
  m9_r0_c0: { sheet: 'm9', x: 29, y: 18, w: 116, h: 151, anchorOffsetX: 54, footTrimY: 3 },
  m9_r0_c1: { sheet: 'm9', x: 200, y: 18, w: 127, h: 151, anchorOffsetX: 59, footTrimY: 3 },
  m9_r0_c2: { sheet: 'm9', x: 371, y: 18, w: 137, h: 151, anchorOffsetX: 64, footTrimY: 2 },
  m9_r0_c3: { sheet: 'm9', x: 546, y: 18, w: 140, h: 151, anchorOffsetX: 65, footTrimY: 3 },
  m9_r0_c4: { sheet: 'm9', x: 720, y: 18, w: 144, h: 151, anchorOffsetX: 68, footTrimY: 3 },
  m9_r0_c5: { sheet: 'm9', x: 896, y: 18, w: 145, h: 151, anchorOffsetX: 67, footTrimY: 3 },
  m9_r0_c6: { sheet: 'm9', x: 1071, y: 18, w: 146, h: 151, anchorOffsetX: 68, footTrimY: 3 },
  m9_r0_c7: { sheet: 'm9', x: 1246, y: 18, w: 149, h: 151, anchorOffsetX: 71, footTrimY: 3 },
  m9_r1_c0: { sheet: 'm9', x: 16, y: 194, w: 148, h: 151, anchorOffsetX: 63, footTrimY: 3 },
  m9_r1_c1: { sheet: 'm9', x: 188, y: 194, w: 152, h: 151, anchorOffsetX: 68, footTrimY: 3 },
  m9_r1_c2: { sheet: 'm9', x: 364, y: 194, w: 152, h: 151, anchorOffsetX: 69, footTrimY: 3 },
  m9_r1_c3: { sheet: 'm9', x: 538, y: 194, w: 155, h: 151, anchorOffsetX: 70, footTrimY: 3 },
  m9_r1_c4: { sheet: 'm9', x: 714, y: 194, w: 156, h: 151, anchorOffsetX: 72, footTrimY: 3 },
  m9_r1_c5: { sheet: 'm9', x: 890, y: 194, w: 156, h: 151, anchorOffsetX: 71, footTrimY: 3 },
  m9_r1_c6: { sheet: 'm9', x: 1068, y: 194, w: 154, h: 151, anchorOffsetX: 71, footTrimY: 3 },
  m9_r1_c7: { sheet: 'm9', x: 1244, y: 194, w: 154, h: 151, anchorOffsetX: 70, footTrimY: 3 },
  m9_r2_c0: { sheet: 'm9', x: 13, y: 370, w: 151, h: 150, anchorOffsetX: 69, footTrimY: 2 },
  m9_r2_c1: { sheet: 'm9', x: 185, y: 370, w: 157, h: 150, anchorOffsetX: 72, footTrimY: 2 },
  m9_r2_c2: { sheet: 'm9', x: 362, y: 371, w: 157, h: 149, anchorOffsetX: 72, footTrimY: 2 },
  m9_r2_c3: { sheet: 'm9', x: 538, y: 370, w: 157, h: 150, anchorOffsetX: 72, footTrimY: 2 },
  m9_r2_c4: { sheet: 'm9', x: 712, y: 370, w: 159, h: 150, anchorOffsetX: 75, footTrimY: 2 },
  m9_r2_c5: { sheet: 'm9', x: 888, y: 370, w: 160, h: 150, anchorOffsetX: 74, footTrimY: 2 },
  m9_r2_c6: { sheet: 'm9', x: 1064, y: 371, w: 160, h: 149, anchorOffsetX: 75, footTrimY: 2 },
  m9_r2_c7: { sheet: 'm9', x: 1238, y: 370, w: 164, h: 150, anchorOffsetX: 77, footTrimY: 2 },
  m9_r3_c0: { sheet: 'm9', x: 13, y: 546, w: 147, h: 151, anchorOffsetX: 68, footTrimY: 2 },
  m9_r3_c1: { sheet: 'm9', x: 188, y: 545, w: 150, h: 152, anchorOffsetX: 70, footTrimY: 2 },
  m9_r3_c2: { sheet: 'm9', x: 373, y: 546, w: 134, h: 151, anchorOffsetX: 61, footTrimY: 2 },
  m9_r3_c3: { sheet: 'm9', x: 550, y: 545, w: 123, h: 152, anchorOffsetX: 61, footTrimY: 2 },
  m9_r3_c4: { sheet: 'm9', x: 735, y: 546, w: 109, h: 152, anchorOffsetX: 52, footTrimY: 2 },
  m9_r3_c5: { sheet: 'm9', x: 916, y: 545, w: 90, h: 153, anchorOffsetX: 47, footTrimY: 2 },
  m9_r3_c6: { sheet: 'm9', x: 1094, y: 545, w: 88, h: 153, anchorOffsetX: 45, footTrimY: 2 },
  m9_r3_c7: { sheet: 'm9', x: 1270, y: 545, w: 87, h: 153, anchorOffsetX: 45, footTrimY: 2 },
} satisfies Record<Exclude<MagnetoSpriteKey, 'front' | 'back' | 'side' | 'threeQuarter'>, MagnetoSpriteSpec>;

export const MAGNETO_SPRITE_RECTS: Record<MagnetoSpriteKey, MagnetoSpriteSpec> = {
  ...RAW_CELLS,
  front: { ...RAW_CELLS.m5_r0_c0 },
  back: { ...RAW_CELLS.m5_r0_c1 },
  side: { ...RAW_CELLS.m5_r0_c2 },
  threeQuarter: { ...RAW_CELLS.m5_r0_c3 },
};

export const MAGNETO_SPRITE_WORLD_SCALE = 0.85;
export const MAGNETO_ENTRY_FRAME_COUNT = 150;

export const MAGNETO_ANIMATION_FRAME_COUNTS: Record<MagnetoAnimationKey, number> = {
  idle: 24,
  walk: 22,
  run: 22,
  dash: 18,
  jump: 18,
  fall: 16,
  land: 18,
  crouch: 18,
  block: 18,
  hurt: 16,
  defeated: 18,
  ironFist: 20,
  shrapnelBolt: 24,
  steelBarrier: 20,
  magneticVortex: 24,
  metallicMaelstrom: 30,
  teleport: 150,
  victory: 24,
};

export interface MagnetoAnimationFrame {
  canvas: HTMLCanvasElement;
  anchorX: number;
  footY: number;
}

interface BakedMagnetoSequence {
  frames: HTMLCanvasElement[];
  canvasWidth: number;
  canvasHeight: number;
  anchorX: number;
  footY: number;
}

const ALL_SPRITE_KEYS = Object.keys(MAGNETO_SPRITE_RECTS) as MagnetoSpriteKey[];

const IDLE_SEQUENCE: MagnetoSpriteKey[] = [
  'm5_r2_c0',
  'm5_r2_c1',
  'm5_r2_c2',
  'm5_r2_c3',
  'm5_r2_c4',
  'm5_r2_c5',
  'm5_r2_c6',
  'm5_r2_c7',
  'm1_r1_c4',
  'm1_r1_c6',
  'm1_r2_c0',
  'm1_r2_c2',
  'm1_r2_c4',
  'm1_r2_c5',
];

const WALK_SEQUENCE: MagnetoSpriteKey[] = [
  'm5_r1_c0',
  'm5_r1_c1',
  'm5_r1_c2',
  'm5_r1_c3',
  'm5_r1_c4',
  'm5_r1_c5',
  'm5_r1_c6',
  'm5_r1_c7',
  'm2_r3_c2',
  'm2_r3_c3',
  'm2_r3_c4',
  'm2_r3_c5',
  'm2_r3_c6',
  'm2_r3_c7',
];

const RUN_SEQUENCE: MagnetoSpriteKey[] = [
  'm5_r3_c0',
  'm5_r3_c1',
  'm5_r3_c2',
  'm5_r3_c3',
  'm5_r3_c4',
  'm5_r3_c5',
  'm5_r3_c6',
  'm5_r3_c7',
  'm5_r4_c0',
  'm5_r4_c1',
  'm5_r4_c2',
  'm5_r4_c3',
];

const DASH_SEQUENCE: MagnetoSpriteKey[] = [
  'm6_r0_c7',
  'm6_r1_c0',
  'm6_r1_c1',
  'm6_r1_c2',
  'm6_r1_c3',
  'm6_r1_c4',
  'm6_r1_c5',
  'm6_r1_c7',
];

const JUMP_SEQUENCE: MagnetoSpriteKey[] = [
  'm6_r0_c0',
  'm6_r0_c1',
  'm6_r0_c2',
  'm6_r0_c3',
  'm6_r0_c4',
];

const FALL_SEQUENCE: MagnetoSpriteKey[] = [
  'm6_r2_c4',
  'm6_r2_c5',
];

const LAND_SEQUENCE: MagnetoSpriteKey[] = [
  'm6_r2_c6',
  'm6_r1_c6',
  'm6_r2_c7',
];

const CROUCH_SEQUENCE: MagnetoSpriteKey[] = [
  'm5_r4_c4',
  'm5_r4_c5',
  'm5_r4_c6',
  'm5_r4_c7',
];

const BLOCK_SEQUENCE: MagnetoSpriteKey[] = [
  'm7_r1_c0',
  'm7_r1_c1',
  'm7_r1_c2',
  'm7_r1_c3',
];

const HURT_SEQUENCE: MagnetoSpriteKey[] = [
  'm7_r1_c4',
  'm7_r1_c5',
  'm7_r1_c6',
  'm7_r1_c7',
];

const DEFEATED_SEQUENCE: MagnetoSpriteKey[] = [
  'm7_r1_c5',
  'm7_r1_c6',
  'm7_r2_c0',
  'm7_r2_c1',
  'm7_r2_c2',
  'm7_r2_c5',
];

const VICTORY_SEQUENCE: MagnetoSpriteKey[] = [
  'm7_r2_c4',
  'm7_r2_c6',
  'm7_r2_c7',
];

const IRON_FIST_SEQUENCE: MagnetoSpriteKey[] = [
  'm6_r3_c0',
  'm6_r3_c1',
  'm6_r3_c2',
  'm6_r3_c3',
  'm7_r0_c0',
  'm7_r0_c1',
  'm7_r0_c2',
  'm6_r4_c0',
  'm6_r4_c1',
  'm6_r4_c2',
  'm6_r4_c3',
];

const SHRAPNEL_BOLT_SEQUENCE: MagnetoSpriteKey[] = [
  'm2_r1_c0',
  'm2_r1_c1',
  'm2_r1_c2',
  'm2_r1_c3',
  'm2_r1_c5',
  'm2_r1_c7',
  'm2_r2_c1',
  'm2_r2_c2',
  'm2_r2_c3',
  'm2_r2_c4',
  'm2_r2_c5',
  'm2_r2_c6',
  'm2_r2_c7',
  'm8_r0_c4',
  'm8_r0_c5',
  'm8_r0_c6',
  'm8_r0_c7',
];

const STEEL_BARRIER_SEQUENCE: MagnetoSpriteKey[] = [
  'm7_r1_c0',
  'm7_r1_c1',
  'm7_r1_c2',
  'm7_r1_c3',
  'm2_r1_c3',
  'm2_r1_c5',
];

const MAGNETIC_VORTEX_SEQUENCE: MagnetoSpriteKey[] = [
  'm8_r1_c0',
  'm8_r1_c1',
  'm8_r1_c2',
  'm8_r1_c3',
  'm8_r1_c4',
  'm8_r1_c5',
  'm8_r1_c6',
  'm8_r1_c7',
];

const METALLIC_MAELSTROM_SEQUENCE: MagnetoSpriteKey[] = [
  'm9_r0_c0',
  'm9_r0_c1',
  'm9_r0_c2',
  'm9_r0_c3',
  'm9_r0_c4',
  'm9_r0_c5',
  'm9_r0_c6',
  'm9_r0_c7',
  'm9_r1_c0',
  'm9_r1_c1',
  'm9_r1_c2',
  'm9_r1_c3',
  'm9_r1_c4',
  'm9_r1_c5',
  'm9_r1_c6',
  'm9_r1_c7',
  'm9_r2_c0',
  'm9_r2_c1',
  'm9_r2_c2',
  'm9_r2_c3',
  'm9_r2_c4',
  'm9_r2_c5',
  'm9_r2_c6',
  'm9_r2_c7',
  'm9_r3_c0',
  'm9_r3_c1',
  'm9_r3_c2',
  'm9_r3_c3',
  'm9_r3_c4',
  'm9_r3_c7',
];

// Full 64-keyframe arc (m3 swirling bolts -> forged hovering disc + m4 Magneto emergence -> cross-armed hover -> step onto battlefield)
const ENTRY_KEYFRAMES: MagnetoSpriteKey[] = [
  // Phase 1: Floating bolts & steel plates assemble into magnetic disc platform (m3)
  'm3_r0_c2', 'm3_r0_c3', 'm3_r0_c4', 'm3_r0_c5', 'm3_r0_c6', 'm3_r0_c7',
  'm3_r1_c0', 'm3_r1_c1', 'm3_r1_c2', 'm3_r1_c3', 'm3_r1_c4', 'm3_r1_c5', 'm3_r1_c6', 'm3_r1_c7',
  'm3_r2_c0', 'm3_r2_c1', 'm3_r2_c2', 'm3_r2_c3', 'm3_r2_c4', 'm3_r2_c5', 'm3_r2_c6', 'm3_r2_c7',
  'm3_r3_c0', 'm3_r3_c1', 'm3_r3_c2', 'm3_r3_c3', 'm3_r3_c4', 'm3_r3_c5', 'm3_r3_c6', 'm3_r3_c7',
  // Phase 2: Magneto rises onto levitating disc, flares electromagnetic power, steps off to fight (m4)
  'm4_r0_c0', 'm4_r0_c1', 'm4_r0_c2', 'm4_r0_c3', 'm4_r0_c4', 'm4_r0_c5', 'm4_r0_c6', 'm4_r0_c7',
  'm4_r1_c0', 'm4_r1_c1', 'm4_r1_c2', 'm4_r1_c3', 'm4_r1_c4', 'm4_r1_c5', 'm4_r1_c6', 'm4_r1_c7',
  'm4_r2_c0', 'm4_r2_c1', 'm4_r2_c2', 'm4_r2_c3', 'm4_r2_c4', 'm4_r2_c5', 'm4_r2_c6', 'm4_r2_c7',
  'm4_r3_c0', 'm4_r3_c1', 'm4_r3_c2', 'm4_r3_c3', 'm4_r3_c4', 'm4_r3_c5', 'm4_r3_c6', 'm4_r3_c7',
  // Phase 3: Raise palm into combat ready stance (m5)
  'm5_r0_c4', 'm5_r0_c6',
];

const ENTRY_SEQUENCE: MagnetoSpriteKey[] = Array.from(
  { length: MAGNETO_ANIMATION_FRAME_COUNTS.teleport },
  (_, i) => {
    const idx = Math.min(
      ENTRY_KEYFRAMES.length - 1,
      Math.floor((i / MAGNETO_ANIMATION_FRAME_COUNTS.teleport) * ENTRY_KEYFRAMES.length)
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

export function selectMagnetoAnimationKey(
  body: Pick<
    ActiveFighterBody,
    'animState' | 'vx' | 'vy' | 'attackPhase' | 'currentAbility'
  > & { blocking?: boolean },
  _state?: Pick<FighterBattleState, 'buffs'> | null
): MagnetoAnimationKey {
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
      return 'ironFist';
    case 'heavyAttack':
      return 'shrapnelBolt';
    case 'specialAttack': {
      const id = body.currentAbility?.id;
      if (id === 'mag-special2' || body.currentAbility?.type === 'area') return 'magneticVortex';
      return 'steelBarrier';
    }
    case 'ultimate':
      return 'metallicMaelstrom';
    case 'idle':
    default:
      return 'idle';
  }
}

export function selectMagnetoAnimationSpec(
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
): { key: MagnetoAnimationKey; frameIndex: number; frameCount: number } {
  const key = selectMagnetoAnimationKey(body, state);
  const frameCount = MAGNETO_ANIMATION_FRAME_COUNTS[key];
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
    (key === 'ironFist' ||
      key === 'shrapnelBolt' ||
      key === 'steelBarrier' ||
      key === 'magneticVortex' ||
      key === 'metallicMaelstrom')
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

const PRIORITY_BAKE_ORDER: MagnetoAnimationKey[] = [
  'idle',
  'walk',
  'run',
  'ironFist',
  'shrapnelBolt',
  'steelBarrier',
  'magneticVortex',
  'metallicMaelstrom',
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

class MagnetoSpriteSheetCache {
  private images: Partial<Record<MagnetoSheetId, HTMLImageElement>> = {};
  private loadedSheets = new Set<MagnetoSheetId>();
  private loadingSheets = new Set<MagnetoSheetId>();
  private loadingStarted = false;
  private ready = false;
  private bakeQueue: MagnetoAnimationKey[] = [];
  private bakeScheduled = false;
  private rawSprites = new Map<MagnetoSpriteKey, HTMLCanvasElement>();
  private animations = new Map<MagnetoAnimationKey, BakedMagnetoSequence>();
  private teleportFrames: (HTMLCanvasElement | null)[] = new Array(
    MAGNETO_ANIMATION_FRAME_COUNTS.teleport
  ).fill(null);

  private loadSheet(sid: MagnetoSheetId, onReady?: () => void): void {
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
        this.loadedSheets.size === Object.keys(MAGNETO_SHEET_URLS).length
      ) {
        this.prepareAllSprites();
      }
    };
    img.onerror = () => {
      this.loadingSheets.delete(sid);
      this.loadingStarted = false;
    };
    img.src = MAGNETO_SHEET_URLS[sid];
  }

  ensurePortraitLoaded(): void {
    if (this.rawSprites.has('front') || typeof Image === 'undefined' || typeof document === 'undefined') {
      return;
    }
    const portraitSheet = MAGNETO_SPRITE_RECTS.front.sheet;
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

    const sheetIds = Object.keys(MAGNETO_SHEET_URLS) as MagnetoSheetId[];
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

  private ensureRawSprite(key: MagnetoSpriteKey): HTMLCanvasElement | null {
    const existing = this.rawSprites.get(key);
    if (existing) return existing;
    const spec = MAGNETO_SPRITE_RECTS[key];
    if (!spec) return null;
    const img = this.images[spec.sheet];
    if (!img) return null;
    const sliced = this.extractCleanSprite(img, spec);
    this.rawSprites.set(key, sliced);
    return sliced;
  }

  getRawSprite(key: MagnetoSpriteKey): HTMLCanvasElement | null {
    this.ensureLoaded();
    return this.ensureRawSprite(key);
  }

  getAnimationFrame(
    key: MagnetoAnimationKey,
    frameIndex: number
  ): MagnetoAnimationFrame | null {
    this.ensureLoaded();
    if (!this.ready) return null;

    if (key === 'teleport') {
      const count = MAGNETO_ANIMATION_FRAME_COUNTS.teleport;
      const idx = ((frameIndex % count) + count) % count;
      let frameCanvas = this.teleportFrames[idx];
      if (!frameCanvas) {
        frameCanvas = document.createElement('canvas');
        frameCanvas.width = 260;
        frameCanvas.height = 240;
        const ctx = frameCanvas.getContext('2d');
        if (ctx) {
          this.renderSynthesizedFrame(ctx, 'teleport', idx, count, 130, 212);
        }
        this.teleportFrames[idx] = frameCanvas;
      }
      return {
        canvas: frameCanvas,
        anchorX: 130,
        footY: 212,
      };
    }

    let seq = this.animations.get(key);
    if (!seq) {
      this.bakeAnimationSet(key, MAGNETO_ANIMATION_FRAME_COUNTS[key]);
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
    this.bakeAnimationSet('idle', MAGNETO_ANIMATION_FRAME_COUNTS.idle);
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
        this.bakeAnimationSet(nextKey, MAGNETO_ANIMATION_FRAME_COUNTS[nextKey]);
      }
      if (this.bakeQueue.length > 0) {
        this.scheduleNextBakeBatch();
      }
    };
    setTimeout(runBatch, 16);
  }

  /**
   * Keys out the #00FF00 greenscreen cleanly while preserving Magneto's crimson cape,
   * silver helmet/pauldrons, orbiting steel plates, and warm magnetic sparks.
   */
  private extractCleanSprite(
    img: HTMLImageElement,
    spec: MagnetoSpriteSpec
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

    // Clear enclosed greenscreen pockets between Magneto's limbs, cape folds, and orbiting metal plates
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

    // Un-premultiply semi-transparent green rim bleed while keeping silver steel, crimson cape, and sparks crisp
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

  private bakeAnimationSet(key: MagnetoAnimationKey, count: number): void {
    if (this.animations.has(key)) return;
    const canvasWidth = 260;
    const canvasHeight = 240;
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
    spriteKey: MagnetoSpriteKey,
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
    const spec = MAGNETO_SPRITE_RECTS[spriteKey];
    if (!src) return;

    const alpha = opts?.alpha ?? 1;
    if (alpha <= 0.01) return;

    const sheetScale = MAGNETO_SHEET_SCALE[spec.sheet] ?? 1;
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
    sequence: MagnetoSpriteKey[],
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
    key: MagnetoAnimationKey,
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

      case 'ironFist': {
        this.drawSequenceBlend(
          ctx,
          IRON_FIST_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 8,
          fy
        );
        break;
      }

      case 'shrapnelBolt': {
        this.drawSequenceBlend(ctx, SHRAPNEL_BOLT_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'steelBarrier': {
        this.drawSequenceBlend(ctx, STEEL_BARRIER_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'magneticVortex': {
        this.drawSequenceBlend(ctx, MAGNETIC_VORTEX_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'metallicMaelstrom': {
        this.drawSequenceBlend(ctx, METALLIC_MAELSTROM_SEQUENCE, norm, false, ax, fy);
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
          this.drawRawPose(ctx, 'm7_r2_c7', ax, fy, {
            bobY: pulse * 1.2,
            scaleY: 1 + pulse * 0.009,
          });
        }
        break;
      }
    }
  }
}

export const magnetoSpriteSheet = new MagnetoSpriteSheetCache();
