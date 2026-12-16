// ─── Every diagram, page by page ─────────────────────────────────────────────
// For the home page's index. A test checks it lists every diagram exactly once.
export const DIAGRAM_INDEX = [
  { label: "Climate", tab: "principles", part: "climate", titles: ["The wine bands", "How warm is warm? Climate bands", "What warmth does to the grape", "Maritime or continental?", "Day and night: diurnal range", "Oceans and currents", "Altitude", "Slope and aspect", "Soil: heat and water"] },
  { label: "Viticulture", tab: "principles", part: "viticulture", titles: ["Species, variety, clone, crossing, hybrid", "Parts of the vine", "Inside the grape", "Berry size and skin", "The vine's year", "Poor fruit set: coulure and millerandage", "What ripening changes", "The grower's year", "Planting density", "Training and pruning", "Canopy management", "Irrigation", "Hazards through the year", "Spring frost: which defence works?", "Weather and disease", "Grafting: the answer to phylloxera", "Ways of farming", "Harvest: by hand or by machine"] },
  { label: "Winemaking", tab: "principles", part: "winemaking", titles: ["White, red and rosé, step by step", "Fermentation: sugar into alcohol", "Red wine: managing the cap", "Carbonic maceration", "Malolactic conversion", "Lees: resting on the yeast", "Oak: size, age and toast", "Making the wine clear and stable", "Three ways to a sweet wine"] },
  { label: "Wine law", tab: "principles", part: "law", titles: ["The EU quality pyramid", "What a label promises: the percentage rules", "Naming the grapes: build a blend", "Places inside places", "Reading an EU wine label", "How the rules grew"] },
  { label: "Tasting", tab: "principles", part: "tasting", titles: ["A tasting note in four parts", "One word, and only one", "Where the aromas come from", "Readiness for drinking"] },
  { label: "Price", tab: "principles", part: "price", titles: ["What builds a wine's price"] },
  { label: "Health", tab: "principles", part: "health", titles: ["What 14 units a week looks like", "Guidelines and harms at a glance"] },
  { label: "Sparkling", tab: "styles", part: "sparkling", titles: ["Six ways to make bubbles", "The traditional method, step by step", "Sweetness on a sparkling label"] },
  { label: "Fortified", tab: "styles", part: "fortified", titles: ["When the spirit goes in", "Port's two families", "Sherry: the solera and its styles", "Heat and time: Madeira and Marsala"] },
  { label: "Service", tab: "styles", part: "service", titles: ["Serving temperature", "Which glass?"] },
  { label: "Food", tab: "styles", part: "food", titles: ["Dish by dish: which wine?", "Harder or softer: two kinds of food", "What food does to wine", "Match the level: sweetness and acidity", "Risk runs both ways: foods and wines"] }
];

// One diagram a day, the same for everyone on a given date, cycling through
// all of them in order of the index.
export function diagramOfTheDay(date = new Date()) {
  const all = DIAGRAM_INDEX.flatMap((p) => p.titles.map((title) => ({ title, page: p.label, tab: p.tab, part: p.part })));
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  return all[((day % all.length) + all.length) % all.length];
}
