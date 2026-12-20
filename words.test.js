import { test } from 'node:test';
import assert from 'node:assert/strict';
import { words } from './words.js';

test('splits a title and ignores surrounding whitespace', () => {
  assert.deepEqual(words('  A   short title  '), ['A', 'short', 'title']);
});
