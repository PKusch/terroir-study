// ─── One map per country ─────────────────────────────────────────────────────
// Adding a country: a data file, a map file, one line here, one line in
// data/regions.js. Nothing in App.jsx needs to change.
//
// Each map is downloaded the first time it is shown, so the home page (which
// shows none of them) does not wait for all nine. Render one inside <Suspense>.
import { lazy } from "react";

const load = (file, name) => lazy(() => file().then((m) => ({ default: m[name] })));

export const MAPS = {
  France: load(() => import("./FranceMap.jsx"), "FranceMap"),
  Italy: load(() => import("./ItalyMap.jsx"), "ItalyMap"),
  Spain: load(() => import("./SpainMap.jsx"), "SpainMap"),
  Germany: load(() => import("./GermanyMap.jsx"), "GermanyMap"),
  Austria: load(() => import("./AustriaMap.jsx"), "AustriaMap"),
  Portugal: load(() => import("./PortugalMap.jsx"), "PortugalMap"),
  Hungary: load(() => import("./HungaryMap.jsx"), "HungaryMap"),
  Greece: load(() => import("./GreeceMap.jsx"), "GreeceMap"),
  "New World": load(() => import("./NewWorldMap.jsx"), "NewWorldMap")
};
