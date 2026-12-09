import { ActiveFighterBody, FighterBattleState } from './types';

export type ReedSheetId = 'm1' | 'm2' | 'm3' | 'm4' | 'm5' | 'm6' | 'm7' | 'm8' | 'm9';

export const REED_SHEET_URLS: Record<ReedSheetId, string> = {
  m1: '/assets/aistudio/Gemini_Generated_Image_qcl85wqcl85wqcl8_eb21d0a0.jpeg',
  m2: '/assets/aistudio/Gemini_Generated_Image_1jf7cl1jf7cl1jf7_23e2643e.jpeg',
  m3: '/assets/aistudio/Gemini_Generated_Image_1owm7m1owm7m1owm_152af7aa.jpeg',
  m4: '/assets/aistudio/Gemini_Generated_Image_v18igfv18igfv18i_03dcfc00.jpeg',
  m5: '/assets/aistudio/Gemini_Generated_Image_d9z3v7d9z3v7d9z3_fd2f107c.jpeg',
  m6: '/assets/aistudio/Gemini_Generated_Image_i3uc3ji3uc3ji3uc_bce200fc.jpeg',
  m7: '/assets/aistudio/Gemini_Generated_Image_26pqot26pqot26pq_a6d96210.jpeg',
  m8: '/assets/aistudio/Gemini_Generated_Image_nf7hw8nf7hw8nf7h_a0e3b0a3.jpeg',
  m9: '/assets/aistudio/Gemini_Generated_Image_y2mt93y2mt93y2mt_0f5bedaf.jpeg',
};

export const REED_SHEET_URL = REED_SHEET_URLS.m4;

export const REED_SHEET_DIMENSIONS: Record<ReedSheetId, { width: number; height: number }> = {
  m1: { width: 1344, height: 756 },
  m2: { width: 1344, height: 756 },
  m3: { width: 1344, height: 756 },
  m4: { width: 1344, height: 756 },
  m5: { width: 1344, height: 756 },
  m6: { width: 1344, height: 756 },
  m7: { width: 1344, height: 756 },
  m8: { width: 1344, height: 756 },
  m9: { width: 1344, height: 756 },
};

const REED_SHEET_SCALE: Record<ReedSheetId, number> = {
  m1: 1.0,
  m2: 0.616,
  m3: 0.78,
  m4: 1.0,
  m5: 1.0,
  m6: 1.0,
  m7: 0.662,
  m8: 1.0,
  m9: 1.007,
};

export type ReedSpriteKey =
  | 'front'
  | 'back'
  | 'side'
  | 'threeQuarter'
  | `m1_r0_c${2 | 3 | 4 | 5 | 6 | 7}`
  | `m1_r${1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `m2_r${0 | 1}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `m3_r${0 | 1 | 2}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `m4_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `m5_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `m6_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `m7_r${0 | 1}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `m7_r2_c${0 | 1 | 2 | 3 | 4 | 5}`
  | `m8_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `m9_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`;

export type ReedAnimationKey =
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
  | 'elasticSnap'
  | 'hammerFist'
  | 'elasticRestraint'
  | 'elasticCoil'
  | 'elasticSlam'
  | 'teleport'
  | 'victory';

export interface ReedSpriteSpec {
  sheet: ReedSheetId;
  x: number;
  y: number;
  w: number;
  h: number;
  anchorOffsetX: number;
  footTrimY: number;
}

