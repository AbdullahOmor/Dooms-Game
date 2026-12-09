import test from 'node:test';
import assert from 'node:assert/strict';

import {
  createTeamBattleState,
  cycleLivingFighter,
  getActiveFighterState,
  hasLivingFighters,
  markFighterDefeated,
  switchToFighter,
} from './TeamManager';
import {
  ARENA_LEFT,
  ARENA_RIGHT,
  createActiveFighterBody,
  GROUND_Y,
  resolveArrivalVoiceTiming,
  stepFighterPhysics,
} from './PhysicsSystem';
import {
  getAbilityBySlot,
  startAbility,
  stepFighterAttackState,
} from './CombatSystem';
import { EnemyAI } from './EnemyAI';
import { InputSnapshot } from './types';
import {
  awardXpToCharacter,
  createInitialProgression,
} from '../progression/ExperienceSystem';
import {
  canPurchaseUpgrade,
  purchaseUpgrade,
} from '../progression/UpgradeSystem';
import {
  applyMissionVictoryToSave,
  createDefaultSaveData,
  isMissionUnlocked,
  validateAndMigrateSave,
} from '../persistence/SaveManager';

function blankInput(): InputSnapshot {
  return {
    moveLeft: false,
    moveRight: false,
    jumpHeld: false,
    jumpJustPressed: false,
    crouchHeld: false,
    blockHeld: false,
    lightJustPressed: false,
    heavyJustPressed: false,
    special1JustPressed: false,
    special2JustPressed: false,
    special3JustPressed: false,
    ultimateJustPressed: false,
    prevTeammateJustPressed: false,
    nextTeammateJustPressed: false,
  };
}

test('Physics: movement, jumping once when grounded, and arena boundary clamping', () => {
  const team = createTeamBattleState('player', ['doctor-doom']);
  const state = getActiveFighterState(team)!;
  const body = createActiveFighterBody('player', 'doctor-doom', ARENA_LEFT + 10, 1);

  // Move left past boundary
  const leftInput = { ...blankInput(), moveLeft: true };
  for (let i = 0; i < 20; i++) {
    stepFighterPhysics(body, state, null, leftInput, 0.016);
  }
  assert.ok(body.x >= ARENA_LEFT, 'Fighter x must stay clamped at or above ARENA_LEFT');
  assert.ok(body.x <= ARENA_RIGHT, 'Fighter x must stay clamped at or below ARENA_RIGHT');

  // Jump while grounded
  const jumpInput = { ...blankInput(), jumpJustPressed: true, jumpHeld: true };
  const res1 = stepFighterPhysics(body, state, null, jumpInput, 0.016);
  assert.equal(res1.jumped, true);
  assert.equal(body.grounded, false);
  assert.ok(body.vy < 0);

  // Trying to jump again while airborne must not trigger infinite jump
  const airJumpInput = { ...blankInput(), jumpJustPressed: true, jumpHeld: true };
  // Burn off coyote time
  for (let i = 0; i < 8; i++) {
    stepFighterPhysics(body, state, null, blankInput(), 0.02);
  }
  const res2 = stepFighterPhysics(body, state, null, airJumpInput, 0.016);
  assert.equal(res2.jumped, false);

  // Settle back to ground
  for (let i = 0; i < 90; i++) {
    stepFighterPhysics(body, state, null, blankInput(), 0.016);
  }
  assert.equal(body.grounded, true);
  assert.equal(body.y, GROUND_Y);
});

test('Combat: one-hit-per-attack tracking and block damage reduction', () => {
  const playerTeam = createTeamBattleState('player', ['doctor-doom']);
  const enemyTeam = createTeamBattleState('enemy', ['ant-man']);
  const pState = getActiveFighterState(playerTeam)!;
  const eState = getActiveFighterState(enemyTeam)!;

  const pBody = createActiveFighterBody('player', 'doctor-doom', 0, 1);
  const eBody = createActiveFighterBody('enemy', 'ant-man', 60, -1);

  const initialHp = eState.currentHealth;
  const light = getAbilityBySlot('doctor-doom', 'light')!;
  assert.equal(startAbility(pBody, pState, light), true);

  let hitCount = 0;
  // Step through entire startup + active + recovery across many frames
  for (let i = 0; i < 30; i++) {
    const ev = stepFighterAttackState({
      attackerBody: pBody,
      attackerState: pState,
      defenderBody: eBody,
      defenderState: eState,
      dtMs: 16,
    });
    hitCount += ev.hits.length;
  }

  assert.equal(hitCount, 1, 'A single melee attack must only damage the target once across active frames');
  const unblockedDamage = initialHp - eState.currentHealth;
  assert.ok(unblockedDamage > 0);

  // Now test blocking damage reduction
  const hpBeforeBlock = eState.currentHealth;
  eBody.blocking = true;
  eBody.facing = -1; // Facing Doom
  pState.cooldowns[light.id] = 0;
  pBody.attackPhase = 'none';

  assert.equal(startAbility(pBody, pState, light), true);
  for (let i = 0; i < 30; i++) {
    stepFighterAttackState({
      attackerBody: pBody,
      attackerState: pState,
      defenderBody: eBody,
      defenderState: eState,
      dtMs: 16,
    });
  }
  const blockedDamage = hpBeforeBlock - eState.currentHealth;
  assert.ok(blockedDamage > 0 && blockedDamage < unblockedDamage * 0.5, 'Blocking must significantly reduce incoming damage');
});

test('TeamManager: switching preserves HP/energy, skips defeated, and enforces permanent elimination', () => {
  const team = createTeamBattleState('player', ['doctor-doom', 'hulk', 'wanda', 'doctor-strange']);
  const doom = team.fighters.find((f) => f.fighterId === 'doctor-doom')!;
  const hulk = team.fighters.find((f) => f.fighterId === 'hulk')!;

  doom.currentHealth = 320;
  doom.currentEnergy = 15;

  const sw1 = switchToFighter(team, 'hulk');
  assert.equal(sw1.switched, true);
  assert.equal(team.activeFighterId, 'hulk');
  assert.equal(doom.currentHealth, 320, 'Switching away must not restore Doom HP');
  assert.equal(doom.currentEnergy, 15, 'Switching away must not restore Doom energy');

  // Switch back ignoring cooldown
  const sw2 = switchToFighter(team, 'doctor-doom', { ignoreCooldown: true });
  assert.equal(sw2.switched, true);
  assert.equal(getActiveFighterState(team)!.currentHealth, 320);

  // Defeat Hulk and verify he cannot be selected again
  markFighterDefeated(team, 'hulk');
  assert.equal(hulk.isDefeated, true);
  const swDefeated = switchToFighter(team, 'hulk', { ignoreCooldown: true });
  assert.equal(swDefeated.switched, false);

  // Cycle living fighters must skip Hulk
  team.switchCooldownMs = 0;
  const cyc = cycleLivingFighter(team, 1);
  assert.equal(cyc.switched, true);
  assert.notEqual(cyc.newFighterId, 'hulk');

  // Defeat active fighter -> auto replacement; defeat all -> team eliminated
  const resWanda = markFighterDefeated(team, team.activeFighterId!);
  assert.equal(resWanda.teamEliminated, false);
  assert.ok(resWanda.replacementId !== null);

  markFighterDefeated(team, team.activeFighterId!);
  const lastRes = markFighterDefeated(team, team.activeFighterId!);
  assert.equal(lastRes.teamEliminated, true);
  assert.equal(hasLivingFighters(team), false);
});

test('EnemyAI: respects intervals, readable states, and switches tactically when low HP', () => {
  const ai = new EnemyAI('normal');
  const enemyTeam = createTeamBattleState('enemy', ['yelena', 'thor']);
  const playerTeam = createTeamBattleState('player', ['doctor-doom']);

  const eState = getActiveFighterState(enemyTeam)!;
  const pState = getActiveFighterState(playerTeam)!;
  const eBody = createActiveFighterBody('enemy', 'yelena', 300, -1);
  const pBody = createActiveFighterBody('player', 'doctor-doom', -100, 1);

  // Healthy state: should approach, not switch immediately
  const out1 = ai.update({
    enemyTeam,
    enemyBody: eBody,
    enemyState: eState,
    playerBody: pBody,
    playerState: pState,
    dtMs: 250,
  });
  assert.equal(out1.switchTargetId, null);

  // Drop Yelena to critical HP and advance past switch cooldown
  eState.currentHealth = Math.round(eState.maxHealth * 0.15);
  const out2 = ai.update({
    enemyTeam,
    enemyBody: eBody,
    enemyState: eState,
    playerBody: pBody,
    playerState: pState,
    dtMs: 5000,
  });
  assert.equal(out2.switchTargetId, 'thor', 'AI should tactically switch to healthy reserve when active fighter is critical');

  // Verify Hard AI reacts defensively/evasively to incoming projectiles
  const hardAi = new EnemyAI('hard');
  const reactOut = hardAi.update({
    enemyTeam,
    enemyBody: createActiveFighterBody('enemy', 'thor', 100, -1),
    enemyState: enemyTeam.fighters[1],
    playerBody: pBody,
    playerState: pState,
    dtMs: 120,
    projectiles: [
      {
        id: 'p1',
        attackInstanceId: 'a1',
        ownerTeam: 'player',
        ownerId: 'doctor-doom',
        x: 0,
        y: -55,
        vx: 680,
        vy: 0,
        radius: 15,
        damage: 78,
        knockbackX: 200,
        knockbackY: -100,
        hitstunMs: 260,
        color: '#34d399',
        glowColor: '#34d399',
        lifeMs: 0,
        maxLifeMs: 800,
        isUltimate: false,
        hitTargets: new Set(),
      },
    ],
  });
  assert.ok(
    reactOut.state === 'evade' || reactOut.state === 'defend',
    'Hard AI must react to incoming projectile by evading or blocking'
  );
});

test('Progression, Upgrades, Campaign Unlocks, and Save validation', () => {
  // XP and leveling
  let prog = createInitialProgression('doctor-doom');
  const xpRes = awardXpToCharacter(prog, 280);
  prog = xpRes.updated;
  assert.ok(prog.level >= 2);
  assert.ok(prog.upgradePoints >= 2);

  // Purchase upgrade & cap/affordability validation
  const check1 = canPurchaseUpgrade(prog, 'power');
  assert.equal(check1.ok, true);
  const buy1 = purchaseUpgrade(prog, 'power');
  assert.equal(buy1.success, true);
  assert.equal(buy1.updated.powerLevel, 1);

  const brokeProg = { ...buy1.updated, upgradePoints: 0 };
  const buyBroke = purchaseUpgrade(brokeProg, 'defense');
  assert.equal(buyBroke.success, false);

  // Story campaign prerequisite & recruitment order
  let save = createDefaultSaveData();
  assert.equal(isMissionUnlocked('ch1-m1', save), true);
  assert.equal(isMissionUnlocked('ch2-m2', save), false);

  save = applyMissionVictoryToSave(save, 'ch1-m1');
  save = applyMissionVictoryToSave(save, 'ch1-m2');
  save = applyMissionVictoryToSave(save, 'ch2-m1');
  save = applyMissionVictoryToSave(save, 'ch2-m2');
  assert.ok(save.recruitedFighters.includes('wanda'), 'Wanda joins after Chapter 2 Thor boss victory');
  assert.equal(isMissionUnlocked('ch3-m1', save), true);

  // Corrupted save fallback safety
  const recovered = validateAndMigrateSave({ broken: true, completedMissionIds: [123, 'invalid-id'] });
  assert.deepEqual(recovered.completedMissionIds, []);
  assert.ok(recovered.unlockedChapterIds.includes('chapter-01'));
});

import { FIGHTERS } from '../data/characters';

test('Arrivals: every fighter has a unique arrival style, dialogue, and voice assets for Thor & Cap', () => {
  const allFighters = Object.values(FIGHTERS);
  assert.equal(allFighters.length, 15);
  const styles = new Set<string>();
  const dialogues = new Set<string>();

  for (const f of allFighters) {
    assert.ok(f.arrival, `${f.id} must define an arrival config`);
    assert.ok(f.arrival.durationMs >= 800, `${f.id} arrival duration must be readable`);
    assert.ok(f.arrival.dialogue.trim().length > 0, `${f.id} arrival dialogue must be non-empty`);
    assert.equal(styles.has(f.arrival.style), false, `Duplicate arrival style on ${f.id}`);
    assert.equal(dialogues.has(f.arrival.dialogue), false, `Duplicate arrival dialogue on ${f.id}`);
    styles.add(f.arrival.style);
    dialogues.add(f.arrival.dialogue);

    const body = createActiveFighterBody('enemy', f.id, 200, -1);
    assert.equal(body.entranceStyle, f.arrival.style);
    assert.equal(body.entranceDurationMs, f.arrival.durationMs);
  }

  assert.equal(FIGHTERS['doctor-doom'].arrival.audioUrl, '/assets/aistudio/Doom_045ae409.mp3');
  assert.equal(FIGHTERS['doctor-doom'].arrival.durationMs, 3710);
  assert.equal(FIGHTERS['hulk'].arrival.audioUrl, '/assets/aistudio/Hulk_f07535fe.mp3');
  assert.equal(FIGHTERS['hulk'].arrival.durationMs, 9770);
  assert.equal(FIGHTERS['wanda'].arrival.audioUrl, '/assets/aistudio/Wanda_771196ea.mp3');
  assert.equal(FIGHTERS['wanda'].arrival.durationMs, 9065);
  assert.equal(FIGHTERS['doctor-strange'].arrival.audioUrl, '/assets/aistudio/Dr_Strange_ebcc420c.m4a');
  assert.equal(FIGHTERS['doctor-strange'].arrival.durationMs, 9265);
  assert.equal(FIGHTERS['ant-man'].arrival.audioUrl, '/assets/aistudio/Ant_Man_2bfe1977.m4a');
  assert.equal(FIGHTERS['ant-man'].arrival.durationMs, 12980);
  assert.equal(FIGHTERS['shang-chi'].arrival.audioUrl, '/assets/aistudio/Shan_Cii_f539bbe8.mp3');
  assert.equal(FIGHTERS['shang-chi'].arrival.durationMs, 5070);
  assert.equal(FIGHTERS['gambler'].arrival.audioUrl, '/assets/aistudio/Gambler_90e0685d.m4a');
  assert.equal(FIGHTERS['gambler'].arrival.durationMs, 14443);
  assert.equal(FIGHTERS['captain-america'].arrival.audioUrl, '/assets/aistudio/Captain_America_b6c7fcb4.mp3');
  assert.equal(FIGHTERS['captain-america'].arrival.durationMs, 15647);
  assert.equal(FIGHTERS['thor'].arrival.audioUrl, '/assets/aistudio/Thor_21d4bc97.mp3');
  assert.equal(FIGHTERS['thor'].arrival.durationMs, 12150);
  assert.equal(FIGHTERS['yelena'].arrival.audioUrl, '/assets/aistudio/Yelena_298183f0.mp3');
  assert.equal(FIGHTERS['yelena'].arrival.durationMs, 15000);
  assert.equal(FIGHTERS['sentry'].arrival.audioUrl, '/assets/aistudio/Sentry_9c338476.m4a');
  assert.equal(FIGHTERS['sentry'].arrival.durationMs, 11262);
  assert.equal(FIGHTERS['reed-richards'].arrival.audioUrl, '/assets/aistudio/Mister_Fantastic_ad95c642.mp3');
  assert.equal(FIGHTERS['reed-richards'].arrival.durationMs, 7680);
  assert.equal(FIGHTERS['invisible-woman'].arrival.audioUrl, '/assets/aistudio/Miss_Invisible_2b350500.mp3');
  assert.equal(FIGHTERS['invisible-woman'].arrival.durationMs, 10789);
  assert.equal(FIGHTERS['cyclops'].arrival.audioUrl, '/assets/aistudio/Cyclop_5ce4382c.mp3');
  assert.equal(FIGHTERS['cyclops'].arrival.durationMs, 7027);
  assert.equal(FIGHTERS['magneto'].arrival.audioUrl, '/assets/aistudio/Megneto_ef384074.mp3');
  assert.equal(FIGHTERS['magneto'].arrival.durationMs, 10893);

  assert.deepEqual(resolveArrivalVoiceTiming(9770, 9770), {
    entryMs: 9770,
    stageBufferMs: 1500,
    isCapped: false,
  });
  assert.deepEqual(resolveArrivalVoiceTiming(15000, 292310), {
    entryMs: 15000,
    stageBufferMs: 250,
    isCapped: true,
  });
});

