import { REGIONS } from "./data/regions.js";
import { MAPS } from "./maps.jsx";
import { PLACES } from "./data/places.js";
import { countryOf, pathFor, projectionFor } from "./data/projections.js";
import { zoomViewBox } from "./zoom.js";
import { placeLabels } from "./labels.js";

// ─── Zoomed view of one region ───────────────────────────────────────────────
// The country map, cropped to the region and with its places marked. Labels
// on the country map are hidden (quizMode) because they would be huge at
// this scale; the region's own places carry the names instead.
export const DetailMap = ({ regionKey }) => {
  const country = countryOf(regionKey);
  const path = pathFor(regionKey);
  const project = projectionFor(regionKey);
  const CountryMap = country ? MAPS[country] : null;
  if (!CountryMap || !path || !project) return null;

  const points = Object.entries(PLACES[regionKey] ?? {}).map(([name, [lon, lat]]) => ({ name, at: project(lon, lat) }));
  const vb = zoomViewBox(path.d, 0.35, 50, points.map((p) => p.at));
  const r = vb.w / 110;          // marker radius, in map units, so it stays the same on screen
  const fs = vb.w / 32;          // label size, likewise
  const labels = placeLabels(points, vb, fs, r);
  const colour = REGIONS[regionKey]?.color ?? "#C4A962";

  return (
    <div className="zoomed-map">
    <CountryMap activeRegion={regionKey} onRegionClick={() => {}} quizMode viewBox={vb.box}>
      {/* Lines first, then markers and names, so no line crosses out a word. */}
      {labels.map(({ name, box, far }, i) => {
        if (!far) return null;
        const [x, y] = points[i].at;
        const ends = { x1: x, y1: y, x2: Math.min(Math.max(x, box.x), box.x + box.w), y2: Math.min(Math.max(y, box.y), box.y + box.h) };
        return (
          <g key={name} style={{ pointerEvents: "none" }}>
            <line {...ends} stroke="#E8E4D9" strokeWidth={r * 0.9} />
            <line {...ends} stroke="#4A4540" strokeWidth={r * 0.35} />
          </g>
        );
      })}
      {labels.map(({ name, lines, box, side }, i) => (
        <g key={name} style={{ pointerEvents: "none" }}>
          <circle cx={points[i].at[0]} cy={points[i].at[1]} r={r} fill="#1a1a1a" stroke={colour} strokeWidth={r * 0.6} />
          <text textAnchor={side} fontSize={fs} fill="#1a1a1a" fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="600"
            style={{ paintOrder: "stroke", stroke: "#E8E4D9", strokeWidth: fs * 0.25, strokeLinejoin: "round" }}>
            {lines.map((line, n) => (
              <tspan key={n} x={side === "start" ? box.x : side === "end" ? box.x + box.w : box.x + box.w / 2} y={box.y + fs * (n + 0.78)}>{line}</tspan>
            ))}
          </text>
        </g>
      ))}
    </CountryMap>
    </div>
  );
};