const RAW_CELLS = {
  m1_r0_c2: { sheet: 'm1', x: 402, y: 46, w: 36, h: 12, anchorOffsetX: 18, footTrimY: -126 },
  m1_r0_c3: { sheet: 'm1', x: 564, y: 44, w: 49, h: 14, anchorOffsetX: 24, footTrimY: -125 },
  m1_r0_c4: { sheet: 'm1', x: 726, y: 43, w: 59, h: 16, anchorOffsetX: 30, footTrimY: -124 },
  m1_r0_c5: { sheet: 'm1', x: 891, y: 42, w: 66, h: 17, anchorOffsetX: 33, footTrimY: -123 },
  m1_r0_c6: { sheet: 'm1', x: 1051, y: 40, w: 82, h: 18, anchorOffsetX: 41, footTrimY: -124 },
  m1_r0_c7: { sheet: 'm1', x: 1219, y: 40, w: 82, h: 18, anchorOffsetX: 41, footTrimY: -124 },
  m1_r1_c0: { sheet: 'm1', x: 43, y: 192, w: 82, h: 18, anchorOffsetX: 41, footTrimY: -123 },
  m1_r1_c1: { sheet: 'm1', x: 170, y: 192, w: 123, h: 78, anchorOffsetX: 82, footTrimY: -63 },
  m1_r1_c2: { sheet: 'm1', x: 379, y: 192, w: 82, h: 18, anchorOffsetX: 41, footTrimY: -123 },
  m1_r1_c3: { sheet: 'm1', x: 547, y: 192, w: 82, h: 18, anchorOffsetX: 41, footTrimY: -123 },
  m1_r1_c4: { sheet: 'm1', x: 674, y: 192, w: 123, h: 78, anchorOffsetX: 82, footTrimY: -63 },
  m1_r1_c5: { sheet: 'm1', x: 842, y: 192, w: 123, h: 81, anchorOffsetX: 82, footTrimY: -60 },
  m1_r1_c6: { sheet: 'm1', x: 1010, y: 192, w: 123, h: 86, anchorOffsetX: 82, footTrimY: -55 },
  m1_r1_c7: { sheet: 'm1', x: 1178, y: 192, w: 123, h: 88, anchorOffsetX: 82, footTrimY: -53 },
  m1_r2_c0: { sheet: 'm1', x: 2, y: 343, w: 123, h: 88, anchorOffsetX: 82, footTrimY: -53 },
  m1_r2_c1: { sheet: 'm1', x: 170, y: 343, w: 123, h: 85, anchorOffsetX: 82, footTrimY: -56 },
  m1_r2_c2: { sheet: 'm1', x: 338, y: 343, w: 123, h: 84, anchorOffsetX: 82, footTrimY: -57 },
  m1_r2_c3: { sheet: 'm1', x: 506, y: 343, w: 123, h: 84, anchorOffsetX: 82, footTrimY: -63 },
  m1_r2_c4: { sheet: 'm1', x: 674, y: 343, w: 123, h: 85, anchorOffsetX: 82, footTrimY: -63 },
  m1_r2_c5: { sheet: 'm1', x: 842, y: 343, w: 123, h: 85, anchorOffsetX: 82, footTrimY: -63 },
  m1_r2_c6: { sheet: 'm1', x: 1010, y: 343, w: 123, h: 87, anchorOffsetX: 82, footTrimY: -59 },
  m1_r2_c7: { sheet: 'm1', x: 1178, y: 343, w: 123, h: 87, anchorOffsetX: 82, footTrimY: -60 },
  m1_r3_c0: { sheet: 'm1', x: 2, y: 494, w: 123, h: 86, anchorOffsetX: 82, footTrimY: -58 },
  m1_r3_c1: { sheet: 'm1', x: 170, y: 488, w: 123, h: 93, anchorOffsetX: 82, footTrimY: -60 },
  m1_r3_c2: { sheet: 'm1', x: 338, y: 488, w: 123, h: 93, anchorOffsetX: 82, footTrimY: -59 },
  m1_r3_c3: { sheet: 'm1', x: 506, y: 474, w: 140, h: 107, anchorOffsetX: 82, footTrimY: -58 },
  m1_r3_c4: { sheet: 'm1', x: 674, y: 487, w: 123, h: 94, anchorOffsetX: 82, footTrimY: -57 },
  m1_r3_c5: { sheet: 'm1', x: 842, y: 486, w: 130, h: 94, anchorOffsetX: 82, footTrimY: -57 },
  m1_r3_c6: { sheet: 'm1', x: 1010, y: 486, w: 134, h: 94, anchorOffsetX: 82, footTrimY: -56 },
  m1_r3_c7: { sheet: 'm1', x: 1178, y: 485, w: 123, h: 95, anchorOffsetX: 82, footTrimY: -57 },
  m1_r4_c0: { sheet: 'm1', x: 2, y: 636, w: 132, h: 93, anchorOffsetX: 82, footTrimY: -60 },
  m1_r4_c1: { sheet: 'm1', x: 170, y: 636, w: 123, h: 90, anchorOffsetX: 82, footTrimY: -63 },
  m1_r4_c2: { sheet: 'm1', x: 338, y: 637, w: 123, h: 89, anchorOffsetX: 82, footTrimY: -63 },
  m1_r4_c3: { sheet: 'm1', x: 506, y: 636, w: 123, h: 90, anchorOffsetX: 82, footTrimY: -63 },
  m1_r4_c4: { sheet: 'm1', x: 674, y: 636, w: 123, h: 90, anchorOffsetX: 82, footTrimY: -63 },
  m1_r4_c5: { sheet: 'm1', x: 842, y: 636, w: 123, h: 90, anchorOffsetX: 82, footTrimY: -63 },
  m1_r4_c6: { sheet: 'm1', x: 1010, y: 637, w: 123, h: 89, anchorOffsetX: 82, footTrimY: -63 },
  m1_r4_c7: { sheet: 'm1', x: 1178, y: 636, w: 123, h: 89, anchorOffsetX: 82, footTrimY: -64 },
  m2_r0_c0: { sheet: 'm2', x: 26, y: 112, w: 120, h: 219, anchorOffsetX: 56, footTrimY: 1 },
  m2_r0_c1: { sheet: 'm2', x: 187, y: 112, w: 127, h: 219, anchorOffsetX: 61, footTrimY: 1 },
  m2_r0_c2: { sheet: 'm2', x: 348, y: 112, w: 130, h: 219, anchorOffsetX: 66, footTrimY: 1 },
  m2_r0_c3: { sheet: 'm2', x: 510, y: 112, w: 152, h: 219, anchorOffsetX: 70, footTrimY: 1 },
  m2_r0_c4: { sheet: 'm2', x: 674, y: 112, w: 162, h: 218, anchorOffsetX: 71, footTrimY: 1 },
  m2_r0_c5: { sheet: 'm2', x: 842, y: 112, w: 164, h: 218, anchorOffsetX: 74, footTrimY: 1 },
  m2_r0_c6: { sheet: 'm2', x: 1010, y: 112, w: 146, h: 219, anchorOffsetX: 73, footTrimY: 1 },
  m2_r0_c7: { sheet: 'm2', x: 1200, y: 112, w: 120, h: 219, anchorOffsetX: 55, footTrimY: 1 },
  m2_r1_c0: { sheet: 'm2', x: 24, y: 497, w: 122, h: 218, anchorOffsetX: 57, footTrimY: 1 },
  m2_r1_c1: { sheet: 'm2', x: 184, y: 498, w: 124, h: 217, anchorOffsetX: 65, footTrimY: 1 },
  m2_r1_c2: { sheet: 'm2', x: 365, y: 527, w: 114, h: 189, anchorOffsetX: 57, footTrimY: 1 },
  m2_r1_c3: { sheet: 'm2', x: 520, y: 442, w: 134, h: 276, anchorOffsetX: 67, footTrimY: 1 },
  m2_r1_c4: { sheet: 'm2', x: 699, y: 414, w: 111, h: 301, anchorOffsetX: 56, footTrimY: 1 },
  m2_r1_c5: { sheet: 'm2', x: 853, y: 526, w: 147, h: 202, anchorOffsetX: 71, footTrimY: 1 },
  m2_r1_c6: { sheet: 'm2', x: 1026, y: 504, w: 134, h: 210, anchorOffsetX: 65, footTrimY: 1 },
  m2_r1_c7: { sheet: 'm2', x: 1200, y: 497, w: 120, h: 218, anchorOffsetX: 55, footTrimY: 1 },
  m3_r0_c0: { sheet: 'm3', x: 32, y: 59, w: 122, h: 173, anchorOffsetX: 48, footTrimY: 1 },
  m3_r0_c1: { sheet: 'm3', x: 190, y: 59, w: 144, h: 173, anchorOffsetX: 56, footTrimY: 1 },
  m3_r0_c2: { sheet: 'm3', x: 338, y: 60, w: 132, h: 171, anchorOffsetX: 81, footTrimY: 1 },
  m3_r0_c3: { sheet: 'm3', x: 512, y: 60, w: 158, h: 172, anchorOffsetX: 64, footTrimY: 1 },
  m3_r0_c4: { sheet: 'm3', x: 674, y: 62, w: 152, h: 169, anchorOffsetX: 78, footTrimY: 1 },
  m3_r0_c5: { sheet: 'm3', x: 877, y: 52, w: 109, h: 181, anchorOffsetX: 46, footTrimY: 1 },
  m3_r0_c6: { sheet: 'm3', x: 1020, y: 59, w: 143, h: 172, anchorOffsetX: 63, footTrimY: 1 },
  m3_r0_c7: { sheet: 'm3', x: 1208, y: 59, w: 118, h: 173, anchorOffsetX: 45, footTrimY: 1 },
  m3_r1_c0: { sheet: 'm3', x: 34, y: 311, w: 100, h: 173, anchorOffsetX: 48, footTrimY: 1 },
  m3_r1_c1: { sheet: 'm3', x: 200, y: 312, w: 116, h: 172, anchorOffsetX: 51, footTrimY: 1 },
  m3_r1_c2: { sheet: 'm3', x: 371, y: 339, w: 93, h: 144, anchorOffsetX: 48, footTrimY: 1 },
  m3_r1_c3: { sheet: 'm3', x: 539, y: 340, w: 101, h: 143, anchorOffsetX: 50, footTrimY: 1 },
  m3_r1_c4: { sheet: 'm3', x: 697, y: 310, w: 116, h: 174, anchorOffsetX: 51, footTrimY: 1 },
  m3_r1_c5: { sheet: 'm3', x: 866, y: 312, w: 114, h: 172, anchorOffsetX: 49, footTrimY: 1 },
  m3_r1_c6: { sheet: 'm3', x: 1026, y: 315, w: 132, h: 169, anchorOffsetX: 60, footTrimY: 1 },
  m3_r1_c7: { sheet: 'm3', x: 1190, y: 311, w: 124, h: 173, anchorOffsetX: 56, footTrimY: 1 },
  m3_r2_c0: { sheet: 'm3', x: 16, y: 571, w: 142, h: 150, anchorOffsetX: 60, footTrimY: 1 },
  m3_r2_c1: { sheet: 'm3', x: 179, y: 615, w: 143, h: 115, anchorOffsetX: 65, footTrimY: 1 },
  m3_r2_c2: { sheet: 'm3', x: 344, y: 638, w: 156, h: 92, anchorOffsetX: 70, footTrimY: 1 },
  m3_r2_c3: { sheet: 'm3', x: 523, y: 606, w: 133, h: 126, anchorOffsetX: 74, footTrimY: 1 },
  m3_r2_c4: { sheet: 'm3', x: 706, y: 582, w: 100, h: 145, anchorOffsetX: 53, footTrimY: 1 },
  m3_r2_c5: { sheet: 'm3', x: 842, y: 654, w: 164, h: 78, anchorOffsetX: 71, footTrimY: 1 },
  m3_r2_c6: { sheet: 'm3', x: 1048, y: 553, w: 96, h: 178, anchorOffsetX: 45, footTrimY: 1 },
  m3_r2_c7: { sheet: 'm3', x: 1214, y: 552, w: 104, h: 179, anchorOffsetX: 44, footTrimY: 1 },
  m4_r0_c0: { sheet: 'm4', x: 51, y: 11, w: 66, h: 136, anchorOffsetX: 32, footTrimY: 1 },
  m4_r0_c1: { sheet: 'm4', x: 219, y: 12, w: 67, h: 134, anchorOffsetX: 33, footTrimY: 1 },
  m4_r0_c2: { sheet: 'm4', x: 386, y: 12, w: 63, h: 135, anchorOffsetX: 32, footTrimY: 1 },
  m4_r0_c3: { sheet: 'm4', x: 553, y: 11, w: 65, h: 136, anchorOffsetX: 33, footTrimY: 1 },
  m4_r0_c4: { sheet: 'm4', x: 718, y: 12, w: 78, h: 134, anchorOffsetX: 36, footTrimY: 1 },
  m4_r0_c5: { sheet: 'm4', x: 887, y: 12, w: 76, h: 135, anchorOffsetX: 34, footTrimY: 1 },
  m4_r0_c6: { sheet: 'm4', x: 1054, y: 14, w: 77, h: 133, anchorOffsetX: 35, footTrimY: 1 },
  m4_r0_c7: { sheet: 'm4', x: 1222, y: 12, w: 76, h: 134, anchorOffsetX: 34, footTrimY: 1 },
  m4_r1_c0: { sheet: 'm4', x: 48, y: 162, w: 73, h: 137, anchorOffsetX: 36, footTrimY: 1 },
  m4_r1_c1: { sheet: 'm4', x: 216, y: 162, w: 72, h: 135, anchorOffsetX: 37, footTrimY: 1 },
  m4_r1_c2: { sheet: 'm4', x: 388, y: 162, w: 64, h: 136, anchorOffsetX: 32, footTrimY: 1 },
  m4_r1_c3: { sheet: 'm4', x: 558, y: 162, w: 65, h: 136, anchorOffsetX: 32, footTrimY: 1 },
  m4_r1_c4: { sheet: 'm4', x: 720, y: 162, w: 73, h: 137, anchorOffsetX: 37, footTrimY: 1 },
  m4_r1_c5: { sheet: 'm4', x: 890, y: 162, w: 70, h: 136, anchorOffsetX: 36, footTrimY: 1 },
  m4_r1_c6: { sheet: 'm4', x: 1056, y: 162, w: 71, h: 136, anchorOffsetX: 37, footTrimY: 1 },
  m4_r1_c7: { sheet: 'm4', x: 1222, y: 162, w: 76, h: 137, anchorOffsetX: 39, footTrimY: 1 },
  m4_r2_c0: { sheet: 'm4', x: 49, y: 314, w: 75, h: 136, anchorOffsetX: 34, footTrimY: 1 },
  m4_r2_c1: { sheet: 'm4', x: 218, y: 315, w: 74, h: 135, anchorOffsetX: 33, footTrimY: 1 },
  m4_r2_c2: { sheet: 'm4', x: 386, y: 314, w: 73, h: 136, anchorOffsetX: 33, footTrimY: 1 },
  m4_r2_c3: { sheet: 'm4', x: 554, y: 315, w: 74, h: 135, anchorOffsetX: 33, footTrimY: 1 },
  m4_r2_c4: { sheet: 'm4', x: 722, y: 315, w: 74, h: 135, anchorOffsetX: 33, footTrimY: 1 },
  m4_r2_c5: { sheet: 'm4', x: 890, y: 315, w: 74, h: 135, anchorOffsetX: 34, footTrimY: 1 },
  m4_r2_c6: { sheet: 'm4', x: 1058, y: 314, w: 74, h: 136, anchorOffsetX: 33, footTrimY: 1 },
  m4_r2_c7: { sheet: 'm4', x: 1224, y: 315, w: 75, h: 135, anchorOffsetX: 34, footTrimY: 1 },
  m4_r3_c0: { sheet: 'm4', x: 39, y: 466, w: 94, h: 134, anchorOffsetX: 51, footTrimY: 1 },
  m4_r3_c1: { sheet: 'm4', x: 210, y: 466, w: 91, h: 134, anchorOffsetX: 49, footTrimY: 1 },
  m4_r3_c2: { sheet: 'm4', x: 372, y: 466, w: 98, h: 133, anchorOffsetX: 55, footTrimY: 1 },
  m4_r3_c3: { sheet: 'm4', x: 543, y: 466, w: 95, h: 134, anchorOffsetX: 51, footTrimY: 1 },
  m4_r3_c4: { sheet: 'm4', x: 715, y: 466, w: 91, h: 135, anchorOffsetX: 48, footTrimY: 1 },
  m4_r3_c5: { sheet: 'm4', x: 898, y: 466, w: 74, h: 134, anchorOffsetX: 35, footTrimY: 1 },
  m4_r3_c6: { sheet: 'm4', x: 1045, y: 466, w: 94, h: 134, anchorOffsetX: 54, footTrimY: 1 },
  m4_r3_c7: { sheet: 'm4', x: 1214, y: 466, w: 95, h: 135, anchorOffsetX: 52, footTrimY: 1 },
  m4_r4_c0: { sheet: 'm4', x: 43, y: 614, w: 77, h: 136, anchorOffsetX: 37, footTrimY: 1 },
  m4_r4_c1: { sheet: 'm4', x: 206, y: 617, w: 79, h: 134, anchorOffsetX: 38, footTrimY: 1 },
  m4_r4_c2: { sheet: 'm4', x: 373, y: 623, w: 91, h: 128, anchorOffsetX: 39, footTrimY: 1 },
  m4_r4_c3: { sheet: 'm4', x: 549, y: 618, w: 77, h: 133, anchorOffsetX: 35, footTrimY: 1 },
  m4_r4_c4: { sheet: 'm4', x: 719, y: 620, w: 77, h: 131, anchorOffsetX: 35, footTrimY: 1 },
  m4_r4_c5: { sheet: 'm4', x: 890, y: 627, w: 74, h: 123, anchorOffsetX: 33, footTrimY: 1 },
  m4_r4_c6: { sheet: 'm4', x: 1056, y: 632, w: 76, h: 117, anchorOffsetX: 35, footTrimY: 1 },
  m4_r4_c7: { sheet: 'm4', x: 1224, y: 632, w: 76, h: 118, anchorOffsetX: 35, footTrimY: 1 },
  m5_r0_c0: { sheet: 'm5', x: 2, y: 30, w: 122, h: 92, anchorOffsetX: 82, footTrimY: -61 },
  m5_r0_c1: { sheet: 'm5', x: 178, y: 35, w: 115, h: 141, anchorOffsetX: 62, footTrimY: -9 },
  m5_r0_c2: { sheet: 'm5', x: 354, y: 40, w: 93, h: 138, anchorOffsetX: 50, footTrimY: -11 },
  m5_r0_c3: { sheet: 'm5', x: 526, y: 40, w: 97, h: 139, anchorOffsetX: 53, footTrimY: -9 },
  m5_r0_c4: { sheet: 'm5', x: 698, y: 39, w: 95, h: 143, anchorOffsetX: 53, footTrimY: -7 },
  m5_r0_c5: { sheet: 'm5', x: 870, y: 38, w: 94, h: 145, anchorOffsetX: 53, footTrimY: -5 },
  m5_r0_c6: { sheet: 'm5', x: 1042, y: 37, w: 92, h: 146, anchorOffsetX: 50, footTrimY: -2 },
  m5_r0_c7: { sheet: 'm5', x: 1210, y: 37, w: 92, h: 146, anchorOffsetX: 50, footTrimY: -5 },
  m5_r1_c0: { sheet: 'm5', x: 34, y: 218, w: 92, h: 148, anchorOffsetX: 50, footTrimY: -6 },
  m5_r1_c1: { sheet: 'm5', x: 203, y: 218, w: 93, h: 147, anchorOffsetX: 49, footTrimY: -8 },
  m5_r1_c2: { sheet: 'm5', x: 370, y: 218, w: 96, h: 146, anchorOffsetX: 50, footTrimY: -9 },
  m5_r1_c3: { sheet: 'm5', x: 536, y: 218, w: 100, h: 144, anchorOffsetX: 51, footTrimY: -11 },
  m5_r1_c4: { sheet: 'm5', x: 702, y: 218, w: 104, h: 142, anchorOffsetX: 52, footTrimY: -11 },
  m5_r1_c5: { sheet: 'm5', x: 868, y: 218, w: 108, h: 140, anchorOffsetX: 51, footTrimY: -15 },
  m5_r1_c6: { sheet: 'm5', x: 1035, y: 218, w: 107, h: 139, anchorOffsetX: 51, footTrimY: -16 },
  m5_r1_c7: { sheet: 'm5', x: 1202, y: 221, w: 104, h: 146, anchorOffsetX: 55, footTrimY: -6 },
  m5_r2_c0: { sheet: 'm5', x: 26, y: 392, w: 106, h: 164, anchorOffsetX: 53, footTrimY: 3 },
  m5_r2_c1: { sheet: 'm5', x: 201, y: 392, w: 103, h: 162, anchorOffsetX: 51, footTrimY: 1 },
  m5_r2_c2: { sheet: 'm5', x: 371, y: 392, w: 101, h: 162, anchorOffsetX: 49, footTrimY: 1 },
  m5_r2_c3: { sheet: 'm5', x: 540, y: 392, w: 93, h: 163, anchorOffsetX: 48, footTrimY: 2 },
  m5_r2_c4: { sheet: 'm5', x: 709, y: 396, w: 101, h: 147, anchorOffsetX: 49, footTrimY: -42 },
  m5_r2_c5: { sheet: 'm5', x: 872, y: 398, w: 100, h: 143, anchorOffsetX: 55, footTrimY: -38 },
  m5_r2_c6: { sheet: 'm5', x: 1036, y: 405, w: 118, h: 137, anchorOffsetX: 59, footTrimY: -31 },
  m5_r2_c7: { sheet: 'm5', x: 1210, y: 425, w: 98, h: 120, anchorOffsetX: 46, footTrimY: -22 },
  m5_r3_c0: { sheet: 'm5', x: 43, y: 602, w: 87, h: 132, anchorOffsetX: 43, footTrimY: -20 },
  m5_r3_c1: { sheet: 'm5', x: 200, y: 608, w: 98, h: 132, anchorOffsetX: 51, footTrimY: -12 },
  m5_r3_c2: { sheet: 'm5', x: 370, y: 617, w: 93, h: 132, anchorOffsetX: 50, footTrimY: -1 },
  m5_r3_c3: { sheet: 'm5', x: 540, y: 622, w: 93, h: 128, anchorOffsetX: 48, footTrimY: 0 },
  m5_r3_c4: { sheet: 'm5', x: 698, y: 635, w: 108, h: 115, anchorOffsetX: 60, footTrimY: 1 },
  m5_r3_c5: { sheet: 'm5', x: 889, y: 636, w: 76, h: 113, anchorOffsetX: 37, footTrimY: 1 },
  m5_r3_c6: { sheet: 'm5', x: 1056, y: 634, w: 73, h: 115, anchorOffsetX: 36, footTrimY: 1 },
  m5_r3_c7: { sheet: 'm5', x: 1212, y: 627, w: 85, h: 122, anchorOffsetX: 45, footTrimY: 1 },
  m6_r0_c0: { sheet: 'm6', x: 40, y: 26, w: 82, h: 122, anchorOffsetX: 44, footTrimY: 1 },
  m6_r0_c1: { sheet: 'm6', x: 207, y: 17, w: 85, h: 131, anchorOffsetX: 45, footTrimY: 1 },
  m6_r0_c2: { sheet: 'm6', x: 377, y: 10, w: 82, h: 137, anchorOffsetX: 42, footTrimY: 1 },
  m6_r0_c3: { sheet: 'm6', x: 541, y: 7, w: 90, h: 133, anchorOffsetX: 46, footTrimY: -8 },
  m6_r0_c4: { sheet: 'm6', x: 702, y: 13, w: 105, h: 135, anchorOffsetX: 56, footTrimY: 1 },
  m6_r0_c5: { sheet: 'm6', x: 874, y: 22, w: 94, h: 126, anchorOffsetX: 51, footTrimY: 1 },
  m6_r0_c6: { sheet: 'm6', x: 1045, y: 32, w: 84, h: 116, anchorOffsetX: 46, footTrimY: 1 },
  m6_r0_c7: { sheet: 'm6', x: 1219, y: 12, w: 70, h: 136, anchorOffsetX: 35, footTrimY: 1 },
  m6_r1_c0: { sheet: 'm6', x: 40, y: 177, w: 82, h: 122, anchorOffsetX: 45, footTrimY: 1 },
  m6_r1_c1: { sheet: 'm6', x: 205, y: 172, w: 96, h: 126, anchorOffsetX: 49, footTrimY: 1 },
  m6_r1_c2: { sheet: 'm6', x: 373, y: 165, w: 97, h: 131, anchorOffsetX: 49, footTrimY: 1 },
  m6_r1_c3: { sheet: 'm6', x: 542, y: 161, w: 94, h: 125, anchorOffsetX: 49, footTrimY: 1 },
  m6_r1_c4: { sheet: 'm6', x: 710, y: 169, w: 90, h: 130, anchorOffsetX: 51, footTrimY: 1 },
  m6_r1_c5: { sheet: 'm6', x: 879, y: 176, w: 87, h: 124, anchorOffsetX: 49, footTrimY: 1 },
  m6_r1_c6: { sheet: 'm6', x: 1045, y: 185, w: 87, h: 114, anchorOffsetX: 49, footTrimY: 1 },
  m6_r1_c7: { sheet: 'm6', x: 1225, y: 163, w: 68, h: 135, anchorOffsetX: 34, footTrimY: 1 },
  m6_r2_c0: { sheet: 'm6', x: 41, y: 326, w: 81, h: 124, anchorOffsetX: 43, footTrimY: 1 },
  m6_r2_c1: { sheet: 'm6', x: 206, y: 323, w: 88, h: 126, anchorOffsetX: 46, footTrimY: 1 },
  m6_r2_c2: { sheet: 'm6', x: 370, y: 314, w: 91, h: 136, anchorOffsetX: 42, footTrimY: 1 },
  m6_r2_c3: { sheet: 'm6', x: 540, y: 309, w: 89, h: 132, anchorOffsetX: 44, footTrimY: -9 },
  m6_r2_c4: { sheet: 'm6', x: 708, y: 315, w: 100, h: 131, anchorOffsetX: 46, footTrimY: -4 },
  m6_r2_c5: { sheet: 'm6', x: 878, y: 322, w: 95, h: 128, anchorOffsetX: 45, footTrimY: 1 },
  m6_r2_c6: { sheet: 'm6', x: 1048, y: 334, w: 83, h: 116, anchorOffsetX: 46, footTrimY: 1 },
  m6_r2_c7: { sheet: 'm6', x: 1219, y: 315, w: 72, h: 135, anchorOffsetX: 37, footTrimY: 1 },
  m6_r3_c0: { sheet: 'm6', x: 44, y: 467, w: 82, h: 133, anchorOffsetX: 40, footTrimY: 1 },
  m6_r3_c1: { sheet: 'm6', x: 206, y: 468, w: 103, h: 132, anchorOffsetX: 46, footTrimY: 1 },
  m6_r3_c2: { sheet: 'm6', x: 374, y: 468, w: 116, h: 132, anchorOffsetX: 45, footTrimY: 1 },
  m6_r3_c3: { sheet: 'm6', x: 546, y: 467, w: 82, h: 133, anchorOffsetX: 40, footTrimY: 1 },
  m6_r3_c4: { sheet: 'm6', x: 713, y: 468, w: 83, h: 132, anchorOffsetX: 45, footTrimY: 1 },
  m6_r3_c5: { sheet: 'm6', x: 874, y: 468, w: 117, h: 132, anchorOffsetX: 52, footTrimY: 1 },
  m6_r3_c6: { sheet: 'm6', x: 1042, y: 468, w: 132, h: 132, anchorOffsetX: 55, footTrimY: 1 },
  m6_r3_c7: { sheet: 'm6', x: 1219, y: 467, w: 83, h: 133, anchorOffsetX: 41, footTrimY: 1 },
  m6_r4_c0: { sheet: 'm6', x: 44, y: 614, w: 77, h: 138, anchorOffsetX: 35, footTrimY: 1 },
  m6_r4_c1: { sheet: 'm6', x: 197, y: 618, w: 97, h: 132, anchorOffsetX: 46, footTrimY: 1 },
  m6_r4_c2: { sheet: 'm6', x: 365, y: 618, w: 121, h: 133, anchorOffsetX: 47, footTrimY: 1 },
  m6_r4_c3: { sheet: 'm6', x: 542, y: 618, w: 79, h: 133, anchorOffsetX: 40, footTrimY: 1 },
  m6_r4_c4: { sheet: 'm6', x: 713, y: 616, w: 89, h: 136, anchorOffsetX: 38, footTrimY: 1 },
  m6_r4_c5: { sheet: 'm6', x: 868, y: 618, w: 108, h: 132, anchorOffsetX: 47, footTrimY: 1 },
  m6_r4_c6: { sheet: 'm6', x: 1034, y: 619, w: 138, h: 132, anchorOffsetX: 54, footTrimY: 1 },
  m6_r4_c7: { sheet: 'm6', x: 1215, y: 620, w: 80, h: 131, anchorOffsetX: 42, footTrimY: 1 },
  m7_r0_c0: { sheet: 'm7', x: 16, y: 76, w: 134, h: 162, anchorOffsetX: 73, footTrimY: 1 },
  m7_r0_c1: { sheet: 'm7', x: 195, y: 50, w: 115, h: 184, anchorOffsetX: 57, footTrimY: 1 },
  m7_r0_c2: { sheet: 'm7', x: 368, y: 37, w: 103, h: 200, anchorOffsetX: 51, footTrimY: 1 },
  m7_r0_c3: { sheet: 'm7', x: 539, y: 30, w: 92, h: 205, anchorOffsetX: 47, footTrimY: 1 },
  m7_r0_c4: { sheet: 'm7', x: 707, y: 30, w: 95, h: 205, anchorOffsetX: 47, footTrimY: 1 },
  m7_r0_c5: { sheet: 'm7', x: 876, y: 30, w: 90, h: 205, anchorOffsetX: 45, footTrimY: 1 },
  m7_r0_c6: { sheet: 'm7', x: 1044, y: 30, w: 90, h: 205, anchorOffsetX: 45, footTrimY: 1 },
  m7_r0_c7: { sheet: 'm7', x: 1211, y: 30, w: 91, h: 205, anchorOffsetX: 46, footTrimY: 1 },
  m7_r1_c0: { sheet: 'm7', x: 32, y: 284, w: 107, h: 203, anchorOffsetX: 48, footTrimY: 1 },
  m7_r1_c1: { sheet: 'm7', x: 202, y: 284, w: 103, h: 204, anchorOffsetX: 47, footTrimY: 1 },
  m7_r1_c2: { sheet: 'm7', x: 371, y: 284, w: 103, h: 204, anchorOffsetX: 46, footTrimY: 1 },
  m7_r1_c3: { sheet: 'm7', x: 538, y: 284, w: 106, h: 204, anchorOffsetX: 47, footTrimY: 1 },
  m7_r1_c4: { sheet: 'm7', x: 702, y: 284, w: 113, h: 204, anchorOffsetX: 51, footTrimY: 1 },
  m7_r1_c5: { sheet: 'm7', x: 872, y: 284, w: 110, h: 204, anchorOffsetX: 50, footTrimY: 1 },
  m7_r1_c6: { sheet: 'm7', x: 1040, y: 284, w: 108, h: 204, anchorOffsetX: 50, footTrimY: 1 },
  m7_r1_c7: { sheet: 'm7', x: 1207, y: 284, w: 110, h: 204, anchorOffsetX: 51, footTrimY: 1 },
  m7_r2_c0: { sheet: 'm7', x: 30, y: 536, w: 111, h: 204, anchorOffsetX: 51, footTrimY: 1 },
  m7_r2_c1: { sheet: 'm7', x: 198, y: 536, w: 110, h: 204, anchorOffsetX: 51, footTrimY: 1 },
  m7_r2_c2: { sheet: 'm7', x: 366, y: 536, w: 111, h: 204, anchorOffsetX: 51, footTrimY: 1 },
  m7_r2_c3: { sheet: 'm7', x: 534, y: 536, w: 110, h: 204, anchorOffsetX: 51, footTrimY: 1 },
  m7_r2_c4: { sheet: 'm7', x: 702, y: 536, w: 111, h: 204, anchorOffsetX: 51, footTrimY: 1 },
  m7_r2_c5: { sheet: 'm7', x: 870, y: 536, w: 110, h: 204, anchorOffsetX: 51, footTrimY: 1 },
  m8_r0_c0: { sheet: 'm8', x: 52, y: 22, w: 73, h: 125, anchorOffsetX: 32, footTrimY: 1 },
  m8_r0_c1: { sheet: 'm8', x: 218, y: 14, w: 70, h: 133, anchorOffsetX: 33, footTrimY: 1 },
  m8_r0_c2: { sheet: 'm8', x: 386, y: 14, w: 78, h: 133, anchorOffsetX: 34, footTrimY: 1 },
  m8_r0_c3: { sheet: 'm8', x: 553, y: 12, w: 77, h: 135, anchorOffsetX: 35, footTrimY: 1 },
  m8_r0_c4: { sheet: 'm8', x: 720, y: 13, w: 77, h: 134, anchorOffsetX: 35, footTrimY: 1 },
  m8_r0_c5: { sheet: 'm8', x: 888, y: 14, w: 78, h: 133, anchorOffsetX: 35, footTrimY: 1 },
  m8_r0_c6: { sheet: 'm8', x: 1057, y: 13, w: 65, h: 134, anchorOffsetX: 32, footTrimY: 1 },
  m8_r0_c7: { sheet: 'm8', x: 1223, y: 12, w: 65, h: 135, anchorOffsetX: 32, footTrimY: 1 },
  m8_r1_c0: { sheet: 'm8', x: 30, y: 164, w: 103, h: 135, anchorOffsetX: 52, footTrimY: 1 },
  m8_r1_c1: { sheet: 'm8', x: 188, y: 164, w: 127, h: 135, anchorOffsetX: 62, footTrimY: 1 },
  m8_r1_c2: { sheet: 'm8', x: 356, y: 164, w: 126, h: 135, anchorOffsetX: 62, footTrimY: 1 },
  m8_r1_c3: { sheet: 'm8', x: 519, y: 164, w: 139, h: 135, anchorOffsetX: 67, footTrimY: 1 },
  m8_r1_c4: { sheet: 'm8', x: 681, y: 164, w: 150, h: 135, anchorOffsetX: 73, footTrimY: 1 },
  m8_r1_c5: { sheet: 'm8', x: 846, y: 164, w: 157, h: 135, anchorOffsetX: 76, footTrimY: 1 },
  m8_r1_c6: { sheet: 'm8', x: 1012, y: 164, w: 162, h: 135, anchorOffsetX: 79, footTrimY: 1 },
  m8_r1_c7: { sheet: 'm8', x: 1194, y: 164, w: 132, h: 135, anchorOffsetX: 64, footTrimY: 1 },
  m8_r2_c0: { sheet: 'm8', x: 18, y: 315, w: 132, h: 135, anchorOffsetX: 65, footTrimY: 1 },
  m8_r2_c1: { sheet: 'm8', x: 182, y: 315, w: 138, h: 135, anchorOffsetX: 68, footTrimY: 1 },
  m8_r2_c2: { sheet: 'm8', x: 344, y: 315, w: 151, h: 135, anchorOffsetX: 74, footTrimY: 1 },
  m8_r2_c3: { sheet: 'm8', x: 511, y: 315, w: 154, h: 135, anchorOffsetX: 76, footTrimY: 1 },
  m8_r2_c4: { sheet: 'm8', x: 676, y: 315, w: 158, h: 135, anchorOffsetX: 78, footTrimY: 1 },
  m8_r2_c5: { sheet: 'm8', x: 845, y: 315, w: 157, h: 135, anchorOffsetX: 77, footTrimY: 1 },
  m8_r2_c6: { sheet: 'm8', x: 1012, y: 315, w: 160, h: 135, anchorOffsetX: 79, footTrimY: 1 },
  m8_r2_c7: { sheet: 'm8', x: 1195, y: 315, w: 129, h: 135, anchorOffsetX: 63, footTrimY: 1 },
  m8_r3_c0: { sheet: 'm8', x: 18, y: 466, w: 132, h: 136, anchorOffsetX: 64, footTrimY: 1 },
  m8_r3_c1: { sheet: 'm8', x: 217, y: 466, w: 71, h: 136, anchorOffsetX: 34, footTrimY: 1 },
  m8_r3_c2: { sheet: 'm8', x: 376, y: 466, w: 86, h: 136, anchorOffsetX: 43, footTrimY: 1 },
  m8_r3_c3: { sheet: 'm8', x: 541, y: 466, w: 87, h: 136, anchorOffsetX: 44, footTrimY: 1 },
  m8_r3_c4: { sheet: 'm8', x: 690, y: 466, w: 112, h: 136, anchorOffsetX: 59, footTrimY: 1 },
  m8_r3_c5: { sheet: 'm8', x: 850, y: 466, w: 147, h: 136, anchorOffsetX: 72, footTrimY: 1 },
  m8_r3_c6: { sheet: 'm8', x: 1030, y: 466, w: 123, h: 136, anchorOffsetX: 60, footTrimY: 1 },
  m8_r3_c7: { sheet: 'm8', x: 1207, y: 466, w: 103, h: 136, anchorOffsetX: 51, footTrimY: 1 },
  m8_r4_c0: { sheet: 'm8', x: 35, y: 618, w: 95, h: 134, anchorOffsetX: 47, footTrimY: 1 },
  m8_r4_c1: { sheet: 'm8', x: 206, y: 618, w: 90, h: 134, anchorOffsetX: 44, footTrimY: 1 },
  m8_r4_c2: { sheet: 'm8', x: 371, y: 618, w: 97, h: 134, anchorOffsetX: 47, footTrimY: 1 },
  m8_r4_c3: { sheet: 'm8', x: 541, y: 618, w: 85, h: 133, anchorOffsetX: 42, footTrimY: 1 },
  m8_r4_c4: { sheet: 'm8', x: 710, y: 620, w: 88, h: 130, anchorOffsetX: 44, footTrimY: 1 },
  m8_r4_c5: { sheet: 'm8', x: 887, y: 621, w: 77, h: 129, anchorOffsetX: 36, footTrimY: 1 },
  m8_r4_c6: { sheet: 'm8', x: 1056, y: 623, w: 76, h: 128, anchorOffsetX: 35, footTrimY: 1 },
  m8_r4_c7: { sheet: 'm8', x: 1225, y: 622, w: 75, h: 129, anchorOffsetX: 34, footTrimY: 1 },
  m9_r0_c0: { sheet: 'm9', x: 44, y: 13, w: 88, h: 134, anchorOffsetX: 38, footTrimY: 1 },
  m9_r0_c1: { sheet: 'm9', x: 198, y: 13, w: 104, h: 134, anchorOffsetX: 52, footTrimY: 1 },
  m9_r0_c2: { sheet: 'm9', x: 362, y: 13, w: 110, h: 134, anchorOffsetX: 54, footTrimY: 1 },
  m9_r0_c3: { sheet: 'm9', x: 540, y: 14, w: 95, h: 133, anchorOffsetX: 45, footTrimY: 1 },
  m9_r0_c4: { sheet: 'm9', x: 712, y: 18, w: 84, h: 129, anchorOffsetX: 42, footTrimY: 1 },
  m9_r0_c5: { sheet: 'm9', x: 881, y: 15, w: 85, h: 132, anchorOffsetX: 41, footTrimY: 1 },
  m9_r0_c6: { sheet: 'm9', x: 1048, y: 15, w: 82, h: 132, anchorOffsetX: 41, footTrimY: 1 },
  m9_r0_c7: { sheet: 'm9', x: 1215, y: 15, w: 83, h: 132, anchorOffsetX: 41, footTrimY: 1 },
  m9_r1_c0: { sheet: 'm9', x: 48, y: 170, w: 68, h: 128, anchorOffsetX: 35, footTrimY: 1 },
  m9_r1_c1: { sheet: 'm9', x: 204, y: 182, w: 91, h: 116, anchorOffsetX: 48, footTrimY: 1 },
  m9_r1_c2: { sheet: 'm9', x: 370, y: 187, w: 103, h: 111, anchorOffsetX: 51, footTrimY: 1 },
  m9_r1_c3: { sheet: 'm9', x: 532, y: 188, w: 110, h: 110, anchorOffsetX: 58, footTrimY: 1 },
  m9_r1_c4: { sheet: 'm9', x: 696, y: 188, w: 112, h: 110, anchorOffsetX: 61, footTrimY: 1 },
  m9_r1_c5: { sheet: 'm9', x: 869, y: 182, w: 109, h: 117, anchorOffsetX: 55, footTrimY: 1 },
  m9_r1_c6: { sheet: 'm9', x: 1034, y: 180, w: 112, h: 119, anchorOffsetX: 58, footTrimY: 1 },
  m9_r1_c7: { sheet: 'm9', x: 1212, y: 167, w: 96, h: 131, anchorOffsetX: 46, footTrimY: 1 },
  m9_r2_c0: { sheet: 'm9', x: 36, y: 316, w: 95, h: 134, anchorOffsetX: 46, footTrimY: 1 },
  m9_r2_c1: { sheet: 'm9', x: 207, y: 316, w: 91, h: 134, anchorOffsetX: 43, footTrimY: 1 },
  m9_r2_c2: { sheet: 'm9', x: 376, y: 316, w: 89, h: 134, anchorOffsetX: 42, footTrimY: 1 },
  m9_r2_c3: { sheet: 'm9', x: 544, y: 316, w: 86, h: 134, anchorOffsetX: 42, footTrimY: 1 },
  m9_r2_c4: { sheet: 'm9', x: 714, y: 316, w: 84, h: 134, anchorOffsetX: 40, footTrimY: 1 },
  m9_r2_c5: { sheet: 'm9', x: 882, y: 316, w: 86, h: 134, anchorOffsetX: 40, footTrimY: 1 },
  m9_r2_c6: { sheet: 'm9', x: 1042, y: 316, w: 100, h: 134, anchorOffsetX: 48, footTrimY: 1 },
  m9_r2_c7: { sheet: 'm9', x: 1210, y: 316, w: 98, h: 134, anchorOffsetX: 48, footTrimY: 1 },
  m9_r3_c0: { sheet: 'm9', x: 30, y: 467, w: 107, h: 136, anchorOffsetX: 52, footTrimY: 1 },
  m9_r3_c1: { sheet: 'm9', x: 203, y: 467, w: 96, h: 136, anchorOffsetX: 47, footTrimY: 1 },
  m9_r3_c2: { sheet: 'm9', x: 377, y: 465, w: 83, h: 138, anchorOffsetX: 41, footTrimY: 1 },
  m9_r3_c3: { sheet: 'm9', x: 545, y: 465, w: 84, h: 138, anchorOffsetX: 42, footTrimY: 1 },
  m9_r3_c4: { sheet: 'm9', x: 715, y: 463, w: 81, h: 139, anchorOffsetX: 40, footTrimY: 1 },
  m9_r3_c5: { sheet: 'm9', x: 880, y: 461, w: 86, h: 140, anchorOffsetX: 43, footTrimY: 1 },
  m9_r3_c6: { sheet: 'm9', x: 1049, y: 460, w: 85, h: 140, anchorOffsetX: 43, footTrimY: 1 },
  m9_r3_c7: { sheet: 'm9', x: 1224, y: 460, w: 70, h: 140, anchorOffsetX: 35, footTrimY: 1 },
  m9_r4_c0: { sheet: 'm9', x: 31, y: 625, w: 123, h: 127, anchorOffsetX: 56, footTrimY: 1 },
  m9_r4_c1: { sheet: 'm9', x: 184, y: 635, w: 135, h: 117, anchorOffsetX: 69, footTrimY: 1 },
  m9_r4_c2: { sheet: 'm9', x: 360, y: 636, w: 113, h: 116, anchorOffsetX: 59, footTrimY: 1 },
  m9_r4_c3: { sheet: 'm9', x: 540, y: 630, w: 92, h: 121, anchorOffsetX: 47, footTrimY: 1 },
  m9_r4_c4: { sheet: 'm9', x: 704, y: 622, w: 102, h: 129, anchorOffsetX: 49, footTrimY: 1 },
  m9_r4_c5: { sheet: 'm9', x: 872, y: 619, w: 99, h: 132, anchorOffsetX: 49, footTrimY: 1 },
  m9_r4_c6: { sheet: 'm9', x: 1048, y: 620, w: 82, h: 131, anchorOffsetX: 41, footTrimY: 1 },
  m9_r4_c7: { sheet: 'm9', x: 1223, y: 618, w: 78, h: 133, anchorOffsetX: 35, footTrimY: 1 },
} satisfies Record<string, ReedSpriteSpec>;

