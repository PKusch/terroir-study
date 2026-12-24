// A region's name on a country map: dark letters with a pale outline, so it
// reads on the land, on the dark sea and across a border.
export const MapLabel = ({ at, active, middle = true, size = 13, children }) => (
  <text x={at[0]} y={at[1]} textAnchor={middle ? "middle" : "start"} fill="#1a1a1a" fontSize={size}
    fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight={active ? "700" : "600"}
    style={{ pointerEvents: "none", paintOrder: "stroke", stroke: "#E8E4D9", strokeWidth: active ? 4 : 2.5, strokeLinejoin: "round" }}>
    {children}
  </text>
);

// Smaller names that help you find your way: cities, rivers, neighbours. The
// zoomed maps hide them (see index.css): there they would be huge.
const outline = { pointerEvents: "none", paintOrder: "stroke", stroke: "#E8E4D9", strokeWidth: 2.5, strokeLinejoin: "round" };
export const CITY = { className: "map-note", fill: "#6b5432", style: outline };
export const RIVER = { className: "map-note", fill: "#2f6480", style: outline };
export const NEIGHBOUR = { className: "map-note", fill: "#E8E4D9" };
