/** Pure timer state machine: no DOM, no storage, no clock of its own. */
export const DEFAULTS = Object.freeze({ focus: 25, short: 5, long: 15, rounds: 4 });

export const duration = (phase, settings) => settings[phase] * 60_000;

export function createState(settings = DEFAULTS, phase = 'focus', completed = 0) {
  return { phase, completed, remaining: duration(phase, settings), endsAt: null };
}

export function start(state, now) {
  return state.endsAt ? state : { ...state, endsAt: now + state.remaining };
}

export function pause(state, now) {
  return state.endsAt
    ? { ...state, remaining: Math.max(0, state.endsAt - now), endsAt: null }
    : state;
}

/** Move to the next phase. A skipped focus session is not counted. */
export function advance(state, settings, { count = true } = {}) {
  if (state.phase !== 'focus') return createState(settings, 'focus', state.completed);
  const completed = state.completed + (count ? 1 : 0);
  const isLong = count && completed % settings.rounds === 0;
  return createState(settings, isLong ? 'long' : 'short', completed);
}

/** Derive time left from a deadline, so throttled background tabs never drift. */
export function tick(state, settings, now) {
  if (!state.endsAt) return { state, finished: false };
  const remaining = state.endsAt - now;
  if (remaining > 0) return { state: { ...state, remaining }, finished: false };
  return { state: advance(state, settings), finished: true };
}

export function formatTime(ms) {
  const total = Math.ceil(ms / 1000);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
}
