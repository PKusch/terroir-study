import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const src = (f) => readFileSync(new URL(`../src/${f}`, import.meta.url), "utf8");

// The Written tab is taken down when you open another tab, so an answer held
// only by the screen itself would be gone on the way back.
test("a written answer outlives a trip to another tab", () => {
  for (const f of ["WrittenPractice.jsx", "FullWritten.jsx"]) {
    assert.match(src(f), /useDraft\("[a-z]+-answers?"/, f);
    assert.doesNotMatch(src(f), /useState/, f);
  }
});

test("moving on from an unfinished written answer takes a second press", () => {
  for (const f of ["WrittenPractice.jsx", "FullWritten.jsx"]) assert.match(src(f), /onClick=\{writing \? clickNext/, f);
});
