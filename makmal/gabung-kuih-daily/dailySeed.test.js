'use strict';
const test = require('node:test');
const assert = require('node:assert');
const d = require('./dailySeed');

test('FNV-1a matches known vectors', () => {
  assert.strictEqual(d.fnv1a(''), 0x811c9dc5);
  assert.strictEqual(d.fnv1a('a'), 0xe40c292c);
  assert.strictEqual(d.fnv1a('foobar'), 0xbf9cf968);
});

test('UTC day key ignores local timezone', () => {
  assert.strictEqual(d.utcDayKey(new Date('2026-12-09T23:30:00-08:00')), '2026-12-10');
  assert.strictEqual(d.utcDayKey(new Date('2026-12-10T05:00:00+08:00')), '2026-12-09');
});

test('same day -> same sequence; different day -> different sequence', () => {
  const a = d.dropSequence(d.seedForDay('2026-12-09'), 50);
  const b = d.dropSequence(d.seedForDay('2026-12-09'), 50);
  const c = d.dropSequence(d.seedForDay('2026-12-10'), 50);
  assert.deepStrictEqual(a, b);
  assert.notDeepStrictEqual(a, c);
});

test('tiers stay in range and never repeat more than twice in a row', () => {
  for (let day = 1; day <= 365; day++) {
    const key = new Date(Date.UTC(2027, 0, day)).toISOString().slice(0, 10);
    const seq = d.dropSequence(d.seedForDay(key), 200);
    for (let i = 0; i < seq.length; i++) {
      assert.ok(seq[i] >= 0 && seq[i] < d.DEFAULT_WEIGHTS.length);
      if (i >= 2) assert.ok(!(seq[i] === seq[i - 1] && seq[i] === seq[i - 2]), key + ' @' + i);
    }
  }
});

test('distribution roughly follows weights (small tiers most common)', () => {
  const counts = [0, 0, 0, 0, 0];
  const seq = d.dropSequence(12345, 100000);
  seq.forEach((t) => counts[t]++);
  for (let i = 1; i < counts.length; i++) assert.ok(counts[i - 1] > counts[i], counts.join(','));
});

test('golden vector shared with DailyChallenge.cs', () => {
  const seed = d.seedForDay('2026-12-09');
  assert.strictEqual(seed, GOLDEN.seed);
  assert.deepStrictEqual(d.dropSequence(seed, 12), GOLDEN.first12);
});

// Filled from the JS reference; the C# port must print the same values.
const GOLDEN = { seed: 285355262, first12: [2, 2, 1, 0, 2, 1, 0, 2, 1, 0, 0, 1] };
