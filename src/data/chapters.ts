import { ChapterDefinition } from '../game/types';

export const CHAPTERS: ChapterDefinition[] = [
  {
    id: 'chapter-01',
    number: 1,
    title: 'Rise of Doom',
    subtitle: 'Latveria Reclaimed',
    summary:
      'Victor Von Doom fends off challengers inside Castle Doomstadt, mastering armored strikes, mystic shields, and plasma blasts.',
    accentColor: '#10b981',
    arenaTheme: 'latveria',
  },
  {
    id: 'chapter-02',
    number: 2,
    title: 'God of Thunder',
    subtitle: 'Storm Over the Bifrost',
    summary:
      'Asgardian might descends to challenge Doom’s sovereignty. Survive Thor’s lightning tempest to earn an unexpected ally.',
    accentColor: '#38bdf8',
    arenaTheme: 'bifrost',
    recruitReward: 'wanda',
  },
  {
    id: 'chapter-03',
    number: 3,
    title: 'The Scarlet Witch',
    subtitle: 'Chaos & Allegiance',
    summary:
      'Wanda Maximoff joins the fray. Combine Doom’s frontline armor with Scarlet Witch’s ranged chaos magic via real-time switching.',
    accentColor: '#f43f5e',
    arenaTheme: 'sokovia',
    recruitReward: 'doctor-strange',
  },
  {
    id: 'chapter-04',
    number: 4,
    title: 'Master of the Mystic Arts',
    subtitle: 'Sanctum Contested',
    summary:
      'Doctor Strange opens the Sanctum’s portals against the Fantastic Four vanguard, unlocking dimensional bindings and counter-spells.',
    accentColor: '#f59e0b',
    arenaTheme: 'sanctum',
    recruitReward: 'hulk',
  },
  {
    id: 'chapter-05',
    number: 5,
    title: 'The Incredible Hulk',
    subtitle: 'World Breaker Unleashed',
    summary:
      'The complete four-member coalition tests its heavy power and team synergy against Captain America and Sentry before the final war.',
    accentColor: '#22c55e',
    arenaTheme: 'helicarrier',
  },
  {
    id: 'chapter-06',
    number: 6,
    title: 'Doomsday – The Final War',
    subtitle: 'Shattered Battleworld',
    summary:
      'All four champions stand against the united Avengers, Thunderbolts, Fantastic Four, and X-Men in a relentless elimination clash.',
    accentColor: '#a855f7',
    arenaTheme: 'battleworld',
  },
];
