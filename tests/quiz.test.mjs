import test from "node:test";
import assert from "node:assert/strict";
import { QUIZ_QUESTIONS } from "../src/data/quiz.js";

const choice = QUIZ_QUESTIONS.filter((q) => q.options);

// A test-taker who always picks the longest option should not be rewarded.
// This was a manual check (npm run quizcheck); now the build fails on it.
test("no question gives itself away with the right answer as the single longest option", () => {
  const giveaways = choice.filter((q) => {
    const longest = Math.max(...q.options.map((o) => o.length));
    return q.options[q.answer].length === longest && q.options.filter((o) => o.length === longest).length === 1;
  });
  assert.deepEqual(giveaways.map((q) => q.id), []);
});

// Ids carry the country (fr-, it-, nw- ...), and the quiz picks the map from
// the country, so the two must agree.
const PREFIX = { fr: "France", it: "Italy", es: "Spain", de: "Germany", at: "Austria", pt: "Portugal", hu: "Hungary", gr: "Greece", nw: "New World" };

test("every question id starts with its country's prefix", () => {
  // Service and food questions belong to no country and use the prefix "sv".
  const NO_REGION_PREFIX = { service: "sv", vineyard: "vy", winery: "wm", law: "lw", principles: "pr" };
  const wrong = QUIZ_QUESTIONS.filter((q) => (NO_REGION_PREFIX[q.topic] ? q.id.split("-")[0] !== NO_REGION_PREFIX[q.topic] : PREFIX[q.id.split("-")[0]] !== (q.country ?? "France")));
  assert.deepEqual(wrong.map((q) => q.id), []);
});

test("no question is asked twice in the same words", () => {
  const seen = new Map();
  const twice = [];
  for (const q of QUIZ_QUESTIONS) {
    if (seen.has(q.question)) twice.push(`${seen.get(q.question)} and ${q.id}`);
    else seen.set(q.question, q.id);
  }
  assert.deepEqual(twice, []);
});

test("every multiple-choice question has four different options", () => {
  const bad = choice.filter((q) => q.options.length !== 4 || new Set(q.options).size !== 4);
  assert.deepEqual(bad.map((q) => q.id), []);
});

// A note on which rule book was read belongs in sourceNote, not in what the
// student reads as the explanation.
test("explanations teach; notes on the rule book read sit in sourceNote", async () => {
  const { QUIZ_QUESTIONS } = await import("../src/data/quiz.js");
  const meta = /\b(text|cahier|pliego|specification|rule book) read is\b|\brule book was read\b|\bread in its\b/;
  const bad = QUIZ_QUESTIONS.filter((q) => meta.test(q.explanation)).map((q) => q.id);
  assert.deepEqual(bad, []);
  for (const q of QUIZ_QUESTIONS.filter((x) => x.sourceNote)) assert.ok(q.explanation.length > 20, `${q.id} still needs an explanation`);
});

// Every screen that shows an explanation also shows its Source line.
test("each explanation on screen has its Source line under it", async () => {
  const { readFileSync } = await import("node:fs");
  for (const f of ["QuizMode.jsx", "MockExam.jsx", "FullPaper.jsx", "VisualLearning.jsx"]) {
    const src = readFileSync(new URL(`../src/${f}`, import.meta.url), "utf8");
    assert.match(src, /\.explanation\}<\/div>\s*<SourceNote note=\{\w+\.sourceNote\} \/>|\{q\.explanation\}\s*<\/div>\s*<SourceNote note=\{q\.sourceNote\} \/>/, `${f} shows the Source line`);
  }
});

test("a source note is a short sentence of its own", async () => {
  const { QUIZ_QUESTIONS } = await import("../src/data/quiz.js");
  for (const q of QUIZ_QUESTIONS.filter((x) => "sourceNote" in x)) {
    assert.equal(typeof q.sourceNote, "string", q.id);
    assert.ok(q.sourceNote.length > 10 && q.sourceNote.length < 200, `${q.id}: ${q.sourceNote}`);
    assert.ok(!q.explanation.includes(q.sourceNote), `${q.id} repeats its source in the explanation`);
  }
});
