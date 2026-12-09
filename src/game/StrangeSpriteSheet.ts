import { ActiveFighterBody, FighterBattleState } from './types';

export type StrangeSheetId = 'st1' | 'st2' | 'st3' | 'st4' | 'st5';

export const STRANGE_SHEET_URLS: Record<StrangeSheetId, string> = {
  st1: '/assets/aistudio/Green-Backed_Mage_Sprite_Sheet_f83fe105.png',
  st2: '/assets/aistudio/Mystic_Portal_Sorcerer_Sprite_Sheet_27c50371.png',
  st3: '/assets/aistudio/Mystic_Sorcerer_Action_Sprite_Sheet_b0991a07.png',
  st4: '/assets/aistudio/Sorcerer_Magic_Combat_Sprite_Sheet_904498b3.png',
  st5: '/assets/aistudio/Neon_Mage_Portal_Animation_Sprite_Sheet_ced68ae0.png',
};

export const STRANGE_SHEET_URL = STRANGE_SHEET_URLS.st1;

export const STRANGE_SHEET_WIDTH = 1536;
export const STRANGE_SHEET_HEIGHT = 1024;

export type StrangeSpriteKey =
  | 'front'
  | 'back'
  | 'side'
  | 'mandalaBurst'
  | `st1_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `st2_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `st3_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `st4_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `st5_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`;

export type StrangeAnimationKey =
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
  | 'portalStep'
  | 'bindingSpell'
  | 'mysticCounter'
  | 'teleport'
  | 'ultimateBlast'
  | 'victory';

export interface StrangeSpriteSpec {
  sheet: StrangeSheetId;
  x: number;
  y: number;
  w: number;
  h: number;
  anchorOffsetX: number;
  footTrimY: number;
}

