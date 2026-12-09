import { ActiveFighterBody, FighterBattleState } from './types';

export type ShangChiSheetId = 's1' | 's2' | 's3' | 's4' | 's5';

export const SHANGCHI_SHEET_URLS: Record<ShangChiSheetId, string> = {
  s1: '/assets/aistudio/Golden_Energy_Fighter_Sprite_Sheet_bf45a0aa.png',
  s2: '/assets/aistudio/Chibi_Martial_Artist_Action_Sprite_Sheet_0aacf1d5.png',
  s3: '/assets/aistudio/Neon_Green_Martial_Arts_Sprite_Sheet_9d719815.png',
  s4: '/assets/aistudio/Martial_Artist_Fighting_Game_Sprite_Sheet_0e93b270.png',
  s5: '/assets/aistudio/Martial_Artist_Energy_Sprite_Sheet_95fefe50.png',
};

export const SHANGCHI_SHEET_URL = SHANGCHI_SHEET_URLS.s4;

export const SHANGCHI_SHEET_WIDTH = 1536;
export const SHANGCHI_SHEET_HEIGHT = 1024;

export type ShangChiSpriteKey =
  | 'front'
  | 'back'
  | 'side'
  | 'ringSalute'
  | `s1_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s2_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s3_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s4_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s5_r0_c${1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s5_r${1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`;

export type ShangChiAnimationKey =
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
  | 'dragonRingWave'
  | 'teleport'
  | 'victory';

export interface ShangChiSpriteSpec {
  sheet: ShangChiSheetId;
  x: number;
  y: number;
  w: number;
  h: number;
  anchorOffsetX: number;
  footTrimY: number;
}

