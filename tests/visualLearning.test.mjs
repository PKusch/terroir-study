import test from "node:test";
import assert from "node:assert/strict";
import { visualRounds, visualPages } from "../src/visualLearning.js";
import { QUESTION_DIAGRAMS } from "../src/data/questionDiagrams.js";
import { QUIZ_QUESTIONS } from "../src/data/quiz.js";

test("each round is one diagram with its own multiple-choice questions", () => {
  const rounds = visualRounds(QUIZ_QUESTIONS);
  assert.ok(rounds.length >= 40, `only ${rounds.length} diagrams have questions`);
  for (const r of rounds) {
    assert.ok(r.questions.length >= 1);
    for (const q of r.questions) {
      assert.equal(QUESTION_DIAGRAMS[q.id], r.title);
      assert.ok(q.options?.length === 4, q.id);
    }
  }
  assert.equal(new Set(rounds.map((r) => r.title)).size, rounds.length, "each diagram once");
});

test("rounds can be limited to one page", () => {
  const law = visualRounds(QUIZ_QUESTIONS, { part: "law" });
  assert.ok(law.length >= 5);
  assert.ok(law.every((r) => r.part === "law"));
  assert.deepEqual(visualRounds(QUIZ_QUESTIONS, { part: "nowhere" }), []);
});

test("the page picker lists only pages that have questions", () => {
  const pages = visualPages(QUIZ_QUESTIONS);
  assert.ok(pages.some((p) => p.part === "climate"));
  assert.ok(!pages.some((p) => p.part === "price"), "Price has no mapped questions");
});
