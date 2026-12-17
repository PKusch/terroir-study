// ─── Quiz questions → the diagram that explains them ─────────────────────────
// After an answer, the quiz and the mock exam offer the picture behind it.
// Topic questions name their diagram here; a region question borrows its
// region's links (src/data/regionDiagrams.js).
import { DIAGRAM_INDEX } from "./diagramIndex.js";
import { REGION_DIAGRAMS } from "./regionDiagrams.js";

const R = (from, to, title) => Array.from({ length: to - from + 1 }, (_, i) => [from + i, title]);
const ids = (prefix, rows) => Object.fromEntries(rows.flat().map(([n, t]) => [`${prefix}-${String(n).padStart(2, "0")}`, t]));

const CONT = "Maritime or continental?", DAY = "Day and night: diurnal range", GST = "How warm is warm? Climate bands";
export const QUESTION_DIAGRAMS = {
  ...ids("vy", [
    [[3, CONT], [4, "Altitude"], [5, "The wine bands"], [6, "Slope and aspect"], [7, "Slope and aspect"], [8, "Oceans and currents"], [10, CONT], [11, GST], [12, "Irrigation"]],
    R(13, 14, "The vine's year"), R(15, 15, "What ripening changes"), [[16, DAY]], R(17, 18, "What ripening changes"),
    [[19, "Training and pruning"], [20, "Canopy management"]], R(21, 22, "Spring frost: which defence works?"), [[23, "Hazards through the year"], [24, "Grafting: the answer to phylloxera"]],
    R(25, 27, "Weather and disease"), [[29, "Ways of farming"]], R(30, 31, "Harvest: by hand or by machine"), [[32, "Berry size and skin"]],
    R(33, 35, "Species, variety, clone, crossing, hybrid"), R(36, 37, "Parts of the vine"), R(38, 40, "Inside the grape"),
    R(41, 42, CONT), R(43, 45, DAY), R(46, 48, GST), R(49, 50, "Altitude"), R(51, 53, "Slope and aspect"), R(54, 58, "Oceans and currents"),
    R(59, 60, "What warmth does to the grape"), R(61, 63, "Soil: heat and water"), [[64, CONT]]
  ]),
  ...ids("wm", [
    R(1, 5, "Fermentation: sugar into alcohol"), R(6, 12, "White, red and rosé, step by step"), R(13, 15, "Red wine: managing the cap"),
    R(16, 18, "Carbonic maceration"), R(19, 22, "Malolactic conversion"), R(23, 26, "Lees: resting on the yeast"),
    R(27, 32, "Oak: size, age and toast"), R(33, 36, "Making the wine clear and stable"), R(38, 40, "Three ways to a sweet wine")
  ]),
  ...ids("lw", [
    R(1, 4, "What a label promises: the percentage rules"), R(5, 6, "Naming the grapes: build a blend"), [[7, "What a label promises: the percentage rules"], [8, "Places inside places"]],
    R(9, 15, "The EU quality pyramid"), [[16, "How the rules grew"]], R(17, 20, "What a label promises: the percentage rules"),
    R(21, 22, "Naming the grapes: build a blend"), R(23, 24, "Places inside places"), [[25, "What a label promises: the percentage rules"], [26, "Naming the grapes: build a blend"], [27, "Places inside places"], [28, "What a label promises: the percentage rules"], [29, "Places inside places"]],
    R(30, 35, "Reading an EU wine label"), R(36, 38, "How the rules grew"), [[40, "White, red and rosé, step by step"]]
  ]),
  ...ids("vy", [R(65, 68, "Poor fruit set: coulure and millerandage"), R(69, 71, "The grower's year"), R(72, 74, "Planting density")]),
  ...ids("pr", [
    [[1, "A tasting note in four parts"], [2, "A tasting note in four parts"]], R(3, 6, "One word, and only one"),
    R(7, 11, "Where the aromas come from"), [[12, "A tasting note in four parts"], [13, "A tasting note in four parts"], [14, "A tasting note in four parts"]],
    R(15, 20, "Readiness for drinking"), R(21, 28, "What builds a wine's price"),
    R(29, 35, "What 14 units a week looks like"), R(36, 40, "Guidelines and harms at a glance")
  ]),
  // Service and food questions, picked by hand.
  ...ids("sv", [R(1, 6, "Serving temperature"), R(7, 9, "Which glass?"), R(28, 31, "What food does to wine"), R(32, 33, "Match the level: sweetness and acidity"), R(34, 34, "What food does to wine"), R(35, 35, "Dish by dish: which wine?"), R(36, 36, "What food does to wine"), R(37, 37, "Dish by dish: which wine?"), R(38, 38, "What food does to wine"), R(39, 39, "Risk runs both ways: foods and wines"), R(40, 40, "Harder or softer: two kinds of food"), R(41, 44, "Dish by dish: which wine?"), R(45, 46, "Match the level: sweetness and acidity"), R(47, 50, "Dish by dish: which wine?")]),
  // Sparkling and fortified questions sit in their regions; these are the
  // ones a Styles diagram answers better than the region does.
  "it-16": "Six ways to make bubbles", "es-134": "Six ways to make bubbles", "es-135": "Six ways to make bubbles",
  "fr-141": "Six ways to make bubbles", "fr-142": "Six ways to make bubbles",
  "es-133": "The traditional method, step by step", "de-55": "The traditional method, step by step", "fr-133": "The traditional method, step by step",
  "es-45": "Sweetness on a sparkling label", "fr-139": "Sweetness on a sparkling label", "fr-140": "Sweetness on a sparkling label",
  "es-21": "Sherry: the solera and its styles", "es-23": "Sherry: the solera and its styles", "es-24": "Sherry: the solera and its styles",
  "es-29": "Sherry: the solera and its styles", "es-175": "Sherry: the solera and its styles", "es-178": "Sherry: the solera and its styles",
  "es-179": "Sherry: the solera and its styles", "es-180": "Sherry: the solera and its styles",
  "pt-42": "Port's two families", "pt-43": "Port's two families", "pt-46": "Port's two families", "pt-47": "Port's two families",
  "pt-44": "When the spirit goes in", "fr-104": "When the spirit goes in",
  "pt-55": "Heat and time: Madeira and Marsala", "pt-62": "Heat and time: Madeira and Marsala"
};

