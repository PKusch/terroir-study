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

// The pages a deck covers, in order, for "test me on one page".
export const pagesOf = (deck) => [...new Map(deck.map((c) => [c.part, c.page])).entries()].map(([part, page]) => ({ part, page }));
export const onPage = (deck, part) => (part ? deck.filter((c) => c.part === part) : deck);

// Keys: Space or Enter shows the line; then 1 or Y = knew it, 2 or N = not yet.
// Typing in a box, or a key held with Ctrl, Cmd or Alt, does nothing.
export function recallShortcut(event, shown) {
  if (event.ctrlKey || event.metaKey || event.altKey) return null;
  if (["INPUT", "TEXTAREA", "SELECT"].includes(event.targetTag)) return null;
  const k = event.key;
  if (!shown) return k === " " || k === "Enter" ? "show" : null;
  if (k === "1" || k === "y" || k === "Y") return "knew";
  if (k === "2" || k === "n" || k === "N") return "again";
  return null;
}

// "The diagrams I get wrong": cards whose diagram is behind quiz answers you
// get wrong (below 75% right), weakest first.
export function weakCards(deck, weak) {
  const order = new Map(weak.filter((w) => w.accuracy < 0.75).map((w, i) => [w.title, i]));
  return deck.filter((c) => order.has(c.title)).sort((a, b) => order.get(a.title) - order.get(b.title));
}