const RAW_CELLS = {
  // Sheet 1: Green-Backed_Mage_Sprite_Sheet_f83fe105.png (Turnaround, Walk, Mandala Hover, Cape Run, Jump/Crouch)
  st1_r0_c0: { sheet: 'st1', x: 36, y: 22, w: 121, h: 164, anchorOffsetX: 60, footTrimY: 1 },
  st1_r0_c1: { sheet: 'st1', x: 223, y: 23, w: 131, h: 162, anchorOffsetX: 65, footTrimY: 1 },
  st1_r0_c2: { sheet: 'st1', x: 417, y: 23, w: 96, h: 163, anchorOffsetX: 60, footTrimY: 1 },
  st1_r0_c3: { sheet: 'st1', x: 594, y: 22, w: 119, h: 164, anchorOffsetX: 77, footTrimY: 1 },
  st1_r0_c4: { sheet: 'st1', x: 782, y: 39, w: 159, h: 147, anchorOffsetX: 83, footTrimY: 1 },
  st1_r0_c5: { sheet: 'st1', x: 974, y: 35, w: 168, h: 151, anchorOffsetX: 78, footTrimY: 1 },
  st1_r0_c6: { sheet: 'st1', x: 1166, y: 35, w: 168, h: 151, anchorOffsetX: 78, footTrimY: 1 },
  st1_r0_c7: { sheet: 'st1', x: 1359, y: 35, w: 167, h: 151, anchorOffsetX: 77, footTrimY: 1 },
  st1_r1_c0: { sheet: 'st1', x: 14, y: 230, w: 138, h: 151, anchorOffsetX: 83, footTrimY: 1 },
  st1_r1_c1: { sheet: 'st1', x: 205, y: 230, w: 138, h: 151, anchorOffsetX: 81, footTrimY: 1 },
  st1_r1_c2: { sheet: 'st1', x: 397, y: 230, w: 136, h: 151, anchorOffsetX: 74, footTrimY: 1 },
  st1_r1_c3: { sheet: 'st1', x: 589, y: 230, w: 133, h: 151, anchorOffsetX: 78, footTrimY: 1 },
  st1_r1_c4: { sheet: 'st1', x: 780, y: 230, w: 134, h: 151, anchorOffsetX: 80, footTrimY: 1 },
  st1_r1_c5: { sheet: 'st1', x: 972, y: 231, w: 135, h: 150, anchorOffsetX: 84, footTrimY: 1 },
  st1_r1_c6: { sheet: 'st1', x: 1164, y: 230, w: 134, h: 151, anchorOffsetX: 78, footTrimY: 1 },
  st1_r1_c7: { sheet: 'st1', x: 1356, y: 230, w: 140, h: 151, anchorOffsetX: 80, footTrimY: 1 },
  st1_r2_c0: { sheet: 'st1', x: 14, y: 413, w: 149, h: 156, anchorOffsetX: 76, footTrimY: 1 },
  st1_r2_c1: { sheet: 'st1', x: 206, y: 413, w: 148, h: 156, anchorOffsetX: 72, footTrimY: 1 },
  st1_r2_c2: { sheet: 'st1', x: 398, y: 414, w: 152, h: 155, anchorOffsetX: 72, footTrimY: 1 },
  st1_r2_c3: { sheet: 'st1', x: 590, y: 413, w: 152, h: 156, anchorOffsetX: 64, footTrimY: 1 },
  st1_r2_c4: { sheet: 'st1', x: 780, y: 414, w: 154, h: 155, anchorOffsetX: 64, footTrimY: 1 },
  st1_r2_c5: { sheet: 'st1', x: 973, y: 414, w: 153, h: 154, anchorOffsetX: 64, footTrimY: 1 },
  st1_r2_c6: { sheet: 'st1', x: 1164, y: 414, w: 153, h: 155, anchorOffsetX: 64, footTrimY: 1 },
  st1_r2_c7: { sheet: 'st1', x: 1356, y: 414, w: 154, h: 155, anchorOffsetX: 63, footTrimY: 1 },
  st1_r3_c0: { sheet: 'st1', x: 14, y: 613, w: 159, h: 138, anchorOffsetX: 76, footTrimY: 1 },
  st1_r3_c1: { sheet: 'st1', x: 206, y: 613, w: 158, h: 136, anchorOffsetX: 76, footTrimY: 1 },
  st1_r3_c2: { sheet: 'st1', x: 397, y: 613, w: 159, h: 136, anchorOffsetX: 74, footTrimY: 1 },
  st1_r3_c3: { sheet: 'st1', x: 589, y: 614, w: 159, h: 134, anchorOffsetX: 74, footTrimY: 1 },
  st1_r3_c4: { sheet: 'st1', x: 780, y: 614, w: 160, h: 136, anchorOffsetX: 84, footTrimY: 1 },
  st1_r3_c5: { sheet: 'st1', x: 972, y: 614, w: 160, h: 135, anchorOffsetX: 78, footTrimY: 1 },
  st1_r3_c6: { sheet: 'st1', x: 1164, y: 614, w: 160, h: 137, anchorOffsetX: 84, footTrimY: 1 },
  st1_r3_c7: { sheet: 'st1', x: 1356, y: 614, w: 160, h: 137, anchorOffsetX: 86, footTrimY: 1 },
  st1_r4_c0: { sheet: 'st1', x: 23, y: 791, w: 126, h: 170, anchorOffsetX: 71, footTrimY: 1 },
  st1_r4_c1: { sheet: 'st1', x: 214, y: 794, w: 138, h: 178, anchorOffsetX: 69, footTrimY: 1 },
  st1_r4_c2: { sheet: 'st1', x: 403, y: 790, w: 141, h: 182, anchorOffsetX: 71, footTrimY: 1 },
  st1_r4_c3: { sheet: 'st1', x: 589, y: 796, w: 133, h: 165, anchorOffsetX: 76, footTrimY: 1 },
  st1_r4_c4: { sheet: 'st1', x: 791, y: 791, w: 112, h: 170, anchorOffsetX: 71, footTrimY: 1 },
  st1_r4_c5: { sheet: 'st1', x: 968, y: 814, w: 134, h: 146, anchorOffsetX: 68, footTrimY: 1 },
  st1_r4_c6: { sheet: 'st1', x: 1152, y: 848, w: 155, h: 127, anchorOffsetX: 78, footTrimY: 1 },
  st1_r4_c7: { sheet: 'st1', x: 1347, y: 848, w: 152, h: 127, anchorOffsetX: 76, footTrimY: 1 },

  // Sheet 2: Mystic_Portal_Sorcerer_Sprite_Sheet_27c50371.png (Sling-Ring Portal Spark -> Open -> Step Out)
  st2_r0_c0: { sheet: 'st2', x: 85, y: 109, w: 16, h: 18, anchorOffsetX: 8, footTrimY: -62 },
  st2_r0_c1: { sheet: 'st2', x: 273, y: 88, w: 63, h: 43, anchorOffsetX: 32, footTrimY: -46 },
  st2_r0_c2: { sheet: 'st2', x: 462, y: 83, w: 64, h: 56, anchorOffsetX: 32, footTrimY: -38 },
  st2_r0_c3: { sheet: 'st2', x: 647, y: 80, w: 71, h: 93, anchorOffsetX: 36, footTrimY: -18 },
  st2_r0_c4: { sheet: 'st2', x: 809, y: 55, w: 101, h: 133, anchorOffsetX: 51, footTrimY: -4 },
  st2_r0_c5: { sheet: 'st2', x: 997, y: 51, w: 130, h: 136, anchorOffsetX: 65, footTrimY: -2 },
  st2_r0_c6: { sheet: 'st2', x: 1180, y: 48, w: 138, h: 146, anchorOffsetX: 69, footTrimY: 1 },
  st2_r0_c7: { sheet: 'st2', x: 1370, y: 46, w: 139, h: 149, anchorOffsetX: 70, footTrimY: 1 },
  st2_r1_c0: { sheet: 'st2', x: 26, y: 244, w: 140, h: 144, anchorOffsetX: 70, footTrimY: 1 },
  st2_r1_c1: { sheet: 'st2', x: 217, y: 245, w: 141, h: 144, anchorOffsetX: 71, footTrimY: 1 },
  st2_r1_c2: { sheet: 'st2', x: 408, y: 243, w: 142, h: 150, anchorOffsetX: 71, footTrimY: 1 },
  st2_r1_c3: { sheet: 'st2', x: 600, y: 242, w: 142, h: 154, anchorOffsetX: 71, footTrimY: 1 },
  st2_r1_c4: { sheet: 'st2', x: 792, y: 241, w: 143, h: 155, anchorOffsetX: 72, footTrimY: 1 },
  st2_r1_c5: { sheet: 'st2', x: 984, y: 240, w: 143, h: 157, anchorOffsetX: 72, footTrimY: 1 },
  st2_r1_c6: { sheet: 'st2', x: 1176, y: 240, w: 143, h: 158, anchorOffsetX: 72, footTrimY: 1 },
  st2_r1_c7: { sheet: 'st2', x: 1368, y: 239, w: 143, h: 159, anchorOffsetX: 72, footTrimY: 1 },
  st2_r2_c0: { sheet: 'st2', x: 25, y: 432, w: 138, h: 157, anchorOffsetX: 69, footTrimY: 1 },
  st2_r2_c1: { sheet: 'st2', x: 217, y: 431, w: 134, h: 158, anchorOffsetX: 67, footTrimY: 1 },
  st2_r2_c2: { sheet: 'st2', x: 412, y: 429, w: 127, h: 160, anchorOffsetX: 64, footTrimY: 1 },
  st2_r2_c3: { sheet: 'st2', x: 605, y: 428, w: 125, h: 161, anchorOffsetX: 63, footTrimY: 1 },
  st2_r2_c4: { sheet: 'st2', x: 799, y: 427, w: 120, h: 161, anchorOffsetX: 60, footTrimY: 1 },
  st2_r2_c5: { sheet: 'st2', x: 991, y: 428, w: 117, h: 159, anchorOffsetX: 59, footTrimY: 1 },
  st2_r2_c6: { sheet: 'st2', x: 1183, y: 427, w: 114, h: 157, anchorOffsetX: 57, footTrimY: 1 },
  st2_r2_c7: { sheet: 'st2', x: 1375, y: 427, w: 119, h: 155, anchorOffsetX: 60, footTrimY: 1 },
  st2_r3_c0: { sheet: 'st2', x: 30, y: 619, w: 127, h: 154, anchorOffsetX: 62, footTrimY: 1 },
  st2_r3_c1: { sheet: 'st2', x: 222, y: 619, w: 128, h: 154, anchorOffsetX: 71, footTrimY: 1 },
  st2_r3_c2: { sheet: 'st2', x: 415, y: 620, w: 126, h: 153, anchorOffsetX: 71, footTrimY: 1 },
  st2_r3_c3: { sheet: 'st2', x: 607, y: 620, w: 125, h: 154, anchorOffsetX: 72, footTrimY: 1 },
  st2_r3_c4: { sheet: 'st2', x: 799, y: 622, w: 121, h: 151, anchorOffsetX: 71, footTrimY: 1 },
  st2_r3_c5: { sheet: 'st2', x: 992, y: 624, w: 114, h: 152, anchorOffsetX: 73, footTrimY: 1 },
  st2_r3_c6: { sheet: 'st2', x: 1184, y: 625, w: 113, h: 152, anchorOffsetX: 71, footTrimY: 1 },
  st2_r3_c7: { sheet: 'st2', x: 1376, y: 630, w: 113, h: 147, anchorOffsetX: 71, footTrimY: 1 },
  st2_r4_c0: { sheet: 'st2', x: 32, y: 821, w: 125, h: 167, anchorOffsetX: 62, footTrimY: 1 },
  st2_r4_c1: { sheet: 'st2', x: 221, y: 824, w: 125, h: 164, anchorOffsetX: 58, footTrimY: 1 },
  st2_r4_c2: { sheet: 'st2', x: 397, y: 825, w: 131, h: 163, anchorOffsetX: 76, footTrimY: 1 },
  st2_r4_c3: { sheet: 'st2', x: 581, y: 825, w: 131, h: 163, anchorOffsetX: 68, footTrimY: 1 },
  st2_r4_c4: { sheet: 'st2', x: 783, y: 825, w: 121, h: 163, anchorOffsetX: 75, footTrimY: 1 },
  st2_r4_c5: { sheet: 'st2', x: 978, y: 825, w: 120, h: 163, anchorOffsetX: 80, footTrimY: 1 },
  st2_r4_c6: { sheet: 'st2', x: 1173, y: 825, w: 119, h: 163, anchorOffsetX: 75, footTrimY: 1 },
  st2_r4_c7: { sheet: 'st2', x: 1366, y: 825, w: 124, h: 163, anchorOffsetX: 74, footTrimY: 1 },

  // Sheet 3: Mystic_Sorcerer_Action_Sprite_Sheet_b0991a07.png (Jump, Dash, Hover, Eldritch Strike, Kick)
  st3_r0_c0: { sheet: 'st3', x: 20, y: 74, w: 130, h: 127, anchorOffsetX: 67, footTrimY: 1 },
  st3_r0_c1: { sheet: 'st3', x: 213, y: 68, w: 120, h: 131, anchorOffsetX: 66, footTrimY: 1 },
  st3_r0_c2: { sheet: 'st3', x: 397, y: 40, w: 123, h: 159, anchorOffsetX: 60, footTrimY: 1 },
  st3_r0_c3: { sheet: 'st3', x: 589, y: 26, w: 133, h: 170, anchorOffsetX: 67, footTrimY: 1 },
  st3_r0_c4: { sheet: 'st3', x: 779, y: 25, w: 176, h: 167, anchorOffsetX: 88, footTrimY: 1 },
  st3_r0_c5: { sheet: 'st3', x: 977, y: 39, w: 139, h: 149, anchorOffsetX: 65, footTrimY: 1 },
  st3_r0_c6: { sheet: 'st3', x: 1168, y: 63, w: 133, h: 139, anchorOffsetX: 64, footTrimY: 1 },
  st3_r0_c7: { sheet: 'st3', x: 1360, y: 64, w: 116, h: 134, anchorOffsetX: 73, footTrimY: 1 },
  st3_r1_c0: { sheet: 'st3', x: 20, y: 265, w: 132, h: 119, anchorOffsetX: 73, footTrimY: 1 },
  st3_r1_c1: { sheet: 'st3', x: 209, y: 248, w: 160, h: 134, anchorOffsetX: 74, footTrimY: 1 },
  st3_r1_c2: { sheet: 'st3', x: 402, y: 241, w: 173, h: 140, anchorOffsetX: 78, footTrimY: 1 },
  st3_r1_c3: { sheet: 'st3', x: 596, y: 239, w: 171, h: 140, anchorOffsetX: 78, footTrimY: 1 },
  st3_r1_c4: { sheet: 'st3', x: 793, y: 236, w: 167, h: 139, anchorOffsetX: 76, footTrimY: 1 },
  st3_r1_c5: { sheet: 'st3', x: 960, y: 235, w: 192, h: 136, anchorOffsetX: 86, footTrimY: 1 },
  st3_r1_c6: { sheet: 'st3', x: 1152, y: 234, w: 192, h: 137, anchorOffsetX: 86, footTrimY: 1 },
  st3_r1_c7: { sheet: 'st3', x: 1344, y: 235, w: 189, h: 141, anchorOffsetX: 84, footTrimY: 1 },
  st3_r2_c0: { sheet: 'st3', x: 15, y: 429, w: 153, h: 147, anchorOffsetX: 76, footTrimY: 1 },
  st3_r2_c1: { sheet: 'st3', x: 211, y: 428, w: 124, h: 149, anchorOffsetX: 57, footTrimY: 1 },
  st3_r2_c2: { sheet: 'st3', x: 402, y: 428, w: 125, h: 147, anchorOffsetX: 55, footTrimY: 1 },
  st3_r2_c3: { sheet: 'st3', x: 597, y: 428, w: 121, h: 147, anchorOffsetX: 54, footTrimY: 1 },
  st3_r2_c4: { sheet: 'st3', x: 790, y: 428, w: 124, h: 147, anchorOffsetX: 54, footTrimY: 1 },
  st3_r2_c5: { sheet: 'st3', x: 980, y: 432, w: 127, h: 143, anchorOffsetX: 56, footTrimY: 1 },
  st3_r2_c6: { sheet: 'st3', x: 1168, y: 433, w: 133, h: 144, anchorOffsetX: 60, footTrimY: 1 },
  st3_r2_c7: { sheet: 'st3', x: 1363, y: 434, w: 127, h: 142, anchorOffsetX: 68, footTrimY: 1 },
  st3_r3_c0: { sheet: 'st3', x: 16, y: 624, w: 123, h: 137, anchorOffsetX: 71, footTrimY: 1 },
  st3_r3_c1: { sheet: 'st3', x: 207, y: 624, w: 157, h: 137, anchorOffsetX: 71, footTrimY: 1 },
  st3_r3_c2: { sheet: 'st3', x: 400, y: 624, w: 160, h: 137, anchorOffsetX: 67, footTrimY: 1 },
  st3_r3_c3: { sheet: 'st3', x: 592, y: 624, w: 173, h: 137, anchorOffsetX: 66, footTrimY: 1 },
  st3_r3_c4: { sheet: 'st3', x: 792, y: 622, w: 139, h: 139, anchorOffsetX: 66, footTrimY: 1 },
  st3_r3_c5: { sheet: 'st3', x: 979, y: 623, w: 168, h: 138, anchorOffsetX: 66, footTrimY: 1 },
  st3_r3_c6: { sheet: 'st3', x: 1171, y: 622, w: 173, h: 138, anchorOffsetX: 62, footTrimY: 1 },
  st3_r3_c7: { sheet: 'st3', x: 1367, y: 622, w: 168, h: 138, anchorOffsetX: 62, footTrimY: 1 },
  st3_r4_c0: { sheet: 'st3', x: 23, y: 811, w: 107, h: 161, anchorOffsetX: 57, footTrimY: 1 },
  st3_r4_c1: { sheet: 'st3', x: 205, y: 812, w: 145, h: 160, anchorOffsetX: 76, footTrimY: 1 },
  st3_r4_c2: { sheet: 'st3', x: 396, y: 812, w: 158, h: 160, anchorOffsetX: 70, footTrimY: 1 },
  st3_r4_c3: { sheet: 'st3', x: 589, y: 819, w: 135, h: 153, anchorOffsetX: 62, footTrimY: 1 },
  st3_r4_c4: { sheet: 'st3', x: 786, y: 820, w: 142, h: 152, anchorOffsetX: 58, footTrimY: 1 },
  st3_r4_c5: { sheet: 'st3', x: 976, y: 816, w: 171, h: 155, anchorOffsetX: 66, footTrimY: 1 },
  st3_r4_c6: { sheet: 'st3', x: 1166, y: 810, w: 168, h: 161, anchorOffsetX: 77, footTrimY: 1 },
  st3_r4_c7: { sheet: 'st3', x: 1358, y: 811, w: 163, h: 160, anchorOffsetX: 64, footTrimY: 1 },

  // Sheet 4: Sorcerer_Magic_Combat_Sprite_Sheet_904498b3.png (Mandala Cast, Triple-Ring Ultimate, Whip Combo, Shield, Hurt, Defeat & Victory)
  st4_r0_c0: { sheet: 'st4', x: 34, y: 44, w: 113, h: 147, anchorOffsetX: 60, footTrimY: 1 },
  st4_r0_c1: { sheet: 'st4', x: 209, y: 44, w: 147, h: 147, anchorOffsetX: 77, footTrimY: 1 },
  st4_r0_c2: { sheet: 'st4', x: 398, y: 45, w: 162, h: 146, anchorOffsetX: 72, footTrimY: 1 },
  st4_r0_c3: { sheet: 'st4', x: 586, y: 30, w: 182, h: 160, anchorOffsetX: 69, footTrimY: 1 },
  st4_r0_c4: { sheet: 'st4', x: 768, y: 50, w: 180, h: 140, anchorOffsetX: 74, footTrimY: 1 },
  st4_r0_c5: { sheet: 'st4', x: 968, y: 51, w: 184, h: 139, anchorOffsetX: 70, footTrimY: 1 },
  st4_r0_c6: { sheet: 'st4', x: 1152, y: 33, w: 192, h: 158, anchorOffsetX: 83, footTrimY: 1 },
  st4_r0_c7: { sheet: 'st4', x: 1344, y: 38, w: 157, h: 153, anchorOffsetX: 89, footTrimY: 1 },
  st4_r1_c0: { sheet: 'st4', x: 27, y: 236, w: 100, h: 146, anchorOffsetX: 66, footTrimY: 1 },
  st4_r1_c1: { sheet: 'st4', x: 198, y: 237, w: 163, h: 145, anchorOffsetX: 80, footTrimY: 1 },
  st4_r1_c2: { sheet: 'st4', x: 385, y: 236, w: 191, h: 146, anchorOffsetX: 79, footTrimY: 1 },
  st4_r1_c3: { sheet: 'st4', x: 576, y: 223, w: 187, h: 159, anchorOffsetX: 82, footTrimY: 1 },
  st4_r1_c4: { sheet: 'st4', x: 783, y: 221, w: 174, h: 165, anchorOffsetX: 74, footTrimY: 1 },
  st4_r1_c5: { sheet: 'st4', x: 976, y: 218, w: 176, h: 174, anchorOffsetX: 81, footTrimY: 1 },
  st4_r1_c6: { sheet: 'st4', x: 1152, y: 218, w: 192, h: 178, anchorOffsetX: 96, footTrimY: 1 },
  st4_r1_c7: { sheet: 'st4', x: 1344, y: 220, w: 143, h: 165, anchorOffsetX: 98, footTrimY: 1 },
  st4_r2_c0: { sheet: 'st4', x: 14, y: 430, w: 120, h: 144, anchorOffsetX: 76, footTrimY: 1 },
  st4_r2_c1: { sheet: 'st4', x: 208, y: 430, w: 158, h: 144, anchorOffsetX: 79, footTrimY: 1 },
  st4_r2_c2: { sheet: 'st4', x: 399, y: 430, w: 174, h: 144, anchorOffsetX: 75, footTrimY: 1 },
  st4_r2_c3: { sheet: 'st4', x: 579, y: 430, w: 184, h: 144, anchorOffsetX: 82, footTrimY: 1 },
  st4_r2_c4: { sheet: 'st4', x: 786, y: 432, w: 169, h: 142, anchorOffsetX: 65, footTrimY: 1 },
  st4_r2_c5: { sheet: 'st4', x: 978, y: 432, w: 174, h: 142, anchorOffsetX: 65, footTrimY: 1 },
  st4_r2_c6: { sheet: 'st4', x: 1156, y: 430, w: 187, h: 144, anchorOffsetX: 83, footTrimY: 1 },
  st4_r2_c7: { sheet: 'st4', x: 1367, y: 431, w: 120, h: 143, anchorOffsetX: 73, footTrimY: 1 },
  st4_r3_c0: { sheet: 'st4', x: 13, y: 624, w: 166, h: 142, anchorOffsetX: 77, footTrimY: 1 },
  st4_r3_c1: { sheet: 'st4', x: 204, y: 625, w: 166, h: 141, anchorOffsetX: 78, footTrimY: 1 },
  st4_r3_c2: { sheet: 'st4', x: 401, y: 642, w: 162, h: 124, anchorOffsetX: 72, footTrimY: 1 },
  st4_r3_c3: { sheet: 'st4', x: 589, y: 643, w: 159, h: 123, anchorOffsetX: 71, footTrimY: 1 },
  st4_r3_c4: { sheet: 'st4', x: 782, y: 621, w: 132, h: 145, anchorOffsetX: 78, footTrimY: 1 },
  st4_r3_c5: { sheet: 'st4', x: 979, y: 620, w: 128, h: 146, anchorOffsetX: 79, footTrimY: 1 },
  st4_r3_c6: { sheet: 'st4', x: 1166, y: 619, w: 155, h: 148, anchorOffsetX: 92, footTrimY: 1 },
  st4_r3_c7: { sheet: 'st4', x: 1359, y: 628, w: 128, h: 138, anchorOffsetX: 79, footTrimY: 1 },
  st4_r4_c0: { sheet: 'st4', x: 10, y: 875, w: 166, h: 68, anchorOffsetX: 83, footTrimY: 1 },
  st4_r4_c1: { sheet: 'st4', x: 200, y: 876, w: 167, h: 68, anchorOffsetX: 83, footTrimY: 1 },
  st4_r4_c2: { sheet: 'st4', x: 396, y: 872, w: 167, h: 78, anchorOffsetX: 88, footTrimY: 1 },
  st4_r4_c3: { sheet: 'st4', x: 586, y: 860, w: 160, h: 101, anchorOffsetX: 80, footTrimY: 1 },
  st4_r4_c4: { sheet: 'st4', x: 785, y: 844, w: 138, h: 122, anchorOffsetX: 72, footTrimY: 1 },
  st4_r4_c5: { sheet: 'st4', x: 974, y: 822, w: 129, h: 147, anchorOffsetX: 81, footTrimY: 1 },
  st4_r4_c6: { sheet: 'st4', x: 1160, y: 787, w: 184, h: 183, anchorOffsetX: 81, footTrimY: 1 },
  st4_r4_c7: { sheet: 'st4', x: 1344, y: 795, w: 145, h: 175, anchorOffsetX: 96, footTrimY: 1 },

  // Sheet 5: Neon_Mage_Portal_Animation_Sprite_Sheet_ced68ae0.png (Portal Settle, Counter Ring Charge, Portal Step Flash, Combat Idle)
  st5_r0_c0: { sheet: 'st5', x: 14, y: 22, w: 131, h: 198, anchorOffsetX: 83, footTrimY: 1 },
  st5_r0_c1: { sheet: 'st5', x: 208, y: 22, w: 127, h: 198, anchorOffsetX: 80, footTrimY: 1 },
  st5_r0_c2: { sheet: 'st5', x: 406, y: 45, w: 114, h: 173, anchorOffsetX: 71, footTrimY: 1 },
  st5_r0_c3: { sheet: 'st5', x: 592, y: 52, w: 120, h: 166, anchorOffsetX: 72, footTrimY: 1 },
  st5_r0_c4: { sheet: 'st5', x: 780, y: 52, w: 122, h: 166, anchorOffsetX: 78, footTrimY: 1 },
  st5_r0_c5: { sheet: 'st5', x: 971, y: 52, w: 129, h: 166, anchorOffsetX: 79, footTrimY: 1 },
  st5_r0_c6: { sheet: 'st5', x: 1164, y: 52, w: 136, h: 166, anchorOffsetX: 77, footTrimY: 1 },
  st5_r0_c7: { sheet: 'st5', x: 1355, y: 52, w: 123, h: 166, anchorOffsetX: 79, footTrimY: 1 },
  st5_r1_c0: { sheet: 'st5', x: 16, y: 291, w: 144, h: 168, anchorOffsetX: 76, footTrimY: 1 },
  st5_r1_c1: { sheet: 'st5', x: 212, y: 292, w: 146, h: 167, anchorOffsetX: 73, footTrimY: 1 },
  st5_r1_c2: { sheet: 'st5', x: 404, y: 292, w: 151, h: 167, anchorOffsetX: 72, footTrimY: 1 },
  st5_r1_c3: { sheet: 'st5', x: 592, y: 292, w: 161, h: 167, anchorOffsetX: 76, footTrimY: 1 },
  st5_r1_c4: { sheet: 'st5', x: 787, y: 291, w: 171, h: 168, anchorOffsetX: 72, footTrimY: 1 },
  st5_r1_c5: { sheet: 'st5', x: 975, y: 292, w: 175, h: 167, anchorOffsetX: 76, footTrimY: 1 },
  st5_r1_c6: { sheet: 'st5', x: 1171, y: 292, w: 170, h: 167, anchorOffsetX: 71, footTrimY: 1 },
  st5_r1_c7: { sheet: 'st5', x: 1362, y: 292, w: 167, h: 167, anchorOffsetX: 72, footTrimY: 1 },
  st5_r2_c0: { sheet: 'st5', x: 21, y: 535, w: 149, h: 165, anchorOffsetX: 70, footTrimY: 1 },
  st5_r2_c1: { sheet: 'st5', x: 200, y: 533, w: 167, h: 167, anchorOffsetX: 82, footTrimY: 1 },
  st5_r2_c2: { sheet: 'st5', x: 388, y: 518, w: 172, h: 182, anchorOffsetX: 85, footTrimY: 1 },
  st5_r2_c3: { sheet: 'st5', x: 582, y: 519, w: 169, h: 181, anchorOffsetX: 83, footTrimY: 1 },
  st5_r2_c4: { sheet: 'st5', x: 775, y: 519, w: 168, h: 181, anchorOffsetX: 83, footTrimY: 1 },
  st5_r2_c5: { sheet: 'st5', x: 974, y: 520, w: 161, h: 180, anchorOffsetX: 77, footTrimY: 1 },
  st5_r2_c6: { sheet: 'st5', x: 1165, y: 522, w: 169, h: 178, anchorOffsetX: 76, footTrimY: 1 },
  st5_r2_c7: { sheet: 'st5', x: 1357, y: 537, w: 138, h: 163, anchorOffsetX: 77, footTrimY: 1 },
  st5_r3_c0: { sheet: 'st5', x: 17, y: 778, w: 143, h: 167, anchorOffsetX: 74, footTrimY: 1 },
  st5_r3_c1: { sheet: 'st5', x: 209, y: 779, w: 144, h: 166, anchorOffsetX: 73, footTrimY: 1 },
  st5_r3_c2: { sheet: 'st5', x: 401, y: 780, w: 141, h: 166, anchorOffsetX: 72, footTrimY: 1 },
  st5_r3_c3: { sheet: 'st5', x: 592, y: 779, w: 142, h: 167, anchorOffsetX: 74, footTrimY: 1 },
  st5_r3_c4: { sheet: 'st5', x: 782, y: 779, w: 151, h: 167, anchorOffsetX: 78, footTrimY: 1 },
  st5_r3_c5: { sheet: 'st5', x: 974, y: 780, w: 152, h: 166, anchorOffsetX: 78, footTrimY: 1 },
  st5_r3_c6: { sheet: 'st5', x: 1165, y: 780, w: 154, h: 166, anchorOffsetX: 78, footTrimY: 1 },
  st5_r3_c7: { sheet: 'st5', x: 1357, y: 780, w: 154, h: 166, anchorOffsetX: 78, footTrimY: 1 },
} as const satisfies Record<string, StrangeSpriteSpec>;