const RAW_CELLS = {
  // Sheet 1: Golden_Energy_Fighter_Sprite_Sheet_bf45a0aa.png (4 rows x 8 cols: Rapid Combos, Spin Kick, Ring Guard/Impact, Power Focus)
  s1_r0_c0: { sheet: 's1', x: 24, y: 78, w: 122, h: 136, anchorOffsetX: 70, footTrimY: 1 },
  s1_r0_c1: { sheet: 's1', x: 213, y: 76, w: 126, h: 137, anchorOffsetX: 70, footTrimY: 1 },
  s1_r0_c2: { sheet: 's1', x: 403, y: 76, w: 172, h: 135, anchorOffsetX: 67, footTrimY: 1 },
  s1_r0_c3: { sheet: 's1', x: 616, y: 67, w: 117, h: 145, anchorOffsetX: 50, footTrimY: 1 },
  s1_r0_c4: { sheet: 's1', x: 795, y: 66, w: 156, h: 147, anchorOffsetX: 61, footTrimY: 1 },
  s1_r0_c5: { sheet: 's1', x: 981, y: 60, w: 174, h: 151, anchorOffsetX: 62, footTrimY: 1 },
  s1_r0_c6: { sheet: 's1', x: 1183, y: 50, w: 151, h: 149, anchorOffsetX: 63, footTrimY: -10 },
  s1_r0_c7: { sheet: 's1', x: 1361, y: 48, w: 163, h: 147, anchorOffsetX: 69, footTrimY: -12 },
  s1_r1_c0: { sheet: 's1', x: 36, y: 274, w: 150, h: 158, anchorOffsetX: 62, footTrimY: 20 },
  s1_r1_c1: { sheet: 's1', x: 212, y: 282, w: 172, h: 128, anchorOffsetX: 74, footTrimY: 1 },
  s1_r1_c2: { sheet: 's1', x: 420, y: 281, w: 144, h: 147, anchorOffsetX: 60, footTrimY: 1 },
  s1_r1_c3: { sheet: 's1', x: 607, y: 282, w: 155, h: 141, anchorOffsetX: 67, footTrimY: 14 },
  s1_r1_c4: { sheet: 's1', x: 778, y: 281, w: 165, h: 124, anchorOffsetX: 88, footTrimY: 7 },
  s1_r1_c5: { sheet: 's1', x: 988, y: 282, w: 170, h: 143, anchorOffsetX: 62, footTrimY: 12 },
  s1_r1_c6: { sheet: 's1', x: 1182, y: 306, w: 130, h: 132, anchorOffsetX: 76, footTrimY: 5 },
  s1_r1_c7: { sheet: 's1', x: 1356, y: 334, w: 159, h: 109, anchorOffsetX: 88, footTrimY: 2 },
  s1_r2_c0: { sheet: 's1', x: 19, y: 549, w: 163, h: 126, anchorOffsetX: 81, footTrimY: 6 },
  s1_r2_c1: { sheet: 's1', x: 212, y: 519, w: 142, h: 152, anchorOffsetX: 76, footTrimY: 1 },
  s1_r2_c2: { sheet: 's1', x: 400, y: 518, w: 174, h: 154, anchorOffsetX: 68, footTrimY: 1 },
  s1_r2_c3: { sheet: 's1', x: 590, y: 513, w: 160, h: 158, anchorOffsetX: 72, footTrimY: 1 },
  s1_r2_c4: { sheet: 's1', x: 783, y: 512, w: 179, h: 160, anchorOffsetX: 70, footTrimY: 1 },
  s1_r2_c5: { sheet: 's1', x: 979, y: 510, w: 173, h: 163, anchorOffsetX: 66, footTrimY: 1 },
  s1_r2_c6: { sheet: 's1', x: 1161, y: 489, w: 188, h: 184, anchorOffsetX: 76, footTrimY: 1 },
  s1_r2_c7: { sheet: 's1', x: 1354, y: 517, w: 165, h: 156, anchorOffsetX: 77, footTrimY: 1 },
  s1_r3_c0: { sheet: 's1', x: 17, y: 758, w: 148, h: 156, anchorOffsetX: 71, footTrimY: 1 },
  s1_r3_c1: { sheet: 's1', x: 220, y: 755, w: 139, h: 159, anchorOffsetX: 62, footTrimY: 1 },
  s1_r3_c2: { sheet: 's1', x: 408, y: 754, w: 140, h: 162, anchorOffsetX: 64, footTrimY: 1 },
  s1_r3_c3: { sheet: 's1', x: 616, y: 752, w: 111, h: 165, anchorOffsetX: 42, footTrimY: 1 },
  s1_r3_c4: { sheet: 's1', x: 809, y: 752, w: 110, h: 165, anchorOffsetX: 42, footTrimY: 1 },
  s1_r3_c5: { sheet: 's1', x: 1003, y: 752, w: 110, h: 165, anchorOffsetX: 43, footTrimY: 1 },
  s1_r3_c6: { sheet: 's1', x: 1197, y: 753, w: 100, h: 165, anchorOffsetX: 43, footTrimY: 1 },
  s1_r3_c7: { sheet: 's1', x: 1391, y: 754, w: 100, h: 165, anchorOffsetX: 43, footTrimY: 1 },

  // Sheet 2: Chibi_Martial_Artist_Action_Sprite_Sheet_0aacf1d5.png (Jump, Flying Dash Kick, Backflip, Palm Thrust, High Crescent Kick)
  s2_r0_c0: { sheet: 's2', x: 51, y: 79, w: 93, h: 116, anchorOffsetX: 47, footTrimY: 1 },
  s2_r0_c1: { sheet: 's2', x: 229, y: 56, w: 106, h: 139, anchorOffsetX: 54, footTrimY: 1 },
  s2_r0_c2: { sheet: 's2', x: 429, y: 45, w: 103, h: 149, anchorOffsetX: 48, footTrimY: 22 },
  s2_r0_c3: { sheet: 's2', x: 631, y: 30, w: 87, h: 121, anchorOffsetX: 39, footTrimY: -12 },
  s2_r0_c4: { sheet: 's2', x: 825, y: 30, w: 84, h: 119, anchorOffsetX: 37, footTrimY: -12 },
  s2_r0_c5: { sheet: 's2', x: 1009, y: 46, w: 95, h: 123, anchorOffsetX: 44, footTrimY: -6 },
  s2_r0_c6: { sheet: 's2', x: 1183, y: 82, w: 116, h: 113, anchorOffsetX: 67, footTrimY: 1 },
  s2_r0_c7: { sheet: 's2', x: 1396, y: 62, w: 93, h: 133, anchorOffsetX: 48, footTrimY: 1 },
  s2_r1_c0: { sheet: 's2', x: 29, y: 258, w: 115, h: 122, anchorOffsetX: 61, footTrimY: 1 },
  s2_r1_c1: { sheet: 's2', x: 205, y: 245, w: 142, h: 134, anchorOffsetX: 88, footTrimY: 8 },
  s2_r1_c2: { sheet: 's2', x: 412, y: 240, w: 135, h: 126, anchorOffsetX: 67, footTrimY: 1 },
  s2_r1_c3: { sheet: 's2', x: 601, y: 232, w: 137, h: 126, anchorOffsetX: 69, footTrimY: 1 },
  s2_r1_c4: { sheet: 's2', x: 800, y: 229, w: 143, h: 137, anchorOffsetX: 69, footTrimY: 12 },
  s2_r1_c5: { sheet: 's2', x: 999, y: 229, w: 116, h: 145, anchorOffsetX: 57, footTrimY: 1 },
  s2_r1_c6: { sheet: 's2', x: 1180, y: 260, w: 113, h: 121, anchorOffsetX: 69, footTrimY: 1 },
  s2_r1_c7: { sheet: 's2', x: 1392, y: 251, w: 98, h: 130, anchorOffsetX: 52, footTrimY: 1 },
  s2_r2_c0: { sheet: 's2', x: 45, y: 435, w: 91, h: 138, anchorOffsetX: 49, footTrimY: 1 },
  s2_r2_c1: { sheet: 's2', x: 227, y: 426, w: 105, h: 146, anchorOffsetX: 60, footTrimY: 1 },
  s2_r2_c2: { sheet: 's2', x: 433, y: 410, w: 108, h: 125, anchorOffsetX: 56, footTrimY: -6 },
  s2_r2_c3: { sheet: 's2', x: 612, y: 419, w: 128, h: 94, anchorOffsetX: 64, footTrimY: -12 },
  s2_r2_c4: { sheet: 's2', x: 806, y: 413, w: 139, h: 99, anchorOffsetX: 64, footTrimY: -10 },
  s2_r2_c5: { sheet: 's2', x: 1001, y: 434, w: 102, h: 129, anchorOffsetX: 51, footTrimY: 1 },
  s2_r2_c6: { sheet: 's2', x: 1170, y: 449, w: 138, h: 123, anchorOffsetX: 76, footTrimY: 1 },
  s2_r2_c7: { sheet: 's2', x: 1392, y: 444, w: 96, h: 129, anchorOffsetX: 51, footTrimY: 1 },
  s2_r3_c0: { sheet: 's2', x: 35, y: 616, w: 103, h: 138, anchorOffsetX: 59, footTrimY: 1 },
  s2_r3_c1: { sheet: 's2', x: 212, y: 620, w: 138, h: 134, anchorOffsetX: 69, footTrimY: 1 },
  s2_r3_c2: { sheet: 's2', x: 400, y: 617, w: 171, h: 137, anchorOffsetX: 71, footTrimY: 1 },
  s2_r3_c3: { sheet: 's2', x: 592, y: 616, w: 146, h: 138, anchorOffsetX: 70, footTrimY: 1 },
  s2_r3_c4: { sheet: 's2', x: 789, y: 625, w: 144, h: 129, anchorOffsetX: 71, footTrimY: 1 },
  s2_r3_c5: { sheet: 's2', x: 975, y: 624, w: 163, h: 130, anchorOffsetX: 71, footTrimY: 1 },
  s2_r3_c6: { sheet: 's2', x: 1167, y: 622, w: 180, h: 132, anchorOffsetX: 73, footTrimY: 1 },
  s2_r3_c7: { sheet: 's2', x: 1363, y: 629, w: 171, h: 126, anchorOffsetX: 74, footTrimY: 1 },
  s2_r4_c0: { sheet: 's2', x: 49, y: 803, w: 82, h: 162, anchorOffsetX: 42, footTrimY: 1 },
  s2_r4_c1: { sheet: 's2', x: 239, y: 802, w: 90, h: 164, anchorOffsetX: 49, footTrimY: 1 },
  s2_r4_c2: { sheet: 's2', x: 425, y: 804, w: 117, h: 161, anchorOffsetX: 43, footTrimY: 1 },
  s2_r4_c3: { sheet: 's2', x: 608, y: 805, w: 115, h: 161, anchorOffsetX: 52, footTrimY: 1 },
  s2_r4_c4: { sheet: 's2', x: 800, y: 804, w: 149, h: 162, anchorOffsetX: 66, footTrimY: 1 },
  s2_r4_c5: { sheet: 's2', x: 988, y: 805, w: 164, h: 161, anchorOffsetX: 73, footTrimY: 1 },
  s2_r4_c6: { sheet: 's2', x: 1181, y: 805, w: 172, h: 160, anchorOffsetX: 62, footTrimY: 1 },
  s2_r4_c7: { sheet: 's2', x: 1390, y: 804, w: 103, h: 154, anchorOffsetX: 53, footTrimY: 1 },

  // Sheet 3: Neon_Green_Martial_Arts_Sprite_Sheet_9d719815.png (Ten Rings Cannon & Ring VFX, Dragon Ring Wave Flurry, Wing Chun, Guard/Hurt, Defeat & Salute Bow)
  s3_r0_c0: { sheet: 's3', x: 47, y: 34, w: 97, h: 147, anchorOffsetX: 45, footTrimY: 1 },
  s3_r0_c1: { sheet: 's3', x: 230, y: 34, w: 109, h: 147, anchorOffsetX: 53, footTrimY: 1 },
  s3_r0_c2: { sheet: 's3', x: 425, y: 38, w: 102, h: 143, anchorOffsetX: 48, footTrimY: 1 },
  s3_r0_c3: { sheet: 's3', x: 611, y: 38, w: 134, h: 145, anchorOffsetX: 56, footTrimY: 1 },
  s3_r0_c4: { sheet: 's3', x: 796, y: 46, w: 172, h: 136, anchorOffsetX: 64, footTrimY: 1 },
  s3_r0_c5: { sheet: 's3', x: 991, y: 23, w: 195, h: 160, anchorOffsetX: 98, footTrimY: 1 },
  s3_r0_c6: { sheet: 's3', x: 1196, y: 41, w: 116, h: 142, anchorOffsetX: 50, footTrimY: 1 },
  s3_r0_c7: { sheet: 's3', x: 1391, y: 40, w: 94, h: 143, anchorOffsetX: 46, footTrimY: 1 },
  s3_r1_c0: { sheet: 's3', x: 5, y: 260, w: 181, h: 118, anchorOffsetX: 92, footTrimY: 1 },
  s3_r1_c1: { sheet: 's3', x: 192, y: 244, w: 185, h: 135, anchorOffsetX: 89, footTrimY: 4 },
  s3_r1_c2: { sheet: 's3', x: 400, y: 246, w: 168, h: 129, anchorOffsetX: 71, footTrimY: 1 },
  s3_r1_c3: { sheet: 's3', x: 590, y: 249, w: 175, h: 127, anchorOffsetX: 74, footTrimY: 1 },
  s3_r1_c4: { sheet: 's3', x: 785, y: 239, w: 182, h: 140, anchorOffsetX: 83, footTrimY: 1 },
  s3_r1_c5: { sheet: 's3', x: 999, y: 237, w: 158, h: 136, anchorOffsetX: 55, footTrimY: 1 },
  s3_r1_c6: { sheet: 's3', x: 1167, y: 212, w: 194, h: 189, anchorOffsetX: 95, footTrimY: 22 },
  s3_r1_c7: { sheet: 's3', x: 1392, y: 242, w: 99, h: 134, anchorOffsetX: 50, footTrimY: 1 },
  s3_r2_c0: { sheet: 's3', x: 40, y: 425, w: 106, h: 148, anchorOffsetX: 53, footTrimY: 1 },
  s3_r2_c1: { sheet: 's3', x: 221, y: 425, w: 125, h: 149, anchorOffsetX: 58, footTrimY: 1 },
  s3_r2_c2: { sheet: 's3', x: 419, y: 420, w: 146, h: 152, anchorOffsetX: 48, footTrimY: 1 },
  s3_r2_c3: { sheet: 's3', x: 609, y: 420, w: 108, h: 154, anchorOffsetX: 56, footTrimY: 1 },
  s3_r2_c4: { sheet: 's3', x: 818, y: 414, w: 80, h: 158, anchorOffsetX: 41, footTrimY: 1 },
  s3_r2_c5: { sheet: 's3', x: 992, y: 429, w: 167, h: 146, anchorOffsetX: 58, footTrimY: 1 },
  s3_r2_c6: { sheet: 's3', x: 1196, y: 429, w: 143, h: 146, anchorOffsetX: 50, footTrimY: 1 },
  s3_r2_c7: { sheet: 's3', x: 1391, y: 424, w: 100, h: 150, anchorOffsetX: 48, footTrimY: 1 },
  s3_r3_c0: { sheet: 's3', x: 21, y: 619, w: 149, h: 148, anchorOffsetX: 72, footTrimY: 1 },
  s3_r3_c1: { sheet: 's3', x: 209, y: 619, w: 152, h: 148, anchorOffsetX: 73, footTrimY: 1 },
  s3_r3_c2: { sheet: 's3', x: 414, y: 642, w: 103, h: 126, anchorOffsetX: 59, footTrimY: 1 },
  s3_r3_c3: { sheet: 's3', x: 607, y: 643, w: 103, h: 125, anchorOffsetX: 59, footTrimY: 1 },
  s3_r3_c4: { sheet: 's3', x: 801, y: 623, w: 117, h: 146, anchorOffsetX: 53, footTrimY: 1 },
  s3_r3_c5: { sheet: 's3', x: 985, y: 624, w: 132, h: 145, anchorOffsetX: 58, footTrimY: 1 },
  s3_r3_c6: { sheet: 's3', x: 1177, y: 624, w: 155, h: 145, anchorOffsetX: 65, footTrimY: 1 },
  s3_r3_c7: { sheet: 's3', x: 1385, y: 632, w: 134, h: 125, anchorOffsetX: 53, footTrimY: 1 },
  s3_r4_c0: { sheet: 's3', x: 19, y: 881, w: 154, h: 73, anchorOffsetX: 82, footTrimY: 1 },
  s3_r4_c1: { sheet: 's3', x: 208, y: 900, w: 156, h: 54, anchorOffsetX: 82, footTrimY: 1 },
  s3_r4_c2: { sheet: 's3', x: 400, y: 906, w: 157, h: 53, anchorOffsetX: 84, footTrimY: 1 },
  s3_r4_c3: { sheet: 's3', x: 603, y: 868, w: 141, h: 97, anchorOffsetX: 82, footTrimY: 1 },
  s3_r4_c4: { sheet: 's3', x: 796, y: 849, w: 127, h: 117, anchorOffsetX: 76, footTrimY: 1 },
  s3_r4_c5: { sheet: 's3', x: 986, y: 845, w: 167, h: 122, anchorOffsetX: 75, footTrimY: 1 },
  s3_r4_c6: { sheet: 's3', x: 1223, y: 805, w: 60, h: 164, anchorOffsetX: 29, footTrimY: 1 },
  s3_r4_c7: { sheet: 's3', x: 1409, y: 802, w: 63, h: 167, anchorOffsetX: 31, footTrimY: 1 },

  // Sheet 4: Martial_Artist_Fighting_Game_Sprite_Sheet_0e93b270.png (Turnaround, Stance & Ring Idle, Walk, Stride, Run, Jump & Crouch)
  s4_r0_c0: { sheet: 's4', x: 56, y: 16, w: 83, h: 171, anchorOffsetX: 42, footTrimY: 1 },
  s4_r0_c1: { sheet: 's4', x: 247, y: 16, w: 83, h: 171, anchorOffsetX: 41, footTrimY: 1 },
  s4_r0_c2: { sheet: 's4', x: 449, y: 16, w: 63, h: 172, anchorOffsetX: 28, footTrimY: 1 },
  s4_r0_c3: { sheet: 's4', x: 630, y: 16, w: 79, h: 171, anchorOffsetX: 40, footTrimY: 1 },
  s4_r0_c4: { sheet: 's4', x: 795, y: 50, w: 156, h: 137, anchorOffsetX: 70, footTrimY: 1 },
  s4_r0_c5: { sheet: 's4', x: 1001, y: 26, w: 109, h: 161, anchorOffsetX: 58, footTrimY: 1 },
  s4_r0_c6: { sheet: 's4', x: 1191, y: 27, w: 122, h: 160, anchorOffsetX: 59, footTrimY: 1 },
  s4_r0_c7: { sheet: 's4', x: 1382, y: 27, w: 123, h: 160, anchorOffsetX: 59, footTrimY: 1 },
  s4_r1_c0: { sheet: 's4', x: 42, y: 220, w: 104, h: 159, anchorOffsetX: 58, footTrimY: 1 },
  s4_r1_c1: { sheet: 's4', x: 232, y: 220, w: 106, h: 159, anchorOffsetX: 60, footTrimY: 1 },
  s4_r1_c2: { sheet: 's4', x: 422, y: 220, w: 108, h: 159, anchorOffsetX: 62, footTrimY: 1 },
  s4_r1_c3: { sheet: 's4', x: 609, y: 220, w: 113, h: 159, anchorOffsetX: 66, footTrimY: 1 },
  s4_r1_c4: { sheet: 's4', x: 800, y: 220, w: 114, h: 159, anchorOffsetX: 65, footTrimY: 1 },
  s4_r1_c5: { sheet: 's4', x: 993, y: 220, w: 113, h: 158, anchorOffsetX: 63, footTrimY: 1 },
  s4_r1_c6: { sheet: 's4', x: 1186, y: 221, w: 112, h: 158, anchorOffsetX: 61, footTrimY: 1 },
  s4_r1_c7: { sheet: 's4', x: 1380, y: 220, w: 109, h: 159, anchorOffsetX: 60, footTrimY: 1 },
  s4_r2_c0: { sheet: 's4', x: 48, y: 412, w: 99, h: 160, anchorOffsetX: 47, footTrimY: 1 },
  s4_r2_c1: { sheet: 's4', x: 240, y: 412, w: 99, h: 162, anchorOffsetX: 43, footTrimY: 1 },
  s4_r2_c2: { sheet: 's4', x: 436, y: 411, w: 95, h: 163, anchorOffsetX: 39, footTrimY: 1 },
  s4_r2_c3: { sheet: 's4', x: 625, y: 411, w: 94, h: 163, anchorOffsetX: 42, footTrimY: 1 },
  s4_r2_c4: { sheet: 's4', x: 819, y: 411, w: 95, h: 162, anchorOffsetX: 40, footTrimY: 1 },
  s4_r2_c5: { sheet: 's4', x: 1007, y: 411, w: 99, h: 162, anchorOffsetX: 43, footTrimY: 1 },
  s4_r2_c6: { sheet: 's4', x: 1192, y: 412, w: 101, h: 162, anchorOffsetX: 48, footTrimY: 1 },
  s4_r2_c7: { sheet: 's4', x: 1389, y: 412, w: 91, h: 162, anchorOffsetX: 43, footTrimY: 1 },
  s4_r3_c0: { sheet: 's4', x: 17, y: 612, w: 146, h: 151, anchorOffsetX: 82, footTrimY: 1 },
  s4_r3_c1: { sheet: 's4', x: 208, y: 613, w: 146, h: 150, anchorOffsetX: 88, footTrimY: 1 },
  s4_r3_c2: { sheet: 's4', x: 401, y: 613, w: 145, h: 150, anchorOffsetX: 87, footTrimY: 1 },
  s4_r3_c3: { sheet: 's4', x: 567, y: 613, w: 168, h: 150, anchorOffsetX: 107, footTrimY: 1 },
  s4_r3_c4: { sheet: 's4', x: 758, y: 613, w: 172, h: 150, anchorOffsetX: 108, footTrimY: 1 },
  s4_r3_c5: { sheet: 's4', x: 950, y: 613, w: 173, h: 148, anchorOffsetX: 108, footTrimY: 1 },
  s4_r3_c6: { sheet: 's4', x: 1163, y: 614, w: 147, h: 145, anchorOffsetX: 84, footTrimY: 1 },
  s4_r3_c7: { sheet: 's4', x: 1336, y: 614, w: 169, h: 143, anchorOffsetX: 105, footTrimY: 1 },
  s4_r4_c0: { sheet: 's4', x: 30, y: 808, w: 111, h: 151, anchorOffsetX: 67, footTrimY: 1 },
  s4_r4_c1: { sheet: 's4', x: 203, y: 796, w: 138, h: 170, anchorOffsetX: 80, footTrimY: 1 },
  s4_r4_c2: { sheet: 's4', x: 395, y: 795, w: 169, h: 170, anchorOffsetX: 81, footTrimY: 16 },
  s4_r4_c3: { sheet: 's4', x: 599, y: 813, w: 120, h: 153, anchorOffsetX: 71, footTrimY: 1 },
  s4_r4_c4: { sheet: 's4', x: 801, y: 817, w: 103, h: 149, anchorOffsetX: 60, footTrimY: 1 },
  s4_r4_c5: { sheet: 's4', x: 990, y: 831, w: 124, h: 136, anchorOffsetX: 62, footTrimY: 1 },
  s4_r4_c6: { sheet: 's4', x: 1182, y: 844, w: 124, h: 124, anchorOffsetX: 64, footTrimY: 1 },
  s4_r4_c7: { sheet: 's4', x: 1375, y: 850, w: 124, h: 118, anchorOffsetX: 63, footTrimY: 1 },

  // Sheet 5: Martial_Artist_Energy_Sprite_Sheet_95fefe50.png (Ten Rings Spiral Entrance & Focus Kata)
  s5_r0_c1: { sheet: 's5', x: 216, y: 116, w: 88, h: 56, anchorOffsetX: 44, footTrimY: -54 },
  s5_r0_c2: { sheet: 's5', x: 408, y: 117, w: 129, h: 65, anchorOffsetX: 65, footTrimY: -50 },
  s5_r0_c3: { sheet: 's5', x: 622, y: 84, w: 104, h: 88, anchorOffsetX: 52, footTrimY: -40 },
  s5_r0_c4: { sheet: 's5', x: 794, y: 80, w: 143, h: 103, anchorOffsetX: 72, footTrimY: -34 },
  s5_r0_c5: { sheet: 's5', x: 1004, y: 71, w: 114, h: 124, anchorOffsetX: 57, footTrimY: -24 },
  s5_r0_c6: { sheet: 's5', x: 1200, y: 69, w: 107, h: 130, anchorOffsetX: 54, footTrimY: -20 },
  s5_r0_c7: { sheet: 's5', x: 1377, y: 60, w: 132, h: 133, anchorOffsetX: 66, footTrimY: -18 },
  s5_r1_c0: { sheet: 's5', x: 30, y: 279, w: 147, h: 132, anchorOffsetX: 74, footTrimY: -14 },
  s5_r1_c1: { sheet: 's5', x: 246, y: 266, w: 122, h: 146, anchorOffsetX: 41, footTrimY: 1 },
  s5_r1_c2: { sheet: 's5', x: 427, y: 265, w: 119, h: 147, anchorOffsetX: 51, footTrimY: 1 },
  s5_r1_c3: { sheet: 's5', x: 634, y: 265, w: 82, h: 147, anchorOffsetX: 38, footTrimY: 1 },
  s5_r1_c4: { sheet: 's5', x: 827, y: 264, w: 82, h: 148, anchorOffsetX: 37, footTrimY: 1 },
  s5_r1_c5: { sheet: 's5', x: 1019, y: 265, w: 81, h: 147, anchorOffsetX: 37, footTrimY: 1 },
  s5_r1_c6: { sheet: 's5', x: 1210, y: 266, w: 86, h: 146, anchorOffsetX: 38, footTrimY: 1 },
  s5_r1_c7: { sheet: 's5', x: 1392, y: 266, w: 98, h: 146, anchorOffsetX: 47, footTrimY: 1 },
  s5_r2_c0: { sheet: 's5', x: 48, y: 471, w: 116, h: 143, anchorOffsetX: 46, footTrimY: 1 },
  s5_r2_c1: { sheet: 's5', x: 234, y: 472, w: 124, h: 142, anchorOffsetX: 52, footTrimY: 1 },
  s5_r2_c2: { sheet: 's5', x: 411, y: 472, w: 145, h: 142, anchorOffsetX: 68, footTrimY: 1 },
  s5_r2_c3: { sheet: 's5', x: 618, y: 472, w: 131, h: 143, anchorOffsetX: 54, footTrimY: 1 },
  s5_r2_c4: { sheet: 's5', x: 795, y: 468, w: 115, h: 149, anchorOffsetX: 66, footTrimY: 1 },
  s5_r2_c5: { sheet: 's5', x: 999, y: 469, w: 129, h: 148, anchorOffsetX: 54, footTrimY: 1 },
  s5_r2_c6: { sheet: 's5', x: 1180, y: 469, w: 146, h: 148, anchorOffsetX: 69, footTrimY: 1 },
  s5_r2_c7: { sheet: 's5', x: 1381, y: 470, w: 133, h: 147, anchorOffsetX: 62, footTrimY: 1 },
  s5_r3_c0: { sheet: 's5', x: 28, y: 666, w: 125, h: 130, anchorOffsetX: 68, footTrimY: 1 },
  s5_r3_c1: { sheet: 's5', x: 220, y: 655, w: 126, h: 141, anchorOffsetX: 65, footTrimY: 1 },
  s5_r3_c2: { sheet: 's5', x: 412, y: 654, w: 113, h: 142, anchorOffsetX: 69, footTrimY: 1 },
  s5_r3_c3: { sheet: 's5', x: 606, y: 660, w: 115, h: 135, anchorOffsetX: 68, footTrimY: 1 },
  s5_r3_c4: { sheet: 's5', x: 795, y: 664, w: 123, h: 131, anchorOffsetX: 74, footTrimY: 1 },
  s5_r3_c5: { sheet: 's5', x: 991, y: 669, w: 119, h: 127, anchorOffsetX: 66, footTrimY: 1 },
  s5_r3_c6: { sheet: 's5', x: 1193, y: 665, w: 106, h: 130, anchorOffsetX: 61, footTrimY: 1 },
  s5_r3_c7: { sheet: 's5', x: 1380, y: 673, w: 121, h: 122, anchorOffsetX: 60, footTrimY: 1 },
  s5_r4_c0: { sheet: 's5', x: 33, y: 853, w: 122, h: 123, anchorOffsetX: 60, footTrimY: 1 },
  s5_r4_c1: { sheet: 's5', x: 226, y: 853, w: 121, h: 123, anchorOffsetX: 60, footTrimY: 1 },
  s5_r4_c2: { sheet: 's5', x: 419, y: 853, w: 119, h: 123, anchorOffsetX: 66, footTrimY: 1 },
  s5_r4_c3: { sheet: 's5', x: 606, y: 853, w: 136, h: 123, anchorOffsetX: 70, footTrimY: 1 },
  s5_r4_c4: { sheet: 's5', x: 802, y: 854, w: 130, h: 122, anchorOffsetX: 66, footTrimY: 1 },
  s5_r4_c5: { sheet: 's5', x: 994, y: 858, w: 135, h: 118, anchorOffsetX: 66, footTrimY: 1 },
  s5_r4_c6: { sheet: 's5', x: 1187, y: 854, w: 131, h: 122, anchorOffsetX: 67, footTrimY: 1 },
  s5_r4_c7: { sheet: 's5', x: 1379, y: 858, w: 129, h: 118, anchorOffsetX: 64, footTrimY: 1 },
} as const satisfies Record<string, ShangChiSpriteSpec>;