import {
  DOOM_ANIMATION_FRAME_COUNTS,
  DOOM_BACK_PORTRAIT_RECT,
  DOOM_EMPEROR_LOGO_RECT,
  DOOM_EMPEROR_SPLASH_RECT,
  DOOM_PORTRAIT_RECT,
  DOOM_SHEET_HEIGHT,
  DOOM_SHEET_URL,
  DOOM_SHEET_URLS,
  DOOM_SHEET_WIDTH,
  DOOM_SPRITE_RECTS,
  selectDoomAnimationKey,
  selectDoomAnimationSpec,
} from './DoomSpriteSheet';

test('DoomSpriteSheet: maps all movement animations to 15-30 frames with valid sheet bounds', () => {
  assert.equal(
    DOOM_SHEET_URL,
    '/assets/aistudio/Hooded_Knight_Mage_Sprite_Sheet_0443f1e9.png'
  );
  assert.equal(
    DOOM_SHEET_URLS.s2,
    '/assets/aistudio/Hooded_Knight_Emerald_Magic_Sprite_Sheet_abb47f46.png'
  );
  assert.equal(
    DOOM_SHEET_URLS.s3,
    '/assets/aistudio/Hooded_Knight_Action_Sprite_Sheet_051b5fe2.png'
  );
  assert.equal(
    DOOM_SHEET_URLS.s4,
    '/assets/aistudio/Hooded_Knight_Magic_Sprite_Sheet_f86f06e2.png'
  );
  assert.equal(
    DOOM_SHEET_URLS.s5,
    '/assets/aistudio/Hooded_Warden_Summoning_Animation_Sprite_Sheet__f1d83277.png'
  );
  assert.equal(DOOM_SHEET_WIDTH, 1536);
  assert.equal(DOOM_SHEET_HEIGHT, 1024);
  assert.ok(
    DOOM_EMPEROR_LOGO_RECT.x >= 0 &&
      DOOM_EMPEROR_LOGO_RECT.x + DOOM_EMPEROR_LOGO_RECT.w <= DOOM_SHEET_WIDTH &&
      DOOM_EMPEROR_LOGO_RECT.y + DOOM_EMPEROR_LOGO_RECT.h <= DOOM_SHEET_HEIGHT
  );
  assert.ok(
    DOOM_EMPEROR_SPLASH_RECT.x >= 0 &&
      DOOM_EMPEROR_SPLASH_RECT.x + DOOM_EMPEROR_SPLASH_RECT.w <= DOOM_SHEET_WIDTH &&
      DOOM_EMPEROR_SPLASH_RECT.y + DOOM_EMPEROR_SPLASH_RECT.h <= DOOM_SHEET_HEIGHT
  );
  assert.ok(
    DOOM_PORTRAIT_RECT.x + DOOM_PORTRAIT_RECT.w <= DOOM_SHEET_WIDTH &&
      DOOM_PORTRAIT_RECT.y + DOOM_PORTRAIT_RECT.h <= DOOM_SHEET_HEIGHT
  );
  assert.ok(
    DOOM_BACK_PORTRAIT_RECT.x + DOOM_BACK_PORTRAIT_RECT.w <= DOOM_SHEET_WIDTH &&
      DOOM_BACK_PORTRAIT_RECT.y + DOOM_BACK_PORTRAIT_RECT.h <= DOOM_SHEET_HEIGHT
  );
  assert.equal(Object.keys(DOOM_SPRITE_RECTS).length, 195);
  assert.ok(DOOM_SPRITE_RECTS.powerMove7.w > 100 && DOOM_SPRITE_RECTS.powerMove7.h > 100);
  assert.equal(selectDoomAnimationKey({ animState: 'defeated', attackPhase: 'none', currentAbility: null, vy: 0, vx: 0 }), 'defeated');

  for (const [key, spec] of Object.entries(DOOM_SPRITE_RECTS)) {
    assert.ok(spec.x >= 0 && spec.y >= 0, `${key} origin non-negative`);
    assert.ok(spec.x + spec.w <= DOOM_SHEET_WIDTH, `${key} within sheet width`);
    assert.ok(spec.y + spec.h <= DOOM_SHEET_HEIGHT, `${key} within sheet height`);
    assert.ok(spec.anchorOffsetX > 0 && spec.anchorOffsetX < spec.w, `${key} anchor inside crop`);
  }

  for (const [animKey, count] of Object.entries(DOOM_ANIMATION_FRAME_COUNTS)) {
    assert.ok(count >= 15 && count <= 30, `${animKey} must have 15-30 frames (got ${count})`);
  }

  const base = {
    animTimerMs: 0,
    walkDistance: 0,
    attackPhase: 'none' as const,
    attackTimerMs: 0,
    currentAbility: null,
    vy: 0,
    vx: 0,
  };

  assert.equal(selectDoomAnimationKey({ ...base, animState: 'idle' }), 'idle');
  assert.equal(selectDoomAnimationKey({ ...base, animState: 'walk' }), 'walk');
  assert.equal(selectDoomAnimationKey({ ...base, animState: 'run', vx: 260 }), 'run');
  assert.equal(selectDoomAnimationKey({ ...base, animState: 'run', vx: 440 }), 'dash');
  assert.equal(selectDoomAnimationKey({ ...base, animState: 'crouch' }), 'crouch');
  assert.equal(selectDoomAnimationKey({ ...base, animState: 'jump', vy: -200 }), 'jump');
  assert.equal(selectDoomAnimationKey({ ...base, animState: 'fall', vy: 200 }), 'fall');
  assert.equal(selectDoomAnimationKey({ ...base, animState: 'land' }), 'land');
  assert.equal(selectDoomAnimationKey({ ...base, animState: 'block' }), 'block');
  assert.equal(selectDoomAnimationKey({ ...base, animState: 'hit' }), 'hurt');
  assert.equal(selectDoomAnimationKey({ ...base, animState: 'victory' }), 'victory');

  // Verify gait progression produces distinct frame indices across 24-frame walk strip
  const walkFrames = new Set<number>();
  for (let d = 0; d < 98; d += 4) {
    walkFrames.add(selectDoomAnimationSpec({ ...base, animState: 'walk', walkDistance: d }).frameIndex);
  }
  assert.ok(walkFrames.size >= 18, 'Walk gait must span at least 18 distinct animation frames');

  // Verify attack phases progress smoothly from windup -> active -> recovery
  const light = getAbilityBySlot('doctor-doom', 'light')!;
  const fStart = selectDoomAnimationSpec({
    ...base,
    animState: 'lightAttack',
    attackPhase: 'startup',
    attackTimerMs: light.startupMs,
    currentAbility: light,
  }).frameIndex;
  const fActive = selectDoomAnimationSpec({
    ...base,
    animState: 'lightAttack',
    attackPhase: 'active',
    attackTimerMs: light.activeMs * 0.5,
    currentAbility: light,
  }).frameIndex;
  const fRec = selectDoomAnimationSpec({
    ...base,
    animState: 'lightAttack',
    attackPhase: 'recovery',
    attackTimerMs: 0,
    currentAbility: light,
  }).frameIndex;
  assert.ok(fStart < fActive && fActive < fRec, 'Attack frame index must advance across startup -> active -> recovery');

  assert.equal(
    selectDoomAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('doctor-doom', 'special1'),
    }),
    'energyBlast'
  );
  assert.equal(
    selectDoomAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('doctor-doom', 'special2'),
    }),
    'magicShield'
  );
  assert.equal(
    selectDoomAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('doctor-doom', 'special3'),
    }),
    'telekinesis'
  );
  assert.equal(
    selectDoomAnimationKey({
      ...base,
      animState: 'ultimate',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('doctor-doom', 'ultimate'),
    }),
    'ultimateBlast'
  );
  assert.ok(DOOM_ANIMATION_FRAME_COUNTS.forcePush >= 15 && DOOM_ANIMATION_FRAME_COUNTS.forcePush <= 30);
  assert.ok(DOOM_ANIMATION_FRAME_COUNTS.telekinesis >= 15 && DOOM_ANIMATION_FRAME_COUNTS.telekinesis <= 30);
  assert.ok(DOOM_ANIMATION_FRAME_COUNTS.summonGuards >= 15 && DOOM_ANIMATION_FRAME_COUNTS.summonGuards <= 30);

  // Verify Iron Tyrant Doom moveset & Magic Shield + Force Push hybrid area + shield activation
  const doomDef = FIGHTERS['doctor-doom'];
  assert.equal(doomDef.title, 'Iron Tyrant');
  assert.equal(getAbilityBySlot('doctor-doom', 'light')?.name, 'Base Attack');
  assert.equal(getAbilityBySlot('doctor-doom', 'heavy')?.name, 'Armored Smash');
  assert.equal(getAbilityBySlot('doctor-doom', 'special1')?.name, 'Special Attack');
  assert.equal(getAbilityBySlot('doctor-doom', 'special2')?.name, 'Magic Shield & Force Push');
  assert.equal(getAbilityBySlot('doctor-doom', 'special3')?.name, 'Telekinesis');
  assert.equal(getAbilityBySlot('doctor-doom', 'ultimate')?.name, 'Power Move');

  const pTeam = createTeamBattleState('player', ['doctor-doom']);
  const eTeam = createTeamBattleState('enemy', ['ant-man']);
  const pState = getActiveFighterState(pTeam)!;
  const eState = getActiveFighterState(eTeam)!;
  const pBody = createActiveFighterBody('player', 'doctor-doom', 0, 1);
  const eBody = createActiveFighterBody('enemy', 'ant-man', 65, -1);
  const sp2 = getAbilityBySlot('doctor-doom', 'special2')!;
  assert.equal(startAbility(pBody, pState, sp2), true);
  let spawnedAreas = 0;
  for (let i = 0; i < 16; i++) {
    const step = stepFighterAttackState({
      attackerBody: pBody,
      attackerState: pState,
      defenderBody: eBody,
      defenderState: eState,
      dtMs: 16,
    });
    spawnedAreas += step.spawnedAreas.length;
  }
  assert.ok(pState.buffs.shieldMs > 0, 'Magic Shield & Force Push must grant shield buff');
  assert.equal(spawnedAreas, 1, 'Magic Shield & Force Push must emit a Force Push area wave');
});

import {
  WANDA_ANIMATION_FRAME_COUNTS,
  WANDA_SHEET_HEIGHT,
  WANDA_SHEET_URL,
  WANDA_SHEET_URLS,
  WANDA_SHEET_WIDTH,
  WANDA_SPRITE_RECTS,
  selectWandaAnimationKey,
  selectWandaAnimationSpec,
} from './WandaSpriteSheet';

