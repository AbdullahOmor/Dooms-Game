import { ActiveFighterBody, FighterBattleState } from './types';

export type GamblerSheetId = 'g1' | 'g2' | 'g3' | 'g4' | 'g5';

export const GAMBLER_SHEET_URLS: Record<GamblerSheetId, string> = {
  g1: '/assets/aistudio/Neon_Green_Card-Mage_Sprite_Sheet_b6a899cb.png',
  g2: '/assets/aistudio/Neon_Green_Fighting_Game_Sprite_Sheet_88e79d1f.png',
  g3: '/assets/aistudio/Purple_Card_Mage_Sprite_Sheet_b81b9aaf.png',
  g4: '/assets/aistudio/Purple_Card_Mage_Animation_Sheet_0bad2b74.png',
  g5: '/assets/aistudio/Magical_Card_Summoning_Sprite_Sheet_ea0be659.png',
};

export const GAMBLER_SHEET_URL = GAMBLER_SHEET_URLS.g1;

export const GAMBLER_SHEET_DIMENSIONS: Record<GamblerSheetId, { width: number; height: number }> = {
  g1: { width: 1536, height: 1024 },
  g2: { width: 1536, height: 1024 },
  g3: { width: 1536, height: 1024 },
  g4: { width: 1536, height: 1024 },
  g5: { width: 1536, height: 1024 },
};

export const GAMBLER_SHEET_SCALE: Record<GamblerSheetId, number> = {
  g1: 1.0,
  g2: 1.04,
  g3: 1.02,
  g4: 0.90,
  g5: 1.28,
};

