import { Figure, ink, gold } from "../Figure.jsx";
import { FOOD_RISK } from "../data/styles.js";
import { HARD, SOFT, box, small } from "./foodLook.js";

// 3. Risk runs both ways: foods and wines each go from low to high risk.
export const FoodRiskScale = () => {
  const rows = Object.fromEntries(FOOD_RISK);
  const Scale = ({ who }) => (
    <div style={{ marginBottom: "12px" }}>
      <div style={{ fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: ink.label, marginBottom: "4px" }}>{who}</div>
      <div style={{ height: "8px", borderRadius: "4px", background: `linear-gradient(90deg, ${SOFT}, ${gold}, ${HARD})` }} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "6px" }}>
        <div style={{ ...box, flexBasis: "180px", padding: "8px 10px" }}>
          <div style={{ fontSize: "12px", color: SOFT, fontWeight: 600 }}>Low risk</div>
          <p style={{ ...small, marginTop: "2px" }}>{rows[`Low-risk ${who.toLowerCase()}`]}</p>
        </div>
        <div style={{ ...box, flexBasis: "180px", padding: "8px 10px", textAlign: "right" }}>
          <div style={{ fontSize: "12px", color: HARD, fontWeight: 600 }}>High risk</div>
          <p style={{ ...small, marginTop: "2px" }}>{rows[`High-risk ${who.toLowerCase()}`]}</p>
        </div>
      </div>
    </div>
  );
  return (
    <Figure
      title="Risk runs both ways: foods and wines"
      idea="Foods and wines each run from low risk to high risk. Low-risk choices are safe; high-risk ones can clash, or make the most exciting match."
      remember="A simple, unoaked wine with a little sugar is the safe choice. A wine high in tannin, oak, acidity or alcohol can clash, or be the most exciting match.">
      <Scale who="Foods" />
      <Scale who="Wines" />
    </Figure>
  );
};