export const REED_SPRITE_RECTS: Record<ReedSpriteKey, ReedSpriteSpec> = {
  ...RAW_CELLS,
  front: RAW_CELLS.m4_r0_c0,
  back: RAW_CELLS.m4_r0_c1,
  side: RAW_CELLS.m4_r0_c2,
  threeQuarter: RAW_CELLS.m4_r0_c3,
};

export const REED_SPRITE_WORLD_SCALE = 0.90;

export const REED_ENTRY_FRAME_COUNT = 150;

export const REED_ANIMATION_FRAME_COUNTS: Record<ReedAnimationKey, number> = {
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
  elasticSnap: 20,
  hammerFist: 24,
  elasticRestraint: 22,
  elasticCoil: 24,
  elasticSlam: 28,
  teleport: REED_ENTRY_FRAME_COUNT,
  victory: 24,
};

const PRIORITY_BAKE_ORDER: ReedAnimationKey[] = [
  'teleport',
  'idle',
  'walk',
  'run',
  'dash',
  'elasticSnap',
  'hammerFist',
  'elasticRestraint',
  'elasticCoil',
  'elasticSlam',
  'jump',
  'fall',
  'land',
  'crouch',
  'block',
  'hurt',
  'defeated',
  'victory',
];

const ENTRY_SEQUENCE: ReedSpriteKey[] = [
  // m1 (48 frames): Overhead steel bar materializes -> elastic blue arm stretches in from left & locks grip
  'm1_r0_c2', 'm1_r0_c2', 'm1_r0_c3', 'm1_r0_c4', 'm1_r0_c5', 'm1_r0_c6', 'm1_r0_c7', 'm1_r0_c7',
  'm1_r1_c1', 'm1_r1_c1', 'm1_r1_c4', 'm1_r1_c5', 'm1_r1_c6', 'm1_r1_c7',
  'm1_r2_c0', 'm1_r2_c0', 'm1_r2_c1', 'm1_r2_c2', 'm1_r2_c2', 'm1_r2_c3', 'm1_r2_c3', 'm1_r2_c4',
  'm1_r2_c4', 'm1_r2_c5', 'm1_r2_c6', 'm1_r2_c7', 'm1_r3_c0', 'm1_r3_c0', 'm1_r3_c1', 'm1_r3_c1',
  'm1_r3_c2', 'm1_r3_c2', 'm1_r3_c3', 'm1_r3_c3', 'm1_r3_c4', 'm1_r3_c4', 'm1_r3_c5', 'm1_r3_c6',
  'm1_r3_c7', 'm1_r4_c0', 'm1_r4_c1', 'm1_r4_c2', 'm1_r4_c3', 'm1_r4_c4', 'm1_r4_c5', 'm1_r4_c6',
  'm1_r4_c7', 'm1_r4_c7',
  // m5 (58 frames): Pulls body in beneath bar -> builds swing momentum -> releases into midair flip -> lands with sparks
  'm5_r0_c0', 'm5_r0_c0', 'm5_r0_c1', 'm5_r0_c1', 'm5_r0_c2', 'm5_r0_c2', 'm5_r0_c3', 'm5_r0_c3',
  'm5_r0_c4', 'm5_r0_c4', 'm5_r0_c5', 'm5_r0_c5', 'm5_r0_c6', 'm5_r0_c6', 'm5_r0_c7', 'm5_r0_c7',
  'm5_r1_c0', 'm5_r1_c0', 'm5_r1_c1', 'm5_r1_c1', 'm5_r1_c2', 'm5_r1_c2', 'm5_r1_c3', 'm5_r1_c3',
  'm5_r1_c4', 'm5_r1_c4', 'm5_r1_c5', 'm5_r1_c5', 'm5_r1_c6', 'm5_r1_c6', 'm5_r1_c7', 'm5_r1_c7',
  'm5_r2_c0', 'm5_r2_c0', 'm5_r2_c1', 'm5_r2_c1', 'm5_r2_c2', 'm5_r2_c2', 'm5_r2_c3', 'm5_r2_c3',
  'm5_r2_c4', 'm5_r2_c4', 'm5_r2_c5', 'm5_r2_c5', 'm5_r2_c6', 'm5_r2_c6', 'm5_r2_c7', 'm5_r2_c7',
  'm5_r3_c0', 'm5_r3_c0', 'm5_r3_c1', 'm5_r3_c1', 'm5_r3_c2', 'm5_r3_c2', 'm5_r3_c3', 'm5_r3_c3',
  'm5_r3_c4', 'm5_r3_c4',
  // m7 (44 frames): Rises smoothly from impact crouch -> steps forward -> assumes Fantastic Four battle guard
  'm7_r0_c0', 'm7_r0_c0', 'm7_r0_c1', 'm7_r0_c1', 'm7_r0_c2', 'm7_r0_c2', 'm7_r0_c3', 'm7_r0_c3',
  'm7_r0_c4', 'm7_r0_c4', 'm7_r0_c5', 'm7_r0_c5', 'm7_r0_c6', 'm7_r0_c6', 'm7_r0_c7', 'm7_r0_c7',
  'm7_r1_c0', 'm7_r1_c0', 'm7_r1_c1', 'm7_r1_c1', 'm7_r1_c2', 'm7_r1_c2', 'm7_r1_c3', 'm7_r1_c3',
  'm7_r1_c4', 'm7_r1_c4', 'm7_r1_c5', 'm7_r1_c5', 'm7_r1_c6', 'm7_r1_c6', 'm7_r1_c7', 'm7_r1_c7',
  'm7_r2_c0', 'm7_r2_c0', 'm7_r2_c1', 'm7_r2_c1', 'm7_r2_c2', 'm7_r2_c2', 'm7_r2_c3', 'm7_r2_c3',
  'm7_r2_c4', 'm7_r2_c4', 'm7_r2_c5', 'm7_r2_c5',
];

