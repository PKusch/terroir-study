import test from "node:test";
import assert from "node:assert/strict";
import { buildDeck, toLearn, answer, loadKnown, saveKnown } from "../src/recall.js";
import { REMEMBER } from "../src/data/remember.js";

const deck = buildDeck(REMEMBER);

test("every line to remember becomes one card", () => {
  assert.equal(deck.length, REMEMBER.reduce((n, p) => n + p.lines.length, 0));
  assert.equal(new Set(deck.map((c) => c.key)).size, deck.length);
});

test("a card you knew is set aside; one you did not comes round again", () => {
  let known = new Set();
  let queue = toLearn(deck, known);
  const first = queue[0], second = queue[1];
  ({ queue, known } = answer(queue, known, false));
  assert.equal(queue[0], second);
  assert.equal(queue.at(-1), first);
  ({ queue, known } = answer(queue, known, true));
  assert.ok(known.has(second.key));
  assert.equal(toLearn(deck, known).length, deck.length - 1);
});

test("what you knew is kept, and a broken store starts afresh", () => {
  const mem = { v: null, getItem() { return this.v; }, setItem(_, v) { this.v = v; } };
  saveKnown(new Set(["a", "b"]), mem);
  assert.deepEqual([...loadKnown(mem)], ["a", "b"]);
  mem.v = "{not json";
  assert.equal(loadKnown(mem).size, 0);
});
