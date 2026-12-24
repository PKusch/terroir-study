import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const src = (f) => readFileSync(new URL(`../src/${f}`, import.meta.url), "utf8");

test("every diagram card can offer a larger picture, in a window that closes", () => {
  assert.match(src("Figure.jsx"), /<Enlarge title=\{title\}>\{children\}<\/Enlarge>/);
  assert.match(src("Enlarge.jsx"), /showModal\(\)/);
  assert.match(src("Enlarge.jsx"), /dialog\.current\.close\(\)/);
});