export const STRANGE_SPRITE_RECTS: Record<StrangeSpriteKey, StrangeSpriteSpec> = {
  ...RAW_CELLS,
  front: RAW_CELLS.st1_r0_c0,
  back: RAW_CELLS.st1_r0_c1,
  side: RAW_CELLS.st1_r0_c2,
  mandalaBurst: RAW_CELLS.st4_r1_c6,
};

/** Scale so Doctor Strange (~150px height) stands ~125 arena units tall beside Doom (129) */
export const STRANGE_SPRITE_WORLD_SCALE = 0.83;

/** Every movement & combat animation has 16–30 smooth baked frames across all 5 Doctor Strange sheets */
export const STRANGE_ANIMATION_FRAME_COUNTS: Record<StrangeAnimationKey, number> = {
  idle: 24,
  walk: 24,
  run: 22,
  dash: 18,
  jump: 18,
  fall: 16,
  land: 16,
  crouch: 18,
  block: 18,
  hurt: 16,
  defeated: 18,
  attackLight: 18,
  attackHeavy: 22,
  portalStep: 20,
  bindingSpell: 20,
  mysticCounter: 18,
  teleport: 30,
  ultimateBlast: 28,
  victory: 24,
};

const PRIORITY_BAKE_ORDER: StrangeAnimationKey[] = [
  'teleport',
  'idle',
  'walk',
  'run',
  'attackLight',
  'attackHeavy',
  'jump',
  'fall',
  'land',
  'block',
  'hurt',
  'dash',
  'crouch',
  'portalStep',
  'bindingSpell',
  'mysticCounter',
  'ultimateBlast',
  'victory',
  'defeated',
];

