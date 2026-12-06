import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../src/index.css", import.meta.url), "utf8");
const app = readFileSync(new URL("../src/App.jsx", import.meta.url), "utf8");

// On a phone the Taste tools come before the map, which would otherwise fill
// the whole first screen. The rule lives in the phone block of index.css and
// needs the two class names App.jsx puts on the page.
test("on a phone, Taste puts its tools above the map", () => {
  const phone = css.slice(css.indexOf("@media (max-width: 520px)"), css.indexOf("@media print"));
  assert.match(phone, /main\.taste-first > \.content-panel \{[^}]*order: -1/);
  assert.match(app, /className=\{mode === "taste" \? "taste-first" : undefined\}/);
  assert.match(app, /className="content-panel"/);
});
