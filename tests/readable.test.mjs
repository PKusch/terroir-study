import test from "node:test";
import assert from "node:assert/strict";
import { contrast, inkOn, readable } from "../src/readable.js";
import { REGIONS } from "../src/data/regions.js";

test("every region's name can be read on the dark page and on a card", () => {
  for (const [key, r] of Object.entries(REGIONS))
    for (const b of ["#141212", "#1f1c18"]) assert.ok(contrast(readable(r.color), b) >= 4.5, `${key} on ${b}`);
});

test("a colour that already reads well is left alone", () => {
  assert.equal(readable("#c4a962"), "#c4a962");
});

test("text on a coloured block takes the ink that reads better", () => {
  assert.equal(inkOn("#722F37"), "#ffffff");
  assert.equal(inkOn("#C4A962"), "#1a1a1a");
});