export const SHANGCHI_SPRITE_RECTS: Record<ShangChiSpriteKey, ShangChiSpriteSpec> = {
  ...RAW_CELLS,
  front: RAW_CELLS.s4_r0_c0,
  back: RAW_CELLS.s4_r0_c1,
  side: RAW_CELLS.s4_r0_c2,
  ringSalute: RAW_CELLS.s3_r4_c7,
};

const TEN_RINGS_VFX_SPEC: ShangChiSpriteSpec = {
  sheet: 's5',
  x: 408,
  y: 117,
  w: 129,
  h: 65,
  anchorOffsetX: 98,
  footTrimY: 1,
};

/** Scale so Shang-Chi (~162px sprite height * 1.0 visual scale) stands ~122 arena units tall alongside Strange (127) and Doom (137) */
export const SHANGCHI_SPRITE_WORLD_SCALE = 0.74;

/** Every movement & combat animation has 16–30 smooth baked frames across all 5 Shang-Chi sprite sheets */
export const SHANGCHI_ANIMATION_FRAME_COUNTS: Record<ShangChiAnimationKey, number> = {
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
  dragonRingWave: 24,
  teleport: 30,
  victory: 22,
};

const PRIORITY_BAKE_ORDER: ShangChiAnimationKey[] = [
  'teleport',
  'idle',
  'walk',
  'run',
  'attackLight',
  'attackHeavy',
  'dragonRingWave',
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

const IDLE_SEQUENCE: ShangChiSpriteKey[] = [
  's4_r0_c5',
  's4_r0_c6',
  's4_r0_c7',
  's1_r3_c5',
  's1_r3_c6',
  's1_r3_c7',
  's4_r0_c6',
];

const WALK_SEQUENCE: ShangChiSpriteKey[] = [
  's4_r1_c0',
  's4_r1_c1',
  's4_r1_c2',
  's4_r1_c3',
  's4_r1_c4',
  's4_r1_c5',
  's4_r1_c6',
  's4_r1_c7',
];

const RUN_SEQUENCE: ShangChiSpriteKey[] = [
  's4_r3_c0',
  's4_r3_c1',
  's4_r3_c2',
  's4_r3_c3',
  's4_r3_c4',
  's4_r3_c5',
  's4_r3_c6',
  's4_r3_c7',
];

const DASH_SEQUENCE: ShangChiSpriteKey[] = [
  's2_r1_c0',
  's2_r1_c1',
  's2_r1_c2',
  's2_r1_c3',
  's2_r1_c4',
  's2_r1_c5',
  's2_r1_c6',
  's2_r1_c7',
];

const JUMP_SEQUENCE: ShangChiSpriteKey[] = [
  's4_r4_c0',
  's4_r4_c1',
  's2_r0_c1',
  's2_r0_c2',
  's2_r0_c3',
  's2_r0_c4',
];

const FALL_SEQUENCE: ShangChiSpriteKey[] = [
  's2_r0_c3',
  's2_r0_c4',
  's2_r0_c5',
  's2_r2_c5',
];

const LAND_SEQUENCE: ShangChiSpriteKey[] = [
  's2_r0_c6',
  's2_r0_c7',
  's4_r4_c3',
  's4_r0_c5',
];

const CROUCH_SEQUENCE: ShangChiSpriteKey[] = [
  's4_r4_c4',
  's4_r4_c5',
  's4_r4_c6',
  's4_r4_c7',
];

const BLOCK_SEQUENCE: ShangChiSpriteKey[] = [
  's3_r3_c0',
  's3_r3_c1',
  's3_r3_c2',
  's3_r3_c3',
];

const HURT_SEQUENCE: ShangChiSpriteKey[] = [
  's3_r3_c4',
  's3_r3_c5',
  's3_r3_c6',
  's3_r3_c7',
];

const DEFEATED_SEQUENCE: ShangChiSpriteKey[] = [
  's3_r3_c7',
  's3_r4_c0',
  's3_r4_c1',
  's3_r4_c2',
];

const WING_CHUN_SEQUENCE: ShangChiSpriteKey[] = [
  's3_r2_c0',
  's3_r2_c1',
  's3_r2_c2',
  's3_r2_c3',
  's3_r2_c4',
  's3_r2_c5',
  's3_r2_c6',
  's3_r2_c7',
];

const TEN_RINGS_CANNON_SEQUENCE: ShangChiSpriteKey[] = [
  's3_r0_c0',
  's3_r0_c1',
  's3_r0_c2',
  's3_r0_c3',
  's3_r0_c4',
  's3_r0_c6',
  's3_r0_c7',
];

const DRAGON_RING_WAVE_SEQUENCE: ShangChiSpriteKey[] = [
  's3_r1_c0',
  's3_r1_c1',
  's3_r1_c2',
  's3_r1_c3',
  's3_r1_c4',
  's3_r1_c5',
  's3_r1_c6',
  's1_r2_c6',
  's3_r1_c7',
];

const RING_SPIRAL_ARRIVAL_SEQUENCE: ShangChiSpriteKey[] = [
  's5_r0_c1',
  's5_r0_c2',
  's5_r0_c4',
  's5_r0_c6',
  's5_r0_c7',
  's5_r1_c0',
  's5_r1_c1',
  's5_r1_c3',
  's5_r1_c5',
  's5_r1_c7',
  's5_r2_c0',
  's5_r2_c2',
  's5_r2_c4',
  's5_r2_c6',
  's5_r3_c0',
  's5_r3_c3',
  's5_r3_c6',
  's5_r4_c0',
  's5_r4_c3',
  's5_r4_c6',
  's5_r4_c7',
];

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

export function selectShangChiAnimationKey(
  body: Pick<ActiveFighterBody, 'animState' | 'attackPhase' | 'currentAbility' | 'vy' | 'vx'>,
  _state?: Pick<FighterBattleState, 'buffs'> | null
): ShangChiAnimationKey {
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
    case 'ultimate':
      return 'dragonRingWave';
    case 'idle':
    default:
      return 'idle';
  }
}

