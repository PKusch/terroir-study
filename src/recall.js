// ─── Revision sheet: test yourself ───────────────────────────────────────────
// Each diagram's line to remember becomes a card: see the title, try to say
// the line, then check. Cards you knew are set aside; the rest come round
// again. What you knew is kept in this browser only.
const KEY = "terroir-remember-known-v1";

export function buildDeck(remember) {
  return remember.flatMap((p) => p.lines.map(([title, line]) => ({ key: `${p.part}:${title}`, page: p.label, tab: p.tab, part: p.part, title, line })));
}

// Cards still to learn, in sheet order.
export const toLearn = (deck, known) => deck.filter((c) => !known.has(c.key));

// After an answer: knew it → set aside; not yet → to the back of the queue.
export function answer(queue, known, knewIt) {
  const [card, ...rest] = queue;
  if (!card) return { queue, known };
  if (knewIt) return { queue: rest, known: new Set([...known, card.key]) };
  return { queue: [...rest, card], known };
}

export function loadKnown(storage = globalThis.localStorage) {
  try { return new Set(JSON.parse(storage?.getItem(KEY) ?? "[]")); } catch { return new Set(); }
}
export function saveKnown(known, storage = globalThis.localStorage) {
  try { storage?.setItem(KEY, JSON.stringify([...known])); } catch { /* storage full or blocked: keep going */ }
}