test('WandaSpriteSheet: maps all 5 Scarlet Witch sprite sheets to 15-30 frames with valid bounds', () => {
  assert.equal(
    WANDA_SHEET_URL,
    '/assets/aistudio/Red_Magic_Witch_Sprite_Sheet_344be5c0.png'
  );
  assert.equal(
    WANDA_SHEET_URLS.w2,
    '/assets/aistudio/Crimson_Mage_Action_Sprite_Sheet_f223d6b2.png'
  );
  assert.equal(
    WANDA_SHEET_URLS.w3,
    '/assets/aistudio/Mage_Animation_Sprite_Sheet_on_Green_Screen_45ab3f81.png'
  );
  assert.equal(
    WANDA_SHEET_URLS.w4,
    '/assets/aistudio/Crimson_Sorceress_Magic_Sprite_Sheet_40d469e1.png'
  );
  assert.equal(
    WANDA_SHEET_URLS.w5,
    '/assets/aistudio/Red_Magic_Summoning_Sprite_Sheet_cb3e3004.png'
  );
  assert.equal(WANDA_SHEET_WIDTH, 1536);
  assert.equal(WANDA_SHEET_HEIGHT, 1024);
  assert.equal(Object.keys(WANDA_SPRITE_RECTS).length, 195);

  for (const [key, spec] of Object.entries(WANDA_SPRITE_RECTS)) {
    assert.ok(spec.x >= 0 && spec.y >= 0, `${key} origin non-negative`);
    assert.ok(spec.x + spec.w <= WANDA_SHEET_WIDTH, `${key} within sheet width`);
    assert.ok(spec.y + spec.h <= WANDA_SHEET_HEIGHT, `${key} within sheet height`);
    assert.ok(spec.anchorOffsetX > 0 && spec.anchorOffsetX < spec.w, `${key} anchor inside crop`);
  }

  for (const [animKey, count] of Object.entries(WANDA_ANIMATION_FRAME_COUNTS)) {
    assert.ok(count >= 15 && count <= 30, `${animKey} must have 15-30 frames (got ${count})`);
  }

  const base = {
    animTimerMs: 0,
    walkDistance: 0,
    attackPhase: 'none' as const,
    attackTimerMs: 0,
    currentAbility: null,
    vy: 0,
    vx: 0,
  };

  assert.equal(selectWandaAnimationKey({ ...base, animState: 'idle' }), 'idle');
  assert.equal(selectWandaAnimationKey({ ...base, animState: 'walk' }), 'walk');
  assert.equal(selectWandaAnimationKey({ ...base, animState: 'run', vx: 260 }), 'run');
  assert.equal(selectWandaAnimationKey({ ...base, animState: 'run', vx: 420 }), 'dash');
  assert.equal(selectWandaAnimationKey({ ...base, animState: 'crouch' }), 'crouch');
  assert.equal(selectWandaAnimationKey({ ...base, animState: 'jump', vy: -200 }), 'jump');
  assert.equal(selectWandaAnimationKey({ ...base, animState: 'fall', vy: 200 }), 'fall');
  assert.equal(selectWandaAnimationKey({ ...base, animState: 'land' }), 'land');
  assert.equal(selectWandaAnimationKey({ ...base, animState: 'block' }), 'block');
  assert.equal(selectWandaAnimationKey({ ...base, animState: 'hit' }), 'hurt');
  assert.equal(selectWandaAnimationKey({ ...base, animState: 'defeated' }), 'defeated');
  assert.equal(selectWandaAnimationKey({ ...base, animState: 'victory' }), 'victory');

  const walkFrames = new Set<number>();
  for (let d = 0; d < 94; d += 4) {
    walkFrames.add(selectWandaAnimationSpec({ ...base, animState: 'walk', walkDistance: d }).frameIndex);
  }
  assert.ok(walkFrames.size >= 18, 'Wanda walk gait must span at least 18 distinct frames');

  assert.equal(
    selectWandaAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('wanda', 'special1'),
    }),
    'telekinesis'
  );
  assert.equal(
    selectWandaAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('wanda', 'special2'),
    }),
    'realityDistortion'
  );
  assert.equal(
    selectWandaAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('wanda', 'special3'),
    }),
    'chaosRepulse'
  );
  assert.equal(
    selectWandaAnimationKey({
      ...base,
      animState: 'ultimate',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('wanda', 'ultimate'),
    }),
    'ultimateWave'
  );
});

test('Roster: Ant-Man, Shang-Chi, and Gambler replace legacy enemy units cleanly', () => {
  assert.equal(FIGHTERS['ant-man'].displayName, 'Ant-Man');
  assert.equal(FIGHTERS['shang-chi'].displayName, 'Shang-Chi');
  assert.equal(FIGHTERS['gambler'].displayName, 'Gambler');

  assert.equal(FIGHTERS['latverian-guard'], undefined);
  assert.equal(FIGHTERS['aim-trooper'], undefined);
  assert.equal(FIGHTERS['frost-giant'], undefined);

  assert.ok(FIGHTERS['ant-man'].abilities.length >= 3);
  assert.ok(FIGHTERS['shang-chi'].abilities.length >= 3);
  assert.ok(FIGHTERS['gambler'].abilities.length >= 3);
});

import {
  STRANGE_ANIMATION_FRAME_COUNTS,
  STRANGE_SHEET_HEIGHT,
  STRANGE_SHEET_URL,
  STRANGE_SHEET_URLS,
  STRANGE_SHEET_WIDTH,
  STRANGE_SPRITE_RECTS,
  selectStrangeAnimationKey,
  selectStrangeAnimationSpec,
} from './StrangeSpriteSheet';

test('StrangeSpriteSheet: maps all 5 Doctor Strange sprite sheets to 15-30 frames with valid bounds', () => {
  assert.equal(
    STRANGE_SHEET_URL,
    '/assets/aistudio/Green-Backed_Mage_Sprite_Sheet_f83fe105.png'
  );
  assert.equal(
    STRANGE_SHEET_URLS.st2,
    '/assets/aistudio/Mystic_Portal_Sorcerer_Sprite_Sheet_27c50371.png'
  );
  assert.equal(
    STRANGE_SHEET_URLS.st3,
    '/assets/aistudio/Mystic_Sorcerer_Action_Sprite_Sheet_b0991a07.png'
  );
  assert.equal(
    STRANGE_SHEET_URLS.st4,
    '/assets/aistudio/Sorcerer_Magic_Combat_Sprite_Sheet_904498b3.png'
  );
  assert.equal(
    STRANGE_SHEET_URLS.st5,
    '/assets/aistudio/Neon_Mage_Portal_Animation_Sprite_Sheet_ced68ae0.png'
  );
  assert.equal(STRANGE_SHEET_WIDTH, 1536);
  assert.equal(STRANGE_SHEET_HEIGHT, 1024);
  assert.equal(Object.keys(STRANGE_SPRITE_RECTS).length, 196);

  for (const [key, spec] of Object.entries(STRANGE_SPRITE_RECTS)) {
    assert.ok(spec.x >= 0 && spec.y >= 0, `${key} origin non-negative`);
    assert.ok(spec.x + spec.w <= STRANGE_SHEET_WIDTH, `${key} within sheet width`);
    assert.ok(spec.y + spec.h <= STRANGE_SHEET_HEIGHT, `${key} within sheet height`);
    assert.ok(spec.anchorOffsetX > 0 && spec.anchorOffsetX < spec.w, `${key} anchor inside crop`);
  }

  for (const [animKey, count] of Object.entries(STRANGE_ANIMATION_FRAME_COUNTS)) {
    assert.ok(count >= 15 && count <= 30, `${animKey} must have 15-30 frames (got ${count})`);
  }

  const base = {
    animTimerMs: 0,
    walkDistance: 0,
    attackPhase: 'none' as const,
    attackTimerMs: 0,
    currentAbility: null,
    vy: 0,
    vx: 0,
  };

  assert.equal(selectStrangeAnimationKey({ ...base, animState: 'idle' }), 'idle');
  assert.equal(selectStrangeAnimationKey({ ...base, animState: 'walk' }), 'walk');
  assert.equal(selectStrangeAnimationKey({ ...base, animState: 'run', vx: 260 }), 'run');
  assert.equal(selectStrangeAnimationKey({ ...base, animState: 'run', vx: 420 }), 'dash');
  assert.equal(selectStrangeAnimationKey({ ...base, animState: 'crouch' }), 'crouch');
  assert.equal(selectStrangeAnimationKey({ ...base, animState: 'jump', vy: -200 }), 'jump');
  assert.equal(selectStrangeAnimationKey({ ...base, animState: 'fall', vy: 200 }), 'fall');
  assert.equal(selectStrangeAnimationKey({ ...base, animState: 'land' }), 'land');
  assert.equal(selectStrangeAnimationKey({ ...base, animState: 'block' }), 'block');
  assert.equal(selectStrangeAnimationKey({ ...base, animState: 'hit' }), 'hurt');
  assert.equal(selectStrangeAnimationKey({ ...base, animState: 'defeated' }), 'defeated');
  assert.equal(selectStrangeAnimationKey({ ...base, animState: 'victory' }), 'victory');

  const walkFrames = new Set<number>();
  for (let d = 0; d < 165; d += 7) {
    walkFrames.add(
      selectStrangeAnimationSpec({ ...base, animState: 'walk', walkDistance: d }).frameIndex
    );
  }
  assert.ok(walkFrames.size >= 18, 'Strange walk gait must span at least 18 distinct frames');

  assert.equal(
    selectStrangeAnimationKey({
      ...base,
      animState: 'lightAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('doctor-strange', 'light'),
    }),
    'attackLight'
  );
  assert.equal(
    selectStrangeAnimationKey({
      ...base,
      animState: 'heavyAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('doctor-strange', 'heavy'),
    }),
    'attackHeavy'
  );
  assert.equal(
    selectStrangeAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('doctor-strange', 'special1'),
    }),
    'portalStep'
  );
  assert.equal(
    selectStrangeAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('doctor-strange', 'special2'),
    }),
    'bindingSpell'
  );
  assert.equal(
    selectStrangeAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('doctor-strange', 'special3'),
    }),
    'mysticCounter'
  );
  assert.equal(
    selectStrangeAnimationKey({
      ...base,
      animState: 'ultimate',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('doctor-strange', 'ultimate'),
    }),
    'ultimateBlast'
  );
});

import {
  ANTMAN_ANIMATION_FRAME_COUNTS,
  ANTMAN_SHEET_HEIGHT,
  ANTMAN_SHEET_URL,
  ANTMAN_SHEET_URLS,
  ANTMAN_SHEET_WIDTH,
  ANTMAN_SPRITE_RECTS,
  selectAntManAnimationKey,
  selectAntManAnimationSpec,
} from './AntManSpriteSheet';

test('AntManSpriteSheet: maps all 5 Ant-Man sprite sheets to 15-30 frames with valid bounds', () => {
  assert.equal(
    ANTMAN_SHEET_URL,
    '/assets/aistudio/Red_Helmet_Hero_Sprite_Sheet_73142f94.png'
  );
  assert.equal(
    ANTMAN_SHEET_URLS.a1,
    '/assets/aistudio/Neon_Green_Hero_Arrival_Sprite_Sheet_dd15afe2.png'
  );
  assert.equal(
    ANTMAN_SHEET_URLS.a2,
    '/assets/aistudio/Green-Screen_Superhero_Animation_Sprite_Sheet_b44bb66d.png'
  );
  assert.equal(
    ANTMAN_SHEET_URLS.a3,
    '/assets/aistudio/Neon_Green_Hero_Action_Spritesheet_0ac37aef.png'
  );
  assert.equal(
    ANTMAN_SHEET_URLS.a4,
    '/assets/aistudio/Neon_Green_Robot_Hero_Sprite_Sheet_5a9c1ac0.png'
  );
  assert.equal(
    ANTMAN_SHEET_URLS.a5,
    '/assets/aistudio/Red_Helmet_Hero_Sprite_Sheet_73142f94.png'
  );
  assert.equal(ANTMAN_SHEET_WIDTH, 1536);
  assert.equal(ANTMAN_SHEET_HEIGHT, 1024);
  assert.equal(Object.keys(ANTMAN_SPRITE_RECTS).length, 187);

  for (const [key, spec] of Object.entries(ANTMAN_SPRITE_RECTS)) {
    assert.ok(spec.x >= 0 && spec.y >= 0, `${key} origin non-negative`);
    assert.ok(spec.x + spec.w <= ANTMAN_SHEET_WIDTH, `${key} within sheet width`);
    assert.ok(spec.y + spec.h <= ANTMAN_SHEET_HEIGHT, `${key} within sheet height`);
    assert.ok(spec.anchorOffsetX > 0 && spec.anchorOffsetX < spec.w, `${key} anchor inside crop`);
  }

  for (const [animKey, count] of Object.entries(ANTMAN_ANIMATION_FRAME_COUNTS)) {
    assert.ok(count >= 15 && count <= 30, `${animKey} must have 15-30 frames (got ${count})`);
  }

  const base = {
    animTimerMs: 0,
    walkDistance: 0,
    attackPhase: 'none' as const,
    attackTimerMs: 0,
    currentAbility: null,
    vy: 0,
    vx: 0,
  };

  assert.equal(selectAntManAnimationKey({ ...base, animState: 'idle' }), 'idle');
  assert.equal(selectAntManAnimationKey({ ...base, animState: 'walk' }), 'walk');
  assert.equal(selectAntManAnimationKey({ ...base, animState: 'run', vx: 260 }), 'run');
  assert.equal(selectAntManAnimationKey({ ...base, animState: 'run', vx: 420 }), 'dash');
  assert.equal(selectAntManAnimationKey({ ...base, animState: 'crouch' }), 'crouch');
  assert.equal(selectAntManAnimationKey({ ...base, animState: 'jump', vy: -200 }), 'jump');
  assert.equal(selectAntManAnimationKey({ ...base, animState: 'fall', vy: 200 }), 'fall');
  assert.equal(selectAntManAnimationKey({ ...base, animState: 'land' }), 'land');
  assert.equal(selectAntManAnimationKey({ ...base, animState: 'block' }), 'block');
  assert.equal(selectAntManAnimationKey({ ...base, animState: 'hit' }), 'hurt');
  assert.equal(selectAntManAnimationKey({ ...base, animState: 'defeated' }), 'defeated');
  assert.equal(selectAntManAnimationKey({ ...base, animState: 'victory' }), 'victory');

  const walkFrames = new Set<number>();
  for (let d = 0; d < 155; d += 6) {
    walkFrames.add(
      selectAntManAnimationSpec({ ...base, animState: 'walk', walkDistance: d }).frameIndex
    );
  }
  assert.ok(walkFrames.size >= 18, 'Ant-Man walk gait must span at least 18 distinct frames');

  assert.equal(
    selectAntManAnimationKey({
      ...base,
      animState: 'lightAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('ant-man', 'light'),
    }),
    'attackLight'
  );
  assert.equal(
    selectAntManAnimationKey({
      ...base,
      animState: 'heavyAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('ant-man', 'heavy'),
    }),
    'attackHeavy'
  );
  assert.equal(
    selectAntManAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('ant-man', 'special1'),
    }),
    'shrinkDisc'
  );
  assert.equal(
    selectAntManAnimationKey({
      ...base,
      animState: 'ultimate',
      attackPhase: 'active',
      currentAbility: null,
    }),
    'giantStomp'
  );
});

import {
  THOR_ANIMATION_FRAME_COUNTS,
  THOR_ENTRY_FRAME_COUNT,
  THOR_SHEET_HEIGHT,
  THOR_SHEET_URL,
  THOR_SHEET_URLS,
  THOR_SHEET_WIDTH,
  THOR_SPRITE_RECTS,
  selectThorAnimationKey,
  selectThorAnimationSpec,
} from './ThorSpriteSheet';