const IDLE_SEQUENCE: ReedSpriteKey[] = [
  'm4_r0_c4', 'm4_r0_c5', 'm4_r0_c6', 'm4_r0_c7', 'm7_r2_c2', 'm7_r2_c3', 'm7_r2_c4', 'm7_r2_c5',
  'm7_r2_c4', 'm7_r2_c3', 'm4_r0_c7', 'm4_r0_c6',
];

const WALK_SEQUENCE: ReedSpriteKey[] = [
  'm4_r1_c0', 'm4_r1_c1', 'm4_r1_c2', 'm4_r1_c3', 'm4_r1_c4', 'm4_r1_c5', 'm4_r1_c6', 'm4_r1_c7',
];

const RUN_SEQUENCE: ReedSpriteKey[] = [
  'm4_r3_c0', 'm4_r3_c1', 'm4_r3_c2', 'm4_r3_c3', 'm4_r3_c4', 'm4_r3_c5', 'm4_r3_c6', 'm4_r3_c7',
];

const DASH_SEQUENCE: ReedSpriteKey[] = [
  'm6_r1_c0', 'm6_r1_c1', 'm6_r1_c2', 'm6_r1_c3', 'm6_r1_c4', 'm6_r1_c5', 'm6_r1_c6', 'm6_r1_c7',
];