export type GamblerSpriteKey =
  | 'front'
  | 'back'
  | 'side'
  | 'threeQuarter'
  | `g1_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `g2_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `g3_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `g4_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `g5_r0_c${1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `g5_r${1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`;

export type GamblerAnimationKey =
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
  | 'razorCardCut'
  | 'royalFlushSlam'
  | 'kineticAce'
  | 'stackedDeck'
  | 'cardHalo'
  | 'teleport'
  | 'victory';

export interface GamblerSpriteSpec {
  sheet: GamblerSheetId;
  x: number;
  y: number;
  w: number;
  h: number;
  anchorOffsetX: number;
  footTrimY: number;
}

const RAW_CELLS = {
  g1_r0_c0: { sheet: 'g1', x: 22, y: 15, w: 149, h: 176, anchorOffsetX: 86, footTrimY: 0 },
  g1_r0_c1: { sheet: 'g1', x: 229, y: 15, w: 147, h: 176, anchorOffsetX: 60, footTrimY: 0 },
  g1_r0_c2: { sheet: 'g1', x: 416, y: 15, w: 125, h: 176, anchorOffsetX: 65, footTrimY: 0 },
  g1_r0_c3: { sheet: 'g1', x: 607, y: 15, w: 123, h: 176, anchorOffsetX: 68, footTrimY: 0 },
  g1_r0_c4: { sheet: 'g1', x: 784, y: 31, w: 145, h: 160, anchorOffsetX: 65, footTrimY: 0 },
  g1_r0_c5: { sheet: 'g1', x: 975, y: 30, w: 159, h: 161, anchorOffsetX: 70, footTrimY: 1 },
  g1_r0_c6: { sheet: 'g1', x: 1169, y: 30, w: 156, h: 161, anchorOffsetX: 67, footTrimY: 0 },
  g1_r0_c7: { sheet: 'g1', x: 1364, y: 30, w: 152, h: 161, anchorOffsetX: 64, footTrimY: 0 },
  g1_r1_c0: { sheet: 'g1', x: 22, y: 220, w: 131, h: 171, anchorOffsetX: 73, footTrimY: 0 },
  g1_r1_c1: { sheet: 'g1', x: 212, y: 221, w: 132, h: 170, anchorOffsetX: 75, footTrimY: 0 },
  g1_r1_c2: { sheet: 'g1', x: 404, y: 222, w: 130, h: 169, anchorOffsetX: 70, footTrimY: 0 },
  g1_r1_c3: { sheet: 'g1', x: 595, y: 222, w: 130, h: 170, anchorOffsetX: 62, footTrimY: 1 },
  g1_r1_c4: { sheet: 'g1', x: 778, y: 222, w: 129, h: 169, anchorOffsetX: 77, footTrimY: 0 },
  g1_r1_c5: { sheet: 'g1', x: 969, y: 222, w: 129, h: 169, anchorOffsetX: 83, footTrimY: 0 },
  g1_r1_c6: { sheet: 'g1', x: 1159, y: 222, w: 131, h: 169, anchorOffsetX: 89, footTrimY: 0 },
  g1_r1_c7: { sheet: 'g1', x: 1348, y: 222, w: 134, h: 169, anchorOffsetX: 89, footTrimY: 0 },
  g1_r2_c0: { sheet: 'g1', x: 50, y: 420, w: 114, h: 170, anchorOffsetX: 54, footTrimY: 0 },
  g1_r2_c1: { sheet: 'g1', x: 238, y: 424, w: 118, h: 166, anchorOffsetX: 58, footTrimY: 0 },
  g1_r2_c2: { sheet: 'g1', x: 429, y: 424, w: 117, h: 166, anchorOffsetX: 61, footTrimY: 0 },
  g1_r2_c3: { sheet: 'g1', x: 601, y: 424, w: 137, h: 166, anchorOffsetX: 69, footTrimY: 0 },
  g1_r2_c4: { sheet: 'g1', x: 794, y: 425, w: 135, h: 165, anchorOffsetX: 62, footTrimY: 0 },
  g1_r2_c5: { sheet: 'g1', x: 989, y: 425, w: 131, h: 165, anchorOffsetX: 55, footTrimY: 0 },
  g1_r2_c6: { sheet: 'g1', x: 1182, y: 425, w: 129, h: 165, anchorOffsetX: 48, footTrimY: 0 },
  g1_r2_c7: { sheet: 'g1', x: 1371, y: 425, w: 131, h: 165, anchorOffsetX: 47, footTrimY: 0 },
  g1_r3_c0: { sheet: 'g1', x: 15, y: 629, w: 163, h: 147, anchorOffsetX: 50, footTrimY: 1 },
  g1_r3_c1: { sheet: 'g1', x: 203, y: 627, w: 165, h: 144, anchorOffsetX: 31, footTrimY: 0 },
  g1_r3_c2: { sheet: 'g1', x: 394, y: 627, w: 165, h: 144, anchorOffsetX: 32, footTrimY: 0 },
  g1_r3_c3: { sheet: 'g1', x: 585, y: 628, w: 165, h: 144, anchorOffsetX: 31, footTrimY: 0 },
  g1_r3_c4: { sheet: 'g1', x: 776, y: 626, w: 164, h: 147, anchorOffsetX: 38, footTrimY: 1 },
  g1_r3_c5: { sheet: 'g1', x: 966, y: 626, w: 161, h: 145, anchorOffsetX: 24, footTrimY: 0 },
  g1_r3_c6: { sheet: 'g1', x: 1157, y: 626, w: 158, h: 145, anchorOffsetX: 37, footTrimY: 0 },
  g1_r3_c7: { sheet: 'g1', x: 1348, y: 626, w: 154, h: 145, anchorOffsetX: 35, footTrimY: 0 },
  g1_r4_c0: { sheet: 'g1', x: 19, y: 830, w: 145, h: 155, anchorOffsetX: 63, footTrimY: 0 },
  g1_r4_c1: { sheet: 'g1', x: 194, y: 837, w: 175, h: 144, anchorOffsetX: 68, footTrimY: 5 },
  g1_r4_c2: { sheet: 'g1', x: 395, y: 802, w: 181, h: 173, anchorOffsetX: 65, footTrimY: -10 },
  g1_r4_c3: { sheet: 'g1', x: 610, y: 811, w: 149, h: 150, anchorOffsetX: 34, footTrimY: -24 },
  g1_r4_c4: { sheet: 'g1', x: 796, y: 800, w: 123, h: 177, anchorOffsetX: 64, footTrimY: 0 },
  g1_r4_c5: { sheet: 'g1', x: 969, y: 819, w: 151, h: 158, anchorOffsetX: 80, footTrimY: 0 },
  g1_r4_c6: { sheet: 'g1', x: 1159, y: 837, w: 151, h: 140, anchorOffsetX: 76, footTrimY: 0 },
  g1_r4_c7: { sheet: 'g1', x: 1349, y: 837, w: 156, h: 140, anchorOffsetX: 77, footTrimY: 0 },
  g2_r0_c0: { sheet: 'g2', x: 19, y: 63, w: 142, h: 134, anchorOffsetX: 72, footTrimY: 0 },
  g2_r0_c1: { sheet: 'g2', x: 212, y: 49, w: 118, h: 148, anchorOffsetX: 66, footTrimY: -1 },
  g2_r0_c2: { sheet: 'g2', x: 406, y: 35, w: 117, h: 162, anchorOffsetX: 49, footTrimY: -1 },
  g2_r0_c3: { sheet: 'g2', x: 599, y: 13, w: 138, h: 158, anchorOffsetX: 48, footTrimY: -27 },
  g2_r0_c4: { sheet: 'g2', x: 792, y: 28, w: 114, h: 113, anchorOffsetX: 52, footTrimY: -57 },
  g2_r0_c5: { sheet: 'g2', x: 978, y: 36, w: 142, h: 154, anchorOffsetX: 80, footTrimY: -8 },
  g2_r0_c6: { sheet: 'g2', x: 1161, y: 81, w: 157, h: 115, anchorOffsetX: 69, footTrimY: 0 },
  g2_r0_c7: { sheet: 'g2', x: 1364, y: 59, w: 136, h: 138, anchorOffsetX: 69, footTrimY: 1 },
  g2_r1_c0: { sheet: 'g2', x: 18, y: 258, w: 148, h: 131, anchorOffsetX: 70, footTrimY: 0 },
  g2_r1_c1: { sheet: 'g2', x: 204, y: 246, w: 154, h: 143, anchorOffsetX: 49, footTrimY: 0 },
  g2_r1_c2: { sheet: 'g2', x: 391, y: 234, w: 169, h: 117, anchorOffsetX: 31, footTrimY: -38 },
  g2_r1_c3: { sheet: 'g2', x: 580, y: 236, w: 189, h: 115, anchorOffsetX: 35, footTrimY: -38 },
  g2_r1_c4: { sheet: 'g2', x: 765, y: 233, w: 210, h: 97, anchorOffsetX: 116, footTrimY: -59 },
  g2_r1_c5: { sheet: 'g2', x: 1006, y: 235, w: 146, h: 110, anchorOffsetX: 73, footTrimY: -44 },
  g2_r1_c6: { sheet: 'g2', x: 1184, y: 262, w: 140, h: 101, anchorOffsetX: 70, footTrimY: -26 },
  g2_r1_c7: { sheet: 'g2', x: 1354, y: 267, w: 152, h: 121, anchorOffsetX: 75, footTrimY: 0 },
  g2_r2_c0: { sheet: 'g2', x: 17, y: 438, w: 172, h: 144, anchorOffsetX: 68, footTrimY: 1 },
  g2_r2_c1: { sheet: 'g2', x: 209, y: 421, w: 127, h: 160, anchorOffsetX: 55, footTrimY: -2 },
  g2_r2_c2: { sheet: 'g2', x: 402, y: 420, w: 133, h: 160, anchorOffsetX: 41, footTrimY: -3 },
  g2_r2_c3: { sheet: 'g2', x: 600, y: 425, w: 129, h: 131, anchorOffsetX: 95, footTrimY: -27 },
  g2_r2_c4: { sheet: 'g2', x: 788, y: 414, w: 133, h: 139, anchorOffsetX: 64, footTrimY: -30 },
  g2_r2_c5: { sheet: 'g2', x: 978, y: 414, w: 124, h: 151, anchorOffsetX: 76, footTrimY: -18 },
  g2_r2_c6: { sheet: 'g2', x: 1161, y: 436, w: 138, h: 145, anchorOffsetX: 60, footTrimY: 0 },
  g2_r2_c7: { sheet: 'g2', x: 1353, y: 435, w: 141, h: 147, anchorOffsetX: 77, footTrimY: 1 },
  g2_r3_c0: { sheet: 'g2', x: 19, y: 624, w: 142, h: 150, anchorOffsetX: 66, footTrimY: 0 },
  g2_r3_c1: { sheet: 'g2', x: 204, y: 627, w: 147, h: 147, anchorOffsetX: 70, footTrimY: 0 },
  g2_r3_c2: { sheet: 'g2', x: 396, y: 630, w: 180, h: 143, anchorOffsetX: 66, footTrimY: 0 },
  g2_r3_c3: { sheet: 'g2', x: 589, y: 626, w: 159, h: 147, anchorOffsetX: 70, footTrimY: 0 },
  g2_r3_c4: { sheet: 'g2', x: 781, y: 600, w: 161, h: 174, anchorOffsetX: 70, footTrimY: 1 },
  g2_r3_c5: { sheet: 'g2', x: 972, y: 594, w: 164, h: 179, anchorOffsetX: 71, footTrimY: 0 },
  g2_r3_c6: { sheet: 'g2', x: 1148, y: 617, w: 199, h: 156, anchorOffsetX: 67, footTrimY: 0 },
  g2_r3_c7: { sheet: 'g2', x: 1353, y: 628, w: 141, h: 146, anchorOffsetX: 72, footTrimY: 0 },
  g2_r4_c0: { sheet: 'g2', x: 19, y: 818, w: 128, h: 161, anchorOffsetX: 75, footTrimY: 0 },
  g2_r4_c1: { sheet: 'g2', x: 212, y: 812, w: 120, h: 165, anchorOffsetX: 77, footTrimY: 0 },
  g2_r4_c2: { sheet: 'g2', x: 395, y: 815, w: 153, h: 161, anchorOffsetX: 83, footTrimY: 0 },
  g2_r4_c3: { sheet: 'g2', x: 599, y: 814, w: 112, h: 164, anchorOffsetX: 55, footTrimY: 1 },
  g2_r4_c4: { sheet: 'g2', x: 779, y: 818, w: 165, h: 158, anchorOffsetX: 83, footTrimY: 0 },
  g2_r4_c5: { sheet: 'g2', x: 970, y: 818, w: 182, h: 159, anchorOffsetX: 72, footTrimY: 0 },
  g2_r4_c6: { sheet: 'g2', x: 1172, y: 817, w: 175, h: 160, anchorOffsetX: 59, footTrimY: 1 },
  g2_r4_c7: { sheet: 'g2', x: 1361, y: 817, w: 142, h: 161, anchorOffsetX: 69, footTrimY: 0 },
  g3_r0_c0: { sheet: 'g3', x: 39, y: 22, w: 116, h: 171, anchorOffsetX: 65, footTrimY: 0 },
  g3_r0_c1: { sheet: 'g3', x: 232, y: 24, w: 129, h: 169, anchorOffsetX: 49, footTrimY: 0 },
  g3_r0_c2: { sheet: 'g3', x: 426, y: 26, w: 139, h: 167, anchorOffsetX: 54, footTrimY: 0 },
  g3_r0_c3: { sheet: 'g3', x: 596, y: 23, w: 188, h: 170, anchorOffsetX: 55, footTrimY: 1 },
  g3_r0_c4: { sheet: 'g3', x: 786, y: 26, w: 198, h: 155, anchorOffsetX: 57, footTrimY: 0 },
  g3_r0_c5: { sheet: 'g3', x: 1006, y: 29, w: 155, h: 162, anchorOffsetX: 28, footTrimY: 6 },
  g3_r0_c6: { sheet: 'g3', x: 1179, y: 31, w: 172, h: 161, anchorOffsetX: 56, footTrimY: 0 },
  g3_r0_c7: { sheet: 'g3', x: 1380, y: 32, w: 116, h: 161, anchorOffsetX: 53, footTrimY: 1 },
  g3_r1_c0: { sheet: 'g3', x: 35, y: 240, w: 121, h: 160, anchorOffsetX: 56, footTrimY: 0 },
  g3_r1_c1: { sheet: 'g3', x: 218, y: 215, w: 136, h: 185, anchorOffsetX: 62, footTrimY: 0 },
  g3_r1_c2: { sheet: 'g3', x: 400, y: 226, w: 166, h: 174, anchorOffsetX: 72, footTrimY: 1 },
  g3_r1_c3: { sheet: 'g3', x: 589, y: 225, w: 177, h: 175, anchorOffsetX: 87, footTrimY: 0 },
  g3_r1_c4: { sheet: 'g3', x: 777, y: 236, w: 184, h: 164, anchorOffsetX: 81, footTrimY: 0 },
  g3_r1_c5: { sheet: 'g3', x: 968, y: 230, w: 199, h: 165, anchorOffsetX: 64, footTrimY: 0 },
  g3_r1_c6: { sheet: 'g3', x: 1180, y: 228, w: 178, h: 170, anchorOffsetX: 89, footTrimY: 0 },
  g3_r1_c7: { sheet: 'g3', x: 1384, y: 240, w: 118, h: 160, anchorOffsetX: 58, footTrimY: 0 },
  g3_r2_c0: { sheet: 'g3', x: 27, y: 438, w: 133, h: 152, anchorOffsetX: 65, footTrimY: 0 },
  g3_r2_c1: { sheet: 'g3', x: 216, y: 439, w: 165, h: 147, anchorOffsetX: 63, footTrimY: 0 },
  g3_r2_c2: { sheet: 'g3', x: 394, y: 438, w: 187, h: 151, anchorOffsetX: 75, footTrimY: 0 },
  g3_r2_c3: { sheet: 'g3', x: 591, y: 420, w: 148, h: 169, anchorOffsetX: 68, footTrimY: 0 },
  g3_r2_c4: { sheet: 'g3', x: 770, y: 435, w: 184, h: 155, anchorOffsetX: 75, footTrimY: 0 },
  g3_r2_c5: { sheet: 'g3', x: 972, y: 459, w: 182, h: 130, anchorOffsetX: 65, footTrimY: 0 },
  g3_r2_c6: { sheet: 'g3', x: 1165, y: 464, w: 183, h: 125, anchorOffsetX: 92, footTrimY: 0 },
  g3_r2_c7: { sheet: 'g3', x: 1362, y: 443, w: 129, h: 146, anchorOffsetX: 69, footTrimY: 0 },
  g3_r3_c0: { sheet: 'g3', x: 26, y: 631, w: 148, h: 150, anchorOffsetX: 63, footTrimY: 0 },
  g3_r3_c1: { sheet: 'g3', x: 216, y: 631, w: 151, h: 150, anchorOffsetX: 64, footTrimY: 0 },
  g3_r3_c2: { sheet: 'g3', x: 400, y: 657, w: 168, h: 124, anchorOffsetX: 67, footTrimY: 1 },
  g3_r3_c3: { sheet: 'g3', x: 593, y: 665, w: 164, h: 115, anchorOffsetX: 64, footTrimY: 0 },
  g3_r3_c4: { sheet: 'g3', x: 785, y: 639, w: 140, h: 141, anchorOffsetX: 79, footTrimY: 0 },
  g3_r3_c5: { sheet: 'g3', x: 990, y: 638, w: 135, h: 142, anchorOffsetX: 73, footTrimY: 1 },
  g3_r3_c6: { sheet: 'g3', x: 1182, y: 631, w: 137, h: 146, anchorOffsetX: 76, footTrimY: 0 },
  g3_r3_c7: { sheet: 'g3', x: 1372, y: 632, w: 124, h: 145, anchorOffsetX: 70, footTrimY: 0 },
  g3_r4_c0: { sheet: 'g3', x: 12, y: 833, w: 164, h: 150, anchorOffsetX: 64, footTrimY: -4 },
  g3_r4_c1: { sheet: 'g3', x: 199, y: 884, w: 173, h: 98, anchorOffsetX: 102, footTrimY: 1 },
  g3_r4_c2: { sheet: 'g3', x: 389, y: 896, w: 186, h: 77, anchorOffsetX: 95, footTrimY: 0 },
  g3_r4_c3: { sheet: 'g3', x: 604, y: 841, w: 152, h: 139, anchorOffsetX: 71, footTrimY: 1 },
  g3_r4_c4: { sheet: 'g3', x: 773, y: 817, w: 150, h: 170, anchorOffsetX: 56, footTrimY: 6 },
  g3_r4_c5: { sheet: 'g3', x: 982, y: 830, w: 132, h: 157, anchorOffsetX: 64, footTrimY: 1 },
  g3_r4_c6: { sheet: 'g3', x: 1170, y: 830, w: 147, h: 156, anchorOffsetX: 69, footTrimY: 0 },
  g3_r4_c7: { sheet: 'g3', x: 1366, y: 804, w: 160, h: 183, anchorOffsetX: 60, footTrimY: 1 },
  g4_r0_c0: { sheet: 'g4', x: 12, y: 36, w: 184, h: 186, anchorOffsetX: 89, footTrimY: 1 },
  g4_r0_c1: { sheet: 'g4', x: 219, y: 42, w: 156, h: 180, anchorOffsetX: 66, footTrimY: 1 },
  g4_r0_c2: { sheet: 'g4', x: 409, y: 40, w: 161, h: 182, anchorOffsetX: 67, footTrimY: 1 },
  g4_r0_c3: { sheet: 'g4', x: 598, y: 38, w: 158, h: 184, anchorOffsetX: 67, footTrimY: 1 },
  g4_r0_c4: { sheet: 'g4', x: 787, y: 40, w: 157, h: 181, anchorOffsetX: 65, footTrimY: 0 },
  g4_r0_c5: { sheet: 'g4', x: 981, y: 44, w: 152, h: 177, anchorOffsetX: 65, footTrimY: 0 },
  g4_r0_c6: { sheet: 'g4', x: 1173, y: 44, w: 155, h: 177, anchorOffsetX: 65, footTrimY: 0 },
  g4_r0_c7: { sheet: 'g4', x: 1364, y: 43, w: 155, h: 178, anchorOffsetX: 65, footTrimY: 0 },
  g4_r1_c0: { sheet: 'g4', x: 23, y: 278, w: 152, h: 177, anchorOffsetX: 69, footTrimY: 0 },
  g4_r1_c1: { sheet: 'g4', x: 216, y: 279, w: 144, h: 176, anchorOffsetX: 70, footTrimY: 0 },
  g4_r1_c2: { sheet: 'g4', x: 408, y: 279, w: 140, h: 176, anchorOffsetX: 67, footTrimY: 0 },
  g4_r1_c3: { sheet: 'g4', x: 596, y: 279, w: 137, h: 176, anchorOffsetX: 70, footTrimY: 0 },
  g4_r1_c4: { sheet: 'g4', x: 785, y: 280, w: 155, h: 175, anchorOffsetX: 69, footTrimY: 0 },
  g4_r1_c5: { sheet: 'g4', x: 981, y: 281, w: 155, h: 174, anchorOffsetX: 56, footTrimY: 1 },
  g4_r1_c6: { sheet: 'g4', x: 1169, y: 281, w: 163, h: 174, anchorOffsetX: 71, footTrimY: 1 },
  g4_r1_c7: { sheet: 'g4', x: 1361, y: 283, w: 150, h: 172, anchorOffsetX: 71, footTrimY: 1 },
  g4_r2_c0: { sheet: 'g4', x: 22, y: 524, w: 161, h: 178, anchorOffsetX: 67, footTrimY: 0 },
  g4_r2_c1: { sheet: 'g4', x: 213, y: 510, w: 164, h: 192, anchorOffsetX: 64, footTrimY: 0 },
  g4_r2_c2: { sheet: 'g4', x: 400, y: 518, w: 176, h: 184, anchorOffsetX: 67, footTrimY: 0 },
  g4_r2_c3: { sheet: 'g4', x: 596, y: 514, w: 163, h: 188, anchorOffsetX: 65, footTrimY: 0 },
  g4_r2_c4: { sheet: 'g4', x: 787, y: 511, w: 149, h: 191, anchorOffsetX: 60, footTrimY: 0 },
  g4_r2_c5: { sheet: 'g4', x: 980, y: 484, w: 167, h: 219, anchorOffsetX: 63, footTrimY: 0 },
  g4_r2_c6: { sheet: 'g4', x: 1165, y: 473, w: 178, h: 230, anchorOffsetX: 68, footTrimY: 0 },
  g4_r2_c7: { sheet: 'g4', x: 1357, y: 488, w: 173, h: 215, anchorOffsetX: 70, footTrimY: 0 },
  g4_r3_c0: { sheet: 'g4', x: 19, y: 759, w: 162, h: 188, anchorOffsetX: 72, footTrimY: 0 },
  g4_r3_c1: { sheet: 'g4', x: 212, y: 772, w: 155, h: 176, anchorOffsetX: 69, footTrimY: 0 },
  g4_r3_c2: { sheet: 'g4', x: 403, y: 772, w: 147, h: 176, anchorOffsetX: 69, footTrimY: 0 },
  g4_r3_c3: { sheet: 'g4', x: 596, y: 772, w: 147, h: 176, anchorOffsetX: 69, footTrimY: 0 },
  g4_r3_c4: { sheet: 'g4', x: 787, y: 772, w: 145, h: 176, anchorOffsetX: 69, footTrimY: 0 },
  g4_r3_c5: { sheet: 'g4', x: 976, y: 772, w: 148, h: 176, anchorOffsetX: 74, footTrimY: 0 },
  g4_r3_c6: { sheet: 'g4', x: 1167, y: 772, w: 149, h: 176, anchorOffsetX: 74, footTrimY: 0 },
  g4_r3_c7: { sheet: 'g4', x: 1359, y: 772, w: 149, h: 176, anchorOffsetX: 74, footTrimY: 0 },
  g5_r0_c1: { sheet: 'g5', x: 310, y: 30, w: 33, h: 50, anchorOffsetX: 16, footTrimY: -127 },
  g5_r0_c2: { sheet: 'g5', x: 502, y: 51, w: 33, h: 86, anchorOffsetX: 16, footTrimY: -70 },
  g5_r0_c3: { sheet: 'g5', x: 698, y: 66, w: 37, h: 88, anchorOffsetX: 18, footTrimY: -53 },
  g5_r0_c4: { sheet: 'g5', x: 861, y: 40, w: 78, h: 133, anchorOffsetX: 39, footTrimY: -34 },
  g5_r0_c5: { sheet: 'g5', x: 1040, y: 34, w: 91, h: 171, anchorOffsetX: 45, footTrimY: -2 },
  g5_r0_c6: { sheet: 'g5', x: 1245, y: 59, w: 63, h: 143, anchorOffsetX: 31, footTrimY: -5 },
  g5_r0_c7: { sheet: 'g5', x: 1418, y: 73, w: 79, h: 107, anchorOffsetX: 39, footTrimY: -27 },
  g5_r1_c0: { sheet: 'g5', x: 28, y: 287, w: 144, h: 156, anchorOffsetX: 72, footTrimY: 4 },
  g5_r1_c1: { sheet: 'g5', x: 219, y: 318, w: 145, h: 125, anchorOffsetX: 72, footTrimY: 4 },
  g5_r1_c2: { sheet: 'g5', x: 411, y: 303, w: 145, h: 140, anchorOffsetX: 72, footTrimY: 4 },
  g5_r1_c3: { sheet: 'g5', x: 604, y: 286, w: 144, h: 157, anchorOffsetX: 72, footTrimY: 4 },
  g5_r1_c4: { sheet: 'g5', x: 796, y: 287, w: 144, h: 156, anchorOffsetX: 72, footTrimY: 4 },
  g5_r1_c5: { sheet: 'g5', x: 987, y: 309, w: 145, h: 134, anchorOffsetX: 72, footTrimY: 4 },
  g5_r1_c6: { sheet: 'g5', x: 1180, y: 299, w: 144, h: 144, anchorOffsetX: 72, footTrimY: 4 },
  g5_r1_c7: { sheet: 'g5', x: 1372, y: 317, w: 141, h: 126, anchorOffsetX: 70, footTrimY: 4 },
  g5_r2_c0: { sheet: 'g5', x: 31, y: 521, w: 133, h: 111, anchorOffsetX: 66, footTrimY: 0 },
  g5_r2_c1: { sheet: 'g5', x: 222, y: 513, w: 134, h: 119, anchorOffsetX: 67, footTrimY: 0 },
  g5_r2_c2: { sheet: 'g5', x: 414, y: 518, w: 136, h: 115, anchorOffsetX: 68, footTrimY: 0 },
  g5_r2_c3: { sheet: 'g5', x: 594, y: 517, w: 161, h: 136, anchorOffsetX: 80, footTrimY: 0 },
  g5_r2_c4: { sheet: 'g5', x: 781, y: 492, w: 166, h: 159, anchorOffsetX: 83, footTrimY: 0 },
  g5_r2_c5: { sheet: 'g5', x: 971, y: 492, w: 169, h: 169, anchorOffsetX: 84, footTrimY: 4 },
  g5_r2_c6: { sheet: 'g5', x: 1165, y: 492, w: 169, h: 173, anchorOffsetX: 84, footTrimY: 8 },
  g5_r2_c7: { sheet: 'g5', x: 1357, y: 495, w: 165, h: 166, anchorOffsetX: 82, footTrimY: 4 },
  g5_r3_c0: { sheet: 'g5', x: 20, y: 670, w: 171, h: 171, anchorOffsetX: 85, footTrimY: 6 },
  g5_r3_c1: { sheet: 'g5', x: 216, y: 678, w: 153, h: 161, anchorOffsetX: 76, footTrimY: 4 },
  g5_r3_c2: { sheet: 'g5', x: 402, y: 689, w: 160, h: 153, anchorOffsetX: 80, footTrimY: 7 },
  g5_r3_c3: { sheet: 'g5', x: 601, y: 673, w: 151, h: 163, anchorOffsetX: 75, footTrimY: 1 },
  g5_r3_c4: { sheet: 'g5', x: 791, y: 671, w: 153, h: 161, anchorOffsetX: 76, footTrimY: 0 },
  g5_r3_c5: { sheet: 'g5', x: 984, y: 700, w: 148, h: 116, anchorOffsetX: 74, footTrimY: 0 },
  g5_r3_c6: { sheet: 'g5', x: 1176, y: 702, w: 147, h: 114, anchorOffsetX: 73, footTrimY: 0 },
  g5_r3_c7: { sheet: 'g5', x: 1368, y: 695, w: 144, h: 124, anchorOffsetX: 72, footTrimY: 0 },
  g5_r4_c0: { sheet: 'g5', x: 19, y: 847, w: 154, h: 144, anchorOffsetX: 78, footTrimY: 1 },
  g5_r4_c1: { sheet: 'g5', x: 211, y: 850, w: 148, h: 140, anchorOffsetX: 79, footTrimY: 0 },
  g5_r4_c2: { sheet: 'g5', x: 400, y: 848, w: 150, h: 142, anchorOffsetX: 80, footTrimY: 0 },
  g5_r4_c3: { sheet: 'g5', x: 595, y: 870, w: 154, h: 126, anchorOffsetX: 68, footTrimY: 1 },
  g5_r4_c4: { sheet: 'g5', x: 791, y: 870, w: 146, h: 126, anchorOffsetX: 69, footTrimY: 1 },
  g5_r4_c5: { sheet: 'g5', x: 990, y: 870, w: 126, h: 126, anchorOffsetX: 59, footTrimY: 1 },
  g5_r4_c6: { sheet: 'g5', x: 1184, y: 872, w: 103, h: 124, anchorOffsetX: 57, footTrimY: 1 },
  g5_r4_c7: { sheet: 'g5', x: 1375, y: 870, w: 105, h: 126, anchorOffsetX: 59, footTrimY: 1 },
} satisfies Record<string, GamblerSpriteSpec>;

export const GAMBLER_SPRITE_RECTS: Record<GamblerSpriteKey, GamblerSpriteSpec> = {
  ...RAW_CELLS,
  front: RAW_CELLS.g1_r0_c0,
  back: RAW_CELLS.g1_r0_c1,
  side: RAW_CELLS.g1_r0_c2,
  threeQuarter: RAW_CELLS.g1_r0_c3,
};

export const GAMBLER_SPRITE_WORLD_SCALE = 0.80;

export const GAMBLER_ENTRY_FRAME_COUNT = 150;

export const GAMBLER_ANIMATION_FRAME_COUNTS: Record<GamblerAnimationKey, number> = {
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
  razorCardCut: 20,
  royalFlushSlam: 24,
  kineticAce: 22,
  stackedDeck: 24,
  cardHalo: 28,
  teleport: GAMBLER_ENTRY_FRAME_COUNT,
  victory: 24,
};

const PRIORITY_BAKE_ORDER: GamblerAnimationKey[] = [
  'teleport',
  'idle',
  'walk',
  'run',
  'dash',
  'razorCardCut',
  'royalFlushSlam',
  'kineticAce',
  'stackedDeck',
  'cardHalo',
  'jump',
  'fall',
  'land',
  'crouch',
  'block',
  'hurt',
  'defeated',
  'victory',
];

// 150-frame Card-Summoning entrance choreography:
// Falling diamond cards -> ground card scatter & giant levitating card orbit ->
// kinetic vortex crack -> silhouette materializing inside card storm -> armed staff battle stance
const ENTRY_SEQUENCE: GamblerSpriteKey[] = [
  // Falling diamond cards descend (24 frames)
  'g5_r0_c1', 'g5_r0_c1', 'g5_r0_c1', 'g5_r0_c2', 'g5_r0_c2', 'g5_r0_c2',
  'g5_r0_c3', 'g5_r0_c3', 'g5_r0_c3', 'g5_r0_c4', 'g5_r0_c4', 'g5_r0_c4',
  'g5_r0_c5', 'g5_r0_c5', 'g5_r0_c5', 'g5_r0_c6', 'g5_r0_c6', 'g5_r0_c6',
  'g5_r0_c7', 'g5_r0_c7', 'g5_r0_c7', 'g5_r1_c0', 'g5_r1_c0', 'g5_r1_c0',
  // Ground card pile rises into giant levitating diamond card & orbit rings (28 frames)
  'g5_r1_c1', 'g5_r1_c1', 'g5_r1_c1', 'g5_r1_c2', 'g5_r1_c2', 'g5_r1_c2',
  'g5_r1_c3', 'g5_r1_c3', 'g5_r1_c3', 'g5_r1_c4', 'g5_r1_c4', 'g5_r1_c4',
  'g5_r1_c5', 'g5_r1_c5', 'g5_r1_c5', 'g5_r1_c6', 'g5_r1_c6', 'g5_r1_c6',
  'g5_r1_c7', 'g5_r1_c7', 'g5_r1_c7', 'g5_r2_c0', 'g5_r2_c0', 'g5_r2_c0',
  'g5_r2_c1', 'g5_r2_c1', 'g5_r2_c2', 'g5_r2_c2',
  // Card shatters into green-violet kinetic vortex & Gambler silhouette emerges (44 frames)
  'g5_r2_c3', 'g5_r2_c3', 'g5_r2_c3', 'g5_r2_c3',
  'g5_r2_c4', 'g5_r2_c4', 'g5_r2_c4', 'g5_r2_c4',
  'g5_r2_c5', 'g5_r2_c5', 'g5_r2_c5', 'g5_r2_c5',
  'g5_r2_c6', 'g5_r2_c6', 'g5_r2_c6', 'g5_r2_c6',
  'g5_r2_c7', 'g5_r2_c7', 'g5_r2_c7', 'g5_r2_c7',
  'g5_r3_c0', 'g5_r3_c0', 'g5_r3_c0', 'g5_r3_c0',
  'g5_r3_c1', 'g5_r3_c1', 'g5_r3_c1', 'g5_r3_c1',
  'g5_r3_c2', 'g5_r3_c2', 'g5_r3_c2', 'g5_r3_c2',
  'g5_r3_c3', 'g5_r3_c3', 'g5_r3_c3', 'g5_r3_c3',
  'g5_r3_c4', 'g5_r3_c4', 'g5_r3_c4', 'g5_r3_c4',
  'g5_r3_c5', 'g5_r3_c5', 'g5_r3_c5', 'g5_r3_c5',
  // Aura dissipates -> catches orbiting cards -> flourishes staff into idle stance (54 frames)
  'g5_r3_c6', 'g5_r3_c6', 'g5_r3_c6', 'g5_r3_c6',
  'g5_r3_c7', 'g5_r3_c7', 'g5_r3_c7', 'g5_r3_c7',
  'g5_r4_c0', 'g5_r4_c0', 'g5_r4_c0', 'g5_r4_c0',
  'g5_r4_c1', 'g5_r4_c1', 'g5_r4_c1', 'g5_r4_c1',
  'g5_r4_c2', 'g5_r4_c2', 'g5_r4_c2', 'g5_r4_c2',
  'g5_r4_c3', 'g5_r4_c3', 'g5_r4_c3', 'g5_r4_c3',
  'g5_r4_c4', 'g5_r4_c4', 'g5_r4_c4', 'g5_r4_c4',
  'g5_r4_c5', 'g5_r4_c5', 'g5_r4_c5', 'g5_r4_c5',
  'g5_r4_c6', 'g5_r4_c6', 'g5_r4_c6', 'g5_r4_c6',
  'g5_r4_c7', 'g5_r4_c7', 'g5_r4_c7', 'g5_r4_c7',
  'g4_r3_c4', 'g4_r3_c4', 'g4_r3_c5', 'g4_r3_c5',
  'g4_r3_c6', 'g4_r3_c6', 'g4_r3_c7', 'g4_r3_c7',
  'g1_r0_c4', 'g1_r0_c4', 'g1_r0_c5', 'g1_r0_c5', 'g1_r0_c6', 'g1_r0_c6',
];

const IDLE_SEQUENCE: GamblerSpriteKey[] = [
  'g1_r0_c4', 'g1_r0_c5', 'g1_r0_c6', 'g1_r0_c7',
  'g4_r0_c4', 'g4_r0_c5', 'g4_r0_c6', 'g4_r0_c7',
  'g4_r0_c6', 'g4_r0_c5', 'g1_r0_c7', 'g1_r0_c6',
];

const WALK_SEQUENCE: GamblerSpriteKey[] = [
  'g1_r1_c0', 'g1_r1_c1', 'g1_r1_c2', 'g1_r1_c3', 'g1_r1_c4', 'g1_r1_c5', 'g1_r1_c6', 'g1_r1_c7',
];

const RUN_SEQUENCE: GamblerSpriteKey[] = [
  'g1_r3_c0', 'g1_r3_c1', 'g1_r3_c2', 'g1_r3_c3', 'g1_r3_c4', 'g1_r3_c5', 'g1_r3_c6', 'g1_r3_c7',
];

const DASH_SEQUENCE: GamblerSpriteKey[] = [
  'g2_r1_c0', 'g2_r1_c1', 'g2_r1_c2', 'g2_r1_c3', 'g2_r1_c4', 'g2_r1_c5', 'g2_r1_c6', 'g2_r1_c7',
];

const JUMP_SEQUENCE: GamblerSpriteKey[] = [
  'g2_r0_c0', 'g2_r0_c1', 'g2_r0_c2', 'g2_r0_c3', 'g2_r0_c4',
];

const FALL_SEQUENCE: GamblerSpriteKey[] = [
  'g2_r0_c4', 'g2_r0_c5', 'g1_r4_c2', 'g1_r4_c3',
];

const LAND_SEQUENCE: GamblerSpriteKey[] = [
  'g2_r0_c5', 'g2_r0_c6', 'g2_r0_c7', 'g2_r2_c6', 'g2_r2_c7',
];

const CROUCH_SEQUENCE: GamblerSpriteKey[] = [
  'g1_r4_c4', 'g1_r4_c5', 'g1_r4_c6', 'g1_r4_c7',
];

const BLOCK_SEQUENCE: GamblerSpriteKey[] = [
  'g3_r3_c0', 'g3_r3_c1', 'g3_r3_c2', 'g3_r3_c3',
];

const HURT_SEQUENCE: GamblerSpriteKey[] = [
  'g3_r3_c4', 'g3_r3_c5', 'g3_r3_c6', 'g3_r3_c7',
];

const DEFEATED_SEQUENCE: GamblerSpriteKey[] = [
  'g3_r4_c0', 'g3_r4_c1', 'g3_r4_c2', 'g3_r4_c2',
];

const RAZOR_CARD_CUT_SEQUENCE: GamblerSpriteKey[] = [
  'g2_r3_c0', 'g2_r3_c1', 'g2_r3_c2', 'g2_r3_c4', 'g2_r3_c5', 'g2_r3_c6',
  'g3_r2_c2', 'g3_r2_c4', 'g3_r2_c6', 'g2_r3_c7',
];

const ROYAL_FLUSH_SLAM_SEQUENCE: GamblerSpriteKey[] = [
  'g2_r4_c0', 'g2_r4_c1', 'g2_r4_c2', 'g2_r4_c3', 'g2_r4_c4', 'g2_r4_c5',
  'g2_r4_c6', 'g4_r1_c5', 'g4_r1_c6', 'g4_r1_c7', 'g2_r4_c7',
];

const KINETIC_ACE_SEQUENCE: GamblerSpriteKey[] = [
  'g3_r0_c0', 'g3_r0_c1', 'g3_r0_c2', 'g3_r0_c3', 'g3_r0_c4', 'g3_r0_c5',
  'g3_r0_c6', 'g3_r0_c7',
];

const STACKED_DECK_SEQUENCE: GamblerSpriteKey[] = [
  'g4_r2_c0', 'g4_r2_c1', 'g4_r2_c2', 'g4_r2_c3', 'g4_r2_c4', 'g4_r2_c5',
  'g4_r2_c6', 'g4_r2_c7', 'g1_r4_c0', 'g1_r4_c1',
];

const CARD_HALO_SEQUENCE: GamblerSpriteKey[] = [
  'g3_r1_c0', 'g3_r1_c1', 'g3_r1_c2', 'g3_r1_c3', 'g3_r1_c4', 'g3_r1_c5',
  'g3_r1_c6', 'g3_r1_c6', 'g3_r1_c7',
];

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

export function selectGamblerAnimationKey(
  body: Pick<ActiveFighterBody, 'animState' | 'attackPhase' | 'currentAbility' | 'vy' | 'vx'>,
  _state?: Pick<FighterBattleState, 'buffs'> | null
): GamblerAnimationKey {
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
      return 'razorCardCut';
    case 'heavyAttack':
      return 'royalFlushSlam';
    case 'specialAttack': {
      const id = body.currentAbility?.id;
      if (id === 'gambler-special2' || body.currentAbility?.type === 'area') return 'stackedDeck';
      if (id === 'gambler-ultimate') return 'cardHalo';
      return 'kineticAce';
    }
    case 'ultimate':
      return 'cardHalo';
    case 'idle':
    default:
      return 'idle';
  }
}

export function selectGamblerAnimationSpec(
  body: Pick<
    ActiveFighterBody,
    'animState' | 'animTimerMs' | 'walkDistance' | 'attackPhase' | 'attackTimerMs' | 'currentAbility' | 'vy' | 'vx'
  >,
  state?: Pick<FighterBattleState, 'buffs'> | null
): { key: GamblerAnimationKey; frameIndex: number; frameCount: number } {
  const key = selectGamblerAnimationKey(body, state);
  const frameCount = GAMBLER_ANIMATION_FRAME_COUNTS[key];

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
    (key === 'razorCardCut' ||
      key === 'royalFlushSlam' ||
      key === 'kineticAce' ||
      key === 'stackedDeck' ||
      key === 'cardHalo')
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

export interface GamblerBakedAnimation {
  frames: HTMLCanvasElement[];
  canvasWidth: number;
  canvasHeight: number;
  anchorX: number;
  footY: number;
}

class GamblerSpriteSheetCache {
  private loading = false;
  private spritesReady = false;
  private ready = false;
  private bakeQueue: GamblerAnimationKey[] = [];
  private bakeScheduled = false;
  private loadingSheets = new Set<GamblerSheetId>();
  private images = new Map<GamblerSheetId, HTMLImageElement>();
  private rawSprites = new Map<GamblerSpriteKey, HTMLCanvasElement>();
  private animations = new Map<GamblerAnimationKey, GamblerBakedAnimation>();
  private teleportFrames: (HTMLCanvasElement | null)[] = new Array(
    GAMBLER_ANIMATION_FRAME_COUNTS.teleport
  ).fill(null);

  private loadSheet(sheetId: GamblerSheetId, onReady?: () => void): void {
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
        this.images.size === Object.keys(GAMBLER_SHEET_URLS).length
      ) {
        this.prepareAllSprites();
      }
    };
    img.onerror = () => {
      this.loadingSheets.delete(sheetId);
      this.loading = false;
    };
    img.src = GAMBLER_SHEET_URLS[sheetId];
  }

  public ensurePortraitLoaded(): void {
    if (this.rawSprites.has('front') || typeof Image === 'undefined' || typeof document === 'undefined') {
      return;
    }
    const portraitSheet = GAMBLER_SPRITE_RECTS.front.sheet;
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

    const sheetIds = Object.keys(GAMBLER_SHEET_URLS) as GamblerSheetId[];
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

  private ensureRawSprite(key: GamblerSpriteKey): HTMLCanvasElement | null {
    const existing = this.rawSprites.get(key);
    if (existing) return existing;
    const spec = GAMBLER_SPRITE_RECTS[key];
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

  public getRawSprite(key: GamblerSpriteKey): HTMLCanvasElement | null {
    this.ensureLoaded();
    return this.ensureRawSprite(key);
  }

  public getAnimationFrame(
    key: GamblerAnimationKey,
    frameIndex: number
  ): { canvas: HTMLCanvasElement; anchorX: number; footY: number } | null {
    this.ensureLoaded();
    if (!this.spritesReady) return null;

    if (key === 'teleport') {
      const count = GAMBLER_ANIMATION_FRAME_COUNTS.teleport;
      const idx = ((frameIndex % count) + count) % count;
      let frameCanvas = this.teleportFrames[idx];
      if (!frameCanvas) {
        frameCanvas = document.createElement('canvas');
        frameCanvas.width = 320;
        frameCanvas.height = 276;
        const ctx = frameCanvas.getContext('2d');
        if (ctx) {
          this.renderSynthesizedFrame(ctx, 'teleport', idx, count, 140, 246);
        }
        this.teleportFrames[idx] = frameCanvas;
      }
      return {
        canvas: frameCanvas,
        anchorX: 140,
        footY: 246,
      };
    }

    let anim = this.animations.get(key);
    if (!anim) {
      this.bakeAnimationSet(key, GAMBLER_ANIMATION_FRAME_COUNTS[key]);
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
    this.bakeAnimationSet('idle', GAMBLER_ANIMATION_FRAME_COUNTS.idle);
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
        this.bakeAnimationSet(nextKey, GAMBLER_ANIMATION_FRAME_COUNTS[nextKey]);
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
   * Keys out #00FF00 greenscreen cleanly while preserving Gambler's dark trench coat,
   * crimson vest, kinetic violet/cyan playing cards, and glowing staff tips.
   */
  private sliceAndKeyGreenscreenSprite(
    img: HTMLImageElement,
    spec: GamblerSpriteSpec
  ): HTMLCanvasElement | null {
    const pad = 1;
    const cw = spec.w + pad * 2;
    const ch = spec.h + pad * 2;
    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;

    ctx.fillStyle = '#00ff00';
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

    // Clear enclosed greenscreen pockets inside coat folds, legs, staff loops, and orbiting card halos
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

    // Un-premultiply semi-transparent green rim bleed while preserving bright violet/cyan card glow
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
          data[p] = Math.min(255, Math.max(0, Math.round((r - bgFrac * 8) / alphaF)));
          data[p + 1] = Math.min(255, expectedG);
          data[p + 2] = Math.min(255, Math.max(0, Math.round((b - bgFrac * 8) / alphaF)));
          data[p + 3] = nextAlpha;
        }
      }
    }

    ctx.putImageData(imageData, 0, 0);
    return canvas;
  }

  private bakeAnimationSet(key: GamblerAnimationKey, count: number): void {
    if (this.animations.has(key)) return;
    const canvasWidth = 320;
    const canvasHeight = 276;
    const anchorX = 140;
    const footY = 246;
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
    spriteKey: GamblerSpriteKey,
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
    const spec = GAMBLER_SPRITE_RECTS[spriteKey];
    if (!src) return;

    const alpha = opts?.alpha ?? 1;
    if (alpha <= 0.01) return;

    const sheetScale = GAMBLER_SHEET_SCALE[spec.sheet] ?? 1;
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
    sequence: GamblerSpriteKey[],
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
    key: GamblerAnimationKey,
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
          leanRad: 0.012 + Math.sin(cycle * 2) * 0.01,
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

      case 'razorCardCut': {
        this.drawSequenceBlend(
          ctx,
          RAZOR_CARD_CUT_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 10,
          fy
        );
        break;
      }

      case 'royalFlushSlam': {
        this.drawSequenceBlend(
          ctx,
          ROYAL_FLUSH_SLAM_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 12,
          fy
        );
        break;
      }

      case 'kineticAce': {
        this.drawSequenceBlend(ctx, KINETIC_ACE_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'stackedDeck': {
        this.drawSequenceBlend(ctx, STACKED_DECK_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'cardHalo': {
        this.drawSequenceBlend(ctx, CARD_HALO_SEQUENCE, norm, false, ax, fy);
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
          if (p < 0.5) {
            this.drawRawPose(ctx, 'g3_r4_c5', ax, fy, { alpha: 1 - p * 2 });
            this.drawRawPose(ctx, 'g3_r4_c6', ax, fy, { alpha: p * 2 });
          } else {
            this.drawRawPose(ctx, 'g3_r4_c6', ax, fy, { alpha: 1 - (p - 0.5) * 2 });
            this.drawRawPose(ctx, 'g3_r4_c7', ax, fy, { alpha: (p - 0.5) * 2 });
          }
        } else {
          const loopP = ((idx - 10) / (count - 10)) * Math.PI * 2;
          const pulse = Math.sin(loopP);
          this.drawRawPose(ctx, 'g3_r4_c7', ax, fy, {
            bobY: pulse * 1.2,
            scaleY: 1 + pulse * 0.009,
          });
        }
        break;
      }
    }
  }
}

export const gamblerSpriteSheet = new GamblerSpriteSheetCache();