const IDLE_SPARK_SEQUENCE: StrangeSpriteKey[] = [
  'st5_r3_c0',
  'st5_r3_c1',
  'st5_r3_c2',
  'st5_r3_c3',
  'st5_r3_c4',
  'st5_r3_c5',
  'st5_r3_c6',
  'st5_r3_c7',
];

const WALK_SEQUENCE: StrangeSpriteKey[] = [
  'st1_r1_c0',
  'st1_r1_c1',
  'st1_r1_c2',
  'st1_r1_c3',
  'st1_r1_c4',
  'st1_r1_c5',
  'st1_r1_c6',
  'st1_r1_c7',
];

const RUN_SEQUENCE: StrangeSpriteKey[] = [
  'st1_r3_c0',
  'st1_r3_c1',
  'st1_r3_c2',
  'st1_r3_c3',
  'st1_r3_c4',
  'st1_r3_c5',
  'st1_r3_c6',
  'st1_r3_c7',
];

const DASH_SEQUENCE: StrangeSpriteKey[] = [
  'st3_r1_c0',
  'st3_r1_c1',
  'st3_r1_c2',
  'st3_r1_c3',
  'st3_r1_c4',
  'st3_r1_c5',
  'st3_r1_c6',
  'st3_r1_c7',
];

const JUMP_SEQUENCE: StrangeSpriteKey[] = [
  'st3_r0_c0',
  'st3_r0_c1',
  'st3_r0_c2',
  'st3_r0_c3',
  'st3_r0_c4',
];

