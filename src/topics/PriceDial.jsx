import { useState } from "react";
import { Figure, gold, ink } from "../Figure.jsx";

// Switch cost factors on and off and watch the bottle's journey get dearer.
// The heights show direction only: no real prices are implied.
const STAGES = [
  { id: "vineyard", label: "Vineyard", factors: [["hand", "Hand picking (or steep slopes)"], ["yield", "Low yields"], ["rot", "Noble rot, picked slowly"]] },
  { id: "winery", label: "Winery", factors: [["oak", "New oak barrels"], ["age", "Long maturation"], ["pack", "Heavy bottle, fine closure"]] },
  { id: "after", label: "After the winery", factors: [["far", "Long transport, taxes and duties"], ["margin", "Importer, distributor, retailer margins"], ["name", "A famous name in short supply"]] }
];

export const PriceDial = () => {
  const [on, setOn] = useState(new Set(["hand", "oak", "margin"]));
  const flip = (id) => setOn((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const level = (stage) => 1 + stage.factors.filter(([id]) => on.has(id)).length;
  let running = 0;
  return (
    <Figure
      title="What builds a wine's price"
      idea="WSET's commerce heading names the cost of grapes, of production and of transport, the margins along the way, and market forces. Switch factors on and off: each stage's block grows. The sizes show direction only, not real prices."
      remember="Vineyard: hand picking, low yields and difficult sites cost more. Winery: new oak, long maturation and packaging. After the winery: transport, taxes, margins, and market forces such as a famous name in short supply or a small harvest."
      source={{ title: "WSET Level 3 Specification (commerce)", url: "https://www.wsetglobal.com/media/11731/wset_l3wines_specification_en_highres_may2022_issue2.pdf" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "10px" }}>
        {STAGES.map((st) => (
          <fieldset key={st.id} style={{ border: "1px solid #2a2520", borderRadius: "8px", padding: "8px 12px", margin: 0 }}>
            <legend style={{ fontSize: "13px", color: gold, fontWeight: 600, padding: "0 4px" }}>{st.label}</legend>
            {st.factors.map(([id, label]) => (
              <label key={id} style={{ display: "flex", gap: "8px", alignItems: "center", fontSize: "13px", color: ink.text, padding: "3px 0", cursor: "pointer" }}>
                <input type="checkbox" checked={on.has(id)} onChange={() => flip(id)} style={{ accentColor: gold }} />{label}
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      <svg viewBox="0 0 640 260" role="img" aria-label={`Cost builds up through the vineyard, the winery and after the winery: ${STAGES.map((s) => `${s.label} level ${level(s)}`).join(", ")}.`}
        style={{ width: "100%", height: "auto", display: "block", background: "#101418", borderRadius: "8px", marginTop: "10px" }}>
        {STAGES.map((st, i) => {
          const h = level(st) * 18;
          const base = 236 - running;
          running += h;
          return (
            <g key={st.id} fontFamily="'Source Sans 3', sans-serif">
              <rect x={60 + i * 150} y={base - h} width="120" height={h} rx="4" fill={["#6fae5a", "#8a5a33", gold][i]} style={{ transition: "all 0.3s" }} />
              <text x={120 + i * 150} y="254" textAnchor="middle" fontSize="12" fill={ink.soft}>{st.label}</text>
              {i < 2 && <line x1={180 + i * 150} x2={210 + i * 150} y1={base - h} y2={base - h} stroke={ink.faint} strokeDasharray="3 3" />}
            </g>
          );
        })}
        <text x="560" y={236 - running + 4} fontSize="13" fill={gold} fontFamily="'Source Sans 3', sans-serif">shelf price</text>
        <line x1="510" x2="555" y1={236 - running} y2={236 - running} stroke={gold} />
      </svg>
    </Figure>
  );
};
