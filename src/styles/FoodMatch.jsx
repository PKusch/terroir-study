import { Figure, ink, COLD, WARM } from "../Figure.jsx";
import { HARD, SOFT, box, small } from "./foodLook.js";

// 2. Match the level: the wine should be at least as sweet, and at least as
// acidic, as the food.
const Pair = ({ what, food, wine, ok, note }) => {
  const bar = (v, c) => <div style={{ height: "10px", width: `${v * 100}%`, background: c, borderRadius: "5px" }} />;
  return (
    <div style={{ ...box, flex: "1 1 calc(50% - 10px)", minWidth: "200px", borderLeft: `3px solid ${ok ? SOFT : HARD}` }}>
      <div style={{ fontSize: "12px", color: ink.head, fontWeight: 600, marginBottom: "6px" }}>{ok ? "✓ Works" : "✗ Clashes"}</div>
      <div style={{ display: "grid", gridTemplateColumns: "44px 1fr", gap: "5px 8px", alignItems: "center", fontSize: "11px", color: ink.soft }}>
        <span>Food</span>{bar(food, WARM)}
        <span>Wine</span>{bar(wine, COLD)}
      </div>
      <p style={small}>{what}: {note}</p>
    </div>
  );
};

export const FoodMatchLevel = () => (
  <Figure
    title="Match the level: sweetness and acidity"
    idea="For sweetness and for acidity, the wine needs at least as much as the food. Below that, the food wins and the wine tastes worse."
    remember="Pick a wine at least as sweet as the food, and at least as acidic. A drier wine beside sugar tastes thin and sour; a low-acid wine beside a sharp dish tastes flat.">
    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
      <Pair what="Sweetness" food={0.6} wine={0.75} ok note="the wine is as sweet as the food or sweeter." />
      <Pair what="Sweetness" food={0.75} wine={0.3} ok={false} note="a drier wine tastes thin and sour." />
      <Pair what="Acidity" food={0.55} wine={0.8} ok note="lemon on oysters softens a high-acid wine." />
      <Pair what="Acidity" food={0.8} wine={0.35} ok={false} note="a low-acid wine tastes flat beside a sharp dish." />
    </div>
    <p style={{ ...small, color: ink.faint }}>The bars show more or less, not measured amounts.</p>
  </Figure>
);