const FALL_SEQUENCE: StrangeSpriteKey[] = [
  'st3_r0_c4',
  'st3_r0_c5',
  'st3_r2_c4',
  'st3_r2_c5',
];

const LAND_SEQUENCE: StrangeSpriteKey[] = [
  'st3_r0_c5',
  'st3_r0_c6',
  'st3_r0_c7',
  'st1_r4_c3',
  'st1_r4_c4',
];

const CROUCH_SEQUENCE: StrangeSpriteKey[] = [
  'st1_r4_c4',
  'st1_r4_c5',
  'st1_r4_c6',
  'st1_r4_c7',
];

const BLOCK_SEQUENCE: StrangeSpriteKey[] = [
  'st4_r3_c0',
  'st4_r3_c1',
  'st4_r3_c2',
  'st4_r3_c3',
];

const HURT_SEQUENCE: StrangeSpriteKey[] = [
  'st4_r3_c4',
  'st4_r3_c5',
  'st4_r3_c6',
  'st4_r3_c7',
];

const DEFEATED_SEQUENCE: StrangeSpriteKey[] = [
  'st4_r4_c3',
  'st4_r4_c2',
  'st4_r4_c1',
  'st4_r4_c0',
];

const LIGHT_WHIP_SEQUENCE: StrangeSpriteKey[] = [
  'st3_r3_c0',
  'st3_r3_c1',
  'st3_r3_c2',
  'st3_r3_c3',
  'st3_r3_c4',
  'st3_r3_c5',
  'st3_r3_c6',
  'st3_r3_c7',
];

