import * as timer from './core/timer.js';
import { load, save } from './services/storage.js';
import { chime, unlock } from './services/sound.js';
import { render } from './ui/view.js';

const today = new Date().toDateString();
const saved = load();
let settings = { ...timer.DEFAULTS, ...saved.settings };
let state = timer.createState(settings, 'focus', saved.day === today ? saved.completed : 0);

function update(next) {
  state = next;
  save({ settings, completed: state.completed, day: today });
  render(state, settings);
}

const actions = {
  toggle() {
    unlock();
    update(state.endsAt ? timer.pause(state, Date.now()) : timer.start(state, Date.now()));
  },
  reset: () => update(timer.createState(settings, state.phase, state.completed)),
  skip: () => update(timer.advance(state, settings, { count: false })),
};

for (const [id, action] of Object.entries(actions)) {
  document.getElementById(id).addEventListener('click', action);
}

const keys = { Space: 'toggle', KeyR: 'reset', KeyS: 'skip' };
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
  update(timer.createState(settings, state.phase, state.completed));
});

setInterval(() => {
  if (!state.endsAt) return;
  const result = timer.tick(state, settings, Date.now());
  if (result.finished) chime();
  update(result.state);
}, 250);

render(state, settings);
