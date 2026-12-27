import test from 'node:test';
import assert from 'node:assert/strict';
import * as t from '../src/core/timer.js';

const s = t.DEFAULTS;

test('pause keeps the exact time left', () => {
  const paused = t.pause(t.start(t.createState(), 0), 10_000);
  assert.equal(paused.remaining, 25 * 60_000 - 10_000);
  assert.equal(paused.endsAt, null);
});

test('a late tick still finishes the session', () => {
  const { state, finished } = t.tick(t.start(t.createState(), 0), s, 99 * 60_000);
  assert.equal(finished, true);
  assert.equal(state.phase, 'short');
  assert.equal(state.completed, 1);
});

test('every fourth session earns a long break', () => {
  assert.equal(t.advance(t.createState(s, 'focus', 3), s).phase, 'long');
});

test('skipping does not count a session', () => {
  assert.equal(t.advance(t.createState(), s, { count: false }).completed, 0);
});

test('formats time', () => {
  assert.equal(t.formatTime(61_000), '01:01');
  assert.equal(t.formatTime(500), '00:01');
});