const MANDALA_IMPACT_SEQUENCE: StrangeSpriteKey[] = [
  'st4_r0_c0',
  'st4_r0_c1',
  'st4_r0_c2',
  'st4_r0_c3',
  'st4_r0_c4',
  'st4_r0_c5',
  'st4_r0_c6',
  'st4_r0_c7',
];

const PORTAL_STEP_SEQUENCE: StrangeSpriteKey[] = [
  'st5_r2_c0',
  'st5_r2_c1',
  'st5_r2_c2',
  'st5_r2_c3',
  'st5_r2_c4',
  'st5_r2_c5',
  'st5_r2_c6',
  'st5_r2_c7',
];

const BINDING_SPELL_SEQUENCE: StrangeSpriteKey[] = [
  'st4_r2_c0',
  'st4_r2_c1',
  'st4_r2_c2',
  'st4_r2_c3',
  'st4_r2_c4',
  'st4_r2_c5',
  'st4_r2_c6',
  'st4_r2_c7',
];

const MYSTIC_COUNTER_SEQUENCE: StrangeSpriteKey[] = [
  'st5_r1_c0',
  'st5_r1_c1',
  'st5_r1_c2',
  'st5_r1_c3',
  'st5_r1_c4',
  'st5_r1_c5',
  'st5_r1_c6',
  'st5_r1_c7',
];

