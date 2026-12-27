const KEY = 'pomodoro:v1';

/** Storage can be blocked or corrupt, so both directions fail safely. */
export function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? {};
  } catch {
    return {};
  }
}

export function save(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // The timer still works without persistence.
  }
}
