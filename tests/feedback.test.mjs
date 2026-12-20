import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { quizFeedback } from "../src/feedback.js";
import { QUIZ_QUESTIONS } from "../src/data/quiz.js";
import { REGIONS, COUNTRIES, countryOf } from "../src/data/regions.js";

// Answering a map question once blanked the whole app: the line above the
// explanation looked for the right option in a list map questions do not have.
test("every question has an answer line, right or wrong, map questions included", () => {
  for (const q of QUIZ_QUESTIONS) {
    const isMap = q.type === "map";
    const good = isMap ? { mapAnswer: q.answer } : { selected: q.answer };
    const bad = isMap ? { mapAnswer: "nowhere" } : { selected: q.answer === 0 ? 1 : 0 };
    assert.equal(quizFeedback(q, good, REGIONS).line, "Correct.", q.id);
    const wrong = quizFeedback(q, bad, REGIONS);
    assert.equal(wrong.right, false, q.id);
    assert.equal(wrong.answer, isMap ? REGIONS[q.answer].name : q.options[q.answer], q.id);
  }
});

test("the quiz screen takes its answer line from here, not from the options", () => {
  const quiz = readFileSync(new URL("../src/QuizMode.jsx", import.meta.url), "utf8");
  assert.match(quiz, /quizFeedback\(q, \{ selected, mapAnswer \}, REGIONS\)/);
  assert.doesNotMatch(quiz, /q\.options\[q\.answer\]/);
});

test("a map question can be answered from a list: its region is always on it", () => {
  for (const q of QUIZ_QUESTIONS.filter((x) => x.type === "map"))
    assert.ok(COUNTRIES[countryOf(q.answer)]?.includes(q.answer), q.id);
  const quiz = readFileSync(new URL("../src/QuizMode.jsx", import.meta.url), "utf8");
  assert.match(quiz, /Or choose it by name/);
});