const SLING_PORTAL_SEQUENCE: StrangeSpriteKey[] = [
  'st2_r0_c0',
  'st2_r0_c2',
  'st2_r0_c4',
  'st2_r0_c6',
  'st2_r1_c0',
  'st2_r1_c3',
  'st2_r1_c6',
  'st2_r2_c0',
  'st2_r2_c3',
  'st2_r2_c6',
  'st2_r3_c0',
  'st2_r3_c3',
  'st2_r3_c6',
  'st2_r4_c0',
  'st2_r4_c3',
  'st2_r4_c6',
  'st2_r4_c7',
  'st5_r0_c1',
  'st5_r0_c3',
  'st5_r0_c6',
];

const ULTIMATE_BLAST_SEQUENCE: StrangeSpriteKey[] = [
  'st4_r1_c0',
  'st4_r1_c1',
  'st4_r1_c2',
  'st4_r1_c3',
  'st4_r1_c4',
  'st4_r1_c5',
  'st4_r1_c6',
  'st4_r1_c7',
];

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

export function selectStrangeAnimationKey(
  body: Pick<ActiveFighterBody, 'animState' | 'attackPhase' | 'currentAbility' | 'vy' | 'vx'>,
  _state?: Pick<FighterBattleState, 'buffs'> | null
): StrangeAnimationKey {
  switch (body.animState) {
    case 'walk':
      return 'walk';
    case 'run':
      return Math.abs(body.vx) > 400 ? 'dash' : 'run';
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
      if (slot === 'special1') return 'portalStep';
      if (slot === 'special2') return 'bindingSpell';
      if (slot === 'special3') return 'mysticCounter';
      if (slot === 'heavy') return 'attackHeavy';
      return 'attackLight';
    }
    case 'ultimate':
      return 'ultimateBlast';
    case 'idle':
    default:
      return 'idle';
  }
}

export function selectStrangeAnimationSpec(
  body: Pick<
    ActiveFighterBody,
    'animState' | 'animTimerMs' | 'walkDistance' | 'attackPhase' | 'attackTimerMs' | 'currentAbility' | 'vy' | 'vx'
  >,
  state?: Pick<FighterBattleState, 'buffs'> | null
): { key: StrangeAnimationKey; frameIndex: number; frameCount: number } {
  const key = selectStrangeAnimationKey(body, state);
  const frameCount = STRANGE_ANIMATION_FRAME_COUNTS[key];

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
    const cycleMs = key === 'fall' ? 520 : key === 'block' ? 680 : 1200;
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
      key === 'portalStep' ||
      key === 'bindingSpell' ||
      key === 'mysticCounter' ||
      key === 'ultimateBlast')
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
    if (body.animTimerMs < 560) {
      const p = body.animTimerMs / 560;
      return { key, frameIndex: Math.min(9, Math.floor(p * 10)), frameCount };
    }
    const loopPhase = ((body.animTimerMs - 560) % 1000) / 1000;
    return {
      key,
      frameIndex: 10 + (Math.floor(loopPhase * settledLoopFrames) % settledLoopFrames),
      frameCount,
    };
  }

  const oneshotMs =
    key === 'dash'
      ? 240
      : key === 'jump'
      ? 360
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

export interface StrangeBakedAnimation {
  frames: HTMLCanvasElement[];
  canvasWidth: number;
  canvasHeight: number;
  anchorX: number;
  footY: number;
}

class StrangeSpriteSheetCache {
  private loading = false;
  private spritesReady = false;
  private ready = false;
  private bakeQueue: StrangeAnimationKey[] = [];
  private bakeScheduled = false;
  private loadingSheets = new Set<StrangeSheetId>();
  private images = new Map<StrangeSheetId, HTMLImageElement>();
  private rawSprites = new Map<StrangeSpriteKey, HTMLCanvasElement>();
  private animations = new Map<StrangeAnimationKey, StrangeBakedAnimation>();