export function selectShangChiAnimationSpec(
  body: Pick<
    ActiveFighterBody,
    'animState' | 'animTimerMs' | 'walkDistance' | 'attackPhase' | 'attackTimerMs' | 'currentAbility' | 'vy' | 'vx'
  >,
  state?: Pick<FighterBattleState, 'buffs'> | null
): { key: ShangChiAnimationKey; frameIndex: number; frameCount: number } {
  const key = selectShangChiAnimationKey(body, state);
  const frameCount = SHANGCHI_ANIMATION_FRAME_COUNTS[key];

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
    (key === 'attackLight' || key === 'attackHeavy' || key === 'dragonRingWave')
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

export interface ShangChiBakedAnimation {
  frames: HTMLCanvasElement[];
  canvasWidth: number;
  canvasHeight: number;
  anchorX: number;
  footY: number;
}

export interface ShangChiBakedVfx {
  canvas: HTMLCanvasElement;
  spec: ShangChiSpriteSpec;
}

class ShangChiSpriteSheetCache {
  private loading = false;
  private spritesReady = false;
  private ready = false;
  private bakeQueue: ShangChiAnimationKey[] = [];
  private bakeScheduled = false;
  private loadingSheets = new Set<ShangChiSheetId>();
  private images = new Map<ShangChiSheetId, HTMLImageElement>();
  private rawSprites = new Map<ShangChiSpriteKey, HTMLCanvasElement>();
  private animations = new Map<ShangChiAnimationKey, ShangChiBakedAnimation>();
  private vfxSprites = new Map<string, ShangChiBakedVfx>();

  private loadSheet(sheetId: ShangChiSheetId, onReady?: () => void): void {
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
        this.images.size === Object.keys(SHANGCHI_SHEET_URLS).length
      ) {
        this.prepareAllSprites();
      }
    };
    img.onerror = () => {
      this.loadingSheets.delete(sheetId);
      this.loading = false;
    };
    img.src = SHANGCHI_SHEET_URLS[sheetId];
  }

  public ensurePortraitLoaded(): void {
    if (this.rawSprites.has('front') || typeof Image === 'undefined' || typeof document === 'undefined') {
      return;
    }
    const portraitSheet = SHANGCHI_SPRITE_RECTS.front.sheet;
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

    const sheetIds = Object.keys(SHANGCHI_SHEET_URLS) as ShangChiSheetId[];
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

  private ensureRawSprite(key: ShangChiSpriteKey): HTMLCanvasElement | null {
    const existing = this.rawSprites.get(key);
    if (existing) return existing;
    const spec = SHANGCHI_SPRITE_RECTS[key];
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

  public getRawSprite(key: ShangChiSpriteKey): HTMLCanvasElement | null {
    this.ensureLoaded();
    return this.ensureRawSprite(key);
  }

  public getVfxSprite(key: 'tenRingsVfx'): ShangChiBakedVfx | null {
    this.ensureLoaded();
    return this.vfxSprites.get(key) ?? null;
  }

  public getAnimationFrame(
    key: ShangChiAnimationKey,
    frameIndex: number
  ): { canvas: HTMLCanvasElement; anchorX: number; footY: number } | null {
    this.ensureLoaded();
    if (!this.spritesReady) return null;

    let anim = this.animations.get(key);
    if (!anim) {
      this.bakeAnimationSet(key, SHANGCHI_ANIMATION_FRAME_COUNTS[key]);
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

    const vfxImg = this.images.get(TEN_RINGS_VFX_SPEC.sheet);
    if (vfxImg) {
      const vfxCanvas = this.sliceAndKeyGreenscreenSprite(vfxImg, TEN_RINGS_VFX_SPEC);
      if (vfxCanvas) {
        this.vfxSprites.set('tenRingsVfx', {
          canvas: vfxCanvas,
          spec: TEN_RINGS_VFX_SPEC,
        });
      }
    }

    this.spritesReady = true;
    this.bakeAnimationSet('teleport', SHANGCHI_ANIMATION_FRAME_COUNTS.teleport);
    this.bakeAnimationSet('idle', SHANGCHI_ANIMATION_FRAME_COUNTS.idle);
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
        this.bakeAnimationSet(nextKey, SHANGCHI_ANIMATION_FRAME_COUNTS[nextKey]);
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
   * preserving Shang-Chi's black suit, crimson sash, skin tones, and bright golden Ten Rings.
   */
  private sliceAndKeyGreenscreenSprite(
    img: HTMLImageElement,
    spec: ShangChiSpriteSpec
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
      return g >= 184 && r <= 102 && b <= 82 && g - (r > b ? r : b) >= 105;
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

    // Clear enclosed greenscreen pockets inside Ten Rings circles, legs, and arms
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
      if (cnt >= 4 && avgG >= 195 && avgRB <= 78) {
        for (let m = 0; m < cnt; m++) {
          cleared[members[m]] = 1;
        }
      }
    }

    // Un-premultiply semi-transparent green rim bleed while preserving golden Ten Rings aura
    for (let idx = 0; idx < total; idx++) {
      const p = idx * 4;
      if (cleared[idx]) {
        data[p + 3] = 0;
        continue;
      }

      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];

      if (g > r + 16 && g > b + 28) {
        const isGoldenEnergy = r >= 115 && b <= 115;
        const expectedG = isGoldenEnergy
          ? Math.round(r * 0.96)
          : Math.max(r, b);
        const bgFrac = Math.min(1, Math.max(0, (g - expectedG) / (isGoldenEnergy ? 235 : 242)));
        const nextAlpha = Math.round((1 - bgFrac) * 255);
        if (nextAlpha <= 18) {
          data[p + 3] = 0;
        } else {
          const alphaF = nextAlpha / 255;
          data[p] = Math.min(255, Math.max(0, Math.round((r - bgFrac * 3) / alphaF)));
          data[p + 1] = Math.min(
            255,
            isGoldenEnergy ? Math.round(expectedG / alphaF) : expectedG
          );
          data[p + 2] = Math.min(
            255,
            Math.max(0, Math.round((b - bgFrac * 24) / alphaF))
          );
          data[p + 3] = nextAlpha;
        }
      }
    }

    ctx.putImageData(imageData, 0, 0);
    return canvas;
  }

  private bakeAnimationSet(key: ShangChiAnimationKey, count: number): void {
    if (this.animations.has(key)) return;
    const canvasWidth = 260;
    const canvasHeight = 250;
    const anchorX = 130;
    const footY = 232;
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
    spriteKey: ShangChiSpriteKey,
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
    const spec = SHANGCHI_SPRITE_RECTS[spriteKey];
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
    sequence: ShangChiSpriteKey[],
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
    key: ShangChiAnimationKey,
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
          WING_CHUN_SEQUENCE,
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
          TEN_RINGS_CANNON_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 6,
          fy
        );
        break;
      }

      case 'dragonRingWave': {
        this.drawSequenceBlend(ctx, DRAGON_RING_WAVE_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'teleport': {
        this.drawSequenceBlend(ctx, RING_SPIRAL_ARRIVAL_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'victory': {
        if (idx < 9) {
          const p = easeOutCubic((idx + 1) / 9);
          this.drawRawPose(ctx, 's3_r4_c5', ax, fy, { alpha: 1 - p });
          this.drawRawPose(ctx, 's3_r4_c7', ax, fy, { alpha: p });
        } else {
          const loopP = ((idx - 9) / (count - 9)) * Math.PI * 2;
          const pulse = Math.sin(loopP);
          this.drawRawPose(ctx, 's3_r4_c7', ax, fy, {
            bobY: pulse * 1.4,
            scaleY: 1 + pulse * 0.01,
          });
        }
        break;
      }
    }
  }
}

export const shangChiSpriteSheet = new ShangChiSpriteSheetCache();
