import strings from "./strings";
import arrays from "./arrays";
import math from "./math";
import recursion from "./recursion";
import hashing from "./hashing";
import matrices from "./matrices";
import stacks from "./stacks";
import { HIDDEN_TESTS } from "./tests";

export const LANGUAGES = [
  { id: "java", label: "Java", file: "Main.java" },
  { id: "python", label: "Python", file: "main.py" },
  { id: "cpp", label: "C++", file: "main.cpp" },
];

// The pool of challenge sets. Each set has 3 problems around one theme.
export const SETS = [strings, arrays, math, recursion, hashing, matrices, stacks];

// Examples are shown to the user; hidden tests only run when they press Run.
export const testsFor = (problem) => [
  ...problem.examples.map((ex, i) => ({ name: `Example ${i + 1}`, input: ex.input, output: ex.output, hidden: false })),
  ...(HIDDEN_TESTS[problem.id] ?? []).map((t, i) => ({ name: `Hidden test ${i + 1}`, input: t.input, output: t.output, hidden: true })),
];

// Small seeded random number generator, so every visitor gets the same "random" order.
const mulberry32 = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Days are grouped into blocks of SETS.length. Inside a block every set appears exactly once,
// in a shuffled order, so the daily pick looks random but nothing repeats until the pool is used up.
const blockOrder = (block) => {
  const rand = mulberry32(block * 7919 + 20260);
  const order = SETS.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
};

// Whole days since 1970-01-01 for the visitor's local calendar date.
const dayNumber = (date) =>
  Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);

export const setForDate = (date = new Date()) => {
  const day = dayNumber(date);
  const size = SETS.length;
  const block = Math.floor(day / size);
  const order = blockOrder(block);
  // Never show the same set on the last day of one block and the first day of the next.
  if (order[0] === blockOrder(block - 1)[size - 1]) [order[0], order[1]] = [order[1], order[0]];
  return SETS[order[day - block * size]];
};

// YYYY-MM-DD in local time. Used to key "solved" progress to a single day.
export const dateKey = (date = new Date()) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