  private loadSheet(sheetId: StrangeSheetId, onReady?: () => void): void {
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
        this.images.size === Object.keys(STRANGE_SHEET_URLS).length
      ) {
        this.prepareAllSprites();
      }
    };
    img.onerror = () => {
      this.loadingSheets.delete(sheetId);
      this.loading = false;
    };
    img.src = STRANGE_SHEET_URLS[sheetId];
  }

  public ensurePortraitLoaded(): void {
    if (this.rawSprites.has('front') || typeof Image === 'undefined' || typeof document === 'undefined') {
      return;
    }
    const portraitSheet = STRANGE_SPRITE_RECTS.front.sheet;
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

    const sheetIds = Object.keys(STRANGE_SHEET_URLS) as StrangeSheetId[];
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

  private ensureRawSprite(key: StrangeSpriteKey): HTMLCanvasElement | null {
    const existing = this.rawSprites.get(key);
    if (existing) return existing;
    const spec = STRANGE_SPRITE_RECTS[key];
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

  public getRawSprite(key: StrangeSpriteKey): HTMLCanvasElement | null {
    this.ensureLoaded();
    return this.ensureRawSprite(key);
  }

  public getAnimationFrame(
    key: StrangeAnimationKey,
    frameIndex: number
  ): { canvas: HTMLCanvasElement; anchorX: number; footY: number } | null {
    this.ensureLoaded();
    if (!this.spritesReady) return null;

    let anim = this.animations.get(key);
    if (!anim) {
      this.bakeAnimationSet(key, STRANGE_ANIMATION_FRAME_COUNTS[key]);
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
    this.bakeAnimationSet('teleport', STRANGE_ANIMATION_FRAME_COUNTS.teleport);
    this.bakeAnimationSet('idle', STRANGE_ANIMATION_FRAME_COUNTS.idle);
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
        this.bakeAnimationSet(nextKey, STRANGE_ANIMATION_FRAME_COUNTS[nextKey]);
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
   * Keys out the #00FF00 greenscreen cleanly (border flood-fill + enclosed loops) while preserving
   * Doctor Strange's bright golden-yellow Eldritch mandalas/sparks and navy/crimson silhouette.
   */
  private sliceAndKeyGreenscreenSprite(
    img: HTMLImageElement,
    spec: StrangeSpriteSpec
  ): HTMLCanvasElement | null {
    const pad = 1;
    const cw = spec.w + pad * 2;
    const ch = spec.h + pad * 2;
    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;

    ctx.fillStyle = '#0af910';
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
      return g >= 184 && r <= 96 && b <= 78 && g - (r > b ? r : b) >= 110;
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

    // Clear enclosed greenscreen pockets inside mandalas, sling-ring openings, and between legs/cape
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
      if (cnt >= 4 && avgG >= 195 && avgRB <= 76) {
        for (let m = 0; m < cnt; m++) {
          cleared[members[m]] = 1;
        }
      }
    }

    // Un-premultiply semi-transparent outer greenscreen bleed while preserving vivid yellow/gold magic glow
    for (let idx = 0; idx < total; idx++) {
      const p = idx * 4;
      if (cleared[idx]) {
        data[p + 3] = 0;
        continue;
      }

      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];

      if (g > r + 14 && g > b + 28) {
        // Distinguish warm golden-yellow magic sparks over green from dark ink/cloth over green
        const isGoldenAura = r >= 112 && b <= 88;
        const expectedG = isGoldenAura
          ? Math.round(r * 0.86 + b * 0.14)
          : Math.max(r, b);
        const bgFrac = Math.min(1, Math.max(0, (g - expectedG) / (isGoldenAura ? 225 : 242)));
        const nextAlpha = Math.round((1 - bgFrac) * 255);
        if (nextAlpha <= 18) {
          data[p + 3] = 0;
        } else {
          const alphaF = nextAlpha / 255;
          data[p] = Math.min(255, Math.max(0, Math.round(r / alphaF)));
          data[p + 1] = Math.min(
            255,
            isGoldenAura ? Math.round((expectedG * 0.94) / alphaF) : expectedG
          );
          data[p + 2] = Math.min(255, Math.max(0, Math.round((b - bgFrac * 8) / alphaF)));
          data[p + 3] = nextAlpha;
        }
      }
    }

    ctx.putImageData(imageData, 0, 0);
    return canvas;
  }

  private bakeAnimationSet(key: StrangeAnimationKey, count: number): void {
    if (this.animations.has(key)) return;
    const canvasWidth = 280;
    const canvasHeight = 250;
    const anchorX = 140;
    const footY = 230;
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
    spriteKey: StrangeSpriteKey,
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
    const spec = STRANGE_SPRITE_RECTS[spriteKey];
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
    sequence: StrangeSpriteKey[],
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
    key: StrangeAnimationKey,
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
        this.drawSequenceBlend(ctx, IDLE_SPARK_SEQUENCE, idx / count, true, ax, fy, {
          bobY: breath * 1.4,
          scaleY: 1 + breath * 0.012,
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
          leanRad: 0.03 + Math.sin(cycle * 2) * 0.015,
        });
        break;
      }

      case 'dash': {
        this.drawSequenceBlend(ctx, DASH_SEQUENCE, norm, false, ax - 12, fy, {
          alpha: 0.24,
          leanRad: 0.04,
        });
        this.drawSequenceBlend(ctx, DASH_SEQUENCE, norm, false, ax + 4, fy);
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
          scaleY: norm < 0.45 ? 1 - Math.sin(norm * Math.PI) * 0.04 : 1,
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
          LIGHT_WHIP_SEQUENCE,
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
          MANDALA_IMPACT_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 10,
          fy
        );
        break;
      }

      case 'portalStep': {
        this.drawSequenceBlend(
          ctx,
          PORTAL_STEP_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 8,
          fy
        );
        break;
      }

      case 'bindingSpell': {
        this.drawSequenceBlend(
          ctx,
          BINDING_SPELL_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 6,
          fy
        );
        break;
      }

      case 'mysticCounter': {
        this.drawSequenceBlend(ctx, MYSTIC_COUNTER_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'teleport': {
        this.drawSequenceBlend(ctx, SLING_PORTAL_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'ultimateBlast': {
        this.drawSequenceBlend(ctx, ULTIMATE_BLAST_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'victory': {
        if (idx < 9) {
          const p = easeOutCubic((idx + 1) / 9);
          this.drawRawPose(ctx, 'st4_r4_c5', ax, fy, { alpha: 1 - p });
          this.drawRawPose(ctx, 'st4_r4_c6', ax, fy, { alpha: p });
        } else {
          const loopP = ((idx - 9) / (count - 9)) * Math.PI * 2;
          const pulse = Math.sin(loopP);
          this.drawRawPose(ctx, 'st4_r4_c6', ax, fy, {
            bobY: pulse * 1.8,
            scaleY: 1 + pulse * 0.014,
          });
        }
        break;
      }
    }
  }
}

export const strangeSpriteSheet = new StrangeSpriteSheetCache();
