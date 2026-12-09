import { ActiveFighterBody, FighterBattleState } from './types';

export type DoomSheetId = 's1' | 's2' | 's3' | 's4' | 's5';

export const DOOM_SHEET_URLS: Record<DoomSheetId, string> = {
  s1: '/assets/aistudio/Hooded_Knight_Mage_Sprite_Sheet_0443f1e9.png',
  s2: '/assets/aistudio/Hooded_Knight_Emerald_Magic_Sprite_Sheet_abb47f46.png',
  s3: '/assets/aistudio/Hooded_Knight_Action_Sprite_Sheet_051b5fe2.png',
  s4: '/assets/aistudio/Hooded_Knight_Magic_Sprite_Sheet_f86f06e2.png',
  s5: '/assets/aistudio/Hooded_Warden_Summoning_Animation_Sprite_Sheet__f1d83277.png',
};

export const DOOM_SHEET_URL = DOOM_SHEET_URLS.s1;

export const DOOM_SHEET_WIDTH = 1536;
export const DOOM_SHEET_HEIGHT = 1024;

export const DOOM_EMPEROR_LOGO_RECT = {
  x: 53,
  y: 10,
  w: 98,
  h: 172,
} as const;

export const DOOM_EMPEROR_SPLASH_RECT = {
  x: 978,
  y: 219,
  w: 159,
  h: 180,
} as const;

export const DOOM_PORTRAIT_RECT = {
  x: 67,
  y: 10,
  w: 71,
  h: 96,
} as const;

export const DOOM_BACK_PORTRAIT_RECT = {
  x: 256,
  y: 10,
  w: 92,
  h: 98,
} as const;