const JUMP_SEQUENCE: ReedSpriteKey[] = [
  'm6_r0_c0', 'm6_r0_c1', 'm6_r0_c2', 'm6_r0_c3', 'm6_r0_c4',
];

const FALL_SEQUENCE: ReedSpriteKey[] = [
  'm6_r0_c5', 'm6_r0_c6', 'm6_r2_c2', 'm6_r2_c3', 'm6_r2_c4',
];

const LAND_SEQUENCE: ReedSpriteKey[] = [
  'm6_r2_c5', 'm6_r2_c6', 'm6_r2_c7', 'm4_r4_c3', 'm4_r4_c4',
];

const CROUCH_SEQUENCE: ReedSpriteKey[] = [
  'm4_r4_c4', 'm4_r4_c5', 'm4_r4_c6', 'm4_r4_c7',
];

const BLOCK_SEQUENCE: ReedSpriteKey[] = [
  'm3_r1_c0', 'm3_r1_c1', 'm3_r1_c2', 'm3_r1_c3',
];

const HURT_SEQUENCE: ReedSpriteKey[] = [
  'm3_r1_c4', 'm3_r1_c5', 'm3_r1_c6', 'm3_r1_c7',
];

const DEFEATED_SEQUENCE: ReedSpriteKey[] = [
  'm3_r2_c0', 'm3_r2_c1', 'm3_r2_c2', 'm3_r2_c3', 'm3_r2_c5',
];

