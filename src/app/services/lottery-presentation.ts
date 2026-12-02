import type { LotteryState } from './lottery.service';

/** Use server time, then subtract time spent locally since receiving the response. */
export function remainingRevealMs(state: LotteryState | null, now = Date.now()): number {
  if (!state?.presentation || typeof state.serverTime !== 'number') return 0;
  return Math.max(0, Math.min(10000, state.presentation.revealAt - state.serverTime - Math.max(0, now - (state.receivedAt ?? now))));
}

/** Keep a selected winner out of the visible board/history until its reveal. */
export function beforeReveal(state: LotteryState): LotteryState {
  const presentation = state.presentation;
  if (!presentation) return state;
  const entry = state.history.find(item => item.requestId === presentation.id);
  if (!entry) return state;
  const winners = [...state.winners];
  if (entry.replacedWinner) winners[presentation.slot] = entry.replacedWinner;
  else winners.splice(presentation.slot, 1);
  return { ...state, winners, history: state.history.filter(item => item.requestId !== presentation.id) };
}