export type DoomSpriteKey =
  | 'front'
  | 'back'
  | 'side'
  | 'powerMove7'
  | `s1_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s2_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s3_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s4_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s5_r0_c${1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `s5_r${1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`;

export type DoomAnimationKey =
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
  | 'energyBlast'
  | 'magicShield'
  | 'forcePush'
  | 'telekinesis'
  | 'teleport'
  | 'summonGuards'
  | 'ultimateBlast'
  | 'victory';

export interface DoomSpriteSpec {
  sheet: DoomSheetId;
  x: number;
  y: number;
  w: number;
  h: number;
  anchorOffsetX: number;
  footTrimY: number;
}

const RAW_CELLS = {
  // Sheet 1: Hooded_Knight_Mage_Sprite_Sheet_0443f1e9.png (Turnaround, Walk, Combat Guard, Run, Magic Jump/Crouch)
  s1_r0_c0: { sheet: 's1', x: 53, y: 10, w: 98, h: 172, anchorOffsetX: 49, footTrimY: 1 },
  s1_r0_c1: { sheet: 's1', x: 242, y: 10, w: 120, h: 172, anchorOffsetX: 59, footTrimY: 1 },
  s1_r0_c2: { sheet: 's1', x: 429, y: 11, w: 99, h: 171, anchorOffsetX: 58, footTrimY: 1 },
  s1_r0_c3: { sheet: 's1', x: 623, y: 11, w: 93, h: 171, anchorOffsetX: 47, footTrimY: 1 },
  s1_r0_c4: { sheet: 's1', x: 791, y: 23, w: 169, h: 159, anchorOffsetX: 88, footTrimY: 1 },
  s1_r0_c5: { sheet: 's1', x: 960, y: 23, w: 187, h: 159, anchorOffsetX: 107, footTrimY: 1 },
  s1_r0_c6: { sheet: 's1', x: 1187, y: 23, w: 150, h: 159, anchorOffsetX: 67, footTrimY: 1 },
  s1_r0_c7: { sheet: 's1', x: 1371, y: 23, w: 147, h: 159, anchorOffsetX: 69, footTrimY: 1 },
  s1_r1_c0: { sheet: 's1', x: 14, y: 212, w: 133, h: 168, anchorOffsetX: 96, footTrimY: 1 },
  s1_r1_c1: { sheet: 's1', x: 205, y: 216, w: 139, h: 164, anchorOffsetX: 94, footTrimY: 1 },
  s1_r1_c2: { sheet: 's1', x: 406, y: 216, w: 137, h: 163, anchorOffsetX: 89, footTrimY: 1 },
  s1_r1_c3: { sheet: 's1', x: 596, y: 216, w: 134, h: 164, anchorOffsetX: 87, footTrimY: 1 },
  s1_r1_c4: { sheet: 's1', x: 785, y: 216, w: 131, h: 165, anchorOffsetX: 90, footTrimY: 1 },
  s1_r1_c5: { sheet: 's1', x: 979, y: 216, w: 128, h: 165, anchorOffsetX: 86, footTrimY: 1 },
  s1_r1_c6: { sheet: 's1', x: 1171, y: 216, w: 127, h: 165, anchorOffsetX: 86, footTrimY: 1 },
  s1_r1_c7: { sheet: 's1', x: 1359, y: 216, w: 126, h: 165, anchorOffsetX: 87, footTrimY: 1 },
  s1_r2_c0: { sheet: 's1', x: 26, y: 416, w: 118, h: 163, anchorOffsetX: 65, footTrimY: 1 },
  s1_r2_c1: { sheet: 's1', x: 216, y: 417, w: 120, h: 162, anchorOffsetX: 67, footTrimY: 1 },
  s1_r2_c2: { sheet: 's1', x: 405, y: 417, w: 123, h: 161, anchorOffsetX: 74, footTrimY: 1 },
  s1_r2_c3: { sheet: 's1', x: 594, y: 418, w: 121, h: 161, anchorOffsetX: 74, footTrimY: 1 },
  s1_r2_c4: { sheet: 's1', x: 786, y: 417, w: 119, h: 162, anchorOffsetX: 72, footTrimY: 1 },
  s1_r2_c5: { sheet: 's1', x: 978, y: 418, w: 118, h: 161, anchorOffsetX: 70, footTrimY: 1 },
  s1_r2_c6: { sheet: 's1', x: 1165, y: 417, w: 123, h: 162, anchorOffsetX: 74, footTrimY: 1 },
  s1_r2_c7: { sheet: 's1', x: 1359, y: 418, w: 118, h: 161, anchorOffsetX: 69, footTrimY: 1 },
  s1_r3_c0: { sheet: 's1', x: 11, y: 617, w: 163, h: 154, anchorOffsetX: 46, footTrimY: 1 },
  s1_r3_c1: { sheet: 's1', x: 201, y: 617, w: 160, h: 154, anchorOffsetX: 46, footTrimY: 1 },
  s1_r3_c2: { sheet: 's1', x: 394, y: 617, w: 159, h: 153, anchorOffsetX: 42, footTrimY: 1 },
  s1_r3_c3: { sheet: 's1', x: 584, y: 617, w: 159, h: 151, anchorOffsetX: 42, footTrimY: 1 },
  s1_r3_c4: { sheet: 's1', x: 775, y: 617, w: 160, h: 153, anchorOffsetX: 52, footTrimY: 1 },
  s1_r3_c5: { sheet: 's1', x: 966, y: 617, w: 164, h: 152, anchorOffsetX: 55, footTrimY: 1 },
  s1_r3_c6: { sheet: 's1', x: 1158, y: 617, w: 163, h: 147, anchorOffsetX: 45, footTrimY: 1 },
  s1_r3_c7: { sheet: 's1', x: 1349, y: 617, w: 162, h: 146, anchorOffsetX: 48, footTrimY: 1 },
  s1_r4_c0: { sheet: 's1', x: 20, y: 814, w: 167, h: 160, anchorOffsetX: 73, footTrimY: 1 },
  s1_r4_c1: { sheet: 's1', x: 194, y: 814, w: 184, h: 166, anchorOffsetX: 92, footTrimY: 1 },
  s1_r4_c2: { sheet: 's1', x: 392, y: 816, w: 170, h: 158, anchorOffsetX: 51, footTrimY: 1 },
  s1_r4_c3: { sheet: 's1', x: 583, y: 838, w: 146, h: 132, anchorOffsetX: 86, footTrimY: 1 },
  s1_r4_c4: { sheet: 's1', x: 787, y: 799, w: 121, h: 176, anchorOffsetX: 70, footTrimY: 1 },
  s1_r4_c5: { sheet: 's1', x: 968, y: 817, w: 140, h: 157, anchorOffsetX: 75, footTrimY: 1 },
  s1_r4_c6: { sheet: 's1', x: 1158, y: 844, w: 147, h: 130, anchorOffsetX: 75, footTrimY: 1 },
  s1_r4_c7: { sheet: 's1', x: 1354, y: 854, w: 142, h: 120, anchorOffsetX: 71, footTrimY: 1 },

  // Sheet 2: Hooded_Knight_Emerald_Magic_Sprite_Sheet_abb47f46.png (Blast, Triple Seals Power Move, Melee/Shockwave, Shield/Hurt, Defeat/Victory)
  s2_r0_c0: { sheet: 's2', x: 27, y: 38, w: 120, h: 147, anchorOffsetX: 72, footTrimY: 1 },
  s2_r0_c1: { sheet: 's2', x: 212, y: 48, w: 165, h: 138, anchorOffsetX: 71, footTrimY: 1 },
  s2_r0_c2: { sheet: 's2', x: 403, y: 46, w: 167, h: 138, anchorOffsetX: 56, footTrimY: 1 },
  s2_r0_c3: { sheet: 's2', x: 583, y: 45, w: 179, h: 138, anchorOffsetX: 59, footTrimY: 1 },
  s2_r0_c4: { sheet: 's2', x: 771, y: 54, w: 189, h: 131, anchorOffsetX: 77, footTrimY: 1 },
  s2_r0_c5: { sheet: 's2', x: 960, y: 39, w: 192, h: 145, anchorOffsetX: 81, footTrimY: 1 },
  s2_r0_c6: { sheet: 's2', x: 1152, y: 53, w: 191, h: 132, anchorOffsetX: 92, footTrimY: 1 },
  s2_r0_c7: { sheet: 's2', x: 1371, y: 50, w: 116, h: 135, anchorOffsetX: 67, footTrimY: 1 },
  s2_r1_c0: { sheet: 's2', x: 16, y: 262, w: 130, h: 131, anchorOffsetX: 78, footTrimY: 1 },
  s2_r1_c1: { sheet: 's2', x: 202, y: 268, w: 129, h: 126, anchorOffsetX: 83, footTrimY: 1 },
  s2_r1_c2: { sheet: 's2', x: 395, y: 239, w: 146, h: 156, anchorOffsetX: 87, footTrimY: 1 },
  s2_r1_c3: { sheet: 's2', x: 583, y: 222, w: 157, h: 173, anchorOffsetX: 80, footTrimY: 1 },
  s2_r1_c4: { sheet: 's2', x: 785, y: 218, w: 160, h: 181, anchorOffsetX: 86, footTrimY: 1 },
  s2_r1_c5: { sheet: 's2', x: 978, y: 219, w: 159, h: 180, anchorOffsetX: 87, footTrimY: 1 },
  s2_r1_c6: { sheet: 's2', x: 1155, y: 228, w: 187, h: 170, anchorOffsetX: 62, footTrimY: 1 },
  s2_r1_c7: { sheet: 's2', x: 1356, y: 223, w: 175, h: 178, anchorOffsetX: 77, footTrimY: 1 },
  s2_r2_c0: { sheet: 's2', x: 21, y: 450, w: 124, h: 141, anchorOffsetX: 76, footTrimY: 1 },
  s2_r2_c1: { sheet: 's2', x: 202, y: 448, w: 176, h: 141, anchorOffsetX: 81, footTrimY: 1 },
  s2_r2_c2: { sheet: 's2', x: 395, y: 446, w: 178, h: 143, anchorOffsetX: 79, footTrimY: 1 },
  s2_r2_c3: { sheet: 's2', x: 584, y: 445, w: 179, h: 142, anchorOffsetX: 66, footTrimY: 1 },
  s2_r2_c4: { sheet: 's2', x: 771, y: 433, w: 189, h: 156, anchorOffsetX: 91, footTrimY: 1 },
  s2_r2_c5: { sheet: 's2', x: 960, y: 452, w: 165, h: 145, anchorOffsetX: 84, footTrimY: 1 },
  s2_r2_c6: { sheet: 's2', x: 1166, y: 452, w: 139, h: 138, anchorOffsetX: 67, footTrimY: 1 },
  s2_r2_c7: { sheet: 's2', x: 1367, y: 452, w: 126, h: 141, anchorOffsetX: 79, footTrimY: 1 },
  s2_r3_c0: { sheet: 's2', x: 16, y: 639, w: 136, h: 152, anchorOffsetX: 76, footTrimY: 1 },
  s2_r3_c1: { sheet: 's2', x: 215, y: 640, w: 154, h: 151, anchorOffsetX: 71, footTrimY: 1 },
  s2_r3_c2: { sheet: 's2', x: 399, y: 660, w: 146, h: 132, anchorOffsetX: 75, footTrimY: 1 },
  s2_r3_c3: { sheet: 's2', x: 590, y: 661, w: 144, h: 131, anchorOffsetX: 77, footTrimY: 1 },
  s2_r3_c4: { sheet: 's2', x: 788, y: 642, w: 139, h: 149, anchorOffsetX: 51, footTrimY: 1 },
  s2_r3_c5: { sheet: 's2', x: 982, y: 643, w: 134, h: 148, anchorOffsetX: 57, footTrimY: 1 },
  s2_r3_c6: { sheet: 's2', x: 1177, y: 635, w: 151, h: 154, anchorOffsetX: 67, footTrimY: 1 },
  s2_r3_c7: { sheet: 's2', x: 1366, y: 634, w: 145, h: 158, anchorOffsetX: 75, footTrimY: 1 },
  s2_r4_c0: { sheet: 's2', x: 11, y: 906, w: 172, h: 66, anchorOffsetX: 85, footTrimY: 1 },
  s2_r4_c1: { sheet: 's2', x: 201, y: 915, w: 173, h: 54, anchorOffsetX: 83, footTrimY: 1 },
  s2_r4_c2: { sheet: 's2', x: 392, y: 916, w: 173, h: 54, anchorOffsetX: 82, footTrimY: 1 },
  s2_r4_c3: { sheet: 's2', x: 583, y: 883, w: 162, h: 94, anchorOffsetX: 85, footTrimY: 1 },
  s2_r4_c4: { sheet: 's2', x: 786, y: 876, w: 137, h: 109, anchorOffsetX: 75, footTrimY: 1 },
  s2_r4_c5: { sheet: 's2', x: 981, y: 830, w: 126, h: 157, anchorOffsetX: 68, footTrimY: 1 },
  s2_r4_c6: { sheet: 's2', x: 1184, y: 826, w: 111, h: 160, anchorOffsetX: 67, footTrimY: 1 },
  s2_r4_c7: { sheet: 's2', x: 1352, y: 808, w: 177, h: 179, anchorOffsetX: 80, footTrimY: 1 },

  // Sheet 3: Hooded_Knight_Action_Sprite_Sheet_051b5fe2.png (Jump/Land, Dash, Aerial Leap/Drop, Punches, Kicks/Ground Shatter)
  s3_r0_c0: { sheet: 's3', x: 26, y: 103, w: 119, h: 112, anchorOffsetX: 59, footTrimY: 1 },
  s3_r0_c1: { sheet: 's3', x: 209, y: 80, w: 135, h: 142, anchorOffsetX: 70, footTrimY: 1 },
  s3_r0_c2: { sheet: 's3', x: 406, y: 47, w: 121, h: 168, anchorOffsetX: 61, footTrimY: 1 },
  s3_r0_c3: { sheet: 's3', x: 596, y: 23, w: 115, h: 175, anchorOffsetX: 58, footTrimY: 1 },
  s3_r0_c4: { sheet: 's3', x: 795, y: 10, w: 122, h: 171, anchorOffsetX: 63, footTrimY: 1 },
  s3_r0_c5: { sheet: 's3', x: 1002, y: 30, w: 109, h: 169, anchorOffsetX: 53, footTrimY: 1 },
  s3_r0_c6: { sheet: 's3', x: 1174, y: 74, w: 149, h: 147, anchorOffsetX: 75, footTrimY: 1 },
  s3_r0_c7: { sheet: 's3', x: 1369, y: 57, w: 124, h: 159, anchorOffsetX: 71, footTrimY: 1 },
  s3_r1_c0: { sheet: 's3', x: 14, y: 281, w: 135, h: 123, anchorOffsetX: 75, footTrimY: 1 },
  s3_r1_c1: { sheet: 's3', x: 206, y: 268, w: 148, h: 129, anchorOffsetX: 38, footTrimY: 1 },
  s3_r1_c2: { sheet: 's3', x: 393, y: 264, w: 165, h: 129, anchorOffsetX: 48, footTrimY: 1 },
  s3_r1_c3: { sheet: 's3', x: 588, y: 263, w: 172, h: 123, anchorOffsetX: 35, footTrimY: 1 },
  s3_r1_c4: { sheet: 's3', x: 784, y: 258, w: 169, h: 125, anchorOffsetX: 33, footTrimY: 1 },
  s3_r1_c5: { sheet: 's3', x: 975, y: 261, w: 170, h: 128, anchorOffsetX: 39, footTrimY: 1 },
  s3_r1_c6: { sheet: 's3', x: 1172, y: 277, w: 160, h: 120, anchorOffsetX: 33, footTrimY: 1 },
  s3_r1_c7: { sheet: 's3', x: 1362, y: 290, w: 151, h: 114, anchorOffsetX: 67, footTrimY: 1 },
  s3_r2_c0: { sheet: 's3', x: 24, y: 444, w: 121, h: 152, anchorOffsetX: 64, footTrimY: 1 },
  s3_r2_c1: { sheet: 's3', x: 223, y: 458, w: 123, h: 145, anchorOffsetX: 69, footTrimY: 1 },
  s3_r2_c2: { sheet: 's3', x: 392, y: 444, w: 137, h: 150, anchorOffsetX: 69, footTrimY: 1 },
  s3_r2_c3: { sheet: 's3', x: 581, y: 443, w: 133, h: 151, anchorOffsetX: 64, footTrimY: 1 },
  s3_r2_c4: { sheet: 's3', x: 783, y: 438, w: 128, h: 137, anchorOffsetX: 56, footTrimY: 1 },
  s3_r2_c5: { sheet: 's3', x: 968, y: 441, w: 137, h: 140, anchorOffsetX: 85, footTrimY: 1 },
  s3_r2_c6: { sheet: 's3', x: 1175, y: 455, w: 131, h: 141, anchorOffsetX: 64, footTrimY: 1 },
  s3_r2_c7: { sheet: 's3', x: 1362, y: 455, w: 133, h: 141, anchorOffsetX: 85, footTrimY: 1 },
  s3_r3_c0: { sheet: 's3', x: 16, y: 640, w: 129, h: 149, anchorOffsetX: 72, footTrimY: 1 },
  s3_r3_c1: { sheet: 's3', x: 202, y: 640, w: 150, h: 149, anchorOffsetX: 77, footTrimY: 1 },
  s3_r3_c2: { sheet: 's3', x: 387, y: 644, w: 181, h: 145, anchorOffsetX: 82, footTrimY: 1 },
  s3_r3_c3: { sheet: 's3', x: 585, y: 642, w: 183, h: 147, anchorOffsetX: 71, footTrimY: 1 },
  s3_r3_c4: { sheet: 's3', x: 768, y: 632, w: 192, h: 156, anchorOffsetX: 93, footTrimY: 1 },
  s3_r3_c5: { sheet: 's3', x: 960, y: 634, w: 192, h: 154, anchorOffsetX: 82, footTrimY: 1 },
  s3_r3_c6: { sheet: 's3', x: 1161, y: 635, w: 179, h: 153, anchorOffsetX: 83, footTrimY: 1 },
  s3_r3_c7: { sheet: 's3', x: 1351, y: 643, w: 150, h: 146, anchorOffsetX: 93, footTrimY: 1 },
  s3_r4_c0: { sheet: 's3', x: 16, y: 835, w: 126, h: 156, anchorOffsetX: 78, footTrimY: 1 },
  s3_r4_c1: { sheet: 's3', x: 220, y: 835, w: 100, h: 158, anchorOffsetX: 43, footTrimY: 1 },
  s3_r4_c2: { sheet: 's3', x: 403, y: 839, w: 156, h: 154, anchorOffsetX: 61, footTrimY: 1 },
  s3_r4_c3: { sheet: 's3', x: 605, y: 839, w: 119, h: 153, anchorOffsetX: 69, footTrimY: 1 },
  s3_r4_c4: { sheet: 's3', x: 797, y: 827, w: 121, h: 166, anchorOffsetX: 61, footTrimY: 1 },
  s3_r4_c5: { sheet: 's3', x: 970, y: 832, w: 163, h: 166, anchorOffsetX: 79, footTrimY: 1 },
  s3_r4_c6: { sheet: 's3', x: 1191, y: 836, w: 125, h: 159, anchorOffsetX: 50, footTrimY: 1 },
  s3_r4_c7: { sheet: 's3', x: 1370, y: 838, w: 123, h: 154, anchorOffsetX: 70, footTrimY: 1 },

  // Sheet 4: Hooded_Knight_Magic_Sprite_Sheet_f86f06e2.png (Seal Rise, Rune Surge, Rune Dispersal, Floating Orb Idle)
  s4_r0_c0: { sheet: 's4', x: 20, y: 93, w: 148, h: 135, anchorOffsetX: 74, footTrimY: 1 },
  s4_r0_c1: { sheet: 's4', x: 206, y: 85, w: 154, h: 142, anchorOffsetX: 58, footTrimY: 1 },
  s4_r0_c2: { sheet: 's4', x: 390, y: 82, w: 162, h: 146, anchorOffsetX: 81, footTrimY: 1 },
  s4_r0_c3: { sheet: 's4', x: 583, y: 79, w: 161, h: 149, anchorOffsetX: 81, footTrimY: 1 },
  s4_r0_c4: { sheet: 's4', x: 774, y: 68, w: 162, h: 160, anchorOffsetX: 81, footTrimY: 1 },
  s4_r0_c5: { sheet: 's4', x: 970, y: 60, w: 159, h: 166, anchorOffsetX: 83, footTrimY: 1 },
  s4_r0_c6: { sheet: 's4', x: 1163, y: 54, w: 153, h: 166, anchorOffsetX: 91, footTrimY: 1 },
  s4_r0_c7: { sheet: 's4', x: 1356, y: 54, w: 152, h: 165, anchorOffsetX: 87, footTrimY: 1 },
  s4_r1_c0: { sheet: 's4', x: 3, y: 285, w: 173, h: 160, anchorOffsetX: 87, footTrimY: 1 },
  s4_r1_c1: { sheet: 's4', x: 192, y: 285, w: 175, h: 160, anchorOffsetX: 88, footTrimY: 1 },
  s4_r1_c2: { sheet: 's4', x: 386, y: 284, w: 173, h: 161, anchorOffsetX: 87, footTrimY: 1 },
  s4_r1_c3: { sheet: 's4', x: 577, y: 272, w: 188, h: 173, anchorOffsetX: 73, footTrimY: 1 },
  s4_r1_c4: { sheet: 's4', x: 770, y: 271, w: 190, h: 174, anchorOffsetX: 72, footTrimY: 1 },
  s4_r1_c5: { sheet: 's4', x: 960, y: 265, w: 192, h: 180, anchorOffsetX: 75, footTrimY: 1 },
  s4_r1_c6: { sheet: 's4', x: 1152, y: 256, w: 192, h: 190, anchorOffsetX: 77, footTrimY: 1 },
  s4_r1_c7: { sheet: 's4', x: 1344, y: 253, w: 192, h: 197, anchorOffsetX: 96, footTrimY: 1 },
  s4_r2_c0: { sheet: 's4', x: 7, y: 507, w: 175, h: 173, anchorOffsetX: 58, footTrimY: 1 },
  s4_r2_c1: { sheet: 's4', x: 198, y: 486, w: 178, h: 197, anchorOffsetX: 89, footTrimY: 1 },
  s4_r2_c2: { sheet: 's4', x: 395, y: 488, w: 161, h: 192, anchorOffsetX: 79, footTrimY: 1 },
  s4_r2_c3: { sheet: 's4', x: 594, y: 487, w: 149, h: 192, anchorOffsetX: 75, footTrimY: 1 },
  s4_r2_c4: { sheet: 's4', x: 780, y: 502, w: 154, h: 177, anchorOffsetX: 81, footTrimY: 1 },
  s4_r2_c5: { sheet: 's4', x: 972, y: 499, w: 145, h: 175, anchorOffsetX: 82, footTrimY: 1 },
  s4_r2_c6: { sheet: 's4', x: 1163, y: 499, w: 140, h: 174, anchorOffsetX: 82, footTrimY: 1 },
  s4_r2_c7: { sheet: 's4', x: 1358, y: 499, w: 139, h: 174, anchorOffsetX: 78, footTrimY: 1 },
  s4_r3_c0: { sheet: 's4', x: 15, y: 745, w: 152, h: 173, anchorOffsetX: 81, footTrimY: 1 },
  s4_r3_c1: { sheet: 's4', x: 207, y: 745, w: 153, h: 173, anchorOffsetX: 81, footTrimY: 1 },
  s4_r3_c2: { sheet: 's4', x: 398, y: 748, w: 154, h: 170, anchorOffsetX: 78, footTrimY: 1 },
  s4_r3_c3: { sheet: 's4', x: 590, y: 749, w: 155, h: 169, anchorOffsetX: 78, footTrimY: 1 },
  s4_r3_c4: { sheet: 's4', x: 782, y: 750, w: 155, h: 168, anchorOffsetX: 78, footTrimY: 1 },
  s4_r3_c5: { sheet: 's4', x: 974, y: 750, w: 156, h: 168, anchorOffsetX: 78, footTrimY: 1 },
  s4_r3_c6: { sheet: 's4', x: 1166, y: 750, w: 156, h: 168, anchorOffsetX: 78, footTrimY: 1 },
  s4_r3_c7: { sheet: 's4', x: 1358, y: 750, w: 156, h: 168, anchorOffsetX: 78, footTrimY: 1 },

  // Sheet 5: Hooded_Warden_Summoning_Animation_Sprite_Sheet__f1d83277.png (39-frame emerald portal summoning ritual)
  s5_r0_c1: { sheet: 's5', x: 219, y: 175, w: 142, h: 41, anchorOffsetX: 71, footTrimY: 1 },
  s5_r0_c2: { sheet: 's5', x: 412, y: 172, w: 139, h: 43, anchorOffsetX: 70, footTrimY: 1 },
  s5_r0_c3: { sheet: 's5', x: 604, y: 159, w: 136, h: 56, anchorOffsetX: 68, footTrimY: 1 },
  s5_r0_c4: { sheet: 's5', x: 796, y: 154, w: 138, h: 62, anchorOffsetX: 69, footTrimY: 1 },
  s5_r0_c5: { sheet: 's5', x: 988, y: 145, w: 138, h: 71, anchorOffsetX: 69, footTrimY: 1 },
  s5_r0_c6: { sheet: 's5', x: 1180, y: 137, w: 137, h: 79, anchorOffsetX: 69, footTrimY: 1 },
  s5_r0_c7: { sheet: 's5', x: 1372, y: 116, w: 137, h: 100, anchorOffsetX: 69, footTrimY: 1 },
  s5_r1_c0: { sheet: 's5', x: 26, y: 266, w: 141, h: 138, anchorOffsetX: 71, footTrimY: 1 },
  s5_r1_c1: { sheet: 's5', x: 211, y: 269, w: 155, h: 135, anchorOffsetX: 78, footTrimY: 1 },
  s5_r1_c2: { sheet: 's5', x: 399, y: 276, w: 162, h: 129, anchorOffsetX: 81, footTrimY: 1 },
  s5_r1_c3: { sheet: 's5', x: 594, y: 263, w: 159, h: 142, anchorOffsetX: 80, footTrimY: 1 },
  s5_r1_c4: { sheet: 's5', x: 784, y: 273, w: 159, h: 132, anchorOffsetX: 80, footTrimY: 1 },
  s5_r1_c5: { sheet: 's5', x: 974, y: 268, w: 161, h: 137, anchorOffsetX: 81, footTrimY: 1 },
  s5_r1_c6: { sheet: 's5', x: 1168, y: 268, w: 163, h: 137, anchorOffsetX: 82, footTrimY: 1 },
  s5_r1_c7: { sheet: 's5', x: 1361, y: 234, w: 161, h: 171, anchorOffsetX: 81, footTrimY: 1 },
  s5_r2_c0: { sheet: 's5', x: 15, y: 424, w: 162, h: 171, anchorOffsetX: 81, footTrimY: 1 },
  s5_r2_c1: { sheet: 's5', x: 206, y: 424, w: 165, h: 171, anchorOffsetX: 83, footTrimY: 1 },
  s5_r2_c2: { sheet: 's5', x: 398, y: 424, w: 162, h: 171, anchorOffsetX: 81, footTrimY: 1 },
  s5_r2_c3: { sheet: 's5', x: 589, y: 424, w: 164, h: 171, anchorOffsetX: 82, footTrimY: 1 },
  s5_r2_c4: { sheet: 's5', x: 780, y: 424, w: 163, h: 171, anchorOffsetX: 82, footTrimY: 1 },
  s5_r2_c5: { sheet: 's5', x: 973, y: 424, w: 163, h: 171, anchorOffsetX: 82, footTrimY: 1 },
  s5_r2_c6: { sheet: 's5', x: 1165, y: 438, w: 164, h: 157, anchorOffsetX: 82, footTrimY: 1 },
  s5_r2_c7: { sheet: 's5', x: 1358, y: 437, w: 163, h: 157, anchorOffsetX: 82, footTrimY: 1 },
  s5_r3_c0: { sheet: 's5', x: 14, y: 625, w: 163, h: 156, anchorOffsetX: 82, footTrimY: 1 },
  s5_r3_c1: { sheet: 's5', x: 207, y: 624, w: 160, h: 157, anchorOffsetX: 80, footTrimY: 1 },
  s5_r3_c2: { sheet: 's5', x: 397, y: 621, w: 160, h: 160, anchorOffsetX: 80, footTrimY: 1 },
  s5_r3_c3: { sheet: 's5', x: 589, y: 620, w: 161, h: 161, anchorOffsetX: 81, footTrimY: 1 },
  s5_r3_c4: { sheet: 's5', x: 788, y: 620, w: 152, h: 160, anchorOffsetX: 76, footTrimY: 1 },
  s5_r3_c5: { sheet: 's5', x: 975, y: 618, w: 160, h: 162, anchorOffsetX: 80, footTrimY: 1 },
  s5_r3_c6: { sheet: 's5', x: 1167, y: 611, w: 156, h: 169, anchorOffsetX: 78, footTrimY: 1 },
  s5_r3_c7: { sheet: 's5', x: 1359, y: 611, w: 155, h: 169, anchorOffsetX: 78, footTrimY: 1 },
  s5_r4_c0: { sheet: 's5', x: 14, y: 801, w: 157, h: 176, anchorOffsetX: 79, footTrimY: 1 },
  s5_r4_c1: { sheet: 's5', x: 206, y: 802, w: 155, h: 175, anchorOffsetX: 78, footTrimY: 1 },
  s5_r4_c2: { sheet: 's5', x: 399, y: 802, w: 153, h: 175, anchorOffsetX: 77, footTrimY: 1 },
  s5_r4_c3: { sheet: 's5', x: 594, y: 802, w: 150, h: 175, anchorOffsetX: 75, footTrimY: 1 },
  s5_r4_c4: { sheet: 's5', x: 787, y: 802, w: 149, h: 175, anchorOffsetX: 75, footTrimY: 1 },
  s5_r4_c5: { sheet: 's5', x: 986, y: 802, w: 142, h: 175, anchorOffsetX: 71, footTrimY: 1 },
  s5_r4_c6: { sheet: 's5', x: 1178, y: 803, w: 142, h: 174, anchorOffsetX: 71, footTrimY: 1 },
  s5_r4_c7: { sheet: 's5', x: 1370, y: 803, w: 142, h: 174, anchorOffsetX: 71, footTrimY: 1 },
} as const satisfies Record<string, DoomSpriteSpec>;

export const DOOM_SPRITE_RECTS: Record<DoomSpriteKey, DoomSpriteSpec> = {
  ...RAW_CELLS,
  front: RAW_CELLS.s1_r0_c0,
  back: RAW_CELLS.s1_r0_c1,
  side: RAW_CELLS.s1_r0_c2,
  powerMove7: RAW_CELLS.s2_r1_c5,
};

/** Uniform world scale so upright Doom (~160px) stands ~128 arena units tall */
export const DOOM_SPRITE_WORLD_SCALE = 128 / 160;

/** Every movement animation has 16–30 pre-baked frames synthesized smoothly across the 5 Doom sprite sheets */
export const DOOM_ANIMATION_FRAME_COUNTS: Record<DoomAnimationKey, number> = {
  idle: 24,
  walk: 24,
  run: 22,
  dash: 18,
  jump: 18,
  fall: 16,
  land: 18,
  crouch: 18,
  block: 18,
  hurt: 18,
  defeated: 18,
  attackLight: 20,
  attackHeavy: 24,
  energyBlast: 22,
  magicShield: 20,
  forcePush: 20,
  telekinesis: 22,
  teleport: 28,
  summonGuards: 24,
  ultimateBlast: 30,
  victory: 24,
};

const PRIORITY_BAKE_ORDER: DoomAnimationKey[] = [
  'idle',
  'walk',
  'run',
  'jump',
  'fall',
  'land',
  'attackLight',
  'attackHeavy',
  'energyBlast',
  'magicShield',
  'forcePush',
  'telekinesis',
  'block',
  'hurt',
  'crouch',
  'dash',
  'teleport',
  'summonGuards',
  'ultimateBlast',
  'victory',
  'defeated',
];

const IDLE_ORB_SEQUENCE: DoomSpriteKey[] = [
  's4_r3_c0',
  's4_r3_c1',
  's4_r3_c2',
  's4_r3_c3',
  's4_r3_c4',
  's4_r3_c5',
  's4_r3_c6',
  's4_r3_c7',
];

const WALK_SEQUENCE: DoomSpriteKey[] = [
  's1_r1_c0',
  's1_r1_c1',
  's1_r1_c2',
  's1_r1_c3',
  's1_r1_c4',
  's1_r1_c5',
  's1_r1_c6',
  's1_r1_c7',
];

const RUN_SEQUENCE: DoomSpriteKey[] = [
  's1_r3_c0',
  's1_r3_c1',
  's1_r3_c2',
  's1_r3_c3',
  's1_r3_c4',
  's1_r3_c5',
  's1_r3_c6',
  's1_r3_c7',
];

const DASH_SEQUENCE: DoomSpriteKey[] = [
  's3_r1_c0',
  's3_r1_c1',
  's3_r1_c2',
  's3_r1_c3',
  's3_r1_c4',
  's3_r1_c5',
  's3_r1_c6',
  's3_r1_c7',
];

const JUMP_SEQUENCE: DoomSpriteKey[] = [
  's3_r0_c0',
  's3_r0_c1',
  's3_r0_c2',
  's3_r0_c3',
  's3_r0_c4',
  's3_r0_c5',
];

const FALL_SEQUENCE: DoomSpriteKey[] = [
  's3_r0_c4',
  's3_r0_c5',
  's3_r2_c4',
  's3_r2_c5',
];

const LAND_SEQUENCE: DoomSpriteKey[] = [
  's3_r0_c5',
  's3_r0_c6',
  's3_r0_c7',
  's4_r0_c0',
  's4_r0_c5',
  's1_r2_c0',
];

const CROUCH_SEQUENCE: DoomSpriteKey[] = [
  's1_r4_c5',
  's1_r4_c6',
  's1_r4_c7',
  's1_r4_c6',
];

const BLOCK_SEQUENCE: DoomSpriteKey[] = [
  's2_r3_c0',
  's2_r3_c1',
  's2_r3_c2',
  's2_r3_c3',
];

const HURT_SEQUENCE: DoomSpriteKey[] = [
  's2_r3_c4',
  's2_r3_c5',
  's2_r3_c6',
  's2_r3_c7',
];

const DEFEATED_SEQUENCE: DoomSpriteKey[] = [
  's2_r3_c6',
  's2_r3_c7',
  's2_r4_c0',
  's2_r4_c1',
  's2_r4_c2',
];

const BASE_ATTACK_SEQUENCE: DoomSpriteKey[] = [
  's3_r3_c0',
  's3_r3_c1',
  's3_r3_c2',
  's3_r3_c3',
  's3_r3_c4',
  's3_r3_c5',
  's3_r3_c6',
  's3_r3_c7',
];

const HEAVY_ATTACK_SEQUENCE: DoomSpriteKey[] = [
  's3_r4_c0',
  's3_r4_c1',
  's3_r4_c2',
  's3_r4_c3',
  's3_r4_c4',
  's3_r4_c5',
  's2_r2_c4',
  's2_r2_c5',
  's2_r2_c6',
];

const SPECIAL_BLAST_SEQUENCE: DoomSpriteKey[] = [
  's2_r0_c0',
  's2_r0_c1',
  's2_r0_c2',
  's2_r0_c3',
  's2_r0_c4',
  's2_r0_c5',
  's2_r0_c6',
  's2_r0_c7',
];

const MAGIC_SHIELD_SEQUENCE: DoomSpriteKey[] = [
  's4_r2_c0',
  's4_r2_c1',
  's2_r3_c0',
  's2_r3_c1',
  's2_r3_c2',
  's2_r3_c3',
];

const FORCE_PUSH_SEQUENCE: DoomSpriteKey[] = [
  's4_r2_c0',
  's4_r2_c1',
  's4_r2_c2',
  's4_r2_c3',
  's4_r2_c4',
  's4_r2_c5',
  's4_r2_c6',
  's4_r2_c7',
];

const TELEKINESIS_SEQUENCE: DoomSpriteKey[] = [
  's4_r1_c0',
  's4_r1_c1',
  's4_r1_c2',
  's4_r1_c3',
  's4_r1_c4',
  's4_r1_c5',
  's4_r1_c6',
  's4_r1_c7',
];

const PORTAL_SUMMON_SEQUENCE: DoomSpriteKey[] = [
  's5_r0_c1',
  's5_r0_c3',
  's5_r0_c5',
  's5_r0_c7',
  's5_r1_c0',
  's5_r1_c2',
  's5_r1_c4',
  's5_r1_c6',
  's5_r2_c0',
  's5_r2_c2',
  's5_r2_c4',
  's5_r2_c6',
  's5_r3_c0',
  's5_r3_c3',
  's5_r3_c6',
  's5_r4_c1',
  's5_r4_c4',
  's5_r4_c7',
];

const SUMMON_GUARDS_SEQUENCE: DoomSpriteKey[] = [
  's4_r0_c0',
  's4_r0_c1',
  's4_r0_c2',
  's4_r0_c3',
  's4_r0_c4',
  's4_r0_c5',
  's4_r0_c6',
  's4_r0_c7',
  's1_r4_c0',
  's1_r4_c1',
];

const POWER_MOVE_SEQUENCE: DoomSpriteKey[] = [
  's2_r1_c0',
  's2_r1_c1',
  's2_r1_c2',
  's2_r1_c3',
  's2_r1_c4',
  's2_r1_c5',
  's2_r1_c6',
  's2_r1_c7',
];

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

export function selectDoomAnimationKey(
  body: Pick<ActiveFighterBody, 'animState' | 'attackPhase' | 'currentAbility' | 'vy' | 'vx'>,
  _state?: Pick<FighterBattleState, 'buffs'> | null
): DoomAnimationKey {
  switch (body.animState) {
    case 'walk':
      return 'walk';
    case 'run':
      return Math.abs(body.vx) > 410 ? 'dash' : 'run';
    case 'jump':
      return 'jump';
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
    case 'lightAttack':
      return 'attackLight';
    case 'heavyAttack':
      return 'attackHeavy';
    case 'specialAttack': {
      const slot = body.currentAbility?.slot;
      if (slot === 'special1') return 'energyBlast';
      if (slot === 'special2') return 'magicShield';
      if (slot === 'special3') return 'telekinesis';
      return 'energyBlast';
    }
    case 'ultimate':
      return 'ultimateBlast';
    case 'victory':
      return 'victory';
    case 'idle':
    default:
      return 'idle';
  }
}

export function selectDoomAnimationSpec(
  body: Pick<
    ActiveFighterBody,
    'animState' | 'animTimerMs' | 'walkDistance' | 'attackPhase' | 'attackTimerMs' | 'currentAbility' | 'vy' | 'vx'
  >,
  state?: Pick<FighterBattleState, 'buffs'> | null
): { key: DoomAnimationKey; frameIndex: number; frameCount: number } {
  const key = selectDoomAnimationKey(body, state);
  const frameCount = DOOM_ANIMATION_FRAME_COUNTS[key];
  let frameIndex = 0;

  if (
    key === 'attackLight' ||
    key === 'attackHeavy' ||
    key === 'energyBlast' ||
    key === 'magicShield' ||
    key === 'forcePush' ||
    key === 'telekinesis' ||
    key === 'teleport' ||
    key === 'summonGuards' ||
    key === 'ultimateBlast'
  ) {
    const ab = body.currentAbility;
    if (ab && body.attackPhase !== 'none') {
      const sMs = Math.max(1, ab.startupMs);
      const aMs = Math.max(1, ab.activeMs);
      const rMs = Math.max(1, ab.recoveryMs);
      let norm = 0;
      if (body.attackPhase === 'startup') {
        const p = 1 - Math.max(0, Math.min(1, body.attackTimerMs / sMs));
        norm = p * 0.28;
      } else if (body.attackPhase === 'active') {
        const p = 1 - Math.max(0, Math.min(1, body.attackTimerMs / aMs));
        norm = 0.28 + p * 0.44;
      } else {
        const p = 1 - Math.max(0, Math.min(1, body.attackTimerMs / rMs));
        norm = 0.72 + p * 0.28;
      }
      frameIndex = Math.min(frameCount - 1, Math.max(0, Math.floor(norm * frameCount)));
    } else {
      frameIndex = Math.floor((body.animTimerMs / 28) % frameCount);
    }
    return { key, frameIndex, frameCount };
  }

  if (key === 'walk') {
    const strideCyclePx = 98;
    const phase = (body.walkDistance % strideCyclePx) / strideCyclePx;
    frameIndex = Math.floor(phase * frameCount) % frameCount;
    return { key, frameIndex, frameCount };
  }
  if (key === 'run') {
    const strideCyclePx = 128;
    const phase = (body.walkDistance % strideCyclePx) / strideCyclePx;
    frameIndex = Math.floor(phase * frameCount) % frameCount;
    return { key, frameIndex, frameCount };
  }

  if (key === 'jump') {
    frameIndex = Math.min(frameCount - 1, Math.floor(body.animTimerMs / 18));
  } else if (key === 'land') {
    frameIndex = Math.min(frameCount - 1, Math.floor(body.animTimerMs / 13));
  } else if (key === 'hurt') {
    frameIndex = Math.min(frameCount - 1, Math.floor(body.animTimerMs / 22));
  } else if (key === 'defeated') {
    frameIndex = Math.min(frameCount - 1, Math.floor(body.animTimerMs / 24));
  } else if (key === 'crouch') {
    const raw = Math.floor(body.animTimerMs / 32);
    frameIndex = raw < 6 ? raw : 6 + ((raw - 6) % (frameCount - 6));
  } else if (key === 'block') {
    const raw = Math.floor(body.animTimerMs / 30);
    frameIndex = raw < 5 ? raw : 5 + ((raw - 5) % (frameCount - 5));
  } else if (key === 'victory') {
    const raw = Math.floor(body.animTimerMs / 34);
    frameIndex = raw < 8 ? raw : 8 + ((raw - 8) % (frameCount - 8));
  } else if (key === 'dash') {
    frameIndex = Math.floor(body.animTimerMs / 24) % frameCount;
  } else if (key === 'fall') {
    frameIndex = Math.floor(body.animTimerMs / 34) % frameCount;
  } else {
    frameIndex = Math.floor(body.animTimerMs / 44) % frameCount;
  }

  return { key, frameIndex, frameCount };
}

export interface DoomBakedAnimation {
  frames: HTMLCanvasElement[];
  canvasWidth: number;
  canvasHeight: number;
  anchorX: number;
  footY: number;
}

export interface DoomBakedVfx {
  canvas: HTMLCanvasElement;
  spec: DoomSpriteSpec;
}

class DoomSpriteSheetCache {
  private loadStarted = false;
  private spritesSliced = false;
  private ready = false;
  private bakeQueue: DoomAnimationKey[] = [];
  private bakeScheduled = false;
  private loadingSheets = new Set<DoomSheetId>();
  private images = new Map<DoomSheetId, HTMLImageElement>();
  private rawSprites = new Map<DoomSpriteKey, HTMLCanvasElement>();
  private animations = new Map<DoomAnimationKey, DoomBakedAnimation>();
  private vfxSprites = new Map<string, DoomBakedVfx>();

  private loadSheet(sheetId: DoomSheetId, onReady?: () => void): void {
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
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        this.images.set(sheetId, img);
        onReady?.();
        if (
          this.loadStarted &&
          this.images.size === Object.keys(DOOM_SHEET_URLS).length &&
          !this.spritesSliced
        ) {
          this.bakeAll();
        }
      }
    };
    img.onerror = () => {
      this.loadingSheets.delete(sheetId);
      this.loadStarted = false;
    };
    img.src = DOOM_SHEET_URLS[sheetId];
  }

  public ensurePortraitLoaded(): void {
    if (this.rawSprites.has('front') || typeof Image === 'undefined' || typeof document === 'undefined') {
      return;
    }
    const portraitSheet = DOOM_SPRITE_RECTS.front.sheet;
    this.loadSheet(portraitSheet, () => {
      this.ensureRawSprite('front');
    });
  }

  public isPortraitReady(): boolean {
    return this.spritesSliced || this.rawSprites.has('front');
  }

  public getPortraitSprite(): HTMLCanvasElement | null {
    this.ensurePortraitLoaded();
    return this.ensureRawSprite('front');
  }

  public ensureLoaded(): void {
    if (this.loadStarted || typeof Image === 'undefined' || typeof document === 'undefined') return;
    this.loadStarted = true;

    const sheetIds = Object.keys(DOOM_SHEET_URLS) as DoomSheetId[];
    if (this.images.size === sheetIds.length && !this.spritesSliced) {
      this.bakeAll();
      return;
    }
    for (const sheetId of sheetIds) {
      this.loadSheet(sheetId);
    }
  }

  public isReady(): boolean {
    return this.ready;
  }

  public isSpritesReady(): boolean {
    return this.spritesSliced;
  }

  private ensureRawSprite(key: DoomSpriteKey): HTMLCanvasElement | null {
    const existing = this.rawSprites.get(key);
    if (existing) return existing;
    const spec = DOOM_SPRITE_RECTS[key];
    if (!spec) return null;
    const img = this.images.get(spec.sheet);
    if (!img) return null;
    const canvas = this.sliceAndKeyMagentaSprite(img, spec);
    if (canvas) {
      this.rawSprites.set(key, canvas);
      return canvas;
    }
    return null;
  }

  public getRawSprite(key: DoomSpriteKey): HTMLCanvasElement | null {
    if (!this.loadStarted) this.ensureLoaded();
    return this.ensureRawSprite(key);
  }

  public getBakedAnimationInfo(
    key: DoomAnimationKey
  ): { framesLoaded: number; frameCount: number } {
    const baked = this.animations.get(key);
    return {
      framesLoaded: baked ? baked.frames.length : 0,
      frameCount: DOOM_ANIMATION_FRAME_COUNTS[key],
    };
  }

  public getAnimationFrame(
    key: DoomAnimationKey,
    frameIndex: number
  ): {
    canvas: HTMLCanvasElement;
    anchorX: number;
    footY: number;
  } | null {
    if (!this.loadStarted) this.ensureLoaded();
    let anim = this.animations.get(key);
    if (!anim && this.spritesSliced) {
      this.bakeAnimationSet(key, DOOM_ANIMATION_FRAME_COUNTS[key]);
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

  public getVfxSprite(
    key: 'portal' | 'energyBlastVfx' | 'energyWaveVfx' | 'teleport' | 'summonGuards'
  ): DoomBakedVfx | null {
    if (!this.loadStarted) this.ensureLoaded();
    return this.vfxSprites.get(key) ?? null;
  }

  private bakeAll(): void {
    this.ensureRawSprite('front');

    // Extract clean glowing emerald energy projectile & ultimate beam wave sprites
    const blastSrc = this.ensureRawSprite('s2_r0_c4');
    if (blastSrc) {
      const vfx = this.extractGreenBlastVfx(blastSrc, 's2', 0.68);
      if (vfx) {
        this.vfxSprites.set('energyBlastVfx', vfx);
        this.vfxSprites.set('energyWaveVfx', vfx);
      }
    }
    const waveSrc = this.ensureRawSprite('s2_r1_c6');
    if (waveSrc) {
      const waveVfx = this.extractGreenBlastVfx(waveSrc, 's2', 0.52);
      if (waveVfx) {
        this.vfxSprites.set('energyWaveVfx', waveVfx);
      }
    }
    const portalSrc = this.ensureRawSprite('s5_r0_c7');
    if (portalSrc) {
      this.vfxSprites.set('portal', {
        canvas: portalSrc,
        spec: DOOM_SPRITE_RECTS.s5_r0_c7,
      });
    }

    this.spritesSliced = true;

    this.bakeAnimationSet('idle', DOOM_ANIMATION_FRAME_COUNTS.idle);

    this.bakeQueue = PRIORITY_BAKE_ORDER.filter((k) => !this.animations.has(k));
    this.scheduleNextBakeBatch();
  }

  private extractGreenBlastVfx(
    src: HTMLCanvasElement,
    sheet: DoomSheetId,
    startFrac: number
  ): DoomBakedVfx | null {
    const startX = Math.max(0, Math.round(src.width * startFrac));
    const w = src.width - startX;
    const h = src.height;
    if (w <= 8) return null;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    if (!ctx) return null;
    ctx.drawImage(src, startX, 0, w, h, 0, 0, w, h);
    return {
      canvas: c,
      spec: { sheet, x: 0, y: 0, w, h, anchorOffsetX: Math.round(w * 0.5), footTrimY: 0 },
    };
  }

  private scheduleNextBakeBatch(): void {
    if (this.bakeScheduled) return;
    if (this.bakeQueue.length === 0) {
      this.ready = this.animations.size === PRIORITY_BAKE_ORDER.length;
      return;
    }
    this.bakeScheduled = true;
    const runBatch = () => {
      this.bakeScheduled = false;
      const nextKey = this.bakeQueue.shift();
      if (nextKey && !this.animations.has(nextKey)) {
        this.bakeAnimationSet(nextKey, DOOM_ANIMATION_FRAME_COUNTS[nextKey]);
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
   * Keys out the #F00FF1 magenta chroma-key backdrop with flood-fill + enclosed pocket detection
   * and un-premultiplies anti-aliased pink/magenta edge spill while preserving Doom's dark green
   * hood/cape, gunmetal armor, and bright emerald magic flames, seals, and runes.
   */
  private sliceAndKeyMagentaSprite(
    img: HTMLImageElement,
    spec: DoomSpriteSpec
  ): HTMLCanvasElement | null {
    const pad = 1;
    const cw = spec.w + pad * 2;
    const ch = spec.h + pad * 2;
    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;

    ctx.fillStyle = '#f00ff1';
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

    const isChromaMagenta = (idx: number) => {
      const p = idx * 4;
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];
      const minRB = r < b ? r : b;
      return r >= 175 && b >= 175 && g <= 105 && minRB - g >= 95;
    };

    const tryEnqueue = (idx: number) => {
      if (visited[idx]) return;
      if (isChromaMagenta(idx)) {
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

    // Clear enclosed magenta pockets between cape/legs and inside summoning rings/seals
    const compVis = new Uint8Array(total);
    for (let i = 0; i < total; i++) {
      if (cleared[i] || compVis[i] || !isChromaMagenta(i)) continue;
      const stack = [i];
      const members: number[] = [];
      compVis[i] = 1;
      let sumMinRB = 0;
      let sumG = 0;

      while (stack.length > 0) {
        const cur = stack.pop()!;
        members.push(cur);
        const p = cur * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        sumMinRB += r < b ? r : b;
        sumG += g;

        const cx = cur % cw;
        const neighbors = [cur - 1, cur + 1, cur - cw, cur + cw];
        for (let n = 0; n < neighbors.length; n++) {
          const ni = neighbors[n];
          if (ni < 0 || ni >= total || cleared[ni] || compVis[ni]) continue;
          const nx = ni % cw;
          if (Math.abs(nx - cx) > 1) continue;
          if (isChromaMagenta(ni)) {
            compVis[ni] = 1;
            stack.push(ni);
          }
        }
      }

      const cnt = members.length;
      const avgMinRB = sumMinRB / cnt;
      const avgG = sumG / cnt;
      if (cnt >= 5 && avgMinRB >= 200 && avgG <= 85) {
        for (let m = 0; m < cnt; m++) {
          cleared[members[m]] = 1;
        }
      }
    }

    // Clean alpha & un-premultiply magenta edge spill on pixels bordering cleared chroma key
    for (let idx = 0; idx < total; idx++) {
      const p = idx * 4;
      if (cleared[idx]) {
        data[p + 3] = 0;
        continue;
      }

      const x = idx % cw;
      const y = (idx - x) / cw;
      const touchesCleared =
        (x > 0 && cleared[idx - 1]) ||
        (x + 1 < cw && cleared[idx + 1]) ||
        (y > 0 && cleared[idx - cw]) ||
        (y + 1 < ch && cleared[idx + cw]);

      if (touchesCleared) {
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        if (r > g + 16 && b > g + 16) {
          const avgRB = (r + b) * 0.5;
          const excess = avgRB - g;
          if (g <= 65) {
            // Anti-aliased mix between black outline/dark cloak and #F00FF1 magenta
            const bgFrac = Math.min(0.95, Math.max(0, excess / 225));
            const nextAlpha = Math.round((1 - bgFrac) * 255);
            if (nextAlpha <= 14) {
              data[p + 3] = 0;
            } else {
              data[p] = g;
              data[p + 2] = g;
              data[p + 3] = nextAlpha;
            }
          } else {
            // Neutralize pink spill along armor/emerald transition without eating core ink
            const deSpill = Math.round(excess * 0.85);
            data[p] = Math.max(0, r - deSpill);
            data[p + 2] = Math.max(0, b - deSpill);
            data[p + 3] = Math.max(48, Math.round(255 * Math.max(0.35, 1 - excess / 260)));
          }
        }
      }
    }

    ctx.putImageData(imageData, 0, 0);
    return canvas;
  }

  private bakeAnimationSet(key: DoomAnimationKey, count: number): void {
    if (this.animations.has(key)) return;
    const canvasWidth = 260;
    const canvasHeight = 240;
    const anchorX = 130;
    const footY = 224;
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
    spriteKey: DoomSpriteKey,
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
    const spec = DOOM_SPRITE_RECTS[spriteKey];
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
    sequence: DoomSpriteKey[],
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
    key: DoomAnimationKey,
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
        this.drawSequenceBlend(ctx, IDLE_ORB_SEQUENCE, idx / count, true, ax, fy, {
          bobY: breath * 1.4,
          scaleY: 1 + breath * 0.012,
        });
        break;
      }

      case 'walk': {
        const stepBob = -Math.abs(Math.sin(cycle * 2)) * 2.2;
        this.drawSequenceBlend(ctx, WALK_SEQUENCE, idx / count, true, ax, fy, {
          bobY: stepBob,
          leanRad: 0.015 + Math.sin(cycle * 2) * 0.012,
        });
        break;
      }

      case 'run': {
        const stepBob = -Math.abs(Math.sin(cycle * 2)) * 3.4;
        this.drawSequenceBlend(ctx, RUN_SEQUENCE, idx / count, true, ax, fy, {
          bobY: stepBob,
          leanRad: 0.03 + Math.sin(cycle * 2) * 0.018,
        });
        break;
      }

      case 'dash': {
        this.drawSequenceBlend(ctx, DASH_SEQUENCE, idx / count, true, ax - 14, fy, {
          alpha: 0.22,
          leanRad: 0.04,
        });
        this.drawSequenceBlend(ctx, DASH_SEQUENCE, idx / count, true, ax + 4, fy);
        break;
      }

      case 'jump': {
        this.drawSequenceBlend(ctx, JUMP_SEQUENCE, norm, false, ax, fy, {
          bobY: -Math.sin(norm * Math.PI * 0.7) * 6,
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
          scaleY: norm < 0.45 ? 1 - Math.sin(norm * Math.PI) * 0.04 : 1,
        });
        break;
      }

      case 'crouch': {
        this.drawSequenceBlend(ctx, CROUCH_SEQUENCE, Math.min(1, norm * 1.2), false, ax, fy);
        break;
      }

      case 'block': {
        const p = norm < 0.3 ? norm / 0.3 : 1;
        this.drawSequenceBlend(ctx, BLOCK_SEQUENCE, p, false, ax, fy, {
          bobY: norm >= 0.3 ? Math.sin(((norm - 0.3) / 0.7) * Math.PI * 2) * 1.2 : 0,
        });
        break;
      }

      case 'hurt': {
        this.drawSequenceBlend(ctx, HURT_SEQUENCE, norm, false, ax - Math.sin(norm * Math.PI) * 8, fy);
        break;
      }

      case 'defeated': {
        this.drawSequenceBlend(ctx, DEFEATED_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'attackLight': {
        this.drawSequenceBlend(ctx, BASE_ATTACK_SEQUENCE, norm, false, ax + Math.sin(norm * Math.PI) * 8, fy);
        break;
      }

      case 'attackHeavy': {
        this.drawSequenceBlend(ctx, HEAVY_ATTACK_SEQUENCE, norm, false, ax + Math.sin(norm * Math.PI) * 10, fy);
        break;
      }

      case 'energyBlast': {
        this.drawSequenceBlend(ctx, SPECIAL_BLAST_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'magicShield': {
        this.drawSequenceBlend(ctx, MAGIC_SHIELD_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'forcePush': {
        this.drawSequenceBlend(ctx, FORCE_PUSH_SEQUENCE, norm, false, ax + Math.sin(norm * Math.PI) * 6, fy);
        break;
      }

      case 'telekinesis': {
        this.drawSequenceBlend(ctx, TELEKINESIS_SEQUENCE, norm, false, ax, fy, {
          bobY: -Math.sin(norm * Math.PI) * 4,
        });
        break;
      }

      case 'teleport': {
        this.drawSequenceBlend(ctx, PORTAL_SUMMON_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'summonGuards': {
        this.drawSequenceBlend(ctx, SUMMON_GUARDS_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'ultimateBlast': {
        this.drawSequenceBlend(ctx, POWER_MOVE_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'victory': {
        if (idx < 8) {
          const p = easeOutCubic((idx + 1) / 8);
          this.drawRawPose(ctx, 's2_r4_c6', ax, fy, { alpha: 1 - p });
          this.drawRawPose(ctx, 's2_r4_c7', ax, fy, { alpha: p });
        } else {
          const loopP = ((idx - 8) / (count - 8)) * Math.PI * 2;
          const pulse = Math.sin(loopP);
          this.drawRawPose(ctx, 's2_r4_c7', ax, fy, {
            bobY: pulse * 2.0,
            scaleY: 1 + pulse * 0.015,
          });
        }
        break;
      }
    }
  }
}

export const doomSpriteSheet = new DoomSpriteSheetCache();
