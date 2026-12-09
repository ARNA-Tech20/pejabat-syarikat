// Daily Challenge seed for a Suika-style merge-drop game (Gabung Kuih).
// Every player gets the SAME drop sequence on the same UTC day, so scores
// are comparable and there is a reason to come back tomorrow.
// Pure functions, no dependencies. Ported 1:1 to DailyChallenge.cs.
'use strict';

// FNV-1a 32-bit hash of an ASCII string -> uint32
function fnv1a(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i) & 0xff;
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

// Mulberry32 PRNG -> function returning floats in [0, 1)
function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a) >>> 0;
    t = ((t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t) >>> 0;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// "YYYY-MM-DD" in UTC, so every timezone shares the same daily puzzle.
function utcDayKey(date) {
  return date.toISOString().slice(0, 10);
}

function seedForDay(dayKey) {
  return fnv1a('daily:' + dayKey);
}

// Only the smallest tiers are droppable (larger ones come from merging).
const DEFAULT_WEIGHTS = [30, 25, 20, 15, 10];

// Returns `count` tier indices. Never more than `maxRepeat` identical tiers
// in a row, so a seeded day can't open with an unfair streak.
function dropSequence(seed, count, weights = DEFAULT_WEIGHTS, maxRepeat = 2) {
  const rng = mulberry32(seed);
  const total = weights.reduce((s, w) => s + w, 0);
  const out = [];
  for (let i = 0; i < count; i++) {
    let roll = rng() * total;
    let tier = 0;
    while (tier < weights.length - 1 && roll >= weights[tier]) {
      roll -= weights[tier];
      tier++;
    }
    const n = out.length;
    if (n >= maxRepeat && out.slice(n - maxRepeat).every((x) => x === tier)) {
      tier = (tier + 1) % weights.length;
    }
    out.push(tier);
  }
  return out;
}

module.exports = { fnv1a, mulberry32, utcDayKey, seedForDay, dropSequence, DEFAULT_WEIGHTS };