const ELASTIC_SNAP_SEQUENCE: ReedSpriteKey[] = [
  'm6_r3_c0', 'm6_r3_c1', 'm6_r3_c2', 'm6_r3_c3', 'm6_r3_c4', 'm6_r3_c5', 'm6_r3_c6', 'm6_r3_c7',
];

const HAMMER_FIST_SEQUENCE: ReedSpriteKey[] = [
  'm2_r0_c0', 'm2_r0_c1', 'm2_r0_c2', 'm2_r0_c3', 'm2_r0_c4', 'm2_r0_c5', 'm2_r0_c6', 'm2_r0_c7',
  'm6_r4_c4', 'm6_r4_c5', 'm6_r4_c6', 'm6_r4_c7',
];

const ELASTIC_RESTRAINT_SEQUENCE: ReedSpriteKey[] = [
  'm8_r1_c0', 'm8_r1_c2', 'm8_r1_c4', 'm8_r1_c6', 'm8_r2_c2', 'm8_r2_c4', 'm8_r2_c6', 'm8_r2_c7',
];

const ELASTIC_COIL_SEQUENCE: ReedSpriteKey[] = [
  'm8_r3_c0', 'm8_r3_c1', 'm8_r3_c2', 'm8_r3_c3', 'm8_r3_c4', 'm8_r3_c5', 'm8_r3_c6', 'm8_r3_c7',
  'm8_r4_c0', 'm8_r4_c2', 'm8_r4_c4', 'm8_r4_c6',
];

