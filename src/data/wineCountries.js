// The wine countries on the home page's world map, apart from the map itself,
// so the country cards and the climate diagrams can use them without loading
// the world's outlines.
import { COUNTRIES } from "./regions.js";

// Natural Earth country id → the app's country, and the region to open on.
export const WINE_COUNTRIES = {
  "250": { country: "France" },
  "380": { country: "Italy" },
  "724": { country: "Spain" },
  "276": { country: "Germany" },
  "040": { country: "Austria" },
  "620": { country: "Portugal" },
  "348": { country: "Hungary" },
  "300": { country: "Greece" },
  "840": { country: "New World", region: "california", regions: ["california", "oregon", "washington", "newYork"], label: "USA" },
  "124": { country: "New World", region: "ontario", regions: ["ontario", "britishColumbia"], label: "Canada" },
  "152": { country: "New World", region: "chile", label: "Chile" },
  "032": { country: "New World", region: "argentina", label: "Argentina" },
  "036": { country: "New World", region: "australia", label: "Australia" },
  "554": { country: "New World", region: "newZealand", label: "New Zealand" },
  "710": { country: "New World", region: "southAfrica", label: "South Africa" }
};

// The regions a world-map country opens on.
export const regionsOf = (w) => w.regions ?? (w.region ? [w.region] : COUNTRIES[w.country] ?? []);
