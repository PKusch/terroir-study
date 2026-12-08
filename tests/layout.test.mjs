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
  assert.match(app, /mode === "taste" \? "taste-first"/);
  assert.match(app, /className="content-panel"/);
});

// On a phone the quiz shows the map only for questions answered on it.
test("on a phone, the quiz hides the map unless the question needs it", () => {
  const phone = css.slice(css.indexOf("@media (max-width: 520px)"), css.indexOf("@media print"));
  assert.match(phone, /main\.quiz-no-map > \.map-block \{[^}]*display: none/);
  assert.match(app, /mode === "quiz" && !quizMapQ \? "quiz-no-map"/);
  assert.match(app, /className="map-block"/);
  const quiz = readFileSync(new URL("../src/QuizMode.jsx", import.meta.url), "utf8");
  assert.match(quiz, /onQuestionKind\?\.\(isMapQ\)/);
});

// On a phone, picking a region in Explore or Connect brings its notes into view.
test("on a phone, picking a region scrolls to its notes", () => {
  assert.match(app, /\(mode !== "explore" && mode !== "connect"\) \|\| !window\.matchMedia\?\.\("\(max-width: 520px\)"\)\.matches/);
  assert.match(app, /querySelector\("\.region-heading"\)\?\.scrollIntoView/);
  assert.match(app, /<h2 className="region-heading"/);
  assert.equal((app.match(/showNotesOnPhone\(\)/g) ?? []).length, 2, "both the map and the region buttons scroll");
});

// On a phone the quiz's twenty filter buttons give way to one dropdown, and
// keyboard hints hide on touch screens.
test("on a phone, the quiz filters are a dropdown and key hints are hidden on touch", () => {
  const phone = css.slice(css.indexOf("@media (max-width: 520px)"), css.indexOf("@media print"));
  assert.match(phone, /\.quiz-filter-pills \{[^}]*display: none/);
  assert.match(phone, /\.quiz-filter-select \{[^}]*display: flex/);
  assert.match(css, /@media \(hover: none\) and \(pointer: coarse\) \{\s*\.key-hint \{[^}]*display: none/);
  for (const f of ["QuizMode.jsx", "MockExam.jsx", "MapDrill.jsx"]) {
    const src = readFileSync(new URL(`../src/${f}`, import.meta.url), "utf8");
    assert.match(src, /className="key-hint"/, `${f} marks its keyboard hint`);
  }
});