const PAGE_OF = {};
for (const p of DIAGRAM_INDEX) for (const t of p.titles) PAGE_OF[t] = p;
const slug = (title) => "fig-" + title.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const link = (title, label = title) => ({ label, title, href: `#${PAGE_OF[title].tab}/${PAGE_OF[title].part}/${slug(title)}` });

// The diagram links to offer after a question: its own, or its region's.
export function diagramsFor(q, regionKey) {
  const own = QUESTION_DIAGRAMS[q?.id];
  if (own && PAGE_OF[own]) return [link(own)];
  return (REGION_DIAGRAMS[regionKey] ?? []).filter(([, , , t]) => PAGE_OF[t]).map(([label, , , t]) => link(t, label));
}

// The diagrams behind the questions you get wrong most: each mapped question's
// record counts towards its diagram. Lowest share right first; a diagram needs
// at least `minAttempts` answers to be judged.
export function weakDiagrams(questions, progress, minAttempts = 2) {
  const totals = {};
  for (const q of questions) {
    const title = QUESTION_DIAGRAMS[q.id];
    const r = progress?.[q.id];
    if (!title || !PAGE_OF[title] || !r?.attempts) continue;
    const t = totals[title] ?? (totals[title] = { title, attempts: 0, correct: 0, ...link(title) });
    t.attempts += r.attempts;
    t.correct += r.correct ?? 0;
  }
  return Object.values(totals)
    .filter((t) => t.attempts >= minAttempts)
    .map((t) => ({ ...t, accuracy: t.correct / t.attempts }))
    .sort((a, b) => a.accuracy - b.accuracy || b.attempts - a.attempts || a.title.localeCompare(b.title));
}
