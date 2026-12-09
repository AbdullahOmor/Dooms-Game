import { ActiveFighterBody, FighterBattleState } from './types';

export type ThorSheetId = 't1' | 't2' | 't3' | 't4' | 'e1' | 'e2' | 'e3' | 'e4' | 'e5';

export const THOR_SHEET_URLS: Record<ThorSheetId, string> = {
  t1: '/assets/aistudio/Neon_Warrior_Sprite_Sheet_in_Action_943e01b3.png',
  t2: '/assets/aistudio/Lightning_Axe_Warrior_Sprite_Sheet_e26cd012.png',
  t3: '/assets/aistudio/Electric_Warrior_Action_Sprite_Sheet_2dca702c.png',
  t4: '/assets/aistudio/Thor-Like_Warrior_Animation_Sprite_Sheet_7f1a90d9.png',
  e1: '/assets/aistudio/Thundercloud_Lightning_Strike_Sprite_Sheet_67a79a72.png',
  e2: '/assets/aistudio/Lightning_Warrior_Transformation_Sprite_Sheet_51f2cadf.png',
  e3: '/assets/aistudio/Viking_Hero_Rising_Sprite_Sheet_67985a2f.png',
  e4: '/assets/aistudio/Viking_Warrior_Lightning_Axe_Sprite_Sheet_6bb77a15.png',
  e5: '/assets/aistudio/Thunder_Warrior_Lightning_Attack_Sprite_Sheet_4b2ca94a.png',
};

export const THOR_SHEET_URL = THOR_SHEET_URLS.t4;

export const THOR_SHEET_WIDTH = 1536;
export const THOR_SHEET_HEIGHT = 1024;

