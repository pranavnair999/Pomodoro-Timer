import { duration, formatTime } from '../core/timer.js';
import { summarize } from '../core/journal.js';

const LABELS = { focus: 'Focus', short: 'Short break', long: 'Long break' };
const $ = (id) => document.getElementById(id);

export function render(state, settings) {
  const time = formatTime(state.remaining);
  document.body.dataset.phase = state.phase;
  document.title = `${time} · ${LABELS[state.phase]}`;
  $('phase').textContent = LABELS[state.phase];
  $('time').textContent = time;
  $('dial').style.setProperty('--left', state.remaining / duration(state.phase, settings));
  $('toggle').textContent = state.endsAt ? 'Pause' : 'Start';
  $('distract').disabled = state.phase !== 'focus' || !state.endsAt;
}

export function renderJournal(log, distractions) {
  $('distractions').textContent = distractions;
  const { minutes, interruptions, clean } = summarize(log);
  $('summary').textContent = log.length
    ? `${minutes} focus minutes, ${clean} of ${log.length} sessions uninterrupted, ${interruptions} interruptions`
    : 'Finish a focus session to start your log.';
  $('log').replaceChildren(...[...log].reverse().map((entry) => {
    const item = document.createElement('li');
    const title = document.createElement('strong');
    const meta = document.createElement('span');
    const at = new Date(entry.finishedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    title.textContent = entry.intent;
    meta.textContent = `${at}, ${entry.minutes} min, interruptions: ${entry.interruptions}`;
    item.append(title, meta);
    return item;
  }));
}
