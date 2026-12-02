// ─── Region notes → the diagrams that explain them ───────────────────────────
// Each entry: [button label, tab, part of the tab, diagram title]. The link
// opens that page and scrolls to the diagram.
const C = (t) => ["principles", "climate", t];
const V = (t) => ["principles", "viticulture", t];
const W = (t) => ["principles", "winemaking", t];
const SP = (t) => ["styles", "sparkling", t];
const FO = (t) => ["styles", "fortified", t];

export const REGION_DIAGRAMS = {
  bordeaux: [["Gravel and clay soils", ...C("Soil: heat and water")], ["A maritime climate", ...C("Maritime or continental?")], ["Noble rot (Sauternes)", ...V("Weather and disease")]],
  burgundy: [["A continental climate (Dijon)", ...C("Maritime or continental?")]],
  rhoneSouth: [["The pebbles of Châteauneuf-du-Pape", ...C("Soil: heat and water")], ["Vins Doux Naturels: when the spirit goes in", ...FO("When the spirit goes in")]],
  languedocRoussillon: [["A Mediterranean climate (Montpellier)", ...C("Maritime or continental?")], ["Vins Doux Naturels: when the spirit goes in", ...FO("When the spirit goes in")]],
  loire: [["Muscadet sur lie: lees", ...W("Lees: resting on the yeast")]],
  beaujolais: [["Carbonic maceration", ...W("Carbonic maceration")]],
  champagne: [["The traditional method, step by step", ...SP("The traditional method, step by step")], ["Sweetness on the label", ...SP("Sweetness on a sparkling label")]],
  cava: [["The traditional method, step by step", ...SP("The traditional method, step by step")]],
  franciacorta: [["The traditional method, step by step", ...SP("The traditional method, step by step")]],
  veneto: [["Prosecco: the tank method", ...SP("Six ways to make bubbles")]],
  piedmont: [["Asti: one fermentation, stopped early", ...SP("Six ways to make bubbles")]],
  mosel: [["Steep slopes facing the sun", ...C("Slope and aspect")]],
  sherry: [["The solera and flor", ...FO("Sherry: the solera and its styles")]],
  douro: [["Port's ruby and tawny families", ...FO("Port's two families")], ["When the spirit goes in", ...FO("When the spirit goes in")]],
  madeira: [["Estufagem and canteiro", ...FO("Heat and time: Madeira and Marsala")]],
  tokaj: [["Noble rot: the weather it needs", ...V("Weather and disease")]],
  argentina: [["Altitude in Mendoza", ...C("Altitude")], ["Mendoza's day and night", ...C("Day and night: diurnal range")]],
  chile: [["The cold Humboldt Current", ...C("Oceans and currents")]],
  southAfrica: [["The cold Benguela Current", ...C("Oceans and currents")]],
  california: [["The California Current and fog", ...C("Oceans and currents")], ["A Napa grower's year", ...V("The grower's year")]],
  australia: [["Rutherglen Muscat: when the spirit goes in", ...FO("When the spirit goes in")], ["Wide rows for machines", ...V("Planting density")]],
  rhoneNorth: [["Steep slopes", ...C("Slope and aspect")]],
  rheingau: [["A slope facing south", ...C("Slope and aspect")], ["Autumn mists and botrytis", ...V("Weather and disease")]],
  burgenland: [["Lake mists and noble rot", ...V("Weather and disease")]],
  alsace: [["Sélection de Grains Nobles: noble rot", ...V("Weather and disease")], ["Crémant d'Alsace: the traditional method", ...SP("The traditional method, step by step")]],
  priorat: [["Steep slopes", ...C("Slope and aspect")], ["Altitude and cool nights", ...C("Altitude")]],
  riberaDelDuero: [["High altitude, cold nights", ...C("Altitude")], ["Spring and autumn frost", ...V("Spring frost: which defence works?")]],
  penedes: [["Cava: the traditional method", ...SP("The traditional method, step by step")]],
  washington: [["Irrigation is essential", ...V("Irrigation")]],
  britishColumbia: [["Irrigation is essential", ...V("Irrigation")], ["Icewine: frozen grapes", ...W("Three ways to a sweet wine")]],
  ontario: [["Icewine: frozen grapes", ...W("Three ways to a sweet wine")]],
  newZealand: [["Cool nights", ...C("Day and night: diurnal range")], ["Frost in Central Otago", ...V("Spring frost: which defence works?")]],
  trentinoAltoAdige: [["Altitude and cool nights", ...C("Altitude")]],
  umbria: [["Autumn fog and noble rot (Orvieto)", ...V("Weather and disease")]],
  tuscany: [["Vin Santo: dried grapes", ...W("Three ways to a sweet wine")]],
  rueda: [["Altitude makes it continental", ...C("Altitude")]],
  valdepenas: [["Altitude on the plateau", ...C("Altitude")]],
  riasBaixas: [["Lees ageing", ...W("Lees: resting on the yeast")], ["Malolactic: blocked or allowed", ...W("Malolactic conversion")]],
  alentejo: [["Short of water: irrigation", ...V("Irrigation")]],
  navarra: [["Irrigation allowed", ...V("Irrigation")]],
  dao: [["Altitude and freshness", ...C("Altitude")]],
  vinhoVerde: [["A cool, wet maritime climate", ...C("Maritime or continental?")]],
  steiermark: [["Steep hills at altitude", ...C("Slope and aspect")], ["Altitude", ...C("Altitude")]],
  franken: [["Frost every year", ...V("Spring frost: which defence works?")]],
  eger: [["Cool nights keep acidity", ...C("Day and night: diurnal range")]],
  nemea: [["Altitude shapes the style", ...C("Altitude")]],
  naoussa: [["Higher up, more freshness", ...C("Altitude")]],
  santorini: [["Vinsanto: sun-dried grapes", ...W("Three ways to a sweet wine")]],
  oregon: [["A cool maritime climate", ...C("Maritime or continental?")]],
  calatayud: [["Valley-floor frost", ...V("Spring frost: which defence works?")], ["Altitude and cold nights", ...C("Altitude")]],
  castillaYLeon: [["Long frost season, late frosts", ...V("Hazards through the year")]],
  bierzo: [["Steep slopes machines cannot work", ...V("Harvest: by hand or by machine")]],
  bairrada: [["Sparkling: the traditional method", ...SP("The traditional method, step by step")]],
  southernItaly: [["Altitude on Etna and Vulture", ...C("Altitude")]],
  friuli: [["Warm days, cool nights", ...C("Day and night: diurnal range")]],
  villany: [["South-facing slopes", ...C("Slope and aspect")]],
  newYork: [["Very continental, moderated by lakes", ...C("Maritime or continental?")]],
  niederosterreich: [["Sekt: Reserve made in the bottle", ...SP("The traditional method, step by step")]]
};

// Diagram title → the regions whose notes link to it, so a diagram can point
// back to the places it explains.
const REGIONS_BY_DIAGRAM = {};
for (const [region, links] of Object.entries(REGION_DIAGRAMS)) {
  for (const [, , , title] of links) (REGIONS_BY_DIAGRAM[title] ??= []).push(region);
}
export const regionsFor = (title) => REGIONS_BY_DIAGRAM[title] ?? [];