const ELASTIC_SLAM_SEQUENCE: ReedSpriteKey[] = [
  'm9_r0_c2', 'm9_r0_c4', 'm9_r1_c1', 'm9_r1_c3', 'm9_r1_c5', 'm9_r2_c4', 'm9_r2_c6',
  'm9_r3_c0', 'm9_r3_c2', 'm9_r3_c4', 'm9_r3_c6', 'm9_r4_c0', 'm9_r4_c1', 'm9_r4_c2',
  'm9_r4_c4', 'm9_r4_c6',
];

const VICTORY_SEQUENCE: ReedSpriteKey[] = [
  'm8_r0_c1', 'm8_r0_c2', 'm8_r0_c3', 'm8_r0_c4', 'm8_r0_c5', 'm3_r2_c6', 'm3_r2_c7',
];

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

export function selectReedAnimationKey(
  body: Pick<ActiveFighterBody, 'animState' | 'attackPhase' | 'currentAbility' | 'vy' | 'vx'>,
  _state?: Pick<FighterBattleState, 'buffs'> | null
): ReedAnimationKey {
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
      return 'elasticSnap';
    case 'heavyAttack':
      return 'hammerFist';
    case 'specialAttack': {
      const id = body.currentAbility?.id;
      if (id === 'reed-special2' || body.currentAbility?.type === 'area') return 'elasticCoil';
      return 'elasticRestraint';
    }
    case 'ultimate':
      return 'elasticSlam';
    case 'idle':
    default:
      return 'idle';
  }
}

