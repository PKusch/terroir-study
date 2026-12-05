import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { PRINCIPLES } from "../src/data/principles.js";
import { SECTION_VISUALS } from "../src/data/sectionVisuals.js";

// Diagram titles, read from the source so the test needs no React.
const titles = new Set(["The vine's year"]);
for (const dir of ["climate", "viticulture", "winemaking", "law", "topics"]) {
  for (const f of readdirSync(new URL(`../src/${dir}/`, import.meta.url))) {
    if (!f.endsWith(".jsx")) continue;
    for (const m of readFileSync(new URL(`../src/${dir}/${f}`, import.meta.url), "utf8").matchAll(/title="([^"]+)"/g)) titles.add(m[1]);
  }
}

test("every summary card on a visual page has an icon, and every link points to a real diagram", () => {
  for (const [topic, map] of Object.entries(SECTION_VISUALS)) {
    const p = PRINCIPLES.find((x) => x.id === topic);
    assert.ok(p, topic);
    assert.deepEqual(Object.keys(map).sort(), p.sections.map((s) => s.title).sort(), `${topic}: one entry per section`);
    for (const [title, v] of Object.entries(map)) {
      assert.ok(v.icon, `${topic}: ${title} has no icon`);
      for (const t of v.see) assert.ok(titles.has(t), `${topic}: '${t}' is not a diagram title`);
    }
  }
});

test("every region-to-diagram link points to a real diagram on the right page", async () => {
  const { REGION_DIAGRAMS } = await import("../src/data/regionDiagrams.js");
  const { REGIONS } = await import("../src/data/regions.js");
  const styleTitles = new Set();
  for (const f of readdirSync(new URL("../src/styles/", import.meta.url))) {
    if (!f.endsWith(".jsx")) continue;
    for (const m of readFileSync(new URL(`../src/styles/${f}`, import.meta.url), "utf8").matchAll(/title="([^"]+)"/g)) styleTitles.add(m[1]);
  }
  for (const [region, links] of Object.entries(REGION_DIAGRAMS)) {
    assert.ok(REGIONS[region], `${region} is not a region`);
    for (const [label, tab, part, title] of links) {
      if (tab === "styles") assert.ok(styleTitles.has(title), `${region}: '${title}' is not a Styles diagram`);
      else assert.ok(titles.has(title) && PRINCIPLES.some((p) => p.id === part), `${region}: '${title}' (${part})`);
    }
  }
});

test("every diagram has a title, the idea in a sentence, and a line to remember", () => {
  const dirs = ["climate", "viticulture", "winemaking", "law", "styles", "topics"];
  let n = 0;
  for (const dir of dirs) {
    for (const f of readdirSync(new URL(`../src/${dir}/`, import.meta.url))) {
      if (!f.endsWith(".jsx")) continue;
      const s = readFileSync(new URL(`../src/${dir}/${f}`, import.meta.url), "utf8");
      // A diagram is a <Figure> (or the shared month chart, which passes the same props).
      for (const m of s.matchAll(/<(Figure|YearChart)\b([\s\S]*?)>/g)) {
        n++;
        for (const prop of ["title=", "idea=", "remember="]) assert.ok(m[2].includes(prop), `${dir}/${f}: a diagram has no ${prop.slice(0, -1)}`);
      }
    }
  }
  assert.ok(n >= 55, `only ${n} diagrams found`);
});

test("the home page's diagram index lists every diagram exactly once", async () => {
  const { DIAGRAM_INDEX } = await import("../src/data/diagramIndex.js");
  const listed = DIAGRAM_INDEX.flatMap((p) => p.titles);
  assert.equal(new Set(listed).size, listed.length, "a diagram is listed twice");
  const all = new Set(["The vine's year"]);
  for (const dir of ["climate", "viticulture", "winemaking", "law", "styles", "topics"]) {
    for (const f of readdirSync(new URL(`../src/${dir}/`, import.meta.url))) {
      if (!f.endsWith(".jsx")) continue;
      for (const m of readFileSync(new URL(`../src/${dir}/${f}`, import.meta.url), "utf8").matchAll(/<(?:Figure|YearChart)\b[\s\S]*?title="([^"]+)"/g)) all.add(m[1]);
    }
  }
  assert.deepEqual([...all].filter((t) => !listed.includes(t)), [], "missing from the index");
  assert.deepEqual(listed.filter((t) => !all.has(t)), [], "in the index but not a diagram");
});

test("a diagram knows the regions that link to it", async () => {
  const { regionsFor } = await import("../src/data/regionDiagrams.js");
  assert.ok(regionsFor("Slope and aspect").includes("mosel"));
  assert.ok(regionsFor("Weather and disease").includes("tokaj"));
  assert.deepEqual(regionsFor("No such diagram"), []);
});

test("the diagram of the day changes daily and covers every diagram", async () => {
  const { diagramOfTheDay, DIAGRAM_INDEX } = await import("../src/data/diagramIndex.js");
  const total = DIAGRAM_INDEX.reduce((n, p) => n + p.titles.length, 0);
  const a = diagramOfTheDay(new Date(2026, 10, 30)), b = diagramOfTheDay(new Date(2026, 11, 1));
  assert.notEqual(a.title, b.title);
  assert.deepEqual(diagramOfTheDay(new Date(2026, 10, 30, 23, 59)), a, "same all day");
  const seen = new Set();
  for (let i = 0; i < total; i++) seen.add(diagramOfTheDay(new Date(2026, 0, 1 + i)).title);
  assert.equal(seen.size, total);
});

test("the revision sheet holds every diagram's Remember line, and is current", async () => {
  const { execFileSync } = await import("node:child_process");
  execFileSync(process.execPath, [new URL("../scripts/build-remember.mjs", import.meta.url).pathname, "--check"]);
  const { REMEMBER } = await import("../src/data/remember.js");
  const { DIAGRAM_INDEX } = await import("../src/data/diagramIndex.js");
  assert.equal(REMEMBER.reduce((n, p) => n + p.lines.length, 0), DIAGRAM_INDEX.reduce((n, p) => n + p.titles.length, 0));
  for (const p of REMEMBER) for (const [t, line] of p.lines) assert.ok(line.length > 30, `${t}: line too short`);
});

test("every diagram can be opened on its own by title, and the lookup is current", async () => {
  const { execFileSync } = await import("node:child_process");
  execFileSync(process.execPath, [new URL("../scripts/build-diagram-registry.mjs", import.meta.url).pathname, "--check"]);
  const src = readFileSync(new URL("../src/data/diagramRegistry.js", import.meta.url), "utf8");
  const keys = [...src.matchAll(/^  ("[^"]+"):/gm)].map((m) => JSON.parse(m[1]));
  const { DIAGRAM_INDEX } = await import("../src/data/diagramIndex.js");
  assert.deepEqual(keys.sort(), DIAGRAM_INDEX.flatMap((p) => p.titles).sort());
});
