import { Figure, ink } from "../Figure.jsx";
import { GRID } from "./FoodGrid.jsx";
import { HARD, SOFT, chip, box, small } from "./foodLook.js";

// 1. Two sides: what pushes a wine harder, what pushes it softer.
export const FoodTwoSides = () => {
  const high = GRID.filter(([, , r]) => r === "high").map(([f]) => f);
  const low = GRID.filter(([, , r]) => r === "low").map(([f]) => f);
  return (
    <Figure
      title="Harder or softer: two kinds of food"
      idea="Every part of a dish pushes the wine one of two ways. Learn the two lists and most pairing questions answer themselves."
      remember="Harder: sweetness, umami, bitterness and chilli heat. Softer: salt and acidity. Fat softens tannin.">
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "stretch" }}>
        <div style={{ ...box, borderTop: `3px solid ${HARD}` }}>
          <div style={{ fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: HARD }}>High risk · wine seems harder</div>
          <div style={{ marginTop: "6px" }}>{high.map((f) => <span key={f} style={chip(HARD)}>{f}</span>)}</div>
          <p style={small}>▲ more bitter · ▲ more acidic · ▲ more alcohol burn<br />▼ less sweet, less fruity, lighter (sweetness and umami)</p>
        </div>
        <div style={{ ...box, borderTop: `3px solid ${SOFT}` }}>
          <div style={{ fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: SOFT }}>Low risk · wine seems softer</div>
          <div style={{ marginTop: "6px" }}>{low.map((f) => <span key={f} style={chip(SOFT)}>{f}</span>)}</div>
          <p style={small}>▼ less acidic · ▲ fuller in body<br />Salt: less bitter. Acidity: sweeter and fruitier.</p>
        </div>
      </div>
      <p style={{ ...small, color: ink.faint }}>Fat and oil sit apart: they soften tannin, and a high-acid wine cuts through them.</p>
    </Figure>
  );
};