test('ThorSpriteSheet: maps all Thor combat & 5 entry sheets with valid bounds and frame counts', () => {
  assert.equal(
    THOR_SHEET_URL,
    '/assets/aistudio/Thor-Like_Warrior_Animation_Sprite_Sheet_7f1a90d9.png'
  );
  assert.equal(
    THOR_SHEET_URLS.t1,
    '/assets/aistudio/Neon_Warrior_Sprite_Sheet_in_Action_943e01b3.png'
  );
  assert.equal(
    THOR_SHEET_URLS.t2,
    '/assets/aistudio/Lightning_Axe_Warrior_Sprite_Sheet_e26cd012.png'
  );
  assert.equal(
    THOR_SHEET_URLS.t3,
    '/assets/aistudio/Electric_Warrior_Action_Sprite_Sheet_2dca702c.png'
  );
  assert.equal(
    THOR_SHEET_URLS.t4,
    '/assets/aistudio/Thor-Like_Warrior_Animation_Sprite_Sheet_7f1a90d9.png'
  );
  assert.equal(
    THOR_SHEET_URLS.e1,
    '/assets/aistudio/Thundercloud_Lightning_Strike_Sprite_Sheet_67a79a72.png'
  );
  assert.equal(
    THOR_SHEET_URLS.e2,
    '/assets/aistudio/Lightning_Warrior_Transformation_Sprite_Sheet_51f2cadf.png'
  );
  assert.equal(
    THOR_SHEET_URLS.e3,
    '/assets/aistudio/Viking_Hero_Rising_Sprite_Sheet_67985a2f.png'
  );
  assert.equal(
    THOR_SHEET_URLS.e4,
    '/assets/aistudio/Viking_Warrior_Lightning_Axe_Sprite_Sheet_6bb77a15.png'
  );
  assert.equal(
    THOR_SHEET_URLS.e5,
    '/assets/aistudio/Thunder_Warrior_Lightning_Attack_Sprite_Sheet_4b2ca94a.png'
  );
  assert.equal(THOR_SHEET_WIDTH, 1536);
  assert.equal(THOR_SHEET_HEIGHT, 1024);
  assert.equal(Object.keys(THOR_SPRITE_RECTS).length, 313);
  assert.equal(THOR_ENTRY_FRAME_COUNT, 150);

  for (const [key, spec] of Object.entries(THOR_SPRITE_RECTS)) {
    assert.ok(spec.x >= 0 && spec.y >= 0, `${key} origin non-negative`);
    assert.ok(spec.x + spec.w <= THOR_SHEET_WIDTH, `${key} within sheet width`);
    assert.ok(spec.y + spec.h <= THOR_SHEET_HEIGHT, `${key} within sheet height`);
    assert.ok(spec.anchorOffsetX > 0 && spec.anchorOffsetX < spec.w, `${key} anchor inside crop`);
  }

  for (const [animKey, count] of Object.entries(THOR_ANIMATION_FRAME_COUNTS)) {
    if (animKey === 'teleport') {
      assert.equal(count, 150, 'Thor Bifrost entry choreography must be 150 frames');
    } else {
      assert.ok(count >= 15 && count <= 30, `${animKey} must have 15-30 frames (got ${count})`);
    }
  }

  const base = {
    animTimerMs: 0,
    walkDistance: 0,
    attackPhase: 'none' as const,
    attackTimerMs: 0,
    currentAbility: null,
    vy: 0,
    vx: 0,
  };

  assert.equal(selectThorAnimationKey({ ...base, animState: 'idle' }), 'idle');
  assert.equal(selectThorAnimationKey({ ...base, animState: 'walk' }), 'walk');
  assert.equal(selectThorAnimationKey({ ...base, animState: 'run', vx: 260 }), 'run');
  assert.equal(selectThorAnimationKey({ ...base, animState: 'run', vx: 420 }), 'dash');
  assert.equal(selectThorAnimationKey({ ...base, animState: 'crouch' }), 'crouch');
  assert.equal(selectThorAnimationKey({ ...base, animState: 'jump', vy: -200 }), 'jump');
  assert.equal(selectThorAnimationKey({ ...base, animState: 'fall', vy: 200 }), 'fall');
  assert.equal(selectThorAnimationKey({ ...base, animState: 'land' }), 'land');
  assert.equal(selectThorAnimationKey({ ...base, animState: 'block' }), 'block');
  assert.equal(selectThorAnimationKey({ ...base, animState: 'hit' }), 'hurt');
  assert.equal(selectThorAnimationKey({ ...base, animState: 'defeated' }), 'defeated');
  assert.equal(selectThorAnimationKey({ ...base, animState: 'victory' }), 'victory');

  const walkFrames = new Set<number>();
  for (let d = 0; d < 165; d += 7) {
    walkFrames.add(
      selectThorAnimationSpec({ ...base, animState: 'walk', walkDistance: d }).frameIndex
    );
  }
  assert.ok(walkFrames.size >= 18, 'Thor walk gait must span at least 18 distinct frames');

  assert.equal(
    selectThorAnimationKey({
      ...base,
      animState: 'lightAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('thor', 'light'),
    }),
    'attackLight'
  );
  assert.equal(
    selectThorAnimationKey({
      ...base,
      animState: 'heavyAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('thor', 'heavy'),
    }),
    'attackHeavy'
  );
  assert.equal(
    selectThorAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('thor', 'special1'),
    }),
    'axeThrow'
  );
  assert.equal(
    selectThorAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('thor', 'special2'),
    }),
    'bifrostLightning'
  );
  assert.equal(
    selectThorAnimationKey({
      ...base,
      animState: 'ultimate',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('thor', 'ultimate'),
    }),
    'godblastTempest'
  );
});

import {
  SHANGCHI_ANIMATION_FRAME_COUNTS,
  SHANGCHI_SHEET_HEIGHT,
  SHANGCHI_SHEET_URL,
  SHANGCHI_SHEET_URLS,
  SHANGCHI_SHEET_WIDTH,
  SHANGCHI_SPRITE_RECTS,
  selectShangChiAnimationKey,
  selectShangChiAnimationSpec,
} from './ShangChiSpriteSheet';

test('ShangChiSpriteSheet: maps all 5 Shang-Chi sprite sheets to 15-30 frames with valid bounds', () => {
  assert.equal(
    SHANGCHI_SHEET_URL,
    '/assets/aistudio/Martial_Artist_Fighting_Game_Sprite_Sheet_0e93b270.png'
  );
  assert.equal(
    SHANGCHI_SHEET_URLS.s1,
    '/assets/aistudio/Golden_Energy_Fighter_Sprite_Sheet_bf45a0aa.png'
  );
  assert.equal(
    SHANGCHI_SHEET_URLS.s2,
    '/assets/aistudio/Chibi_Martial_Artist_Action_Sprite_Sheet_0aacf1d5.png'
  );
  assert.equal(
    SHANGCHI_SHEET_URLS.s3,
    '/assets/aistudio/Neon_Green_Martial_Arts_Sprite_Sheet_9d719815.png'
  );
  assert.equal(
    SHANGCHI_SHEET_URLS.s4,
    '/assets/aistudio/Martial_Artist_Fighting_Game_Sprite_Sheet_0e93b270.png'
  );
  assert.equal(
    SHANGCHI_SHEET_URLS.s5,
    '/assets/aistudio/Martial_Artist_Energy_Sprite_Sheet_95fefe50.png'
  );
  assert.equal(SHANGCHI_SHEET_WIDTH, 1536);
  assert.equal(SHANGCHI_SHEET_HEIGHT, 1024);
  assert.equal(Object.keys(SHANGCHI_SPRITE_RECTS).length, 195);

  for (const [key, spec] of Object.entries(SHANGCHI_SPRITE_RECTS)) {
    assert.ok(spec.x >= 0 && spec.y >= 0, `${key} origin non-negative`);
    assert.ok(spec.x + spec.w <= SHANGCHI_SHEET_WIDTH, `${key} within sheet width`);
    assert.ok(spec.y + spec.h <= SHANGCHI_SHEET_HEIGHT, `${key} within sheet height`);
    assert.ok(spec.anchorOffsetX > 0 && spec.anchorOffsetX < spec.w, `${key} anchor inside crop`);
  }

  for (const [animKey, count] of Object.entries(SHANGCHI_ANIMATION_FRAME_COUNTS)) {
    assert.ok(count >= 15 && count <= 30, `${animKey} must have 15-30 frames (got ${count})`);
  }

  const base = {
    animTimerMs: 0,
    walkDistance: 0,
    attackPhase: 'none' as const,
    attackTimerMs: 0,
    currentAbility: null,
    vy: 0,
    vx: 0,
  };

  assert.equal(selectShangChiAnimationKey({ ...base, animState: 'idle' }), 'idle');
  assert.equal(selectShangChiAnimationKey({ ...base, animState: 'walk' }), 'walk');
  assert.equal(selectShangChiAnimationKey({ ...base, animState: 'run', vx: 260 }), 'run');
  assert.equal(selectShangChiAnimationKey({ ...base, animState: 'run', vx: 420 }), 'dash');
  assert.equal(selectShangChiAnimationKey({ ...base, animState: 'crouch' }), 'crouch');
  assert.equal(selectShangChiAnimationKey({ ...base, animState: 'jump', vy: -200 }), 'jump');
  assert.equal(selectShangChiAnimationKey({ ...base, animState: 'fall', vy: 200 }), 'fall');
  assert.equal(selectShangChiAnimationKey({ ...base, animState: 'land' }), 'land');
  assert.equal(selectShangChiAnimationKey({ ...base, animState: 'block' }), 'block');
  assert.equal(selectShangChiAnimationKey({ ...base, animState: 'hit' }), 'hurt');
  assert.equal(selectShangChiAnimationKey({ ...base, animState: 'defeated' }), 'defeated');
  assert.equal(selectShangChiAnimationKey({ ...base, animState: 'victory' }), 'victory');

  const walkFrames = new Set<number>();
  for (let d = 0; d < 160; d += 7) {
    walkFrames.add(
      selectShangChiAnimationSpec({ ...base, animState: 'walk', walkDistance: d }).frameIndex
    );
  }
  assert.ok(walkFrames.size >= 18, 'Shang-Chi walk gait must span at least 18 distinct frames');

  assert.equal(
    selectShangChiAnimationKey({
      ...base,
      animState: 'lightAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('shang-chi', 'light'),
    }),
    'attackLight'
  );
  assert.equal(
    selectShangChiAnimationKey({
      ...base,
      animState: 'heavyAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('shang-chi', 'heavy'),
    }),
    'attackHeavy'
  );
  assert.equal(
    selectShangChiAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('shang-chi', 'special1'),
    }),
    'dragonRingWave'
  );
});

import {
  WIDOW_DAGGER_VFX_SPEC,
  YELENA_ANIMATION_FRAME_COUNTS,
  YELENA_SHEET_HEIGHT,
  YELENA_SHEET_URL,
  YELENA_SHEET_URLS,
  YELENA_SHEET_WIDTH,
  YELENA_SPRITE_RECTS,
  selectYelenaAnimationKey,
  selectYelenaAnimationSpec,
} from './YelenaSpriteSheet';

test('YelenaSpriteSheet: maps all 5 Yelena sprite sheets to 15-30 frames with valid bounds', () => {
  assert.equal(
    YELENA_SHEET_URL,
    '/assets/aistudio/Green-Screen_Ninja_Sprite_Sheet_e23b4965.png'
  );
  assert.equal(
    YELENA_SHEET_URLS.s1,
    '/assets/aistudio/Green-Screen_Ninja_Attack_Sprite_Sheet_e5c5bbf7.png'
  );
  assert.equal(
    YELENA_SHEET_URLS.s2,
    '/assets/aistudio/Chibi_Ninja_Smoke_Entrance_Sprite_Sheet_8e7c05a7.png'
  );
  assert.equal(
    YELENA_SHEET_URLS.s3,
    '/assets/aistudio/Green-Screen_Ninja_Sprite_Sheet_e23b4965.png'
  );
  assert.equal(
    YELENA_SHEET_URLS.s4,
    '/assets/aistudio/Ninja_Assassin_Action_Sprite_Sheet_5830b837.png'
  );
  assert.equal(
    YELENA_SHEET_URLS.s5,
    '/assets/aistudio/Ninja_Assassin_Sprite_Animation_Sheet_b9db57be.png'
  );
  assert.equal(YELENA_SHEET_WIDTH, 1536);
  assert.equal(YELENA_SHEET_HEIGHT, 1024);
  assert.equal(Object.keys(YELENA_SPRITE_RECTS).length, 187);

  for (const [key, spec] of Object.entries(YELENA_SPRITE_RECTS)) {
    assert.ok(spec.x >= 0 && spec.y >= 0, `${key} origin non-negative`);
    assert.ok(spec.x + spec.w <= YELENA_SHEET_WIDTH, `${key} within sheet width`);
    assert.ok(spec.y + spec.h <= YELENA_SHEET_HEIGHT, `${key} within sheet height`);
    assert.ok(spec.anchorOffsetX > 0 && spec.anchorOffsetX < spec.w, `${key} anchor inside crop`);
  }

  assert.ok(
    WIDOW_DAGGER_VFX_SPEC.x + WIDOW_DAGGER_VFX_SPEC.w <= YELENA_SHEET_WIDTH &&
      WIDOW_DAGGER_VFX_SPEC.y + WIDOW_DAGGER_VFX_SPEC.h <= YELENA_SHEET_HEIGHT
  );

  for (const [animKey, count] of Object.entries(YELENA_ANIMATION_FRAME_COUNTS)) {
    assert.ok(count >= 15 && count <= 30, `${animKey} must have 15-30 frames (got ${count})`);
  }

  const base = {
    animTimerMs: 0,
    walkDistance: 0,
    attackPhase: 'none' as const,
    attackTimerMs: 0,
    currentAbility: null,
    vy: 0,
    vx: 0,
  };

  assert.equal(selectYelenaAnimationKey({ ...base, animState: 'idle' }), 'idle');
  assert.equal(selectYelenaAnimationKey({ ...base, animState: 'walk' }), 'walk');
  assert.equal(selectYelenaAnimationKey({ ...base, animState: 'run', vx: 260 }), 'run');
  assert.equal(selectYelenaAnimationKey({ ...base, animState: 'run', vx: 420 }), 'dash');
  assert.equal(selectYelenaAnimationKey({ ...base, animState: 'crouch' }), 'crouch');
  assert.equal(selectYelenaAnimationKey({ ...base, animState: 'jump', vy: -200 }), 'jump');
  assert.equal(selectYelenaAnimationKey({ ...base, animState: 'fall', vy: 200 }), 'fall');
  assert.equal(selectYelenaAnimationKey({ ...base, animState: 'land' }), 'land');
  assert.equal(selectYelenaAnimationKey({ ...base, animState: 'block' }), 'block');
  assert.equal(selectYelenaAnimationKey({ ...base, animState: 'hit' }), 'hurt');
  assert.equal(selectYelenaAnimationKey({ ...base, animState: 'defeated' }), 'defeated');
  assert.equal(selectYelenaAnimationKey({ ...base, animState: 'victory' }), 'victory');

  const walkFrames = new Set<number>();
  for (let d = 0; d < 160; d += 7) {
    walkFrames.add(
      selectYelenaAnimationSpec({ ...base, animState: 'walk', walkDistance: d }).frameIndex
    );
  }
  assert.ok(walkFrames.size >= 18, 'Yelena walk gait must span at least 18 distinct frames');

  assert.equal(
    selectYelenaAnimationKey({
      ...base,
      animState: 'lightAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('yelena', 'light'),
    }),
    'attackLight'
  );
  assert.equal(
    selectYelenaAnimationKey({
      ...base,
      animState: 'heavyAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('yelena', 'heavy'),
    }),
    'attackHeavy'
  );
  assert.equal(
    selectYelenaAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('yelena', 'special1'),
    }),
    'widowBite'
  );
  assert.equal(
    selectYelenaAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('yelena', 'special2'),
    }),
    'dash'
  );
});

