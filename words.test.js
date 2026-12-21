import { test } from 'node:test';
import assert from 'node:assert/strict';
import { words } from './words.js';

test('splits a title and ignores surrounding whitespace', () => {
  assert.deepEqual(words('  A   short title  '), ['A', 'short', 'title']);
});

test('returns an empty array for an empty title', () => {
  assert.deepEqual(words(''), []);
});

test('returns an empty array for a whitespace-only title', () => {
  assert.deepEqual(words('  \t\n  '), []);
});
