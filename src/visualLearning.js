// ─── Visual learning ─────────────────────────────────────────────────────────
// Multiple-choice practice beside the picture: each diagram that explains some
// quiz questions comes with those questions, one after another. Pure logic, so
// node can test it.
import { QUESTION_DIAGRAMS } from "./data/questionDiagrams.js";
import { DIAGRAM_INDEX } from "./data/diagramIndex.js";
import { shuffled } from "./random.js";

const PAGE = {};
for (const p of DIAGRAM_INDEX) for (const t of p.titles) PAGE[t] = p;

// Rounds of { title, page, part, questions }: one per diagram with at least one
// multiple-choice question, optionally from one page only (a part such as
// "climate"), diagrams in random order, questions in random order within each.
export function visualRounds(questions, { part = null, rng = Math.random } = {}) {
  const byTitle = new Map();
  for (const q of questions) {
    const title = QUESTION_DIAGRAMS[q.id];
    if (!title || !q.options || !PAGE[title]) continue;
    if (part && PAGE[title].part !== part) continue;
    if (!byTitle.has(title)) byTitle.set(title, []);
    byTitle.get(title).push(q);
  }
  return shuffled([...byTitle.entries()], rng).map(([title, qs]) => ({
    title, page: PAGE[title].label, part: PAGE[title].part, questions: shuffled(qs, rng)
  }));
}

// The pages that have at least one round, in index order, for the picker.
export function visualPages(questions) {
  const parts = new Set(visualRounds(questions, { rng: () => 0 }).map((r) => r.part));
  return DIAGRAM_INDEX.filter((p) => parts.has(p.part)).map((p) => ({ part: p.part, label: p.label }));
}