import {
  HULK_ANIMATION_FRAME_COUNTS,
  HULK_SHEET_HEIGHT,
  HULK_SHEET_URL,
  HULK_SHEET_URLS,
  HULK_SHEET_WIDTH,
  HULK_SPRITE_RECTS,
  selectHulkAnimationKey,
  selectHulkAnimationSpec,
} from './HulkSpriteSheet';

test('HulkSpriteSheet: maps all 5 Hulk sprite sheets to 15-30 frames with valid bounds', () => {
  assert.equal(
    HULK_SHEET_URL,
    '/assets/aistudio/Green_Muscle_Fighter_Sprite_Sheet_1a82d85b.png'
  );
  assert.equal(
    HULK_SHEET_URLS.h1,
    '/assets/aistudio/Gamma_Brute_Landing_Animation_Sheet_161a2afe.png'
  );
  assert.equal(
    HULK_SHEET_URLS.h2,
    '/assets/aistudio/Green_Brute_Battle_Sprite_Sheet_fee32062.png'
  );
  assert.equal(
    HULK_SHEET_URLS.h3,
    '/assets/aistudio/Green_Muscle_Fighter_Sprite_Sheet_1a82d85b.png'
  );
  assert.equal(
    HULK_SHEET_URLS.h4,
    '/assets/aistudio/Hulk-Style_Roar_and_Fighting_Stance_Sprite_Sheet_65a45d6f.png'
  );
  assert.equal(
    HULK_SHEET_URLS.h5,
    '/assets/aistudio/Gamma_Brute_Action_Sprite_Sheet_06192fad.png'
  );
  assert.equal(HULK_SHEET_WIDTH, 1536);
  assert.equal(HULK_SHEET_HEIGHT, 1024);
  assert.equal(Object.keys(HULK_SPRITE_RECTS).length, 195);

  for (const [key, spec] of Object.entries(HULK_SPRITE_RECTS)) {
    assert.ok(spec.x >= 0 && spec.y >= 0, `${key} origin non-negative`);
    assert.ok(spec.x + spec.w <= HULK_SHEET_WIDTH, `${key} within sheet width`);
    assert.ok(spec.y + spec.h <= HULK_SHEET_HEIGHT, `${key} within sheet height`);
    assert.ok(spec.anchorOffsetX > 0 && spec.anchorOffsetX < spec.w, `${key} anchor inside crop`);
  }

  for (const [animKey, count] of Object.entries(HULK_ANIMATION_FRAME_COUNTS)) {
    assert.ok(count >= 15 && count <= 30, `${animKey} must have 15-30 frames (got ${count})`);
  }

  const base = {
    animTimerMs: 0,
    walkDistance: 0,
    attackPhase: 'none' as const,
    attackTimerMs: 0,
    currentAbility: null,
    vy: 0,
    vx: 0,
  };

  assert.equal(selectHulkAnimationKey({ ...base, animState: 'idle' }), 'idle');
  assert.equal(selectHulkAnimationKey({ ...base, animState: 'walk' }), 'walk');
  assert.equal(selectHulkAnimationKey({ ...base, animState: 'run', vx: 260 }), 'run');
  assert.equal(selectHulkAnimationKey({ ...base, animState: 'run', vx: 420 }), 'dash');
  assert.equal(selectHulkAnimationKey({ ...base, animState: 'crouch' }), 'crouch');
  assert.equal(selectHulkAnimationKey({ ...base, animState: 'jump', vy: -200 }), 'jump');
  assert.equal(selectHulkAnimationKey({ ...base, animState: 'fall', vy: 200 }), 'fall');
  assert.equal(selectHulkAnimationKey({ ...base, animState: 'land' }), 'land');
  assert.equal(selectHulkAnimationKey({ ...base, animState: 'block' }), 'block');
  assert.equal(selectHulkAnimationKey({ ...base, animState: 'hit' }), 'hurt');
  assert.equal(selectHulkAnimationKey({ ...base, animState: 'defeated' }), 'defeated');
  assert.equal(selectHulkAnimationKey({ ...base, animState: 'victory' }), 'victory');

  const walkFrames = new Set<number>();
  for (let d = 0; d < 165; d += 7) {
    walkFrames.add(
      selectHulkAnimationSpec({ ...base, animState: 'walk', walkDistance: d }).frameIndex
    );
  }
  assert.ok(walkFrames.size >= 18, 'Hulk walk gait must span at least 18 distinct frames');

  assert.equal(
    selectHulkAnimationKey({
      ...base,
      animState: 'lightAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('hulk', 'light'),
    }),
    'attackLight'
  );
  assert.equal(
    selectHulkAnimationKey({
      ...base,
      animState: 'heavyAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('hulk', 'heavy'),
    }),
    'attackHeavy'
  );
  assert.equal(
    selectHulkAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('hulk', 'special1'),
    }),
    'groundSmash'
  );
  assert.equal(
    selectHulkAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('hulk', 'special2'),
    }),
    'hulkLeap'
  );
  assert.equal(
    selectHulkAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('hulk', 'special3'),
    }),
    'rageMode'
  );
  assert.equal(
    selectHulkAnimationKey({
      ...base,
      animState: 'ultimate',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('hulk', 'ultimate'),
    }),
    'worldBreaker'
  );
});

import {
  CAP_ANIMATION_FRAME_COUNTS,
  CAP_ENTRY_FRAME_COUNT,
  CAP_SHEET_DIMENSIONS,
  CAP_SHEET_URL,
  CAP_SHEET_URLS,
  CAP_SPRITE_RECTS,
  SHIELD_THROW_VFX_SPEC,
  selectCapAnimationKey,
  selectCapAnimationSpec,
} from './CapSpriteSheet';

test('CapSpriteSheet: maps all 8 Captain America sprite sheets, 150-frame entry, and 15-30 combat frames', () => {
  assert.equal(
    CAP_SHEET_URL,
    '/assets/aistudio/Gemini_Generated_Image_k43sljk43sljk43s_dcbc6d71.jpeg'
  );
  assert.equal(
    CAP_SHEET_URLS.c1,
    '/assets/aistudio/Gemini_Generated_Image_qvk63wqvk63wqvk6_734bbb32.jpeg'
  );
  assert.equal(
    CAP_SHEET_URLS.c2,
    '/assets/aistudio/Gemini_Generated_Image_k0l68bk0l68bk0l6_d446834c.jpeg'
  );
  assert.equal(
    CAP_SHEET_URLS.c3,
    '/assets/aistudio/Gemini_Generated_Image_4l5q2b4l5q2b4l5q_92979543.jpeg'
  );
  assert.equal(
    CAP_SHEET_URLS.c4,
    '/assets/aistudio/Gemini_Generated_Image_26n1b226n1b226n1_3cf704c7.jpeg'
  );
  assert.equal(
    CAP_SHEET_URLS.c5,
    '/assets/aistudio/Gemini_Generated_Image_c4busmc4busmc4bu_41d40281.jpeg'
  );
  assert.equal(
    CAP_SHEET_URLS.c6,
    '/assets/aistudio/Gemini_Generated_Image_k43sljk43sljk43s_dcbc6d71.jpeg'
  );
  assert.equal(
    CAP_SHEET_URLS.c7,
    '/assets/aistudio/Gemini_Generated_Image_i9kwmhi9kwmhi9kw_dfb8ce9a.jpeg'
  );
  assert.equal(
    CAP_SHEET_URLS.c8,
    '/assets/aistudio/Gemini_Generated_Image_ea86i5ea86i5ea86_7e698832.jpeg'
  );

  assert.equal(Object.keys(CAP_SPRITE_RECTS).length, 258);

  for (const [key, spec] of Object.entries(CAP_SPRITE_RECTS)) {
    const dims = CAP_SHEET_DIMENSIONS[spec.sheet];
    assert.ok(spec.x >= 0 && spec.y >= 0, `${key} origin non-negative`);
    assert.ok(spec.x + spec.w <= dims.width, `${key} within sheet width (${dims.width})`);
    assert.ok(spec.y + spec.h <= dims.height, `${key} within sheet height (${dims.height})`);
    assert.ok(spec.anchorOffsetX > 0 && spec.anchorOffsetX < spec.w, `${key} anchor inside crop`);
  }

  const c7Dims = CAP_SHEET_DIMENSIONS[SHIELD_THROW_VFX_SPEC.sheet];
  assert.ok(
    SHIELD_THROW_VFX_SPEC.x >= 0 &&
      SHIELD_THROW_VFX_SPEC.y >= 0 &&
      SHIELD_THROW_VFX_SPEC.x + SHIELD_THROW_VFX_SPEC.w <= c7Dims.width &&
      SHIELD_THROW_VFX_SPEC.y + SHIELD_THROW_VFX_SPEC.h <= c7Dims.height &&
      SHIELD_THROW_VFX_SPEC.anchorOffsetX > 0 &&
      SHIELD_THROW_VFX_SPEC.anchorOffsetX < SHIELD_THROW_VFX_SPEC.w
  );

  assert.equal(CAP_ENTRY_FRAME_COUNT, 150);
  assert.equal(CAP_ANIMATION_FRAME_COUNTS.teleport, 150);

  for (const [animKey, count] of Object.entries(CAP_ANIMATION_FRAME_COUNTS)) {
    if (animKey === 'teleport') {
      assert.equal(count, 150, 'Captain America entry choreography must be 150 frames');
    } else {
      assert.ok(count >= 15 && count <= 30, `${animKey} must have 15-30 frames (got ${count})`);
    }
  }

  const base = {
    animTimerMs: 0,
    walkDistance: 0,
    attackPhase: 'none' as const,
    attackTimerMs: 0,
    currentAbility: null,
    vy: 0,
    vx: 0,
  };

  assert.equal(selectCapAnimationKey({ ...base, animState: 'idle' }), 'idle');
  assert.equal(selectCapAnimationKey({ ...base, animState: 'walk' }), 'walk');
  assert.equal(selectCapAnimationKey({ ...base, animState: 'run', vx: 260 }), 'run');
  assert.equal(selectCapAnimationKey({ ...base, animState: 'run', vx: 420 }), 'dash');
  assert.equal(selectCapAnimationKey({ ...base, animState: 'crouch' }), 'crouch');
  assert.equal(selectCapAnimationKey({ ...base, animState: 'jump', vy: -200 }), 'jump');
  assert.equal(selectCapAnimationKey({ ...base, animState: 'fall', vy: 200 }), 'fall');
  assert.equal(selectCapAnimationKey({ ...base, animState: 'land' }), 'land');
  assert.equal(selectCapAnimationKey({ ...base, animState: 'block' }), 'block');
  assert.equal(selectCapAnimationKey({ ...base, animState: 'hit' }), 'hurt');
  assert.equal(selectCapAnimationKey({ ...base, animState: 'defeated' }), 'defeated');
  assert.equal(selectCapAnimationKey({ ...base, animState: 'victory' }), 'victory');

  const walkFrames = new Set<number>();
  for (let d = 0; d < 155; d += 6) {
    walkFrames.add(
      selectCapAnimationSpec({ ...base, animState: 'walk', walkDistance: d }).frameIndex
    );
  }
  assert.ok(walkFrames.size >= 16, 'Captain America walk gait must span at least 16 distinct frames');

  assert.equal(
    selectCapAnimationKey({
      ...base,
      animState: 'lightAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('captain-america', 'light'),
    }),
    'attackLight'
  );
  assert.equal(
    selectCapAnimationKey({
      ...base,
      animState: 'heavyAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('captain-america', 'heavy'),
    }),
    'attackHeavy'
  );
  assert.equal(
    selectCapAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('captain-america', 'special1'),
    }),
    'shieldThrow'
  );
  assert.equal(
    selectCapAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('captain-america', 'special2'),
    }),
    'vibraniumGuard'
  );
  assert.equal(
    selectCapAnimationKey({
      ...base,
      animState: 'ultimate',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('captain-america', 'ultimate'),
    }),
    'finalStand'
  );
});

import { ALL_FIGHTER_IDS } from '../data/characters';
import { InputManager } from './InputManager';
import { DEFAULT_BINDINGS } from '../persistence/SaveManager';
import {
  advanceVersusNextRound,
  createVersusMatchState,
  getVersusRoundCallout,
  MATCH_KO_END_TOTAL_MS,
  pickComputerFighter,
  recordVersusRoundWin,
  resolveKoBannerText,
  resolveRoundFightBanner,
  VERSUS_MAX_ROUNDS,
  VERSUS_ROUND_END_TOTAL_MS,
  VERSUS_WINS_REQUIRED,
} from './VersusRules';

