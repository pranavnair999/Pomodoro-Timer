import * as timer from './core/timer.js';
import { load, save } from './services/storage.js';
import { chime, unlock } from './services/sound.js';
import { render, renderJournal } from './ui/view.js';
import { createEntry } from './core/journal.js';

const today = new Date().toDateString();
const saved = load();
let settings = { ...timer.DEFAULTS, ...saved.settings };
let state = timer.createState(settings, 'focus', saved.day === today ? saved.completed : 0);
let log = saved.day === today ? saved.log ?? [] : [];
let distractions = 0;
const intent = document.getElementById('intent');

function update(next) {
  state = next;
  save({ settings, completed: state.completed, day: today, log });
  render(state, settings);
  renderJournal(log, distractions);
}

const actions = {
  toggle() {
    unlock();
    update(state.endsAt ? timer.pause(state, Date.now()) : timer.start(state, Date.now()));
  },
  reset() {
    distractions = 0;
    update(timer.createState(settings, state.phase, state.completed));
  },
  skip() {
    distractions = 0;
    update(timer.advance(state, settings, { count: false }));
  },
  distract() {
    if (state.phase !== 'focus' || !state.endsAt) return;
    distractions += 1;
    renderJournal(log, distractions);
  },
};

for (const [id, action] of Object.entries(actions)) {
  document.getElementById(id).addEventListener('click', action);
}

const keys = { Space: 'toggle', KeyR: 'reset', KeyS: 'skip', KeyD: 'distract' };
document.addEventListener('keydown', (event) => {
  const action = keys[event.code];
  const onControl = event.target.closest('input, button, summary');
  if (!action || onControl || event.ctrlKey || event.metaKey || event.repeat) return;
  event.preventDefault();
  actions[action]();
});

const form = document.getElementById('settings');
for (const [name, value] of Object.entries(settings)) form.elements[name].value = value;
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const entries = [...new FormData(form)].map(([key, value]) => [key, Number(value)]);
  settings = Object.fromEntries(entries);
  distractions = 0;
  update(timer.createState(settings, state.phase, state.completed));
});

setInterval(() => {
  if (!state.endsAt) return;
  const result = timer.tick(state, settings, Date.now());
  if (result.finished) {
    chime();
    if (state.phase === 'focus') {
      log.push(createEntry(intent.value, settings.focus, distractions, Date.now()));
      distractions = 0;
      intent.value = '';
    }
  }
  update(result.state);
}, 250);

render(state, settings);
renderJournal(log, distractions);
