import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PLACES } from "../src/data/places.js";
import { pathFor, projectionFor } from "../src/data/projections.js";
import { zoomViewBox } from "../src/zoom.js";
import { placeLabels, linesOf } from "../src/labels.js";

test("on every zoomed map, no name overlaps another or runs off the edge", () => {
  const bad = [];
  for (const [key, places] of Object.entries(PLACES)) {
    const project = projectionFor(key);
    const points = Object.entries(places).map(([name, [lon, lat]]) => ({ name, at: project(lon, lat) }));
    const vb = zoomViewBox(pathFor(key).d, 0.35, 50, points.map((p) => p.at));
    const placed = placeLabels(points, vb, vb.w / 32, vb.w / 110);
    placed.forEach(({ name, box: a }, i) => {
      if (a.x < vb.x || a.y < vb.y || a.x + a.w > vb.x + vb.w || a.y + a.h > vb.y + vb.h) bad.push(`${key}: ${name} runs off`);
      for (const { name: other, box: b } of placed.slice(i + 1)) {
        if (a.x < b.x + b.w - 0.01 && b.x < a.x + a.w - 0.01 && a.y < b.y + b.h - 0.01 && b.y < a.y + a.h - 0.01) bad.push(`${key}: ${name} × ${other}`);
      }
    });
  }
  assert.deepEqual(bad, []);
});

test("a long name breaks at its brackets and keeps every word", () => {
  assert.equal(linesOf("Sonoma (Russian River Valley, Dry Creek Valley)").join(" "), "Sonoma (Russian River Valley, Dry Creek Valley)");
  assert.deepEqual(linesOf("Rioja Oriental (Rioja Baja)"), ["Rioja Oriental", "(Rioja Baja)"]);
});

test("in the quiz, no map prints a river or a name that gives the answer away", () => {
  for (const m of ["Austria", "France", "Germany", "Hungary", "Italy", "Portugal", "Spain"]) {
    const lines = readFileSync(new URL(`../src/${m}Map.jsx`, import.meta.url), "utf8").split("\n");
    for (const line of lines.filter((l) => /<text \{\.\.\.RIVER\}|>Lisboa<|Madeira ·/.test(l))) assert.match(line, /quizMode/, `${m}: ${line.trim().slice(0, 80)}`);
  }
});
