import test from 'node:test';
import assert from 'node:assert/strict';
import { createEntry, summarize } from '../src/core/journal.js';

test('blank intentions get a default title', () => {
  assert.equal(createEntry('  ', 25, 0, 0).intent, 'Untitled session');
});

test('summarizes a day of sessions', () => {
  const log = [createEntry('a', 25, 0, 0), createEntry('b', 25, 2, 0)];
  assert.deepEqual(summarize(log), { minutes: 50, interruptions: 2, clean: 1 });
});
