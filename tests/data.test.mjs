import { test } from "node:test";
import assert from "node:assert/strict";

import { REGIONS as FRANCE_REGIONS } from "../src/data/france.js";
import { REGIONS, COUNTRIES } from "../src/data/regions.js";
import { ITALY_REGIONS } from "../src/data/italy.js";
import { QUIZ_QUESTIONS } from "../src/data/quiz.js";
import { FRANCE_REGION_PATHS } from "../src/data/france-map.js";
import { ITALY_REGION_PATHS } from "../src/data/italy-map.js";
import { SPAIN_REGIONS } from "../src/data/spain.js";
import { SPAIN_REGION_PATHS } from "../src/data/spain-map.js";
import { GERMANY_REGIONS } from "../src/data/germany.js";
import { GERMANY_REGION_PATHS } from "../src/data/germany-map.js";
import { AUSTRIA_REGIONS } from "../src/data/austria.js";
import { AUSTRIA_REGION_PATHS } from "../src/data/austria-map.js";
import { PORTUGAL_REGIONS } from "../src/data/portugal.js";
import { PORTUGAL_REGION_PATHS } from "../src/data/portugal-map.js";
import { HUNGARY_REGIONS } from "../src/data/hungary.js";
import { HUNGARY_REGION_PATHS } from "../src/data/hungary-map.js";
import { GREECE_REGIONS } from "../src/data/greece.js";
import { GREECE_REGION_PATHS } from "../src/data/greece-map.js";
import { NEW_WORLD_REGION_PATHS } from "../src/data/newworld-map.js";
import { NEW_WORLD_REGIONS } from "../src/data/newworld.js";

// The map, the region facts and the quiz are three files that have to agree.
// These checks run before every build so a typo in a region key or an answer
// index cannot reach the published site.

const REQUIRED = ["name", "climate", "climateDetail", "keyGrapes", "subRegions", "soils", "viticultureNotes", "winemaking", "typicalStyle", "qualityLevels", "whyConnection", "color"];