export function selectReedAnimationSpec(
  body: Pick<
    ActiveFighterBody,
    'animState' | 'animTimerMs' | 'walkDistance' | 'attackPhase' | 'attackTimerMs' | 'currentAbility' | 'vy' | 'vx'
  >,
  state?: Pick<FighterBattleState, 'buffs'> | null
): { key: ReedAnimationKey; frameIndex: number; frameCount: number } {
  const key = selectReedAnimationKey(body, state);
  const frameCount = REED_ANIMATION_FRAME_COUNTS[key];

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
    (key === 'elasticSnap' ||
      key === 'hammerFist' ||
      key === 'elasticRestraint' ||
      key === 'elasticCoil' ||
      key === 'elasticSlam')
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

export interface ReedBakedAnimation {
  frames: HTMLCanvasElement[];
  canvasWidth: number;
  canvasHeight: number;
  anchorX: number;
  footY: number;
}

class ReedSpriteSheetCache {
  private loading = false;
  private spritesReady = false;
  private ready = false;
  private bakeQueue: ReedAnimationKey[] = [];
  private bakeScheduled = false;
  private loadingSheets = new Set<ReedSheetId>();
  private images = new Map<ReedSheetId, HTMLImageElement>();
  private rawSprites = new Map<ReedSpriteKey, HTMLCanvasElement>();
  private animations = new Map<ReedAnimationKey, ReedBakedAnimation>();
  private teleportFrames: (HTMLCanvasElement | null)[] = new Array(
    REED_ANIMATION_FRAME_COUNTS.teleport
  ).fill(null);

  private loadSheet(sheetId: ReedSheetId, onReady?: () => void): void {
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
        this.images.size === Object.keys(REED_SHEET_URLS).length
      ) {
        this.prepareAllSprites();
      }
    };
    img.onerror = () => {
      this.loadingSheets.delete(sheetId);
      this.loading = false;
    };
    img.src = REED_SHEET_URLS[sheetId];
  }

  public ensurePortraitLoaded(): void {
    if (this.rawSprites.has('front') || typeof Image === 'undefined' || typeof document === 'undefined') {
      return;
    }
    const portraitSheet = REED_SPRITE_RECTS.front.sheet;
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

    const sheetIds = Object.keys(REED_SHEET_URLS) as ReedSheetId[];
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

  private ensureRawSprite(key: ReedSpriteKey): HTMLCanvasElement | null {
    const existing = this.rawSprites.get(key);
    if (existing) return existing;
    const spec = REED_SPRITE_RECTS[key];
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

  public getRawSprite(key: ReedSpriteKey): HTMLCanvasElement | null {
    this.ensureLoaded();
    return this.ensureRawSprite(key);
  }

  public getAnimationFrame(
    key: ReedAnimationKey,
    frameIndex: number
  ): { canvas: HTMLCanvasElement; anchorX: number; footY: number } | null {
    this.ensureLoaded();
    if (!this.spritesReady) return null;

    if (key === 'teleport') {
      const count = REED_ANIMATION_FRAME_COUNTS.teleport;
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
      this.bakeAnimationSet(key, REED_ANIMATION_FRAME_COUNTS[key]);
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
    this.bakeAnimationSet('idle', REED_ANIMATION_FRAME_COUNTS.idle);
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
        this.bakeAnimationSet(nextKey, REED_ANIMATION_FRAME_COUNTS[nextKey]);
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
   * Keys out the #03FC12 greenscreen cleanly while preserving Reed's Fantastic Four blue suit,
   * tan gloves, metallic steel bar, and golden kinetic starburst sparks.
   */
  private sliceAndKeyGreenscreenSprite(
    img: HTMLImageElement,
    spec: ReedSpriteSpec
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

    // Clear enclosed greenscreen pockets between coiled elastic arms, legs, bar grip, and sparks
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

    // Un-premultiply semi-transparent green rim bleed while keeping suit blues and sparks crisp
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

  private bakeAnimationSet(key: ReedAnimationKey, count: number): void {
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
    spriteKey: ReedSpriteKey,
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
    const spec = REED_SPRITE_RECTS[spriteKey];
    if (!src) return;

    const alpha = opts?.alpha ?? 1;
    if (alpha <= 0.01) return;

    const sheetScale = REED_SHEET_SCALE[spec.sheet] ?? 1;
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
    sequence: ReedSpriteKey[],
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
    key: ReedAnimationKey,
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

      case 'elasticSnap': {
        this.drawSequenceBlend(
          ctx,
          ELASTIC_SNAP_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 10,
          fy
        );
        break;
      }

      case 'hammerFist': {
        this.drawSequenceBlend(
          ctx,
          HAMMER_FIST_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 12,
          fy
        );
        break;
      }

      case 'elasticRestraint': {
        this.drawSequenceBlend(ctx, ELASTIC_RESTRAINT_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'elasticCoil': {
        this.drawSequenceBlend(ctx, ELASTIC_COIL_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'elasticSlam': {
        this.drawSequenceBlend(ctx, ELASTIC_SLAM_SEQUENCE, norm, false, ax, fy);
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
          this.drawRawPose(ctx, 'm3_r2_c7', ax, fy, {
            bobY: pulse * 1.2,
            scaleY: 1 + pulse * 0.009,
          });
        }
        break;
      }
    }
  }
}

export const reedSpriteSheet = new ReedSpriteSheetCache();
