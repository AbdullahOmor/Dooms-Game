import { MissionDefinition } from '../game/types';

export const MISSIONS: MissionDefinition[] = [
  // CHAPTER 1: Rise of Doom
  {
    id: 'ch1-m1',
    chapterId: 'chapter-01',
    orderInChapter: 1,
    title: 'A New Order',
    description:
      'Clear the Castle Doomstadt courtyard against Ant-Man. Practice movement (A/D, W, S), blocking (Shift), and light/heavy strikes (J/K).',
    arenaTheme: 'latveria',
    playerRoster: ['doctor-doom'],
    enemyRoster: ['ant-man'],
    isBossMission: false,
    rewardXp: 120,
    prerequisites: [],
    enemyStatScale: 1.0,
    introDialogue: [
      {
        speaker: 'Doctor Doom',
        speakerId: 'doctor-doom',
        text: 'An infiltrator in Latverian halls? Shrink all you wish—armor forged by Doom still crushes you.',
      },
      {
        speaker: 'Ant-Man',
        speakerId: 'ant-man',
        text: 'Whoa, tough crowd! Wait until you feel a punch from someone the size of a bullet, Doom!',
      },
    ],
    victoryDialogue: [
      {
        speaker: 'Doctor Doom',
        speakerId: 'doctor-doom',
        text: 'A trivial skirmish. Yet greater fighters already converge upon my borders.',
      },
    ],
  },
  {
    id: 'ch1-m2',
    chapterId: 'chapter-01',
    orderInChapter: 2,
    title: 'Siege of the Citadel',
    description:
      'Repel Ant-Man and Shang-Chi using your Special Attack (L), Magic Shield & Force Push (U), and Telekinesis (O).',
    arenaTheme: 'latveria',
    playerRoster: ['doctor-doom'],
    enemyRoster: ['ant-man', 'shang-chi'],
    isBossMission: false,
    rewardXp: 180,
    prerequisites: ['ch1-m1'],
    enemyStatScale: 1.08,
    introDialogue: [
      {
        speaker: 'Shang-Chi',
        speakerId: 'shang-chi',
        text: 'Your citadel’s defenses are formidable, Doom—but the Ten Rings pierce any steel.',
      },
      {
        speaker: 'Doctor Doom',
        speakerId: 'doctor-doom',
        text: 'Fools. Let us test how your rings and Pym tricks withstand Doomsday plasma.',
      },
    ],
    victoryDialogue: [
      {
        speaker: 'Doctor Doom',
        speakerId: 'doctor-doom',
        text: 'Both contenders fall back. Now look to the sky—thunder approaches.',
      },
    ],
  },

  // CHAPTER 2: God of Thunder
  {
    id: 'ch2-m1',
    chapterId: 'chapter-02',
    orderInChapter: 1,
    title: 'Threshold of the Bifrost',
    description:
      'Break through Gambler and Ant-Man guarding the rainbow bridge before Thor arrives.',
    arenaTheme: 'bifrost',
    playerRoster: ['doctor-doom'],
    enemyRoster: ['gambler', 'ant-man'],
    isBossMission: false,
    rewardXp: 220,
    prerequisites: ['ch1-m2'],
    enemyStatScale: 1.12,
    introDialogue: [
      {
        speaker: 'Gambler',
        speakerId: 'gambler',
        text: 'Ante up, sorcerer! Nobody crosses this bridge without beating my hand!',
      },
      {
        speaker: 'Doctor Doom',
        speakerId: 'doctor-doom',
        text: 'Stand aside, trickster, or watch your stacked deck burn in emerald fire.',
      },
    ],
    victoryDialogue: [
      {
        speaker: 'Doctor Doom',
        speakerId: 'doctor-doom',
        text: 'The bridge clears—and the Odinson himself descends.',
      },
    ],
  },
  {
    id: 'ch2-m2',
    chapterId: 'chapter-02',
    orderInChapter: 2,
    title: 'Wrath of Mjolnir',
    description:
      'Boss Battle against Thor. Evade lightning strikes, block hammer blows, and defeat the God of Thunder to recruit Scarlet Witch.',
    arenaTheme: 'bifrost',
    playerRoster: ['doctor-doom'],
    enemyRoster: ['thor'],
    isBossMission: true,
    rewardXp: 340,
    bonusBossXp: 120,
    unlocks: ['wanda'],
    prerequisites: ['ch2-m1'],
    enemyStatScale: 1.18,
    introDialogue: [
      {
        speaker: 'Thor',
        speakerId: 'thor',
        text: 'Victor Von Doom! Your ambition threatens nine realms. Yield before Mjolnir!',
      },
      {
        speaker: 'Doctor Doom',
        speakerId: 'doctor-doom',
        text: 'Even a god can kneel before supreme will. Strike, Odinson!',
      },
    ],
    victoryDialogue: [
      {
        speaker: 'Thor',
        speakerId: 'thor',
        text: 'Your resolve is iron indeed... This war is far from over.',
      },
      {
        speaker: 'Scarlet Witch',
        speakerId: 'wanda',
        text: 'If reality is fracturing, Victor, you will need chaos magic at your side. I am with you.',
      },
    ],
  },

  // CHAPTER 3: The Scarlet Witch
  {
    id: 'ch3-m1',
    chapterId: 'chapter-03',
    orderInChapter: 1,
    title: 'Threads of Chaos',
    description:
      'Fight alongside Scarlet Witch! Use Q / E to switch between Doom and Wanda in real time against Thunderbolts strike teams.',
    arenaTheme: 'sokovia',
    playerRoster: ['doctor-doom', 'wanda'],
    enemyRoster: ['shang-chi', 'yelena'],
    isBossMission: false,
    rewardXp: 320,
    prerequisites: ['ch2-m2'],
    enemyStatScale: 1.15,
    introDialogue: [
      {
        speaker: 'Scarlet Witch',
        speakerId: 'wanda',
        text: 'Keep them off me with your armor, Doom, and I will unravel them from range.',
      },
      {
        speaker: 'Yelena Belova',
        speakerId: 'yelena',
        text: 'Thunderbolts squad, watch the witch’s hands—stay inside her guard!',
      },
    ],
    victoryDialogue: [
      {
        speaker: 'Scarlet Witch',
        speakerId: 'wanda',
        text: 'Wait—someone else is tearing open golden portals nearby. Strange!',
      },
    ],
  },
  {
    id: 'ch3-m2',
    chapterId: 'chapter-03',
    orderInChapter: 2,
    title: 'Mirror of the Sanctum',
    description:
      'Break through the Thunderbolts blockade to recruit Doctor Strange into your coalition.',
    arenaTheme: 'sokovia',
    playerRoster: ['doctor-doom', 'wanda'],
    enemyRoster: ['yelena', 'sentry'],
    isBossMission: true,
    rewardXp: 420,
    bonusBossXp: 130,
    unlocks: ['doctor-strange'],
    prerequisites: ['ch3-m1'],
    enemyStatScale: 1.2,
    introDialogue: [
      {
        speaker: 'Sentry',
        speakerId: 'sentry',
        text: 'Step down, Doom. Nothing survives a million exploding suns.',
      },
      {
        speaker: 'Doctor Doom',
        speakerId: 'doctor-doom',
        text: 'Switch swiftly, Wanda! Telekinesis will break his momentum.',
      },
    ],
    victoryDialogue: [
      {
        speaker: 'Doctor Strange',
        speakerId: 'doctor-strange',
        text: 'A greater convergence is tearing the multiverse apart. My portals and bindings stand with you.',
      },
    ],
  },

  // CHAPTER 4: Master of the Mystic Arts
  {
    id: 'ch4-m1',
    chapterId: 'chapter-04',
    orderInChapter: 1,
    title: 'Sanctum Siege',
    description:
      'Doctor Strange joins the active roster! Master Portal Step, Binding Spell, and Mystic Counter against Fantastic Four tacticians.',
    arenaTheme: 'sanctum',
    playerRoster: ['doctor-doom', 'wanda', 'doctor-strange'],
    enemyRoster: ['reed-richards', 'invisible-woman'],
    isBossMission: true,
    rewardXp: 520,
    bonusBossXp: 150,
    unlocks: ['hulk'],
    prerequisites: ['ch3-m2'],
    enemyStatScale: 1.22,
    introDialogue: [
      {
        speaker: 'Mister Fantastic',
        speakerId: 'reed-richards',
        text: 'Victor, Stephen—stop this escalation before the convergence collapses Earth!',
      },
      {
        speaker: 'Doctor Strange',
        speakerId: 'doctor-strange',
        text: 'Reed, you misunderstand who is truly holding the timeline together. Prepare yourselves.',
      },
    ],
    victoryDialogue: [
      {
        speaker: 'Doctor Doom',
        speakerId: 'doctor-doom',
        text: 'Richards retreats. And beneath the ruins, a green titan awakens to join our banner.',
      },
      {
        speaker: 'Hulk',
        speakerId: 'hulk',
        text: 'Hulk smash whoever stands in the way!',
      },
    ],
  },

  // CHAPTER 5: The Incredible Hulk
  {
    id: 'ch5-m1',
    chapterId: 'chapter-05',
    orderInChapter: 1,
    title: 'World Breaker Awakening',
    description:
      'Command all four playable heroes—Doom, Wanda, Strange, and Hulk—against Captain America and Sentry aboard the Helicarrier.',
    arenaTheme: 'helicarrier',
    playerRoster: ['doctor-doom', 'wanda', 'doctor-strange', 'hulk'],
    enemyRoster: ['captain-america', 'sentry'],
    isBossMission: true,
    rewardXp: 640,
    bonusBossXp: 160,
    prerequisites: ['ch4-m1'],
    enemyStatScale: 1.25,
    introDialogue: [
      {
        speaker: 'Captain America',
        speakerId: 'captain-america',
        text: 'Doom, Wanda, Strange—and Banner?! Stand down now before the deck gives way!',
      },
      {
        speaker: 'Hulk',
        speakerId: 'hulk',
        text: 'Hulk does not stand down! Hulk breaks shields!',
      },
    ],
    victoryDialogue: [
      {
        speaker: 'Doctor Doom',
        speakerId: 'doctor-doom',
        text: 'Our fourfold legion is forged. Ahead lies Battleworld—and every faction united against us.',
      },
    ],
  },

  // CHAPTER 6: Doomsday – The Final War
  {
    id: 'ch6-m1',
    chapterId: 'chapter-06',
    orderInChapter: 1,
    title: 'Doomsday – The Final War',
    description:
      'The decisive multi-character elimination war! Lead Doom, Hulk, Wanda, and Strange against Thor, Captain America, Thunderbolts, Fantastic Four, and X-Men.',
    arenaTheme: 'battleworld',
    playerRoster: ['doctor-doom', 'hulk', 'wanda', 'doctor-strange'],
    enemyRoster: [
      'captain-america',
      'yelena',
      'reed-richards',
      'invisible-woman',
      'cyclops',
      'magneto',
      'thor',
    ],
    isBossMission: true,
    isFinalWar: true,
    rewardXp: 1200,
    bonusBossXp: 400,
    prerequisites: ['ch5-m1'],
    enemyStatScale: 1.18,
    introDialogue: [
      {
        speaker: 'Captain America',
        speakerId: 'captain-america',
        text: 'Avengers, X-Men, Fantastic Four, Thunderbolts—hold the line together!',
      },
      {
        speaker: 'Thor',
        speakerId: 'thor',
        text: 'We finish this today, Victor Von Doom!',
      },
      {
        speaker: 'Doctor Doom',
        speakerId: 'doctor-doom',
        text: 'Let every hero come forth. No retreats. No replacements. Only Doomsday!',
      },
    ],
    victoryDialogue: [
      {
        speaker: 'Doctor Doom',
        speakerId: 'doctor-doom',
        text: 'Every champion has fallen. The fractured cosmos bows before Latveria’s coalition.',
      },
      {
        speaker: 'Doctor Strange',
        speakerId: 'doctor-strange',
        text: 'The convergence stabilizes. Balance is restored—by iron, chaos, gamma, and mystic law.',
      },
    ],
  },
];

export function getMissionById(id: string): MissionDefinition | undefined {
  return MISSIONS.find((m) => m.id === id);
}