const checkRegions = (regions) => {
  for (const [key, r] of Object.entries(regions)) {
    for (const f of REQUIRED) assert.ok(r[f] !== undefined && r[f] !== "", `${key}.${f} is missing`);
    assert.ok(Array.isArray(r.keyGrapes.red) && Array.isArray(r.keyGrapes.white), `${key}.keyGrapes needs red and white lists`);
    assert.ok(r.keyGrapes.red.length + r.keyGrapes.white.length > 0, `${key} names no grapes`);
    assert.ok(r.subRegions.length > 0 && r.qualityLevels.length > 0, `${key} needs sub-regions and quality levels`);
    assert.match(r.color, /^#[0-9A-Fa-f]{6}$/, `${key}.color is not a hex colour`);
  }
};

// A polygon is one or more closed sub-paths: "M x,y L x,y ... Z" (Southern Italy
// draws the mainland and Sicily as two sub-paths in one shape).
const POLYGON = /^M[\d.]+,[\d.]+( L[\d.]+,[\d.]+)+ Z( M[\d.]+,[\d.]+( L[\d.]+,[\d.]+)+ Z)*$/;

const checkPaths = (paths, regions) => {
  assert.deepEqual(Object.keys(paths).sort(), Object.keys(regions).sort());
  for (const [key, p] of Object.entries(paths)) {
    assert.match(p.d, POLYGON, `${key} polygon is malformed`);
    assert.equal(p.label.length, 2, `${key} label needs x and y`);
  }
};

test("every French region has every field the panels read", () => {
  checkRegions(FRANCE_REGIONS);
});

test("every Italian region has every field the panels read, and says it is Italian", () => {
  checkRegions(ITALY_REGIONS);
  for (const [key, r] of Object.entries(ITALY_REGIONS)) assert.equal(r.country, "Italy", `${key}.country`);
});

test("the France map draws exactly the regions the data describes", () => {
  checkPaths(FRANCE_REGION_PATHS, FRANCE_REGIONS);
});

test("the Italy map draws exactly the regions the data describes", () => {
  checkPaths(ITALY_REGION_PATHS, ITALY_REGIONS);
});

test("every Spanish region has every field the panels read, and says it is Spanish", () => {
  checkRegions(SPAIN_REGIONS);
  for (const [key, r] of Object.entries(SPAIN_REGIONS)) assert.equal(r.country, "Spain", `${key}.country`);
});

test("the Spain map draws exactly the regions the data describes", () => {
  checkPaths(SPAIN_REGION_PATHS, SPAIN_REGIONS);
});

test("every German region has every field the panels read, and says it is German", () => {
  checkRegions(GERMANY_REGIONS);
  for (const [key, r] of Object.entries(GERMANY_REGIONS)) assert.equal(r.country, "Germany", `${key}.country`);
});

test("the Germany map draws exactly the regions the data describes", () => {
  checkPaths(GERMANY_REGION_PATHS, GERMANY_REGIONS);
});

test("every Austrian region has every field the panels read, and says it is Austrian", () => {
  checkRegions(AUSTRIA_REGIONS);
  for (const [key, r] of Object.entries(AUSTRIA_REGIONS)) assert.equal(r.country, "Austria", `${key}.country`);
});

test("the Austria map draws exactly the regions the data describes", () => {
  checkPaths(AUSTRIA_REGION_PATHS, AUSTRIA_REGIONS);
});

test("every Portuguese region has every field the panels read, and says it is Portuguese", () => {
  checkRegions(PORTUGAL_REGIONS);
  for (const [key, r] of Object.entries(PORTUGAL_REGIONS)) assert.equal(r.country, "Portugal", `${key}.country`);
});

test("the Portugal map draws exactly the regions the data describes", () => {
  checkPaths(PORTUGAL_REGION_PATHS, PORTUGAL_REGIONS);
});

test("every Hungarian region has every field the panels read, and says it is Hungarian", () => {
  checkRegions(HUNGARY_REGIONS);
  for (const [key, r] of Object.entries(HUNGARY_REGIONS)) assert.equal(r.country, "Hungary", `${key}.country`);
});

test("the Hungary map draws exactly the regions the data describes", () => {
  checkPaths(HUNGARY_REGION_PATHS, HUNGARY_REGIONS);
});

test("every Greek region has every field the panels read, and says it is Greek", () => {
  checkRegions(GREECE_REGIONS);
  for (const [key, r] of Object.entries(GREECE_REGIONS)) assert.equal(r.country, "Greece", `${key}.country`);
});

test("the Greece map draws exactly the regions the data describes", () => {
  checkPaths(GREECE_REGION_PATHS, GREECE_REGIONS);
});

test("every New World region has every field the panels read", () => {
  checkRegions(NEW_WORLD_REGIONS);
  for (const [key, r] of Object.entries(NEW_WORLD_REGIONS)) assert.equal(r.country, "New World", `${key}.country`);
});

test("no region key or colour is shared between countries", () => {
  const tables = [FRANCE_REGIONS, ITALY_REGIONS, SPAIN_REGIONS, GERMANY_REGIONS, AUSTRIA_REGIONS, PORTUGAL_REGIONS, HUNGARY_REGIONS, GREECE_REGIONS, NEW_WORLD_REGIONS];
  const keys = tables.flatMap((t) => Object.keys(t));
  assert.equal(new Set(keys).size, keys.length, "keys must be unique across countries: the panels read one merged table");
  const colours = tables.flatMap((t) => Object.values(t)).map((r) => r.color.toUpperCase());
  assert.equal(new Set(colours).size, colours.length, "every region needs its own colour");
});

test("every quiz question is answerable and points at a real region", () => {
  assert.ok(QUIZ_QUESTIONS.length >= 14);
  const ids = QUIZ_QUESTIONS.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length, "question ids must be unique");
  for (const q of QUIZ_QUESTIONS) {
    assert.match(q.id, /^[a-z]{2}-\d{2,3}$/, `${q.id}: id shape`);
    assert.ok(["map", "connection", "scenario"].includes(q.type), `${q.id}: unknown type`);
    // A question belongs to a country; French ones carry no field. The region
    // it points at must be in that country, so the map shown can be answered.
    // Service and vineyard questions belong to no region or country.
    const service = ["service", "vineyard", "winery", "law", "principles"].includes(q.topic);
    if (service) assert.ok(q.type !== "map" && q.region === undefined && q.country === undefined, `${q.id}: a service question has no map, region or country`);
    const country = q.country ?? "France";
    assert.ok(COUNTRIES[country], `${q.id}: '${country}' is not a country`);
    const key = q.type === "map" ? q.answer : q.region;
    if (!service) assert.ok(COUNTRIES[country].includes(key), `${q.id}: '${key}' is not a region of ${country}`);
    assert.ok(q.question.trim().length > 10 && q.explanation.trim().length > 10, `${q.id}: needs a question and an explanation`);
    if (q.type === "map") {
      assert.ok(REGIONS[q.answer], `${q.id}: map answer '${q.answer}' is not a region`);
    } else {
      assert.equal(q.options.length, 4, `${q.id}: four options`);
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, `${q.id}: answer index`);
      if (!service) assert.ok(REGIONS[q.region], `${q.id}: region '${q.region}' is not a region`);
      assert.equal(new Set(q.options).size, 4, `${q.id}: duplicate options`);
    }
  }
});