test('VersusRules: 1v1 Best-of-5 enforces first-to-3 win threshold and computer picker uses full roster', () => {
  assert.equal(VERSUS_MAX_ROUNDS, 5);
  assert.equal(VERSUS_WINS_REQUIRED, 3);
  assert.equal(ALL_FIGHTER_IDS.length, 15);

  // Clean 3-0 sweep stops at round 3
  let match = createVersusMatchState();
  assert.equal(match.currentRound, 1);
  assert.equal(match.matchWinner, null);

  match = recordVersusRoundWin(match, 'player');
  assert.equal(match.playerWins, 1);
  assert.equal(match.enemyWins, 0);
  assert.equal(match.matchWinner, null);
  match = advanceVersusNextRound(match);
  assert.equal(match.currentRound, 2);

  match = recordVersusRoundWin(match, 'player');
  assert.equal(match.playerWins, 2);
  assert.equal(match.matchWinner, null);
  match = advanceVersusNextRound(match);
  assert.equal(match.currentRound, 3);

  match = recordVersusRoundWin(match, 'player');
  assert.equal(match.playerWins, 3);
  assert.equal(match.matchWinner, 'player');
  assert.deepEqual(match.roundHistory, ['player', 'player', 'player']);

  // Attempting to advance after match decided must remain frozen
  const afterDecided = advanceVersusNextRound(match);
  assert.equal(afterDecided.currentRound, 3);

  // Back-and-forth 5-round battle ending 3-2 for enemy
  let fullMatch = createVersusMatchState();
  fullMatch = recordVersusRoundWin(fullMatch, 'player'); // 1-0
  fullMatch = advanceVersusNextRound(fullMatch);
  fullMatch = recordVersusRoundWin(fullMatch, 'enemy'); // 1-1
  fullMatch = advanceVersusNextRound(fullMatch);
  fullMatch = recordVersusRoundWin(fullMatch, 'enemy'); // 1-2
  fullMatch = advanceVersusNextRound(fullMatch);
  fullMatch = recordVersusRoundWin(fullMatch, 'player'); // 2-2
  assert.equal(fullMatch.matchWinner, null);
  fullMatch = advanceVersusNextRound(fullMatch);
  assert.equal(fullMatch.currentRound, 5);
  fullMatch = recordVersusRoundWin(fullMatch, 'enemy'); // 2-3
  assert.equal(fullMatch.enemyWins, 3);
  assert.equal(fullMatch.matchWinner, 'enemy');

  // Computer fighter picker chooses valid characters from all 15 fighters
  for (let i = 0; i < ALL_FIGHTER_IDS.length; i++) {
    const picked = pickComputerFighter(ALL_FIGHTER_IDS, 'captain-america', () => i / ALL_FIGHTER_IDS.length);
    assert.ok(ALL_FIGHTER_IDS.includes(picked));
    assert.notEqual(picked, 'captain-america');
  }
  const mirrorPicked = pickComputerFighter(['doctor-doom'], 'doctor-doom', () => 0.5, true);
  assert.equal(mirrorPicked, 'doctor-doom');

  // Round 1 -> FIGHT!, Round 2 -> FIGHT!, FINAL ROUND -> FIGHT! & K.O.! banners
  assert.equal(getVersusRoundCallout(1, 5), 'ROUND 1');
  assert.equal(getVersusRoundCallout(2, 5), 'ROUND 2');
  assert.equal(getVersusRoundCallout(5, 5), 'FINAL ROUND');

  const r1Start = resolveRoundFightBanner(0, { enabled: true, currentRound: 1, maxRounds: 5 });
  assert.equal(r1Start.text, 'ROUND 1');
  assert.equal(r1Start.phase, 'round');

  const r1Fight = resolveRoundFightBanner(900, { enabled: true, currentRound: 1, maxRounds: 5 });
  assert.equal(r1Fight.text, 'FIGHT!');
  assert.equal(r1Fight.phase, 'fight');

  const r2Start = resolveRoundFightBanner(0, { enabled: true, currentRound: 2, maxRounds: 5 });
  assert.equal(r2Start.text, 'ROUND 2');
  assert.equal(r2Start.phase, 'round');

  assert.equal(
    resolveKoBannerText(VERSUS_ROUND_END_TOTAL_MS, VERSUS_ROUND_END_TOTAL_MS, 'Doctor Doom', 1, false),
    'K.O.!'
  );
  assert.equal(
    resolveKoBannerText(900, VERSUS_ROUND_END_TOTAL_MS, 'Doctor Doom', 1, false),
    'DOCTOR DOOM WINS ROUND 1'
  );
  assert.equal(
    resolveKoBannerText(MATCH_KO_END_TOTAL_MS, MATCH_KO_END_TOTAL_MS, 'Hulk', 3, true),
    'K.O.!'
  );
  assert.equal(
    resolveKoBannerText(300, MATCH_KO_END_TOTAL_MS, 'Hulk', 3, true),
    'HULK WINS!'
  );

  // Virtual touch controls support continuous hold and single-tap actions
  const inputMgr = new InputManager(DEFAULT_BINDINGS);
  inputMgr.setVirtualHeld(DEFAULT_BINDINGS.moveRight, true);
  inputMgr.triggerVirtualPress(DEFAULT_BINDINGS.lightAttack);
  const s1 = inputMgr.consumeSnapshot();
  assert.equal(s1.moveRight, true);
  assert.equal(s1.lightJustPressed, true);
  const s2 = inputMgr.consumeSnapshot();
  assert.equal(s2.moveRight, true);
  assert.equal(s2.lightJustPressed, false);
  inputMgr.setVirtualHeld(DEFAULT_BINDINGS.moveRight, false);
  assert.equal(inputMgr.consumeSnapshot().moveRight, false);
});

import {
  SENTRY_ANIMATION_FRAME_COUNTS,
  SENTRY_ENTRY_FRAME_COUNT,
  SENTRY_SHEET_DIMENSIONS,
  SENTRY_SHEET_URL,
  SENTRY_SHEET_URLS,
  SENTRY_SPRITE_RECTS,
  selectSentryAnimationKey,
  selectSentryAnimationSpec,
} from './SentrySpriteSheet';

test('SentrySpriteSheet: 9 greenscreen grids, bounds, 150-frame Void-to-Sentry entry, and combat mappings stay aligned', () => {
  assert.equal(SENTRY_SHEET_URL, SENTRY_SHEET_URLS.s1);
  assert.equal(
    SENTRY_SHEET_URLS.s1,
    '/assets/aistudio/Gemini_Generated_Image_j2hhbrj2hhbrj2hh_9ca0aa49.jpeg'
  );
  assert.equal(
    SENTRY_SHEET_URLS.s2,
    '/assets/aistudio/Gemini_Generated_Image_lvu04qlvu04qlvu0_5539c52a.jpeg'
  );
  assert.equal(
    SENTRY_SHEET_URLS.s3,
    '/assets/aistudio/Gemini_Generated_Image_oitrlyoitrlyoitr_92efac85.jpeg'
  );
  assert.equal(
    SENTRY_SHEET_URLS.s4,
    '/assets/aistudio/Gemini_Generated_Image_tbiyzytbiyzytbiy_405e16d6.jpeg'
  );
  assert.equal(
    SENTRY_SHEET_URLS.s5,
    '/assets/aistudio/Gemini_Generated_Image_xyzwsnxyzwsnxyzw_021a4403.jpeg'
  );
  assert.equal(
    SENTRY_SHEET_URLS.s6,
    '/assets/aistudio/Gemini_Generated_Image_gepasrgepasrgepa_e4c196d5.jpeg'
  );
  assert.equal(
    SENTRY_SHEET_URLS.s7,
    '/assets/aistudio/Gemini_Generated_Image_amrl03amrl03amrl_6a86f140.jpeg'
  );
  assert.equal(
    SENTRY_SHEET_URLS.s8,
    '/assets/aistudio/Gemini_Generated_Image_cxz4etcxz4etcxz4_99c0831a.jpeg'
  );
  assert.equal(
    SENTRY_SHEET_URLS.s9,
    '/assets/aistudio/Gemini_Generated_Image_4iwv5d4iwv5d4iwv_4d7dd2d2.jpeg'
  );

  assert.equal(Object.keys(SENTRY_SPRITE_RECTS).length, 281);

  for (const [key, spec] of Object.entries(SENTRY_SPRITE_RECTS)) {
    const dims = SENTRY_SHEET_DIMENSIONS[spec.sheet];
    assert.ok(spec.x >= 0 && spec.y >= 0, `${key} origin non-negative`);
    assert.ok(spec.x + spec.w <= dims.width, `${key} within sheet width (${dims.width})`);
    assert.ok(spec.y + spec.h <= dims.height, `${key} within sheet height (${dims.height})`);
    assert.ok(spec.anchorOffsetX > 0 && spec.anchorOffsetX < spec.w, `${key} anchor inside crop`);
  }

  assert.equal(SENTRY_ENTRY_FRAME_COUNT, 150);
  assert.equal(SENTRY_ANIMATION_FRAME_COUNTS.teleport, 150);
  assert.equal(FIGHTERS.sentry.arrival.style, 'solar-descent');
  assert.equal(FIGHTERS.sentry.arrival.audioUrl, '/assets/aistudio/Sentry_9c338476.m4a');
  assert.equal(FIGHTERS.sentry.arrival.durationMs, 11262);

  for (const [animKey, count] of Object.entries(SENTRY_ANIMATION_FRAME_COUNTS)) {
    if (animKey === 'teleport') {
      assert.equal(count, 150, 'Sentry Void-to-Sentry entry choreography must be 150 frames');
    } else {
      assert.ok(count >= 15 && count <= 30, `${animKey} must have 15-30 frames (got ${count})`);
    }
  }

  const base = {
    animTimerMs: 0,
    walkDistance: 0,
    attackPhase: 'none' as const,
    attackTimerMs: 0,
    currentAbility: null,
    vy: 0,
    vx: 0,
  };

  assert.equal(selectSentryAnimationKey({ ...base, animState: 'idle' }), 'idle');
  assert.equal(selectSentryAnimationKey({ ...base, animState: 'walk' }), 'walk');
  assert.equal(selectSentryAnimationKey({ ...base, animState: 'run', vx: 260 }), 'run');
  assert.equal(selectSentryAnimationKey({ ...base, animState: 'run', vx: 420 }), 'dash');
  assert.equal(selectSentryAnimationKey({ ...base, animState: 'crouch' }), 'crouch');
  assert.equal(selectSentryAnimationKey({ ...base, animState: 'jump', vy: -200 }), 'jump');
  assert.equal(selectSentryAnimationKey({ ...base, animState: 'fall', vy: 200 }), 'fall');
  assert.equal(selectSentryAnimationKey({ ...base, animState: 'land' }), 'land');
  assert.equal(selectSentryAnimationKey({ ...base, animState: 'block' }), 'block');
  assert.equal(selectSentryAnimationKey({ ...base, animState: 'hit' }), 'hurt');
  assert.equal(selectSentryAnimationKey({ ...base, animState: 'defeated' }), 'defeated');
  assert.equal(selectSentryAnimationKey({ ...base, animState: 'victory' }), 'victory');

  const walkFrames = new Set<number>();
  for (let d = 0; d < 155; d += 6) {
    walkFrames.add(
      selectSentryAnimationSpec({ ...base, animState: 'walk', walkDistance: d }).frameIndex
    );
  }
  assert.ok(walkFrames.size >= 16, 'Sentry walk gait must span at least 16 distinct frames');

  assert.equal(
    selectSentryAnimationKey({
      ...base,
      animState: 'lightAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('sentry', 'light'),
    }),
    'attackLight'
  );
  assert.equal(
    selectSentryAnimationKey({
      ...base,
      animState: 'heavyAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('sentry', 'heavy'),
    }),
    'attackHeavy'
  );
  assert.equal(
    selectSentryAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('sentry', 'special1'),
    }),
    'solarFlare'
  );
  assert.equal(
    selectSentryAnimationKey({
      ...base,
      animState: 'ultimate',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('sentry', 'ultimate'),
    }),
    'voidCollapse'
  );
});

import {
  CYCLOPS_ANIMATION_FRAME_COUNTS,
  CYCLOPS_ENTRY_FRAME_COUNT,
  CYCLOPS_SHEET_DIMENSIONS,
  CYCLOPS_SHEET_URL,
  CYCLOPS_SHEET_URLS,
  CYCLOPS_SPRITE_RECTS,
  selectCyclopsAnimationKey,
  selectCyclopsAnimationSpec,
} from './CyclopsSpriteSheet';

