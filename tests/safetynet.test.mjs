import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../src/App.jsx", import.meta.url), "utf8");

test("a broken screen is caught, and the mock exam is kept out of the part that resets", () => {
  const start = app.indexOf("<SafetyNet key={`${mode}-${restored}`}>");
  const end = app.indexOf("</SafetyNet>", start);
  assert.ok(start > 0 && end > start);
  const inside = app.slice(start, end);
  for (const screen of ["HomePage", "PrinciplesPanel", "ExplorePanel", "ConnectionChain", "TastePanel", "MapDrill", "StylesPanel", "WrittenPractice", "QuizMode"])
    assert.ok(inside.includes(`<${screen}`), screen);
  // A paper in progress must survive a change of tab, so it has its own net.
  assert.ok(!inside.includes("<MockExam"));
  assert.match(app, /<SafetyNet><MockExam/);
});

test("the map, the print sheet and the progress panel each have a net of their own", () => {
  const before = (what) => app.lastIndexOf("<SafetyNet", app.indexOf(what)) > app.lastIndexOf("</SafetyNet>", app.indexOf(what));
  for (const what of ["<CountryMap", "<DetailMap", "<PrintSheet", "<BackupPanel"]) assert.ok(before(what), what);
});