test("every country in the region table has a map, and every map a country", async () => {
  // maps.jsx is JSX, so read it as text rather than importing it here.
  const { readFileSync } = await import("node:fs");
  const src = readFileSync(new URL("../src/maps.jsx", import.meta.url), "utf8");
  const { COUNTRIES } = await import("../src/data/regions.js");
  const rows = [...src.matchAll(/"?([\w ]+)"?: load\(\(\) => import\("\.\/(\w+)\.jsx"\), "(\w+)"\)/g)];
  assert.deepEqual(rows.map((m) => m[1].trim()).sort(), Object.keys(COUNTRIES).sort());
  // Each line names a map file that exists and the component it exports.
  for (const [, , file, name] of rows) {
    const map = readFileSync(new URL(`../src/${file}.jsx`, import.meta.url), "utf8");
    assert.match(map, new RegExp(`export const ${name}\\b`), `${file}.jsx exports ${name}`);
  }
});

test("the New World map draws exactly the regions the data describes", () => {
  // The New World facts file is written separately, so this checks the map
  // against the agreed list of six keys rather than importing that file.
  const NEW_WORLD_KEYS = ["california", "australia", "newZealand", "southAfrica", "chile", "argentina", "oregon", "washington", "newYork", "ontario", "britishColumbia"];
  checkPaths(NEW_WORLD_REGION_PATHS, Object.fromEntries(NEW_WORLD_KEYS.map((k) => [k, {}])));
});

test("no two quiz questions ask the same thing", () => {
  const texts = QUIZ_QUESTIONS.map((q) => q.question.trim().toLowerCase());
  assert.equal(new Set(texts).size, texts.length, "duplicate question text");
});

test("the right answer is spread across all four positions", () => {
  const counts = [0, 0, 0, 0];
  for (const q of QUIZ_QUESTIONS) if (q.type !== "map") counts[q.answer]++;
  const total = counts.reduce((a, b) => a + b, 0);
  for (const n of counts) assert.ok(n > total * 0.15, `answer positions are lopsided: ${counts}`);
});

test("the right answer is rarely the single longest option, so length is no clue", () => {
  const choice = QUIZ_QUESTIONS.filter((q) => q.type !== "map");
  const giveaways = choice.filter((q) => {
    const longest = Math.max(...q.options.map((o) => o.length));
    return q.options[q.answer].length === longest && q.options.filter((o) => o.length === longest).length === 1;
  });
  // Picking the longest option beats guessing if many questions give it away, so
  // no more than one in ten may.
  // `npm run quizcheck` lists them.
  assert.ok(giveaways.length <= choice.length * 0.1, `${giveaways.length} of ${choice.length} questions: ${giveaways.map((q) => q.id).join(", ")}`);
});

test("a region may name its list of places something other than sub-regions", () => {
  for (const [key, r] of Object.entries(REGIONS)) {
    if (r.subRegionsLabel !== undefined) assert.ok(typeof r.subRegionsLabel === "string" && r.subRegionsLabel.trim().length > 2, `${key}.subRegionsLabel`);
  }
  assert.equal(REGIONS.santorini.subRegionsLabel, "Wine villages", "Santorini has villages, not official sub-regions");
});

test("every region has at least thirteen quiz questions about it", () => {
  const asked = {};
  for (const q of QUIZ_QUESTIONS) {
    const key = q.region ?? q.answer;
    asked[key] = (asked[key] ?? 0) + 1;
  }
  const thin = Object.keys(REGIONS).filter((k) => (asked[k] ?? 0) < 13);
  assert.deepEqual(thin, [], `regions with fewer than thirteen questions: ${thin.join(", ")}`);
});

test("every region is listed under exactly one country", () => {
  const seen = {};
  for (const [country, keys] of Object.entries(COUNTRIES)) {
    for (const key of keys) {
      assert.ok(REGIONS[key], `${country} lists '${key}', which is not a region`);
      assert.equal(seen[key], undefined, `'${key}' is listed under both ${seen[key]} and ${country}`);
      seen[key] = country;
    }
  }
  assert.deepEqual(Object.keys(seen).sort(), Object.keys(REGIONS).sort());
});