test('CyclopsSpriteSheet: 9 greenscreen grids, bounds, 150-frame Optic Blast entry, and combat mappings stay aligned', () => {
  assert.equal(CYCLOPS_SHEET_URL, CYCLOPS_SHEET_URLS.c1);
  assert.equal(
    CYCLOPS_SHEET_URLS.c1,
    '/assets/aistudio/Gemini_Generated_Image_nmp9vmnmp9vmnmp9_4c8f2e16.jpeg'
  );
  assert.equal(
    CYCLOPS_SHEET_URLS.c2,
    '/assets/aistudio/Gemini_Generated_Image_awoyg5awoyg5awoy_780ba2f7.jpeg'
  );
  assert.equal(
    CYCLOPS_SHEET_URLS.c3,
    '/assets/aistudio/Gemini_Generated_Image_p68d0ep68d0ep68d_0018bd3f.jpeg'
  );
  assert.equal(
    CYCLOPS_SHEET_URLS.c4,
    '/assets/aistudio/Gemini_Generated_Image_oca9m0oca9m0oca9_277cae4e.jpeg'
  );
  assert.equal(
    CYCLOPS_SHEET_URLS.c5,
    '/assets/aistudio/Gemini_Generated_Image_7scupp7scupp7scu_12085b84.jpeg'
  );
  assert.equal(
    CYCLOPS_SHEET_URLS.c6,
    '/assets/aistudio/Gemini_Generated_Image_88q3fe88q3fe88q3_cb5fb71b.jpeg'
  );
  assert.equal(
    CYCLOPS_SHEET_URLS.c7,
    '/assets/aistudio/Gemini_Generated_Image_5e9ni15e9ni15e9n_60e5a53d.jpeg'
  );
  assert.equal(
    CYCLOPS_SHEET_URLS.c8,
    '/assets/aistudio/Gemini_Generated_Image_4svrok4svrok4svr_b59064ae.jpeg'
  );
  assert.equal(
    CYCLOPS_SHEET_URLS.c9,
    '/assets/aistudio/Gemini_Generated_Image_95ku3895ku3895ku_57d43861.jpeg'
  );

  assert.equal(Object.keys(CYCLOPS_SPRITE_RECTS).length, 272);

  for (const [key, spec] of Object.entries(CYCLOPS_SPRITE_RECTS)) {
    const dims = CYCLOPS_SHEET_DIMENSIONS[spec.sheet];
    assert.ok(spec.x >= 0 && spec.y >= 0, `${key} origin non-negative`);
    assert.ok(spec.x + spec.w <= dims.width, `${key} within sheet width (${dims.width})`);
    assert.ok(spec.y + spec.h <= dims.height, `${key} within sheet height (${dims.height})`);
    assert.ok(spec.anchorOffsetX > 0 && spec.anchorOffsetX < spec.w, `${key} anchor inside crop`);
  }

  assert.equal(CYCLOPS_ENTRY_FRAME_COUNT, 150);
  assert.equal(CYCLOPS_ANIMATION_FRAME_COUNTS.teleport, 150);
  assert.equal(FIGHTERS.cyclops.arrival.style, 'optic-flash');
  assert.equal(FIGHTERS.cyclops.arrival.audioUrl, '/assets/aistudio/Cyclop_5ce4382c.mp3');
  assert.equal(FIGHTERS.cyclops.arrival.durationMs, 7027);

  for (const [animKey, count] of Object.entries(CYCLOPS_ANIMATION_FRAME_COUNTS)) {
    if (animKey === 'teleport') {
      assert.equal(count, 150, 'Cyclops Optic Blast entry choreography must be 150 frames');
    } else {
      assert.ok(count >= 15 && count <= 30, `${animKey} must have 15-30 frames (got ${count})`);
    }
  }

  const base = {
    animTimerMs: 0,
    walkDistance: 0,
    attackPhase: 'none' as const,
    attackTimerMs: 0,
    currentAbility: null,
    vy: 0,
    vx: 0,
  };

  assert.equal(selectCyclopsAnimationKey({ ...base, animState: 'idle' }), 'idle');
  assert.equal(selectCyclopsAnimationKey({ ...base, animState: 'walk' }), 'walk');
  assert.equal(selectCyclopsAnimationKey({ ...base, animState: 'run', vx: 260 }), 'run');
  assert.equal(selectCyclopsAnimationKey({ ...base, animState: 'run', vx: 420 }), 'dash');
  assert.equal(selectCyclopsAnimationKey({ ...base, animState: 'crouch' }), 'crouch');
  assert.equal(selectCyclopsAnimationKey({ ...base, animState: 'jump', vy: -200 }), 'jump');
  assert.equal(selectCyclopsAnimationKey({ ...base, animState: 'fall', vy: 200 }), 'fall');
  assert.equal(selectCyclopsAnimationKey({ ...base, animState: 'land' }), 'land');
  assert.equal(selectCyclopsAnimationKey({ ...base, animState: 'block' }), 'block');
  assert.equal(selectCyclopsAnimationKey({ ...base, animState: 'hit' }), 'hurt');
  assert.equal(selectCyclopsAnimationKey({ ...base, animState: 'defeated' }), 'defeated');
  assert.equal(selectCyclopsAnimationKey({ ...base, animState: 'victory' }), 'victory');

  const walkFrames = new Set<number>();
  for (let d = 0; d < 155; d += 6) {
    walkFrames.add(
      selectCyclopsAnimationSpec({ ...base, animState: 'walk', walkDistance: d }).frameIndex
    );
  }
  assert.ok(walkFrames.size >= 16, 'Cyclops walk gait must span at least 16 distinct frames');

  assert.equal(
    selectCyclopsAnimationKey({
      ...base,
      animState: 'lightAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('cyclops', 'light'),
    }),
    'opticPulse'
  );
  assert.equal(
    selectCyclopsAnimationKey({
      ...base,
      animState: 'lightAttack',
      attackPhase: 'active',
      currentAbility: null,
    }),
    'attackLight'
  );
  assert.equal(
    selectCyclopsAnimationKey({
      ...base,
      animState: 'heavyAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('cyclops', 'heavy'),
    }),
    'concussiveBeam'
  );
  assert.equal(
    selectCyclopsAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('cyclops', 'special1'),
    }),
    'tacticalKick'
  );
  assert.equal(
    selectCyclopsAnimationKey({
      ...base,
      animState: 'ultimate',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('cyclops', 'ultimate'),
    }),
    'megaOpticBlast'
  );
});

import {
  REED_ANIMATION_FRAME_COUNTS,
  REED_ENTRY_FRAME_COUNT,
  REED_SHEET_DIMENSIONS,
  REED_SHEET_URLS,
  REED_SPRITE_RECTS,
  selectReedAnimationKey,
  selectReedAnimationSpec,
} from './ReedSpriteSheet';

test('ReedSpriteSheet: maps 9 sprite sheets, 150f bar-swing entry, locomotion, and Fantastic Four attacks', () => {
  assert.equal(
    REED_SHEET_URLS.m1,
    '/assets/aistudio/Gemini_Generated_Image_qcl85wqcl85wqcl8_eb21d0a0.jpeg'
  );
  assert.equal(
    REED_SHEET_URLS.m2,
    '/assets/aistudio/Gemini_Generated_Image_1jf7cl1jf7cl1jf7_23e2643e.jpeg'
  );
  assert.equal(
    REED_SHEET_URLS.m3,
    '/assets/aistudio/Gemini_Generated_Image_1owm7m1owm7m1owm_152af7aa.jpeg'
  );
  assert.equal(
    REED_SHEET_URLS.m4,
    '/assets/aistudio/Gemini_Generated_Image_v18igfv18igfv18i_03dcfc00.jpeg'
  );
  assert.equal(
    REED_SHEET_URLS.m5,
    '/assets/aistudio/Gemini_Generated_Image_d9z3v7d9z3v7d9z3_fd2f107c.jpeg'
  );
  assert.equal(
    REED_SHEET_URLS.m6,
    '/assets/aistudio/Gemini_Generated_Image_i3uc3ji3uc3ji3uc_bce200fc.jpeg'
  );
  assert.equal(
    REED_SHEET_URLS.m7,
    '/assets/aistudio/Gemini_Generated_Image_26pqot26pqot26pq_a6d96210.jpeg'
  );
  assert.equal(
    REED_SHEET_URLS.m8,
    '/assets/aistudio/Gemini_Generated_Image_nf7hw8nf7hw8nf7h_a0e3b0a3.jpeg'
  );
  assert.equal(
    REED_SHEET_URLS.m9,
    '/assets/aistudio/Gemini_Generated_Image_y2mt93y2mt93y2mt_0f5bedaf.jpeg'
  );

  assert.equal(Object.keys(REED_SPRITE_RECTS).length, 296);

  for (const [key, spec] of Object.entries(REED_SPRITE_RECTS)) {
    const dims = REED_SHEET_DIMENSIONS[spec.sheet];
    assert.ok(spec.x >= 0 && spec.y >= 0, `${key} origin non-negative`);
    assert.ok(spec.x + spec.w <= dims.width, `${key} within sheet width (${dims.width})`);
    assert.ok(spec.y + spec.h <= dims.height, `${key} within sheet height (${dims.height})`);
    assert.ok(spec.anchorOffsetX > 0 && spec.anchorOffsetX < spec.w, `${key} anchor inside crop`);
  }

  assert.equal(REED_ENTRY_FRAME_COUNT, 150);
  assert.equal(REED_ANIMATION_FRAME_COUNTS.teleport, 150);
  assert.equal(FIGHTERS['reed-richards'].arrival.style, 'elastic-bounce');
  assert.equal(FIGHTERS['reed-richards'].arrival.audioUrl, '/assets/aistudio/Mister_Fantastic_ad95c642.mp3');
  assert.equal(FIGHTERS['reed-richards'].arrival.durationMs, 7680);

  for (const [animKey, count] of Object.entries(REED_ANIMATION_FRAME_COUNTS)) {
    if (animKey === 'teleport') {
      assert.equal(count, 150, 'Reed elastic bar-swing entry choreography must be 150 frames');
    } else {
      assert.ok(count >= 15 && count <= 30, `${animKey} must have 15-30 frames (got ${count})`);
    }
  }

  const base = {
    animTimerMs: 0,
    walkDistance: 0,
    attackPhase: 'none' as const,
    attackTimerMs: 0,
    currentAbility: null,
    vy: 0,
    vx: 0,
  };

  assert.equal(selectReedAnimationKey({ ...base, animState: 'idle' }), 'idle');
  assert.equal(selectReedAnimationKey({ ...base, animState: 'walk' }), 'walk');
  assert.equal(selectReedAnimationKey({ ...base, animState: 'run', vx: 260 }), 'run');
  assert.equal(selectReedAnimationKey({ ...base, animState: 'run', vx: 420 }), 'dash');
  assert.equal(selectReedAnimationKey({ ...base, animState: 'crouch' }), 'crouch');
  assert.equal(selectReedAnimationKey({ ...base, animState: 'jump', vy: -200 }), 'jump');
  assert.equal(selectReedAnimationKey({ ...base, animState: 'fall', vy: 200 }), 'fall');
  assert.equal(selectReedAnimationKey({ ...base, animState: 'land' }), 'land');
  assert.equal(selectReedAnimationKey({ ...base, animState: 'block' }), 'block');
  assert.equal(selectReedAnimationKey({ ...base, animState: 'hit' }), 'hurt');
  assert.equal(selectReedAnimationKey({ ...base, animState: 'defeated' }), 'defeated');
  assert.equal(selectReedAnimationKey({ ...base, animState: 'victory' }), 'victory');

  const walkFrames = new Set<number>();
  for (let d = 0; d < 155; d += 6) {
    walkFrames.add(
      selectReedAnimationSpec({ ...base, animState: 'walk', walkDistance: d }).frameIndex
    );
  }
  assert.ok(walkFrames.size >= 16, 'Reed walk gait must span at least 16 distinct frames');

  assert.equal(
    selectReedAnimationKey({
      ...base,
      animState: 'lightAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('reed-richards', 'light'),
    }),
    'elasticSnap'
  );
  assert.equal(
    selectReedAnimationKey({
      ...base,
      animState: 'heavyAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('reed-richards', 'heavy'),
    }),
    'hammerFist'
  );
  assert.equal(
    selectReedAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('reed-richards', 'special1'),
    }),
    'elasticRestraint'
  );
  assert.equal(
    selectReedAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('reed-richards', 'special2'),
    }),
    'elasticCoil'
  );
  assert.equal(
    selectReedAnimationKey({
      ...base,
      animState: 'ultimate',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('reed-richards', 'ultimate'),
    }),
    'elasticSlam'
  );
});

import {
  GAMBLER_ANIMATION_FRAME_COUNTS,
  GAMBLER_ENTRY_FRAME_COUNT,
  GAMBLER_SHEET_DIMENSIONS,
  GAMBLER_SHEET_URLS,
  GAMBLER_SPRITE_RECTS,
  selectGamblerAnimationKey,
  selectGamblerAnimationSpec,
} from './GamblerSpriteSheet';

test('GamblerSpriteSheet: maps 5 sprite sheets (excluding Cap), 150f card-summoning entry, locomotion, and abilities', () => {
  assert.equal(
    GAMBLER_SHEET_URLS.g1,
    '/assets/aistudio/Neon_Green_Card-Mage_Sprite_Sheet_b6a899cb.png'
  );
  assert.equal(
    GAMBLER_SHEET_URLS.g2,
    '/assets/aistudio/Neon_Green_Fighting_Game_Sprite_Sheet_88e79d1f.png'
  );
  assert.equal(
    GAMBLER_SHEET_URLS.g3,
    '/assets/aistudio/Purple_Card_Mage_Sprite_Sheet_b81b9aaf.png'
  );
  assert.equal(
    GAMBLER_SHEET_URLS.g4,
    '/assets/aistudio/Purple_Card_Mage_Animation_Sheet_0bad2b74.png'
  );
  assert.equal(
    GAMBLER_SHEET_URLS.g5,
    '/assets/aistudio/Magical_Card_Summoning_Sprite_Sheet_ea0be659.png'
  );
  for (const url of Object.values(GAMBLER_SHEET_URLS)) {
    assert.ok(!url.includes('Captain_America'), 'Must not include Captain America sprite sheet');
  }

  assert.equal(Object.keys(GAMBLER_SPRITE_RECTS).length, 195);

  for (const [key, spec] of Object.entries(GAMBLER_SPRITE_RECTS)) {
    const dims = GAMBLER_SHEET_DIMENSIONS[spec.sheet];
    assert.ok(spec.x >= 0 && spec.y >= 0, `${key} origin non-negative`);
    assert.ok(spec.x + spec.w <= dims.width, `${key} within sheet width (${dims.width})`);
    assert.ok(spec.y + spec.h <= dims.height, `${key} within sheet height (${dims.height})`);
    assert.ok(spec.anchorOffsetX > 0 && spec.anchorOffsetX < spec.w, `${key} anchor inside crop`);
  }

  assert.equal(GAMBLER_ENTRY_FRAME_COUNT, 150);
  assert.equal(GAMBLER_ANIMATION_FRAME_COUNTS.teleport, 150);
  assert.equal(FIGHTERS.gambler.arrival.style, 'card-scatter');
  assert.equal(FIGHTERS.gambler.arrival.audioUrl, '/assets/aistudio/Gambler_90e0685d.m4a');
  assert.equal(FIGHTERS.gambler.arrival.durationMs, 14443);
  assert.equal(FIGHTERS.gambler.abilities.length, 5);

  for (const [animKey, count] of Object.entries(GAMBLER_ANIMATION_FRAME_COUNTS)) {
    if (animKey === 'teleport') {
      assert.equal(count, 150, 'Gambler card-summoning entry choreography must be 150 frames');
    } else {
      assert.ok(count >= 15 && count <= 30, `${animKey} must have 15-30 frames (got ${count})`);
    }
  }

  const base = {
    animTimerMs: 0,
    walkDistance: 0,
    attackPhase: 'none' as const,
    attackTimerMs: 0,
    currentAbility: null,
    vy: 0,
    vx: 0,
  };

  assert.equal(selectGamblerAnimationKey({ ...base, animState: 'idle' }), 'idle');
  assert.equal(selectGamblerAnimationKey({ ...base, animState: 'walk' }), 'walk');
  assert.equal(selectGamblerAnimationKey({ ...base, animState: 'run', vx: 260 }), 'run');
  assert.equal(selectGamblerAnimationKey({ ...base, animState: 'run', vx: 420 }), 'dash');
  assert.equal(selectGamblerAnimationKey({ ...base, animState: 'crouch' }), 'crouch');
  assert.equal(selectGamblerAnimationKey({ ...base, animState: 'jump', vy: -200 }), 'jump');
  assert.equal(selectGamblerAnimationKey({ ...base, animState: 'fall', vy: 200 }), 'fall');
  assert.equal(selectGamblerAnimationKey({ ...base, animState: 'land' }), 'land');
  assert.equal(selectGamblerAnimationKey({ ...base, animState: 'block' }), 'block');
  assert.equal(selectGamblerAnimationKey({ ...base, animState: 'hit' }), 'hurt');
  assert.equal(selectGamblerAnimationKey({ ...base, animState: 'defeated' }), 'defeated');
  assert.equal(selectGamblerAnimationKey({ ...base, animState: 'victory' }), 'victory');

  const walkFrames = new Set<number>();
  for (let d = 0; d < 155; d += 6) {
    walkFrames.add(
      selectGamblerAnimationSpec({ ...base, animState: 'walk', walkDistance: d }).frameIndex
    );
  }
  assert.ok(walkFrames.size >= 16, 'Gambler walk gait must span at least 16 distinct frames');

  assert.equal(
    selectGamblerAnimationKey({
      ...base,
      animState: 'lightAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('gambler', 'light'),
    }),
    'razorCardCut'
  );
  assert.equal(
    selectGamblerAnimationKey({
      ...base,
      animState: 'heavyAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('gambler', 'heavy'),
    }),
    'royalFlushSlam'
  );
  assert.equal(
    selectGamblerAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('gambler', 'special1'),
    }),
    'kineticAce'
  );
  assert.equal(
    selectGamblerAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('gambler', 'special2'),
    }),
    'stackedDeck'
  );
  assert.equal(
    selectGamblerAnimationKey({
      ...base,
      animState: 'ultimate',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('gambler', 'ultimate'),
    }),
    'cardHalo'
  );
});

