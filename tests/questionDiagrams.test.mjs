import test from "node:test";
import assert from "node:assert/strict";
import { QUESTION_DIAGRAMS, diagramsFor } from "../src/data/questionDiagrams.js";
import { DIAGRAM_INDEX } from "../src/data/diagramIndex.js";
import { QUIZ_QUESTIONS } from "../src/data/quiz.js";

const titles = new Set(DIAGRAM_INDEX.flatMap((p) => p.titles));
const byId = new Map(QUIZ_QUESTIONS.map((q) => [q.id, q]));

test("every question mapped to a diagram exists, and so does the diagram", () => {
  for (const [id, title] of Object.entries(QUESTION_DIAGRAMS)) {
    assert.ok(byId.has(id), `${id} is not a question`);
    assert.ok(titles.has(title), `${id}: '${title}' is not a diagram`);
  }
});

test("a topic question links to its own diagram; a region question to its region's", () => {
  assert.equal(diagramsFor(byId.get("wm-16")).at(0).href, "#principles/winemaking/fig-carbonic-maceration");
  const mosel = diagramsFor({ id: "de-01" }, "mosel");
  assert.ok(mosel.some((l) => l.href.endsWith("fig-slope-and-aspect")));
  assert.deepEqual(diagramsFor({ id: "xx" }, "nowhere"), []);
});

test("most Vineyard, Winery and Law questions have a diagram", () => {
  for (const topic of ["vineyard", "winery", "law"]) {
    const qs = QUIZ_QUESTIONS.filter((q) => q.topic === topic);
    const linked = qs.filter((q) => QUESTION_DIAGRAMS[q.id]).length;
    assert.ok(linked / qs.length >= 0.85, `${topic}: only ${linked} of ${qs.length}`);
  }
});

test("Service questions, and the Styles-shaped sparkling and fortified ones, have diagrams", () => {
  const sv = QUIZ_QUESTIONS.filter((q) => q.topic === "service");
  assert.ok(sv.filter((q) => QUESTION_DIAGRAMS[q.id]).length >= 20);
  assert.ok(diagramsFor(byId.get("es-180")).at(0).href.endsWith("fig-sherry-the-solera-and-its-styles"));
  assert.ok(diagramsFor(byId.get("fr-140")).at(0).href.startsWith("#styles/sparkling/"));
});

test("weak diagrams: the ones behind your wrong answers come first", async () => {
  const { weakDiagrams } = await import("../src/data/questionDiagrams.js");
  const progress = {
    "wm-16": { attempts: 3, correct: 0 }, "wm-17": { attempts: 1, correct: 0 },
    "wm-19": { attempts: 4, correct: 4 },
    "lw-36": { attempts: 1, correct: 0 }
  };
  const w = weakDiagrams(QUIZ_QUESTIONS, progress);
  assert.equal(w[0].title, "Carbonic maceration");
  assert.equal(w[0].attempts, 4);
  assert.equal(w[0].accuracy, 0);
  assert.equal(w.at(-1).title, "Malolactic conversion");
  assert.ok(!w.some((x) => x.title === "How the rules grew"), "one answer is not enough to judge");
  assert.ok(w[0].href.startsWith("#principles/winemaking/"));
});

test("every diagram an answer links to has a line to remember", async () => {
  const { rememberFor } = await import("../src/data/rememberLookup.js");
  for (const title of new Set(Object.values(QUESTION_DIAGRAMS))) assert.ok(rememberFor(title), title);
  assert.equal(rememberFor("No such diagram"), null);
});