export type ThorSpriteKey =
  | 'front'
  | 'back'
  | 'side'
  | 'lightningRoar'
  | `t1_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `t2_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `t3_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `t4_r${0 | 1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `e1_r0_c${1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `e1_r${1 | 2 | 3 | 4}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `e2_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `e3_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `e4_r${0 | 1 | 2 | 3}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `e5_r${0 | 1}_c${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}`
  | `e5_r2_c${0 | 1 | 2 | 3 | 4 | 5}`;

export type ThorAnimationKey =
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
  | 'axeThrow'
  | 'bifrostLightning'
  | 'godblastTempest'
  | 'teleport'
  | 'victory';

export interface ThorSpriteSpec {
  sheet: ThorSheetId;
  x: number;
  y: number;
  w: number;
  h: number;
  anchorOffsetX: number;
  footTrimY: number;
}

const RAW_CELLS = {
  // Sheet 1: Neon_Warrior_Sprite_Sheet_in_Action_943e01b3.png (Jump, Aerial Dash, Air Step, Lightning Axe Slash, Kick & Heavy Arc)
  t1_r0_c0: { sheet: 't1', x: 10, y: 88, w: 150, h: 118, anchorOffsetX: 77, footTrimY: 1 },
  t1_r0_c1: { sheet: 't1', x: 201, y: 77, w: 149, h: 129, anchorOffsetX: 75, footTrimY: 1 },
  t1_r0_c2: { sheet: 't1', x: 402, y: 56, w: 130, h: 149, anchorOffsetX: 68, footTrimY: 1 },
  t1_r0_c3: { sheet: 't1', x: 589, y: 23, w: 146, h: 153, anchorOffsetX: 71, footTrimY: -22 },
  t1_r0_c4: { sheet: 't1', x: 771, y: 14, w: 130, h: 180, anchorOffsetX: 52, footTrimY: -10 },
  t1_r0_c5: { sheet: 't1', x: 953, y: 14, w: 181, h: 178, anchorOffsetX: 61, footTrimY: -10 },
  t1_r0_c6: { sheet: 't1', x: 1134, y: 52, w: 178, h: 154, anchorOffsetX: 94, footTrimY: 1 },
  t1_r0_c7: { sheet: 't1', x: 1349, y: 72, w: 156, h: 134, anchorOffsetX: 78, footTrimY: 1 },
  t1_r1_c0: { sheet: 't1', x: 7, y: 246, w: 157, h: 147, anchorOffsetX: 45, footTrimY: -10 },
  t1_r1_c1: { sheet: 't1', x: 200, y: 248, w: 156, h: 139, anchorOffsetX: 54, footTrimY: -10 },
  t1_r1_c2: { sheet: 't1', x: 392, y: 239, w: 170, h: 148, anchorOffsetX: 48, footTrimY: -10 },
  t1_r1_c3: { sheet: 't1', x: 572, y: 225, w: 188, h: 134, anchorOffsetX: 52, footTrimY: -20 },
  t1_r1_c4: { sheet: 't1', x: 767, y: 223, w: 189, h: 139, anchorOffsetX: 59, footTrimY: -20 },
  t1_r1_c5: { sheet: 't1', x: 967, y: 225, w: 180, h: 140, anchorOffsetX: 59, footTrimY: -20 },
  t1_r1_c6: { sheet: 't1', x: 1158, y: 234, w: 178, h: 147, anchorOffsetX: 53, footTrimY: -14 },
  t1_r1_c7: { sheet: 't1', x: 1357, y: 238, w: 168, h: 155, anchorOffsetX: 68, footTrimY: 1 },
  t1_r2_c0: { sheet: 't1', x: 7, y: 427, w: 141, h: 152, anchorOffsetX: 56, footTrimY: 1 },
  t1_r2_c1: { sheet: 't1', x: 207, y: 428, w: 136, h: 152, anchorOffsetX: 63, footTrimY: 1 },
  t1_r2_c2: { sheet: 't1', x: 395, y: 419, w: 139, h: 159, anchorOffsetX: 50, footTrimY: 1 },
  t1_r2_c3: { sheet: 't1', x: 572, y: 406, w: 144, h: 152, anchorOffsetX: 57, footTrimY: -16 },
  t1_r2_c4: { sheet: 't1', x: 753, y: 405, w: 157, h: 149, anchorOffsetX: 69, footTrimY: -16 },
  t1_r2_c5: { sheet: 't1', x: 947, y: 407, w: 162, h: 149, anchorOffsetX: 73, footTrimY: -16 },
  t1_r2_c6: { sheet: 't1', x: 1146, y: 410, w: 163, h: 146, anchorOffsetX: 64, footTrimY: -14 },
  t1_r2_c7: { sheet: 't1', x: 1347, y: 426, w: 150, h: 154, anchorOffsetX: 62, footTrimY: 1 },
  t1_r3_c0: { sheet: 't1', x: 7, y: 625, w: 154, h: 142, anchorOffsetX: 67, footTrimY: 1 },
  t1_r3_c1: { sheet: 't1', x: 199, y: 627, w: 177, h: 142, anchorOffsetX: 67, footTrimY: 1 },
  t1_r3_c2: { sheet: 't1', x: 391, y: 626, w: 190, h: 143, anchorOffsetX: 71, footTrimY: 1 },
  t1_r3_c3: { sheet: 't1', x: 584, y: 624, w: 150, h: 145, anchorOffsetX: 74, footTrimY: 1 },
  t1_r3_c4: { sheet: 't1', x: 773, y: 583, w: 141, h: 192, anchorOffsetX: 62, footTrimY: 1 },
  t1_r3_c5: { sheet: 't1', x: 954, y: 600, w: 155, h: 175, anchorOffsetX: 66, footTrimY: 1 },
  t1_r3_c6: { sheet: 't1', x: 1141, y: 618, w: 195, h: 156, anchorOffsetX: 108, footTrimY: 1 },
  t1_r3_c7: { sheet: 't1', x: 1348, y: 626, w: 154, h: 148, anchorOffsetX: 74, footTrimY: 1 },
  t1_r4_c0: { sheet: 't1', x: 9, y: 820, w: 143, h: 164, anchorOffsetX: 66, footTrimY: 1 },
  t1_r4_c1: { sheet: 't1', x: 208, y: 822, w: 158, h: 163, anchorOffsetX: 55, footTrimY: 1 },
  t1_r4_c2: { sheet: 't1', x: 398, y: 823, w: 160, h: 162, anchorOffsetX: 52, footTrimY: 1 },
  t1_r4_c3: { sheet: 't1', x: 582, y: 824, w: 125, h: 161, anchorOffsetX: 75, footTrimY: 1 },
  t1_r4_c4: { sheet: 't1', x: 753, y: 832, w: 182, h: 155, anchorOffsetX: 82, footTrimY: 1 },
  t1_r4_c5: { sheet: 't1', x: 945, y: 843, w: 201, h: 143, anchorOffsetX: 103, footTrimY: 1 },
  t1_r4_c6: { sheet: 't1', x: 1156, y: 847, w: 193, h: 138, anchorOffsetX: 101, footTrimY: 1 },
  t1_r4_c7: { sheet: 't1', x: 1355, y: 850, w: 153, h: 137, anchorOffsetX: 74, footTrimY: 1 },

  // Sheet 2: Lightning_Axe_Warrior_Sprite_Sheet_e26cd012.png (Storm Charge Rise, Thundercloud Call, Thunderbreaker Slam, Ready)
  t2_r0_c0: { sheet: 't2', x: 10, y: 101, w: 153, h: 106, anchorOffsetX: 78, footTrimY: 1 },
  t2_r0_c1: { sheet: 't2', x: 201, y: 88, w: 152, h: 119, anchorOffsetX: 77, footTrimY: 1 },
  t2_r0_c2: { sheet: 't2', x: 398, y: 62, w: 147, h: 145, anchorOffsetX: 70, footTrimY: 1 },
  t2_r0_c3: { sheet: 't2', x: 588, y: 52, w: 150, h: 155, anchorOffsetX: 73, footTrimY: 1 },
  t2_r0_c4: { sheet: 't2', x: 778, y: 47, w: 151, h: 160, anchorOffsetX: 78, footTrimY: 1 },
  t2_r0_c5: { sheet: 't2', x: 968, y: 38, w: 155, h: 169, anchorOffsetX: 78, footTrimY: 1 },
  t2_r0_c6: { sheet: 't2', x: 1161, y: 43, w: 154, h: 164, anchorOffsetX: 78, footTrimY: 1 },
  t2_r0_c7: { sheet: 't2', x: 1358, y: 32, w: 151, h: 175, anchorOffsetX: 72, footTrimY: 1 },
  t2_r1_c0: { sheet: 't2', x: 9, y: 289, w: 165, h: 155, anchorOffsetX: 72, footTrimY: 1 },
  t2_r1_c1: { sheet: 't2', x: 200, y: 289, w: 169, h: 155, anchorOffsetX: 66, footTrimY: 1 },
  t2_r1_c2: { sheet: 't2', x: 390, y: 260, w: 174, h: 184, anchorOffsetX: 65, footTrimY: 1 },
  t2_r1_c3: { sheet: 't2', x: 583, y: 257, w: 162, h: 187, anchorOffsetX: 63, footTrimY: 1 },
  t2_r1_c4: { sheet: 't2', x: 775, y: 250, w: 163, h: 194, anchorOffsetX: 63, footTrimY: 1 },
  t2_r1_c5: { sheet: 't2', x: 968, y: 247, w: 162, h: 196, anchorOffsetX: 63, footTrimY: 1 },
  t2_r1_c6: { sheet: 't2', x: 1164, y: 246, w: 162, h: 197, anchorOffsetX: 60, footTrimY: 1 },
  t2_r1_c7: { sheet: 't2', x: 1357, y: 246, w: 163, h: 198, anchorOffsetX: 63, footTrimY: 1 },
  t2_r2_c0: { sheet: 't2', x: 10, y: 498, w: 164, h: 165, anchorOffsetX: 59, footTrimY: 1 },
  t2_r2_c1: { sheet: 't2', x: 207, y: 492, w: 165, h: 171, anchorOffsetX: 62, footTrimY: 1 },
  t2_r2_c2: { sheet: 't2', x: 395, y: 493, w: 175, h: 172, anchorOffsetX: 72, footTrimY: 1 },
  t2_r2_c3: { sheet: 't2', x: 578, y: 504, w: 186, h: 163, anchorOffsetX: 106, footTrimY: 1 },
  t2_r2_c4: { sheet: 't2', x: 766, y: 492, w: 192, h: 181, anchorOffsetX: 96, footTrimY: 1 },
  t2_r2_c5: { sheet: 't2', x: 958, y: 493, w: 194, h: 184, anchorOffsetX: 95, footTrimY: 1 },
  t2_r2_c6: { sheet: 't2', x: 1152, y: 510, w: 191, h: 168, anchorOffsetX: 97, footTrimY: 1 },
  t2_r2_c7: { sheet: 't2', x: 1343, y: 510, w: 177, h: 156, anchorOffsetX: 98, footTrimY: 1 },
  t2_r3_c0: { sheet: 't2', x: 0, y: 774, w: 191, h: 148, anchorOffsetX: 91, footTrimY: 1 },
  t2_r3_c1: { sheet: 't2', x: 191, y: 774, w: 192, h: 148, anchorOffsetX: 82, footTrimY: 1 },
  t2_r3_c2: { sheet: 't2', x: 390, y: 748, w: 184, h: 175, anchorOffsetX: 67, footTrimY: 1 },
  t2_r3_c3: { sheet: 't2', x: 586, y: 750, w: 167, h: 173, anchorOffsetX: 63, footTrimY: 1 },
  t2_r3_c4: { sheet: 't2', x: 771, y: 767, w: 164, h: 156, anchorOffsetX: 71, footTrimY: 1 },
  t2_r3_c5: { sheet: 't2', x: 963, y: 767, w: 166, h: 156, anchorOffsetX: 69, footTrimY: 1 },
  t2_r3_c6: { sheet: 't2', x: 1155, y: 766, w: 166, h: 157, anchorOffsetX: 69, footTrimY: 1 },
  t2_r3_c7: { sheet: 't2', x: 1348, y: 760, w: 165, h: 163, anchorOffsetX: 69, footTrimY: 1 },

  // Sheet 3: Electric_Warrior_Action_Sprite_Sheet_2dca702c.png (Axe Throw & Projectile, Sky Bolt, Combos, Guard/Hurt, Defeat & Victory)
  t3_r0_c0: { sheet: 't3', x: 17, y: 24, w: 142, h: 172, anchorOffsetX: 74, footTrimY: 1 },
  t3_r0_c1: { sheet: 't3', x: 205, y: 27, w: 133, h: 168, anchorOffsetX: 75, footTrimY: 1 },
  t3_r0_c2: { sheet: 't3', x: 393, y: 23, w: 155, h: 173, anchorOffsetX: 75, footTrimY: 1 },
  t3_r0_c3: { sheet: 't3', x: 582, y: 52, w: 157, h: 144, anchorOffsetX: 67, footTrimY: 1 },
  t3_r0_c4: { sheet: 't3', x: 751, y: 57, w: 199, h: 77, anchorOffsetX: 142, footTrimY: 1 },
  t3_r0_c5: { sheet: 't3', x: 950, y: 22, w: 198, h: 156, anchorOffsetX: 125, footTrimY: 1 },
  t3_r0_c6: { sheet: 't3', x: 1158, y: 50, w: 173, h: 146, anchorOffsetX: 56, footTrimY: 1 },
  t3_r0_c7: { sheet: 't3', x: 1366, y: 46, w: 145, h: 150, anchorOffsetX: 54, footTrimY: 1 },
  t3_r1_c0: { sheet: 't3', x: 10, y: 251, w: 156, h: 147, anchorOffsetX: 72, footTrimY: 1 },
  t3_r1_c1: { sheet: 't3', x: 209, y: 234, w: 132, h: 164, anchorOffsetX: 60, footTrimY: 1 },
  t3_r1_c2: { sheet: 't3', x: 396, y: 212, w: 165, h: 186, anchorOffsetX: 62, footTrimY: 1 },
  t3_r1_c3: { sheet: 't3', x: 571, y: 212, w: 195, h: 186, anchorOffsetX: 88, footTrimY: 1 },
  t3_r1_c4: { sheet: 't3', x: 766, y: 210, w: 195, h: 188, anchorOffsetX: 93, footTrimY: 1 },
  t3_r1_c5: { sheet: 't3', x: 961, y: 212, w: 190, h: 186, anchorOffsetX: 94, footTrimY: 1 },
  t3_r1_c6: { sheet: 't3', x: 1151, y: 267, w: 211, h: 131, anchorOffsetX: 112, footTrimY: 1 },
  t3_r1_c7: { sheet: 't3', x: 1362, y: 260, w: 152, h: 138, anchorOffsetX: 74, footTrimY: 1 },
  t3_r2_c0: { sheet: 't3', x: 11, y: 436, w: 147, h: 145, anchorOffsetX: 54, footTrimY: 1 },
  t3_r2_c1: { sheet: 't3', x: 204, y: 438, w: 179, h: 143, anchorOffsetX: 62, footTrimY: 1 },
  t3_r2_c2: { sheet: 't3', x: 394, y: 436, w: 173, h: 145, anchorOffsetX: 56, footTrimY: 1 },
  t3_r2_c3: { sheet: 't3', x: 592, y: 438, w: 146, h: 143, anchorOffsetX: 47, footTrimY: 1 },
  t3_r2_c4: { sheet: 't3', x: 787, y: 436, w: 149, h: 145, anchorOffsetX: 51, footTrimY: 1 },
  t3_r2_c5: { sheet: 't3', x: 968, y: 416, w: 163, h: 165, anchorOffsetX: 61, footTrimY: 1 },
  t3_r2_c6: { sheet: 't3', x: 1159, y: 446, w: 185, h: 135, anchorOffsetX: 95, footTrimY: 1 },
  t3_r2_c7: { sheet: 't3', x: 1354, y: 438, w: 151, h: 143, anchorOffsetX: 68, footTrimY: 1 },
  t3_r3_c0: { sheet: 't3', x: 11, y: 627, w: 159, h: 149, anchorOffsetX: 59, footTrimY: 1 },
  t3_r3_c1: { sheet: 't3', x: 201, y: 627, w: 163, h: 149, anchorOffsetX: 65, footTrimY: 1 },
  t3_r3_c2: { sheet: 't3', x: 394, y: 645, w: 181, h: 131, anchorOffsetX: 63, footTrimY: 1 },
  t3_r3_c3: { sheet: 't3', x: 586, y: 645, w: 159, h: 131, anchorOffsetX: 75, footTrimY: 1 },
  t3_r3_c4: { sheet: 't3', x: 773, y: 625, w: 151, h: 151, anchorOffsetX: 78, footTrimY: 1 },
  t3_r3_c5: { sheet: 't3', x: 965, y: 624, w: 152, h: 152, anchorOffsetX: 80, footTrimY: 1 },
  t3_r3_c6: { sheet: 't3', x: 1158, y: 626, w: 168, h: 150, anchorOffsetX: 77, footTrimY: 1 },
  t3_r3_c7: { sheet: 't3', x: 1354, y: 639, w: 165, h: 137, anchorOffsetX: 64, footTrimY: 1 },
  t3_r4_c0: { sheet: 't3', x: 12, y: 858, w: 170, h: 123, anchorOffsetX: 91, footTrimY: 1 },
  t3_r4_c1: { sheet: 't3', x: 203, y: 893, w: 171, h: 78, anchorOffsetX: 89, footTrimY: 1 },
  t3_r4_c2: { sheet: 't3', x: 397, y: 898, w: 179, h: 72, anchorOffsetX: 94, footTrimY: 1 },
  t3_r4_c3: { sheet: 't3', x: 593, y: 860, w: 173, h: 125, anchorOffsetX: 92, footTrimY: 1 },
  t3_r4_c4: { sheet: 't3', x: 788, y: 844, w: 142, h: 139, anchorOffsetX: 76, footTrimY: 1 },
  t3_r4_c5: { sheet: 't3', x: 964, y: 838, w: 166, h: 147, anchorOffsetX: 67, footTrimY: 1 },
  t3_r4_c6: { sheet: 't3', x: 1150, y: 785, w: 193, h: 204, anchorOffsetX: 84, footTrimY: 1 },
  t3_r4_c7: { sheet: 't3', x: 1369, y: 838, w: 142, h: 151, anchorOffsetX: 53, footTrimY: 1 },

  // Sheet 4: Thor-Like_Warrior_Animation_Sprite_Sheet_7f1a90d9.png (Turnaround, Shoulder March, Combat Walk, Run, Stomp & Crouch)
  t4_r0_c0: { sheet: 't4', x: 21, y: 20, w: 150, h: 170, anchorOffsetX: 74, footTrimY: 1 },
  t4_r0_c1: { sheet: 't4', x: 216, y: 20, w: 156, h: 170, anchorOffsetX: 78, footTrimY: 1 },
  t4_r0_c2: { sheet: 't4', x: 417, y: 20, w: 129, h: 170, anchorOffsetX: 64, footTrimY: 1 },
  t4_r0_c3: { sheet: 't4', x: 597, y: 20, w: 139, h: 170, anchorOffsetX: 71, footTrimY: 1 },
  t4_r0_c4: { sheet: 't4', x: 774, y: 23, w: 178, h: 167, anchorOffsetX: 64, footTrimY: 1 },
  t4_r0_c5: { sheet: 't4', x: 966, y: 24, w: 178, h: 166, anchorOffsetX: 64, footTrimY: 1 },
  t4_r0_c6: { sheet: 't4', x: 1158, y: 24, w: 177, h: 166, anchorOffsetX: 63, footTrimY: 1 },
  t4_r0_c7: { sheet: 't4', x: 1349, y: 24, w: 180, h: 166, anchorOffsetX: 64, footTrimY: 1 },
  t4_r1_c0: { sheet: 't4', x: 5, y: 215, w: 160, h: 164, anchorOffsetX: 72, footTrimY: 1 },
  t4_r1_c1: { sheet: 't4', x: 190, y: 215, w: 168, h: 164, anchorOffsetX: 76, footTrimY: 1 },
  t4_r1_c2: { sheet: 't4', x: 382, y: 215, w: 169, h: 164, anchorOffsetX: 69, footTrimY: 1 },
  t4_r1_c3: { sheet: 't4', x: 574, y: 215, w: 168, h: 164, anchorOffsetX: 72, footTrimY: 1 },
  t4_r1_c4: { sheet: 't4', x: 766, y: 215, w: 168, h: 164, anchorOffsetX: 74, footTrimY: 1 },
  t4_r1_c5: { sheet: 't4', x: 969, y: 215, w: 158, h: 164, anchorOffsetX: 67, footTrimY: 1 },
  t4_r1_c6: { sheet: 't4', x: 1158, y: 215, w: 160, h: 164, anchorOffsetX: 67, footTrimY: 1 },
  t4_r1_c7: { sheet: 't4', x: 1353, y: 214, w: 157, h: 165, anchorOffsetX: 59, footTrimY: 1 },
  t4_r2_c0: { sheet: 't4', x: 12, y: 405, w: 142, h: 160, anchorOffsetX: 54, footTrimY: 1 },
  t4_r2_c1: { sheet: 't4', x: 213, y: 405, w: 133, h: 160, anchorOffsetX: 54, footTrimY: 1 },
  t4_r2_c2: { sheet: 't4', x: 404, y: 405, w: 135, h: 160, anchorOffsetX: 53, footTrimY: 1 },
  t4_r2_c3: { sheet: 't4', x: 597, y: 405, w: 134, h: 160, anchorOffsetX: 55, footTrimY: 1 },
  t4_r2_c4: { sheet: 't4', x: 788, y: 405, w: 135, h: 160, anchorOffsetX: 49, footTrimY: 1 },
  t4_r2_c5: { sheet: 't4', x: 980, y: 405, w: 135, h: 160, anchorOffsetX: 52, footTrimY: 1 },
  t4_r2_c6: { sheet: 't4', x: 1173, y: 405, w: 134, h: 160, anchorOffsetX: 50, footTrimY: 1 },
  t4_r2_c7: { sheet: 't4', x: 1364, y: 405, w: 135, h: 160, anchorOffsetX: 47, footTrimY: 1 },
  t4_r3_c0: { sheet: 't4', x: 7, y: 607, w: 159, h: 144, anchorOffsetX: 83, footTrimY: 1 },
  t4_r3_c1: { sheet: 't4', x: 198, y: 607, w: 160, h: 145, anchorOffsetX: 84, footTrimY: 1 },
  t4_r3_c2: { sheet: 't4', x: 397, y: 607, w: 152, h: 144, anchorOffsetX: 84, footTrimY: 1 },
  t4_r3_c3: { sheet: 't4', x: 590, y: 607, w: 149, h: 144, anchorOffsetX: 76, footTrimY: 1 },
  t4_r3_c4: { sheet: 't4', x: 782, y: 607, w: 149, h: 144, anchorOffsetX: 75, footTrimY: 1 },
  t4_r3_c5: { sheet: 't4', x: 974, y: 607, w: 149, h: 144, anchorOffsetX: 74, footTrimY: 1 },
  t4_r3_c6: { sheet: 't4', x: 1166, y: 607, w: 149, h: 144, anchorOffsetX: 67, footTrimY: 1 },
  t4_r3_c7: { sheet: 't4', x: 1358, y: 606, w: 152, h: 146, anchorOffsetX: 72, footTrimY: 1 },
  t4_r4_c0: { sheet: 't4', x: 8, y: 811, w: 157, h: 171, anchorOffsetX: 80, footTrimY: 1 },
  t4_r4_c1: { sheet: 't4', x: 203, y: 813, w: 180, h: 172, anchorOffsetX: 93, footTrimY: 1 },
  t4_r4_c2: { sheet: 't4', x: 395, y: 798, w: 148, h: 183, anchorOffsetX: 75, footTrimY: -10 },
  t4_r4_c3: { sheet: 't4', x: 587, y: 798, w: 148, h: 183, anchorOffsetX: 46, footTrimY: -14 },
  t4_r4_c4: { sheet: 't4', x: 774, y: 811, w: 153, h: 171, anchorOffsetX: 70, footTrimY: 1 },
  t4_r4_c5: { sheet: 't4', x: 966, y: 837, w: 151, h: 145, anchorOffsetX: 66, footTrimY: 1 },
  t4_r4_c6: { sheet: 't4', x: 1150, y: 843, w: 159, h: 139, anchorOffsetX: 73, footTrimY: 1 },
  t4_r4_c7: { sheet: 't4', x: 1342, y: 854, w: 159, h: 128, anchorOffsetX: 74, footTrimY: 1 },

  // Entry Sheet e1: Thundercloud_Lightning_Strike_Sprite_Sheet_67a79a72.png
  e1_r0_c1: { sheet: 'e1', x: 223, y: 55, w: 122, h: 39, anchorOffsetX: 82, footTrimY: -132 },
  e1_r0_c2: { sheet: 'e1', x: 403, y: 49, w: 147, h: 53, anchorOffsetX: 87, footTrimY: -119 },
  e1_r0_c3: { sheet: 'e1', x: 595, y: 41, w: 154, h: 66, anchorOffsetX: 86, footTrimY: -107 },
  e1_r0_c4: { sheet: 'e1', x: 786, y: 39, w: 155, h: 83, anchorOffsetX: 88, footTrimY: -91 },
  e1_r0_c5: { sheet: 'e1', x: 976, y: 41, w: 157, h: 81, anchorOffsetX: 94, footTrimY: -94 },
  e1_r0_c6: { sheet: 'e1', x: 1170, y: 40, w: 157, h: 90, anchorOffsetX: 82, footTrimY: -86 },
  e1_r0_c7: { sheet: 'e1', x: 1361, y: 40, w: 161, h: 92, anchorOffsetX: 88, footTrimY: -85 },
  e1_r1_c0: { sheet: 'e1', x: 14, y: 273, w: 163, h: 92, anchorOffsetX: 88, footTrimY: -86 },
  e1_r1_c1: { sheet: 'e1', x: 207, y: 273, w: 162, h: 93, anchorOffsetX: 88, footTrimY: -85 },
  e1_r1_c2: { sheet: 'e1', x: 399, y: 272, w: 162, h: 94, anchorOffsetX: 90, footTrimY: -84 },
  e1_r1_c3: { sheet: 'e1', x: 591, y: 270, w: 162, h: 96, anchorOffsetX: 88, footTrimY: -82 },
  e1_r1_c4: { sheet: 'e1', x: 783, y: 272, w: 163, h: 99, anchorOffsetX: 85, footTrimY: -79 },
  e1_r1_c5: { sheet: 'e1', x: 975, y: 272, w: 164, h: 93, anchorOffsetX: 90, footTrimY: -85 },
  e1_r1_c6: { sheet: 'e1', x: 1167, y: 272, w: 165, h: 92, anchorOffsetX: 91, footTrimY: -86 },
  e1_r1_c7: { sheet: 'e1', x: 1359, y: 271, w: 164, h: 94, anchorOffsetX: 83, footTrimY: -84 },
  e1_r2_c0: { sheet: 'e1', x: 14, y: 475, w: 165, h: 166, anchorOffsetX: 85, footTrimY: 1 },
  e1_r2_c1: { sheet: 'e1', x: 206, y: 473, w: 164, h: 170, anchorOffsetX: 85, footTrimY: 1 },
  e1_r2_c2: { sheet: 'e1', x: 399, y: 472, w: 163, h: 172, anchorOffsetX: 83, footTrimY: 1 },
  e1_r2_c3: { sheet: 'e1', x: 590, y: 469, w: 164, h: 175, anchorOffsetX: 81, footTrimY: 1 },
  e1_r2_c4: { sheet: 'e1', x: 782, y: 463, w: 164, h: 181, anchorOffsetX: 85, footTrimY: 1 },
  e1_r2_c5: { sheet: 'e1', x: 975, y: 461, w: 163, h: 183, anchorOffsetX: 81, footTrimY: 1 },
  e1_r2_c6: { sheet: 'e1', x: 1167, y: 456, w: 163, h: 188, anchorOffsetX: 83, footTrimY: 1 },
  e1_r2_c7: { sheet: 'e1', x: 1359, y: 455, w: 163, h: 189, anchorOffsetX: 82, footTrimY: 1 },
  e1_r3_c0: { sheet: 'e1', x: 14, y: 653, w: 163, h: 169, anchorOffsetX: 89, footTrimY: 1 },
  e1_r3_c1: { sheet: 'e1', x: 207, y: 655, w: 162, h: 169, anchorOffsetX: 85, footTrimY: 1 },
  e1_r3_c2: { sheet: 'e1', x: 401, y: 655, w: 160, h: 170, anchorOffsetX: 82, footTrimY: 1 },
  e1_r3_c3: { sheet: 'e1', x: 592, y: 655, w: 161, h: 171, anchorOffsetX: 77, footTrimY: 1 },
  e1_r3_c4: { sheet: 'e1', x: 784, y: 656, w: 161, h: 171, anchorOffsetX: 77, footTrimY: 1 },
  e1_r3_c5: { sheet: 'e1', x: 977, y: 656, w: 160, h: 171, anchorOffsetX: 78, footTrimY: 1 },
  e1_r3_c6: { sheet: 'e1', x: 1169, y: 657, w: 160, h: 170, anchorOffsetX: 79, footTrimY: 1 },
  e1_r3_c7: { sheet: 'e1', x: 1362, y: 659, w: 159, h: 168, anchorOffsetX: 80, footTrimY: 1 },
  e1_r4_c0: { sheet: 'e1', x: 15, y: 836, w: 162, h: 156, anchorOffsetX: 79, footTrimY: 1 },
  e1_r4_c1: { sheet: 'e1', x: 207, y: 840, w: 162, h: 151, anchorOffsetX: 80, footTrimY: 1 },
  e1_r4_c2: { sheet: 'e1', x: 399, y: 845, w: 162, h: 146, anchorOffsetX: 80, footTrimY: 1 },
  e1_r4_c3: { sheet: 'e1', x: 591, y: 842, w: 162, h: 149, anchorOffsetX: 78, footTrimY: 1 },
  e1_r4_c4: { sheet: 'e1', x: 783, y: 855, w: 162, h: 137, anchorOffsetX: 79, footTrimY: 1 },
  e1_r4_c5: { sheet: 'e1', x: 977, y: 844, w: 160, h: 147, anchorOffsetX: 79, footTrimY: 1 },
  e1_r4_c6: { sheet: 'e1', x: 1169, y: 843, w: 159, h: 148, anchorOffsetX: 81, footTrimY: 1 },
  e1_r4_c7: { sheet: 'e1', x: 1361, y: 846, w: 159, h: 145, anchorOffsetX: 81, footTrimY: 1 },

  // Entry Sheet e2: Lightning_Warrior_Transformation_Sprite_Sheet_51f2cadf.png
  e2_r0_c0: { sheet: 'e2', x: 22, y: 48, w: 150, h: 130, anchorOffsetX: 76, footTrimY: 1 },
  e2_r0_c1: { sheet: 'e2', x: 216, y: 48, w: 150, h: 138, anchorOffsetX: 83, footTrimY: 1 },
  e2_r0_c2: { sheet: 'e2', x: 401, y: 47, w: 158, h: 145, anchorOffsetX: 86, footTrimY: 1 },
  e2_r0_c3: { sheet: 'e2', x: 590, y: 42, w: 164, h: 155, anchorOffsetX: 84, footTrimY: 1 },
  e2_r0_c4: { sheet: 'e2', x: 779, y: 37, w: 167, h: 160, anchorOffsetX: 87, footTrimY: 1 },
  e2_r0_c5: { sheet: 'e2', x: 970, y: 29, w: 169, h: 173, anchorOffsetX: 83, footTrimY: 1 },
  e2_r0_c6: { sheet: 'e2', x: 1161, y: 29, w: 168, h: 173, anchorOffsetX: 80, footTrimY: 1 },
  e2_r0_c7: { sheet: 'e2', x: 1351, y: 29, w: 167, h: 174, anchorOffsetX: 82, footTrimY: 1 },
  e2_r1_c0: { sheet: 'e2', x: 12, y: 239, w: 171, h: 170, anchorOffsetX: 86, footTrimY: 1 },
  e2_r1_c1: { sheet: 'e2', x: 202, y: 239, w: 177, h: 170, anchorOffsetX: 85, footTrimY: 1 },
  e2_r1_c2: { sheet: 'e2', x: 391, y: 238, w: 180, h: 171, anchorOffsetX: 89, footTrimY: 1 },
  e2_r1_c3: { sheet: 'e2', x: 578, y: 237, w: 186, h: 170, anchorOffsetX: 91, footTrimY: 1 },
  e2_r1_c4: { sheet: 'e2', x: 768, y: 235, w: 190, h: 172, anchorOffsetX: 92, footTrimY: 1 },
  e2_r1_c5: { sheet: 'e2', x: 958, y: 235, w: 191, h: 172, anchorOffsetX: 95, footTrimY: 1 },
  e2_r1_c6: { sheet: 'e2', x: 1149, y: 232, w: 193, h: 175, anchorOffsetX: 98, footTrimY: 1 },
  e2_r1_c7: { sheet: 'e2', x: 1342, y: 218, w: 194, h: 189, anchorOffsetX: 95, footTrimY: 1 },
  e2_r2_c0: { sheet: 'e2', x: 0, y: 422, w: 188, h: 245, anchorOffsetX: 102, footTrimY: 1 },
  e2_r2_c1: { sheet: 'e2', x: 188, y: 432, w: 188, h: 236, anchorOffsetX: 99, footTrimY: 1 },
  e2_r2_c2: { sheet: 'e2', x: 376, y: 432, w: 197, h: 237, anchorOffsetX: 101, footTrimY: 1 },
  e2_r2_c3: { sheet: 'e2', x: 573, y: 429, w: 195, h: 240, anchorOffsetX: 98, footTrimY: 1 },
  e2_r2_c4: { sheet: 'e2', x: 768, y: 430, w: 192, h: 238, anchorOffsetX: 93, footTrimY: 1 },
  e2_r2_c5: { sheet: 'e2', x: 960, y: 428, w: 192, h: 240, anchorOffsetX: 96, footTrimY: 1 },
  e2_r2_c6: { sheet: 'e2', x: 1152, y: 428, w: 190, h: 239, anchorOffsetX: 95, footTrimY: 1 },
  e2_r2_c7: { sheet: 'e2', x: 1345, y: 430, w: 186, h: 236, anchorOffsetX: 92, footTrimY: 1 },
  e2_r3_c0: { sheet: 'e2', x: 3, y: 728, w: 180, h: 199, anchorOffsetX: 84, footTrimY: 1 },
  e2_r3_c1: { sheet: 'e2', x: 200, y: 728, w: 170, h: 199, anchorOffsetX: 78, footTrimY: 1 },
  e2_r3_c2: { sheet: 'e2', x: 391, y: 751, w: 167, h: 176, anchorOffsetX: 78, footTrimY: 1 },
  e2_r3_c3: { sheet: 'e2', x: 583, y: 755, w: 165, h: 172, anchorOffsetX: 75, footTrimY: 1 },
  e2_r3_c4: { sheet: 'e2', x: 774, y: 759, w: 166, h: 170, anchorOffsetX: 75, footTrimY: 1 },
  e2_r3_c5: { sheet: 'e2', x: 966, y: 748, w: 166, h: 182, anchorOffsetX: 75, footTrimY: 1 },
  e2_r3_c6: { sheet: 'e2', x: 1160, y: 748, w: 161, h: 183, anchorOffsetX: 73, footTrimY: 1 },
  e2_r3_c7: { sheet: 'e2', x: 1352, y: 747, w: 160, h: 188, anchorOffsetX: 72, footTrimY: 1 },

  // Entry Sheet e3: Viking_Hero_Rising_Sprite_Sheet_67985a2f.png
  e3_r0_c0: { sheet: 'e3', x: 11, y: 84, w: 164, h: 123, anchorOffsetX: 80, footTrimY: 1 },
  e3_r0_c1: { sheet: 'e3', x: 205, y: 75, w: 163, h: 132, anchorOffsetX: 80, footTrimY: 1 },
  e3_r0_c2: { sheet: 'e3', x: 401, y: 109, w: 159, h: 98, anchorOffsetX: 78, footTrimY: 1 },
  e3_r0_c3: { sheet: 'e3', x: 596, y: 76, w: 155, h: 131, anchorOffsetX: 75, footTrimY: 1 },
  e3_r0_c4: { sheet: 'e3', x: 789, y: 97, w: 153, h: 111, anchorOffsetX: 74, footTrimY: 1 },
  e3_r0_c5: { sheet: 'e3', x: 977, y: 94, w: 150, h: 113, anchorOffsetX: 74, footTrimY: 1 },
  e3_r0_c6: { sheet: 'e3', x: 1166, y: 94, w: 151, h: 112, anchorOffsetX: 74, footTrimY: 1 },
  e3_r0_c7: { sheet: 'e3', x: 1357, y: 92, w: 153, h: 114, anchorOffsetX: 74, footTrimY: 1 },
  e3_r1_c0: { sheet: 'e3', x: 10, y: 309, w: 169, h: 128, anchorOffsetX: 77, footTrimY: 1 },
  e3_r1_c1: { sheet: 'e3', x: 204, y: 307, w: 161, h: 130, anchorOffsetX: 76, footTrimY: 1 },
  e3_r1_c2: { sheet: 'e3', x: 396, y: 305, w: 161, h: 132, anchorOffsetX: 77, footTrimY: 1 },
  e3_r1_c3: { sheet: 'e3', x: 587, y: 301, w: 163, h: 136, anchorOffsetX: 79, footTrimY: 1 },
  e3_r1_c4: { sheet: 'e3', x: 778, y: 295, w: 163, h: 142, anchorOffsetX: 80, footTrimY: 1 },
  e3_r1_c5: { sheet: 'e3', x: 968, y: 288, w: 163, h: 149, anchorOffsetX: 77, footTrimY: 1 },
  e3_r1_c6: { sheet: 'e3', x: 1159, y: 284, w: 163, h: 153, anchorOffsetX: 77, footTrimY: 1 },
  e3_r1_c7: { sheet: 'e3', x: 1349, y: 280, w: 167, h: 157, anchorOffsetX: 79, footTrimY: 1 },
  e3_r2_c0: { sheet: 'e3', x: 8, y: 519, w: 166, h: 149, anchorOffsetX: 79, footTrimY: 1 },
  e3_r2_c1: { sheet: 'e3', x: 201, y: 514, w: 163, h: 154, anchorOffsetX: 74, footTrimY: 1 },
  e3_r2_c2: { sheet: 'e3', x: 391, y: 514, w: 164, h: 154, anchorOffsetX: 74, footTrimY: 1 },
  e3_r2_c3: { sheet: 'e3', x: 585, y: 512, w: 162, h: 157, anchorOffsetX: 72, footTrimY: 1 },
  e3_r2_c4: { sheet: 'e3', x: 775, y: 508, w: 162, h: 161, anchorOffsetX: 74, footTrimY: 1 },
  e3_r2_c5: { sheet: 'e3', x: 968, y: 505, w: 161, h: 164, anchorOffsetX: 73, footTrimY: 1 },
  e3_r2_c6: { sheet: 'e3', x: 1160, y: 504, w: 160, h: 165, anchorOffsetX: 73, footTrimY: 1 },
  e3_r2_c7: { sheet: 'e3', x: 1351, y: 504, w: 162, h: 165, anchorOffsetX: 75, footTrimY: 1 },
  e3_r3_c0: { sheet: 'e3', x: 9, y: 746, w: 168, h: 161, anchorOffsetX: 77, footTrimY: 1 },
  e3_r3_c1: { sheet: 'e3', x: 204, y: 744, w: 165, h: 163, anchorOffsetX: 76, footTrimY: 1 },
  e3_r3_c2: { sheet: 'e3', x: 399, y: 743, w: 163, h: 164, anchorOffsetX: 74, footTrimY: 1 },
  e3_r3_c3: { sheet: 'e3', x: 592, y: 741, w: 162, h: 167, anchorOffsetX: 72, footTrimY: 1 },
  e3_r3_c4: { sheet: 'e3', x: 783, y: 739, w: 161, h: 169, anchorOffsetX: 73, footTrimY: 1 },
  e3_r3_c5: { sheet: 'e3', x: 975, y: 739, w: 160, h: 169, anchorOffsetX: 72, footTrimY: 1 },
  e3_r3_c6: { sheet: 'e3', x: 1166, y: 739, w: 161, h: 169, anchorOffsetX: 73, footTrimY: 1 },
  e3_r3_c7: { sheet: 'e3', x: 1360, y: 739, w: 159, h: 169, anchorOffsetX: 72, footTrimY: 1 },

  // Entry Sheet e4: Viking_Warrior_Lightning_Axe_Sprite_Sheet_6bb77a15.png
  e4_r0_c0: { sheet: 'e4', x: 22, y: 72, w: 152, h: 152, anchorOffsetX: 72, footTrimY: 1 },
  e4_r0_c1: { sheet: 'e4', x: 210, y: 72, w: 160, h: 152, anchorOffsetX: 74, footTrimY: 1 },
  e4_r0_c2: { sheet: 'e4', x: 402, y: 71, w: 162, h: 153, anchorOffsetX: 75, footTrimY: 1 },
  e4_r0_c3: { sheet: 'e4', x: 596, y: 24, w: 132, h: 200, anchorOffsetX: 66, footTrimY: 1 },
  e4_r0_c4: { sheet: 'e4', x: 788, y: 22, w: 130, h: 202, anchorOffsetX: 63, footTrimY: 1 },
  e4_r0_c5: { sheet: 'e4', x: 924, y: 8, w: 200, h: 216, anchorOffsetX: 118, footTrimY: 1 },
  e4_r0_c6: { sheet: 'e4', x: 1168, y: 8, w: 143, h: 216, anchorOffsetX: 65, footTrimY: 1 },
  e4_r0_c7: { sheet: 'e4', x: 1360, y: 6, w: 131, h: 218, anchorOffsetX: 64, footTrimY: 1 },
  e4_r1_c0: { sheet: 'e4', x: 16, y: 263, w: 142, h: 209, anchorOffsetX: 69, footTrimY: 1 },
  e4_r1_c1: { sheet: 'e4', x: 209, y: 260, w: 140, h: 212, anchorOffsetX: 66, footTrimY: 1 },
  e4_r1_c2: { sheet: 'e4', x: 400, y: 259, w: 143, h: 213, anchorOffsetX: 64, footTrimY: 1 },
  e4_r1_c3: { sheet: 'e4', x: 592, y: 259, w: 145, h: 213, anchorOffsetX: 67, footTrimY: 1 },
  e4_r1_c4: { sheet: 'e4', x: 784, y: 259, w: 152, h: 213, anchorOffsetX: 66, footTrimY: 1 },
  e4_r1_c5: { sheet: 'e4', x: 976, y: 259, w: 153, h: 213, anchorOffsetX: 67, footTrimY: 1 },
  e4_r1_c6: { sheet: 'e4', x: 1168, y: 259, w: 154, h: 213, anchorOffsetX: 67, footTrimY: 1 },
  e4_r1_c7: { sheet: 'e4', x: 1359, y: 259, w: 154, h: 213, anchorOffsetX: 67, footTrimY: 1 },
  e4_r2_c0: { sheet: 'e4', x: 17, y: 500, w: 153, h: 213, anchorOffsetX: 66, footTrimY: 1 },
  e4_r2_c1: { sheet: 'e4', x: 209, y: 500, w: 153, h: 213, anchorOffsetX: 66, footTrimY: 1 },
  e4_r2_c2: { sheet: 'e4', x: 400, y: 497, w: 156, h: 216, anchorOffsetX: 67, footTrimY: 1 },
  e4_r2_c3: { sheet: 'e4', x: 591, y: 499, w: 156, h: 214, anchorOffsetX: 66, footTrimY: 1 },
  e4_r2_c4: { sheet: 'e4', x: 783, y: 500, w: 157, h: 213, anchorOffsetX: 67, footTrimY: 1 },
  e4_r2_c5: { sheet: 'e4', x: 974, y: 500, w: 162, h: 213, anchorOffsetX: 67, footTrimY: 1 },
  e4_r2_c6: { sheet: 'e4', x: 1166, y: 501, w: 163, h: 212, anchorOffsetX: 64, footTrimY: 1 },
  e4_r2_c7: { sheet: 'e4', x: 1358, y: 499, w: 161, h: 214, anchorOffsetX: 64, footTrimY: 1 },
  e4_r3_c0: { sheet: 'e4', x: 13, y: 756, w: 178, h: 190, anchorOffsetX: 79, footTrimY: 1 },
  e4_r3_c1: { sheet: 'e4', x: 207, y: 759, w: 180, h: 188, anchorOffsetX: 78, footTrimY: 1 },
  e4_r3_c2: { sheet: 'e4', x: 395, y: 761, w: 185, h: 186, anchorOffsetX: 80, footTrimY: 1 },
  e4_r3_c3: { sheet: 'e4', x: 586, y: 765, w: 186, h: 182, anchorOffsetX: 80, footTrimY: 1 },
  e4_r3_c4: { sheet: 'e4', x: 778, y: 772, w: 186, h: 176, anchorOffsetX: 75, footTrimY: 1 },
  e4_r3_c5: { sheet: 'e4', x: 970, y: 772, w: 185, h: 176, anchorOffsetX: 75, footTrimY: 1 },
  e4_r3_c6: { sheet: 'e4', x: 1161, y: 771, w: 184, h: 177, anchorOffsetX: 74, footTrimY: 1 },
  e4_r3_c7: { sheet: 'e4', x: 1352, y: 773, w: 184, h: 175, anchorOffsetX: 73, footTrimY: 1 },

  // Entry Sheet e5: Thunder_Warrior_Lightning_Attack_Sprite_Sheet_4b2ca94a.png
  e5_r0_c0: { sheet: 'e5', x: 4, y: 113, w: 185, h: 163, anchorOffsetX: 87, footTrimY: 1 },
  e5_r0_c1: { sheet: 'e5', x: 200, y: 98, w: 183, h: 180, anchorOffsetX: 77, footTrimY: 1 },
  e5_r0_c2: { sheet: 'e5', x: 392, y: 82, w: 183, h: 197, anchorOffsetX: 79, footTrimY: 1 },
  e5_r0_c3: { sheet: 'e5', x: 583, y: 76, w: 182, h: 204, anchorOffsetX: 75, footTrimY: 1 },
  e5_r0_c4: { sheet: 'e5', x: 775, y: 75, w: 181, h: 212, anchorOffsetX: 75, footTrimY: 1 },
  e5_r0_c5: { sheet: 'e5', x: 967, y: 67, w: 180, h: 212, anchorOffsetX: 80, footTrimY: 1 },
  e5_r0_c6: { sheet: 'e5', x: 1159, y: 66, w: 176, h: 213, anchorOffsetX: 79, footTrimY: 1 },
  e5_r0_c7: { sheet: 'e5', x: 1349, y: 64, w: 177, h: 214, anchorOffsetX: 80, footTrimY: 1 },
  e5_r1_c0: { sheet: 'e5', x: 8, y: 434, w: 177, h: 155, anchorOffsetX: 80, footTrimY: 1 },
  e5_r1_c1: { sheet: 'e5', x: 200, y: 409, w: 156, h: 181, anchorOffsetX: 74, footTrimY: 1 },
  e5_r1_c2: { sheet: 'e5', x: 393, y: 387, w: 153, h: 203, anchorOffsetX: 73, footTrimY: 1 },
  e5_r1_c3: { sheet: 'e5', x: 586, y: 384, w: 153, h: 206, anchorOffsetX: 73, footTrimY: 1 },
  e5_r1_c4: { sheet: 'e5', x: 778, y: 382, w: 153, h: 208, anchorOffsetX: 71, footTrimY: 1 },
  e5_r1_c5: { sheet: 'e5', x: 969, y: 385, w: 154, h: 205, anchorOffsetX: 71, footTrimY: 1 },
  e5_r1_c6: { sheet: 'e5', x: 1156, y: 417, w: 170, h: 173, anchorOffsetX: 74, footTrimY: 1 },
  e5_r1_c7: { sheet: 'e5', x: 1346, y: 432, w: 173, h: 158, anchorOffsetX: 75, footTrimY: 1 },
  e5_r2_c0: { sheet: 'e5', x: 8, y: 722, w: 179, h: 150, anchorOffsetX: 78, footTrimY: 1 },
  e5_r2_c1: { sheet: 'e5', x: 200, y: 724, w: 178, h: 148, anchorOffsetX: 78, footTrimY: 1 },
  e5_r2_c2: { sheet: 'e5', x: 391, y: 724, w: 175, h: 148, anchorOffsetX: 79, footTrimY: 1 },
  e5_r2_c3: { sheet: 'e5', x: 583, y: 724, w: 175, h: 149, anchorOffsetX: 78, footTrimY: 1 },
  e5_r2_c4: { sheet: 'e5', x: 775, y: 724, w: 175, h: 148, anchorOffsetX: 78, footTrimY: 1 },
  e5_r2_c5: { sheet: 'e5', x: 966, y: 724, w: 173, h: 148, anchorOffsetX: 78, footTrimY: 1 },
} as const satisfies Record<string, ThorSpriteSpec>;

export const THOR_SPRITE_RECTS: Record<ThorSpriteKey, ThorSpriteSpec> = {
  ...RAW_CELLS,
  front: RAW_CELLS.t4_r0_c0,
  back: RAW_CELLS.t4_r0_c1,
  side: RAW_CELLS.t4_r0_c2,
  lightningRoar: RAW_CELLS.t3_r4_c6,
};

const AXE_THROW_VFX_SPEC: ThorSpriteSpec = RAW_CELLS.t3_r0_c4;

/** Scale so Thor (~170px sprite height * 1.07 visual scale) stands ~135 arena units tall alongside Doom (137) */
export const THOR_SPRITE_WORLD_SCALE = 0.75;

/** Full 150-frame multi-sheet Bifrost stormcloud -> bolt -> reveal -> rise -> axe tempest choreography */
export const THOR_ENTRY_FRAME_COUNT = 150;

/** Every movement & combat animation has 16–30 smooth baked frames, with 150 frames for the 5-sheet Bifrost entry */
export const THOR_ANIMATION_FRAME_COUNTS: Record<ThorAnimationKey, number> = {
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
  attackHeavy: 24,
  axeThrow: 22,
  bifrostLightning: 24,
  godblastTempest: 26,
  teleport: THOR_ENTRY_FRAME_COUNT,
  victory: 22,
};

const PRIORITY_BAKE_ORDER: ThorAnimationKey[] = [
  'teleport',
  'idle',
  'walk',
  'run',
  'attackLight',
  'attackHeavy',
  'axeThrow',
  'bifrostLightning',
  'godblastTempest',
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

const IDLE_SEQUENCE: ThorSpriteKey[] = [
  't4_r0_c4',
  't4_r0_c5',
  't4_r0_c6',
  't4_r0_c7',
  't2_r3_c4',
  't2_r3_c5',
  't2_r3_c6',
  't2_r3_c7',
];

const WALK_SEQUENCE: ThorSpriteKey[] = [
  't4_r2_c0',
  't4_r2_c1',
  't4_r2_c2',
  't4_r2_c3',
  't4_r2_c4',
  't4_r2_c5',
  't4_r2_c6',
  't4_r2_c7',
];

const RUN_SEQUENCE: ThorSpriteKey[] = [
  't4_r3_c0',
  't4_r3_c1',
  't4_r3_c2',
  't4_r3_c3',
  't4_r3_c4',
  't4_r3_c5',
  't4_r3_c6',
  't4_r3_c7',
];

const DASH_SEQUENCE: ThorSpriteKey[] = [
  't1_r1_c0',
  't1_r1_c1',
  't1_r1_c2',
  't1_r1_c3',
  't1_r1_c4',
  't1_r1_c5',
  't1_r1_c6',
  't1_r1_c7',
];

const JUMP_SEQUENCE: ThorSpriteKey[] = [
  't1_r0_c1',
  't1_r0_c2',
  't1_r0_c3',
  't1_r0_c4',
  't1_r0_c5',
];

const FALL_SEQUENCE: ThorSpriteKey[] = [
  't1_r0_c5',
  't1_r2_c3',
  't1_r2_c4',
  't1_r2_c5',
];

const LAND_SEQUENCE: ThorSpriteKey[] = [
  't1_r0_c6',
  't1_r0_c7',
  't2_r0_c0',
  't4_r4_c5',
];

const CROUCH_SEQUENCE: ThorSpriteKey[] = [
  't4_r4_c4',
  't4_r4_c5',
  't4_r4_c6',
  't4_r4_c7',
];

const BLOCK_SEQUENCE: ThorSpriteKey[] = [
  't3_r3_c0',
  't3_r3_c1',
  't3_r3_c2',
  't3_r3_c3',
];

const HURT_SEQUENCE: ThorSpriteKey[] = [
  't3_r3_c4',
  't3_r3_c5',
  't3_r3_c6',
  't3_r3_c7',
];

const DEFEATED_SEQUENCE: ThorSpriteKey[] = [
  't3_r4_c0',
  't3_r4_c1',
  't3_r4_c2',
];

const MJOLNIR_STRIKE_SEQUENCE: ThorSpriteKey[] = [
  't1_r3_c0',
  't1_r3_c1',
  't1_r3_c2',
  't1_r3_c4',
  't1_r3_c5',
  't1_r3_c6',
  't1_r3_c7',
];

const THUNDERBREAKER_SEQUENCE: ThorSpriteKey[] = [
  't2_r2_c0',
  't2_r2_c1',
  't2_r2_c2',
  't2_r2_c3',
  't2_r2_c4',
  't2_r2_c5',
  't2_r2_c6',
  't2_r2_c7',
];

const AXE_THROW_SEQUENCE: ThorSpriteKey[] = [
  't3_r0_c0',
  't3_r0_c1',
  't3_r0_c2',
  't3_r0_c3',
  't3_r0_c6',
  't3_r0_c7',
];

const BIFROST_LIGHTNING_SEQUENCE: ThorSpriteKey[] = [
  't2_r1_c2',
  't2_r1_c4',
  't2_r1_c6',
  't3_r1_c2',
  't3_r1_c3',
  't3_r1_c4',
  't3_r1_c5',
  't3_r1_c6',
  't3_r1_c7',
];

const GODBLAST_TEMPEST_SEQUENCE: ThorSpriteKey[] = [
  't2_r1_c3',
  't2_r1_c7',
  't3_r1_c3',
  't3_r1_c4',
  't2_r2_c4',
  't2_r2_c5',
  't3_r1_c6',
  't3_r4_c6',
];

const BIFROST_ARRIVAL_SEQUENCE: ThorSpriteKey[] = [
  // e1: Stormcloud forms in sky, crackles with lightning, and strikes the Bifrost ground ring
  'e1_r0_c1', 'e1_r0_c2', 'e1_r0_c3', 'e1_r0_c4', 'e1_r0_c5', 'e1_r0_c6', 'e1_r0_c7',
  'e1_r1_c0', 'e1_r1_c1', 'e1_r1_c2', 'e1_r1_c3', 'e1_r1_c4', 'e1_r1_c5', 'e1_r1_c6', 'e1_r1_c7',
  'e1_r2_c0', 'e1_r2_c1', 'e1_r2_c2', 'e1_r2_c3', 'e1_r2_c4', 'e1_r2_c5', 'e1_r2_c6', 'e1_r2_c7',
  // e2: Impact spikes expand -> glowing Thor silhouette materializes -> crouched full-color landing
  'e2_r1_c4', 'e2_r1_c5', 'e2_r1_c6', 'e2_r1_c7',
  'e2_r2_c0', 'e2_r2_c1', 'e2_r2_c2', 'e2_r2_c3', 'e2_r2_c4', 'e2_r2_c5', 'e2_r2_c6', 'e2_r2_c7',
  'e2_r3_c0', 'e2_r3_c1', 'e2_r3_c2', 'e2_r3_c3', 'e2_r3_c4', 'e2_r3_c5', 'e2_r3_c6', 'e2_r3_c7',
  // e3: Thor settles in crouch and rises smoothly to tall battle posture
  'e3_r0_c0', 'e3_r0_c1', 'e3_r0_c2', 'e3_r0_c3', 'e3_r0_c4', 'e3_r0_c5', 'e3_r0_c6', 'e3_r0_c7',
  'e3_r1_c0', 'e3_r1_c1', 'e3_r1_c2', 'e3_r1_c3', 'e3_r1_c4', 'e3_r1_c5', 'e3_r1_c6', 'e3_r1_c7',
  'e3_r2_c0', 'e3_r2_c1', 'e3_r2_c2', 'e3_r2_c3', 'e3_r2_c4', 'e3_r2_c5', 'e3_r2_c6', 'e3_r2_c7',
  'e3_r3_c0', 'e3_r3_c1', 'e3_r3_c2', 'e3_r3_c3', 'e3_r3_c4', 'e3_r3_c5', 'e3_r3_c6', 'e3_r3_c7',
  // e4: Thor raises Stormbreaker skyward, summons overhead stormcloud, and sweeps lightning arc
  'e4_r0_c0', 'e4_r0_c1', 'e4_r0_c2', 'e4_r0_c3', 'e4_r0_c4', 'e4_r0_c5', 'e4_r0_c6', 'e4_r0_c7',
  'e4_r1_c0', 'e4_r1_c1', 'e4_r1_c2', 'e4_r1_c3', 'e4_r1_c4', 'e4_r1_c5', 'e4_r1_c6', 'e4_r1_c7',
  'e4_r2_c0', 'e4_r2_c1', 'e4_r2_c2', 'e4_r2_c3', 'e4_r2_c4', 'e4_r2_c5', 'e4_r2_c6', 'e4_r2_c7',
  'e4_r3_c0', 'e4_r3_c1', 'e4_r3_c2', 'e4_r3_c3', 'e4_r3_c4', 'e4_r3_c5', 'e4_r3_c6', 'e4_r3_c7',
  // e5: Massive electric slash wave -> overhead axe flourish -> electrified combat ready stance
  'e5_r0_c0', 'e5_r0_c1', 'e5_r0_c2', 'e5_r0_c3', 'e5_r0_c4', 'e5_r0_c5', 'e5_r0_c6', 'e5_r0_c7',
  'e5_r1_c0', 'e5_r1_c1', 'e5_r1_c2', 'e5_r1_c3', 'e5_r1_c4', 'e5_r1_c5', 'e5_r1_c6', 'e5_r1_c7',
  'e5_r2_c0', 'e5_r2_c1', 'e5_r2_c2', 'e5_r2_c3', 'e5_r2_c4', 'e5_r2_c5',
];

function easeInOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
}

export function selectThorAnimationKey(
  body: Pick<ActiveFighterBody, 'animState' | 'attackPhase' | 'currentAbility' | 'vy' | 'vx'>,
  _state?: Pick<FighterBattleState, 'buffs'> | null
): ThorAnimationKey {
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
    case 'specialAttack': {
      const slot = body.currentAbility?.slot;
      if (slot === 'special1') return 'axeThrow';
      if (slot === 'special2') return 'bifrostLightning';
      return 'axeThrow';
    }
    case 'ultimate':
      return 'godblastTempest';
    case 'idle':
    default:
      return 'idle';
  }
}

export function selectThorAnimationSpec(
  body: Pick<
    ActiveFighterBody,
    'animState' | 'animTimerMs' | 'walkDistance' | 'attackPhase' | 'attackTimerMs' | 'currentAbility' | 'vy' | 'vx'
  >,
  state?: Pick<FighterBattleState, 'buffs'> | null
): { key: ThorAnimationKey; frameIndex: number; frameCount: number } {
  const key = selectThorAnimationKey(body, state);
  const frameCount = THOR_ANIMATION_FRAME_COUNTS[key];

  if (key === 'walk' || key === 'run') {
    const cycleDist = key === 'run' ? 210 : 165;
    const dist = Math.abs(body.walkDistance);
    const phase = dist > 0 ? (dist % cycleDist) / cycleDist : (body.animTimerMs % 620) / 620;
    return {
      key,
      frameIndex: Math.floor(phase * frameCount) % frameCount,
      frameCount,
    };
  }

  if (key === 'idle' || key === 'fall' || key === 'block') {
    const cycleMs = key === 'fall' ? 500 : key === 'block' ? 640 : 1150;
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
      key === 'axeThrow' ||
      key === 'bifrostLightning' ||
      key === 'godblastTempest')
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
    if (body.animTimerMs < 500) {
      const p = body.animTimerMs / 500;
      return { key, frameIndex: Math.min(8, Math.floor(p * 9)), frameCount };
    }
    const loopPhase = ((body.animTimerMs - 500) % 950) / 950;
    return {
      key,
      frameIndex: 9 + (Math.floor(loopPhase * settledLoopFrames) % settledLoopFrames),
      frameCount,
    };
  }

  const oneshotMs =
    key === 'dash'
      ? 240
      : key === 'jump'
      ? 340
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

export interface ThorBakedAnimation {
  frames: HTMLCanvasElement[];
  canvasWidth: number;
  canvasHeight: number;
  anchorX: number;
  footY: number;
}

export interface ThorBakedVfx {
  canvas: HTMLCanvasElement;
  spec: ThorSpriteSpec;
}

class ThorSpriteSheetCache {
  private loading = false;
  private spritesReady = false;
  private ready = false;
  private bakeQueue: ThorAnimationKey[] = [];
  private bakeScheduled = false;
  private loadingSheets = new Set<ThorSheetId>();
  private images = new Map<ThorSheetId, HTMLImageElement>();
  private rawSprites = new Map<ThorSpriteKey, HTMLCanvasElement>();
  private animations = new Map<ThorAnimationKey, ThorBakedAnimation>();
  private vfxSprites = new Map<string, ThorBakedVfx>();

  private loadSheet(sheetId: ThorSheetId, onReady?: () => void): void {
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
        this.images.size === Object.keys(THOR_SHEET_URLS).length
      ) {
        this.prepareAllSprites();
      }
    };
    img.onerror = () => {
      this.loadingSheets.delete(sheetId);
      this.loading = false;
    };
    img.src = THOR_SHEET_URLS[sheetId];
  }

  public ensurePortraitLoaded(): void {
    if (this.rawSprites.has('front') || typeof Image === 'undefined' || typeof document === 'undefined') {
      return;
    }
    const portraitSheet = THOR_SPRITE_RECTS.front.sheet;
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

    const sheetIds = Object.keys(THOR_SHEET_URLS) as ThorSheetId[];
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

  private ensureRawSprite(key: ThorSpriteKey): HTMLCanvasElement | null {
    const existing = this.rawSprites.get(key);
    if (existing) return existing;
    const spec = THOR_SPRITE_RECTS[key];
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

  public getRawSprite(key: ThorSpriteKey): HTMLCanvasElement | null {
    this.ensureLoaded();
    return this.ensureRawSprite(key);
  }

  public getVfxSprite(key: 'axeThrowVfx'): ThorBakedVfx | null {
    this.ensureLoaded();
    return this.vfxSprites.get(key) ?? null;
  }

  public getAnimationFrame(
    key: ThorAnimationKey,
    frameIndex: number
  ): { canvas: HTMLCanvasElement; anchorX: number; footY: number } | null {
    this.ensureLoaded();
    if (!this.spritesReady) return null;

    let anim = this.animations.get(key);
    if (!anim) {
      this.bakeAnimationSet(key, THOR_ANIMATION_FRAME_COUNTS[key]);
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

    const axeImg = this.images.get(AXE_THROW_VFX_SPEC.sheet);
    if (axeImg) {
      const axeCanvas = this.sliceAndKeyGreenscreenSprite(axeImg, AXE_THROW_VFX_SPEC);
      if (axeCanvas) {
        this.vfxSprites.set('axeThrowVfx', {
          canvas: axeCanvas,
          spec: AXE_THROW_VFX_SPEC,
        });
      }
    }

    this.spritesReady = true;
    this.bakeAnimationSet('teleport', THOR_ANIMATION_FRAME_COUNTS.teleport);
    this.bakeAnimationSet('idle', THOR_ANIMATION_FRAME_COUNTS.idle);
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
        this.bakeAnimationSet(nextKey, THOR_ANIMATION_FRAME_COUNTS[nextKey]);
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
   * preserving Thor's blonde hair, red cape, silver armor, and bright cyan Bifrost lightning.
   */
  private sliceAndKeyGreenscreenSprite(
    img: HTMLImageElement,
    spec: ThorSpriteSpec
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

    // Clear enclosed greenscreen pockets between lightning arcs, legs, axe haft, and stormclouds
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

      if (g > r + 14 && g > b + 28) {
        const isCyanEnergy = b >= 115 && r <= 120;
        const expectedG = isCyanEnergy
          ? Math.round(b * 0.92 + r * 0.08)
          : Math.max(r, b);
        const bgFrac = Math.min(1, Math.max(0, (g - expectedG) / (isCyanEnergy ? 225 : 242)));
        const nextAlpha = Math.round((1 - bgFrac) * 255);
        if (nextAlpha <= 18) {
          data[p + 3] = 0;
        } else {
          const alphaF = nextAlpha / 255;
          data[p] = Math.min(255, Math.max(0, Math.round((r - bgFrac * 4) / alphaF)));
          data[p + 1] = Math.min(
            255,
            isCyanEnergy ? Math.round((expectedG * 0.96) / alphaF) : expectedG
          );
          data[p + 2] = Math.min(
            255,
            Math.max(0, Math.round((isCyanEnergy ? b : b - bgFrac * 8) / alphaF))
          );
          data[p + 3] = nextAlpha;
        }
      }
    }

    ctx.putImageData(imageData, 0, 0);
    return canvas;
  }

  private bakeAnimationSet(key: ThorAnimationKey, count: number): void {
    if (this.animations.has(key)) return;
    const isTeleport = key === 'teleport';
    const canvasWidth = isTeleport ? 320 : 300;
    const canvasHeight = isTeleport ? 290 : 270;
    const anchorX = isTeleport ? 160 : 150;
    const footY = isTeleport ? 268 : 250;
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
    spriteKey: ThorSpriteKey,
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
    const spec = THOR_SPRITE_RECTS[spriteKey];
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
      ctx.translate(0, -72);
      ctx.rotate(leanRad);
      ctx.translate(0, 72);
    }
    ctx.scale(sx, sy);
    ctx.drawImage(src, -srcAnchor, -srcFoot);
    ctx.restore();
  }

  private drawSequenceBlend(
    ctx: CanvasRenderingContext2D,
    sequence: ThorSpriteKey[],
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
    key: ThorAnimationKey,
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
          MJOLNIR_STRIKE_SEQUENCE,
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
          THUNDERBREAKER_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 12,
          fy
        );
        break;
      }

      case 'axeThrow': {
        this.drawSequenceBlend(
          ctx,
          AXE_THROW_SEQUENCE,
          norm,
          false,
          ax + Math.sin(norm * Math.PI) * 6,
          fy
        );
        break;
      }

      case 'bifrostLightning': {
        this.drawSequenceBlend(ctx, BIFROST_LIGHTNING_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'godblastTempest': {
        this.drawSequenceBlend(ctx, GODBLAST_TEMPEST_SEQUENCE, norm, false, ax, fy);
        break;
      }

      case 'teleport': {
        const len = BIFROST_ARRIVAL_SEQUENCE.length;
        const seqIdx = Math.min(len - 1, Math.round(norm * (len - 1)));
        this.drawRawPose(ctx, BIFROST_ARRIVAL_SEQUENCE[seqIdx], ax, fy);
        break;
      }

      case 'victory': {
        if (idx < 9) {
          const p = easeOutCubic((idx + 1) / 9);
          this.drawRawPose(ctx, 't3_r4_c4', ax, fy, { alpha: 1 - p });
          this.drawRawPose(ctx, 't3_r4_c6', ax, fy, { alpha: p });
        } else {
          const loopP = ((idx - 9) / (count - 9)) * Math.PI * 2;
          const pulse = Math.sin(loopP);
          this.drawRawPose(ctx, 't3_r4_c6', ax, fy, {
            bobY: pulse * 1.6,
            scaleY: 1 + pulse * 0.012,
          });
        }
        break;
      }
    }
  }
}

export const thorSpriteSheet = new ThorSpriteSheetCache();
