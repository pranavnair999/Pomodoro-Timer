import { duration, formatTime } from '../core/timer.js';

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
  $('progress').textContent = `Focus sessions completed today: ${state.completed}`;
}
