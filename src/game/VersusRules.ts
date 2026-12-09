import { FighterId, VersusMatchSnapshot } from './types';

export const VERSUS_MAX_ROUNDS = 5;
export const VERSUS_WINS_REQUIRED = 3;

export function createVersusMatchState(
  winsRequired = VERSUS_WINS_REQUIRED,
  maxRounds = VERSUS_MAX_ROUNDS
): VersusMatchSnapshot {
  return {
    enabled: true,
    winsRequired,
    maxRounds,
    currentRound: 1,
    playerWins: 0,
    enemyWins: 0,
    roundHistory: [],
    lastRoundWinner: null,
    matchWinner: null,
  };
}

export function recordVersusRoundWin(
  state: VersusMatchSnapshot,
  winner: 'player' | 'enemy'
): VersusMatchSnapshot {
  if (state.matchWinner) return state;

  const playerWins = state.playerWins + (winner === 'player' ? 1 : 0);
  const enemyWins = state.enemyWins + (winner === 'enemy' ? 1 : 0);
  const roundHistory = [...state.roundHistory, winner];

  let matchWinner: 'player' | 'enemy' | null = null;
  if (playerWins >= state.winsRequired) {
    matchWinner = 'player';
  } else if (enemyWins >= state.winsRequired) {
    matchWinner = 'enemy';
  } else if (roundHistory.length >= state.maxRounds) {
    matchWinner = playerWins >= enemyWins ? 'player' : 'enemy';
  }

  return {
    ...state,
    playerWins,
    enemyWins,
    roundHistory,
    lastRoundWinner: winner,
    matchWinner,
  };
}

export function advanceVersusNextRound(state: VersusMatchSnapshot): VersusMatchSnapshot {
  if (state.matchWinner || state.currentRound >= state.maxRounds) {
    return state;
  }
  return {
    ...state,
    currentRound: state.currentRound + 1,
    lastRoundWinner: null,
  };
}

export function pickComputerFighter(
  allIds: FighterId[],
  playerFighterId: FighterId,
  randomFn: () => number = Math.random,
  allowMirror = false
): FighterId {
  if (allIds.length === 0) return 'thor';
  const pool =
    !allowMirror && allIds.length > 1
      ? allIds.filter((id) => id !== playerFighterId)
      : allIds;
  const r = Math.min(0.999999, Math.max(0, randomFn()));
  const idx = Math.floor(r * pool.length);
  return pool[idx] ?? pool[0];
}

export const ROUND_ANNOUNCE_MS = 800;
export const ROUND_FIGHT_MS = 650;
export const KO_FLASH_MS = 950;
export const VERSUS_ROUND_END_TOTAL_MS = 2100;
export const MATCH_KO_END_TOTAL_MS = 1650;

export function getVersusRoundCallout(roundNumber: number, maxRounds: number): string {
  if (roundNumber >= maxRounds) {
    return 'FINAL ROUND';
  }
  return `ROUND ${roundNumber}`;
}

export function resolveRoundFightBanner(
  elapsedInFightMs: number,
  versus: Pick<VersusMatchSnapshot, 'enabled' | 'currentRound' | 'maxRounds'> | null
): { text: string; phase: 'round' | 'fight'; totalMs: number } {
  if (versus?.enabled) {
    const totalMs = ROUND_ANNOUNCE_MS + ROUND_FIGHT_MS;
    if (elapsedInFightMs < ROUND_ANNOUNCE_MS) {
      return {
        text: getVersusRoundCallout(versus.currentRound, versus.maxRounds),
        phase: 'round',
        totalMs,
      };
    }
    return {
      text: 'FIGHT!',
      phase: 'fight',
      totalMs,
    };
  }

  return {
    text: 'FIGHT!',
    phase: 'fight',
    totalMs: ROUND_FIGHT_MS,
  };
}

export function resolveKoBannerText(
  remainingMs: number,
  totalMs: number,
  winnerName: string | null,
  finishedRound: number | null,
  isMatchOver: boolean
): string {
  const safeTotal = Math.max(1, totalMs);
  const elapsedMs = Math.max(0, safeTotal - remainingMs);
  if (elapsedMs < KO_FLASH_MS) {
    return 'K.O.!';
  }
  if (!isMatchOver && finishedRound && winnerName) {
    return `${winnerName.toUpperCase()} WINS ROUND ${finishedRound}`;
  }
  if (winnerName) {
    return `${winnerName.toUpperCase()} WINS!`;
  }
  return 'K.O.!';
}

