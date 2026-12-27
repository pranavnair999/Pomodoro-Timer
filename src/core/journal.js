/** Pure helpers for the daily session log. */
export function createEntry(intent, minutes, interruptions, finishedAt) {
  return { intent: intent.trim() || 'Untitled session', minutes, interruptions, finishedAt };
}

export function summarize(log) {
  const minutes = log.reduce((sum, e) => sum + e.minutes, 0);
  const interruptions = log.reduce((sum, e) => sum + e.interruptions, 0);
  const clean = log.filter((e) => e.interruptions === 0).length;
  return { minutes, interruptions, clean };
}