import {
  INVISIBLE_WOMAN_ANIMATION_FRAME_COUNTS,
  INVISIBLE_WOMAN_ENTRY_FRAME_COUNT,
  INVISIBLE_WOMAN_SHEET_DIMENSIONS,
  INVISIBLE_WOMAN_SHEET_URLS,
  INVISIBLE_WOMAN_SPRITE_RECTS,
  selectInvisibleWomanAnimationKey,
  selectInvisibleWomanAnimationSpec,
} from './InvisibleWomanSpriteSheet';

test('InvisibleWomanSpriteSheet: maps 9 sprite sheets, 304 rects, 150f psionic-uncloak entry, locomotion, and abilities', () => {
  assert.equal(Object.keys(INVISIBLE_WOMAN_SHEET_URLS).length, 9);
  assert.equal(
    INVISIBLE_WOMAN_SHEET_URLS.iw1,
    '/assets/aistudio/Gemini_Generated_Image_xb0v2xb0v2xb0v2x_3658ae78.jpeg'
  );
  assert.equal(
    INVISIBLE_WOMAN_SHEET_URLS.iw6,
    '/assets/aistudio/Gemini_Generated_Image_giavkjgiavkjgiav_494be625.jpeg'
  );
  assert.equal(
    INVISIBLE_WOMAN_SHEET_URLS.iw9,
    '/assets/aistudio/Gemini_Generated_Image_zggrn5zggrn5zggr_de454ecd.jpeg'
  );

  assert.equal(Object.keys(INVISIBLE_WOMAN_SPRITE_RECTS).length, 304);

  for (const [key, spec] of Object.entries(INVISIBLE_WOMAN_SPRITE_RECTS)) {
    const dims = INVISIBLE_WOMAN_SHEET_DIMENSIONS[spec.sheet];
    assert.ok(spec.x >= 0 && spec.y >= 0, `${key} origin non-negative`);
    assert.ok(spec.x + spec.w <= dims.width, `${key} within sheet width (${dims.width})`);
    assert.ok(spec.y + spec.h <= dims.height, `${key} within sheet height (${dims.height})`);
    assert.ok(spec.anchorOffsetX > 0 && spec.anchorOffsetX < spec.w, `${key} anchor inside crop`);
  }

  assert.equal(INVISIBLE_WOMAN_ENTRY_FRAME_COUNT, 150);
  assert.equal(INVISIBLE_WOMAN_ANIMATION_FRAME_COUNTS.teleport, 150);
  assert.equal(FIGHTERS['invisible-woman'].arrival.style, 'psionic-uncloak');
  assert.equal(FIGHTERS['invisible-woman'].arrival.audioUrl, '/assets/aistudio/Miss_Invisible_2b350500.mp3');
  assert.equal(FIGHTERS['invisible-woman'].arrival.durationMs, 10789);
  assert.equal(FIGHTERS['invisible-woman'].abilities.length, 5);

  for (const [animKey, count] of Object.entries(INVISIBLE_WOMAN_ANIMATION_FRAME_COUNTS)) {
    if (animKey === 'teleport') {
      assert.equal(count, 150, 'Invisible Woman psionic-uncloak entry choreography must be 150 frames');
    } else {
      assert.ok(count >= 15 && count <= 30, `${animKey} must have 15-30 frames (got ${count})`);
    }
  }

  const base = {
    animTimerMs: 0,
    walkDistance: 0,
    attackPhase: 'none' as const,
    attackTimerMs: 0,
    currentAbility: null,
    vy: 0,
    vx: 0,
  };

  assert.equal(selectInvisibleWomanAnimationKey({ ...base, animState: 'idle' }), 'idle');
  assert.equal(selectInvisibleWomanAnimationKey({ ...base, animState: 'walk' }), 'walk');
  assert.equal(selectInvisibleWomanAnimationKey({ ...base, animState: 'run', vx: 260 }), 'run');
  assert.equal(selectInvisibleWomanAnimationKey({ ...base, animState: 'run', vx: 420 }), 'dash');
  assert.equal(selectInvisibleWomanAnimationKey({ ...base, animState: 'crouch' }), 'crouch');
  assert.equal(selectInvisibleWomanAnimationKey({ ...base, animState: 'jump', vy: -200 }), 'jump');
  assert.equal(selectInvisibleWomanAnimationKey({ ...base, animState: 'fall', vy: 200 }), 'fall');
  assert.equal(selectInvisibleWomanAnimationKey({ ...base, animState: 'land' }), 'land');
  assert.equal(selectInvisibleWomanAnimationKey({ ...base, animState: 'block' }), 'block');
  assert.equal(selectInvisibleWomanAnimationKey({ ...base, animState: 'hit' }), 'hurt');
  assert.equal(selectInvisibleWomanAnimationKey({ ...base, animState: 'defeated' }), 'defeated');
  assert.equal(selectInvisibleWomanAnimationKey({ ...base, animState: 'victory' }), 'victory');

  const walkFrames = new Set<number>();
  for (let d = 0; d < 155; d += 6) {
    walkFrames.add(
      selectInvisibleWomanAnimationSpec({ ...base, animState: 'walk', walkDistance: d }).frameIndex
    );
  }
  assert.ok(walkFrames.size >= 16, 'Invisible Woman walk gait must span at least 16 distinct frames');

  assert.equal(
    selectInvisibleWomanAnimationKey({
      ...base,
      animState: 'lightAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('invisible-woman', 'light'),
    }),
    'psionicDart'
  );
  assert.equal(
    selectInvisibleWomanAnimationKey({
      ...base,
      animState: 'heavyAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('invisible-woman', 'heavy'),
    }),
    'forceDisk'
  );
  assert.equal(
    selectInvisibleWomanAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('invisible-woman', 'special1'),
    }),
    'forceDome'
  );
  assert.equal(
    selectInvisibleWomanAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('invisible-woman', 'special2'),
    }),
    'shockwavePush'
  );
  assert.equal(
    selectInvisibleWomanAnimationKey({
      ...base,
      animState: 'ultimate',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('invisible-woman', 'ultimate'),
    }),
    'psionicVortex'
  );
});

import {
  MAGNETO_ANIMATION_FRAME_COUNTS,
  MAGNETO_ENTRY_FRAME_COUNT,
  MAGNETO_SHEET_DIMENSIONS,
  MAGNETO_SHEET_URLS,
  MAGNETO_SPRITE_RECTS,
  selectMagnetoAnimationKey,
  selectMagnetoAnimationSpec,
} from './MagnetoSpriteSheet';

test('MagnetoSpriteSheet: replaces Wolverine and maps 9 sheets, 272 rects, 150f magnetic-levitation entry, locomotion, and abilities', () => {
  assert.equal((FIGHTERS as Record<string, unknown>)['wolverine'], undefined);
  assert.equal(FIGHTERS['magneto'].displayName, 'Magneto');
  assert.equal(FIGHTERS['magneto'].title, 'Master of Magnetism');
  assert.equal(FIGHTERS['magneto'].arrival.style, 'magnetic-levitation');
  assert.equal(FIGHTERS['magneto'].arrival.audioUrl, '/assets/aistudio/Megneto_ef384074.mp3');
  assert.equal(FIGHTERS['magneto'].arrival.durationMs, 10893);
  assert.equal(FIGHTERS['magneto'].abilities.length, 5);

  assert.equal(Object.keys(MAGNETO_SHEET_URLS).length, 9);
  assert.equal(
    MAGNETO_SHEET_URLS.m1,
    '/assets/aistudio/Gemini_Generated_Image_p2led4p2led4p2le_7f3308c1.jpeg'
  );
  assert.equal(
    MAGNETO_SHEET_URLS.m5,
    '/assets/aistudio/Gemini_Generated_Image_g7ylzjg7ylzjg7yl_aab17ab5.jpeg'
  );
  assert.equal(
    MAGNETO_SHEET_URLS.m9,
    '/assets/aistudio/Gemini_Generated_Image_non8g2non8g2non8_3d3322cf.jpeg'
  );

  assert.equal(Object.keys(MAGNETO_SPRITE_RECTS).length, 272);

  for (const [key, spec] of Object.entries(MAGNETO_SPRITE_RECTS)) {
    const dims = MAGNETO_SHEET_DIMENSIONS[spec.sheet];
    assert.ok(spec.x >= 0 && spec.y >= 0, `${key} origin non-negative`);
    assert.ok(spec.x + spec.w <= dims.width, `${key} within sheet width (${dims.width})`);
    assert.ok(spec.y + spec.h <= dims.height, `${key} within sheet height (${dims.height})`);
    assert.ok(spec.anchorOffsetX > 0 && spec.anchorOffsetX < spec.w, `${key} anchor inside crop`);
  }

  assert.equal(MAGNETO_ENTRY_FRAME_COUNT, 150);
  assert.equal(MAGNETO_ANIMATION_FRAME_COUNTS.teleport, 150);

  for (const [animKey, count] of Object.entries(MAGNETO_ANIMATION_FRAME_COUNTS)) {
    if (animKey === 'teleport') {
      assert.equal(count, 150, 'Magneto magnetic-levitation entry choreography must be 150 frames');
    } else {
      assert.ok(count >= 15 && count <= 30, `${animKey} must have 15-30 frames (got ${count})`);
    }
  }

  const base = {
    animTimerMs: 0,
    walkDistance: 0,
    attackPhase: 'none' as const,
    attackTimerMs: 0,
    currentAbility: null,
    vy: 0,
    vx: 0,
  };

  assert.equal(selectMagnetoAnimationKey({ ...base, animState: 'idle' }), 'idle');
  assert.equal(selectMagnetoAnimationKey({ ...base, animState: 'walk' }), 'walk');
  assert.equal(selectMagnetoAnimationKey({ ...base, animState: 'run', vx: 260 }), 'run');
  assert.equal(selectMagnetoAnimationKey({ ...base, animState: 'run', vx: 420 }), 'dash');
  assert.equal(selectMagnetoAnimationKey({ ...base, animState: 'crouch' }), 'crouch');
  assert.equal(selectMagnetoAnimationKey({ ...base, animState: 'jump', vy: -200 }), 'jump');
  assert.equal(selectMagnetoAnimationKey({ ...base, animState: 'fall', vy: 200 }), 'fall');
  assert.equal(selectMagnetoAnimationKey({ ...base, animState: 'land' }), 'land');
  assert.equal(selectMagnetoAnimationKey({ ...base, animState: 'block' }), 'block');
  assert.equal(selectMagnetoAnimationKey({ ...base, animState: 'hit' }), 'hurt');
  assert.equal(selectMagnetoAnimationKey({ ...base, animState: 'defeated' }), 'defeated');
  assert.equal(selectMagnetoAnimationKey({ ...base, animState: 'victory' }), 'victory');

  const walkFrames = new Set<number>();
  for (let d = 0; d < 155; d += 6) {
    walkFrames.add(
      selectMagnetoAnimationSpec({ ...base, animState: 'walk', walkDistance: d }).frameIndex
    );
  }
  assert.ok(walkFrames.size >= 16, 'Magneto walk gait must span at least 16 distinct frames');

  assert.equal(
    selectMagnetoAnimationKey({
      ...base,
      animState: 'lightAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('magneto', 'light'),
    }),
    'ironFist'
  );
  assert.equal(
    selectMagnetoAnimationKey({
      ...base,
      animState: 'heavyAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('magneto', 'heavy'),
    }),
    'shrapnelBolt'
  );
  assert.equal(
    selectMagnetoAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('magneto', 'special1'),
    }),
    'steelBarrier'
  );
  assert.equal(
    selectMagnetoAnimationKey({
      ...base,
      animState: 'specialAttack',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('magneto', 'special2'),
    }),
    'magneticVortex'
  );
  assert.equal(
    selectMagnetoAnimationKey({
      ...base,
      animState: 'ultimate',
      attackPhase: 'active',
      currentAbility: getAbilityBySlot('magneto', 'ultimate'),
    }),
    'metallicMaelstrom'
  );
});



