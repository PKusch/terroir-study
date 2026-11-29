import { useState } from "react";
import { Figure, gold, ink } from "../Figure.jsx";

// The four parts of a tasting note, in order, with the headings each covers.
// Described in the app's own words: WSET's grid itself is not copied.
const PARTS = [
  { id: "appearance", name: "Appearance", icon: "👁", items: ["Clarity", "Intensity of colour", "Colour (words for white, rosé, red)"] },
  { id: "nose", name: "Nose", icon: "👃", items: ["Condition: clean or unclean", "Intensity", "Aroma characteristics", "Development: youthful to tired"] },
  { id: "palate", name: "Palate", icon: "👅", items: ["Sweetness", "Acidity", "Tannin", "Alcohol", "Body", "Mousse (sparkling)", "Flavour intensity and characteristics", "Finish"] },
  { id: "conclusions", name: "Conclusions", icon: "⚖️", items: ["Quality level: faulty to outstanding", "Readiness for drinking"] }
];

export const SatFlow = () => {
  const [on, setOn] = useState("palate");
  return (
    <Figure
      title="A tasting note in four parts"
      idea="Every note follows the same order: look, smell, taste, then judge. Click a part to see what it covers. This is a guide to the structure; learn the exact words from WSET's own grid."
      remember="Appearance, nose, palate, conclusions. The palate holds the structure (sweetness, acidity, tannin, alcohol, body) and the finish; the conclusions are quality and readiness for drinking."
      source={{ title: "WSET Level 3 Systematic Approach to Tasting (2022)", url: "https://www.wsetglobal.com/media/11766/wset_l3wines_sat_en_may2022_issue2.pdf" }}>
      <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "8px" }}>
        {PARTS.map((p, i) => (
          <li key={p.id} style={{ borderRadius: "8px", padding: "10px 12px", background: on === p.id ? "#2a2418" : "#151310", border: `1px solid ${on === p.id ? gold : "#2a2520"}`, color: ink.text }}>
            <button onClick={() => setOn(p.id)} aria-pressed={on === p.id} style={{ all: "unset", cursor: "pointer", display: "block", width: "100%" }}>
              <span style={{ display: "block", fontSize: "11px", color: ink.label }}>{i + 1} of 4</span>
              <span style={{ display: "block", fontSize: "17px", fontWeight: 700, color: on === p.id ? gold : ink.head }}><span aria-hidden="true">{p.icon} </span>{p.name}</span>
            </button>
            <ul style={{ margin: "6px 0 0", paddingLeft: "16px", fontSize: "12.5px", lineHeight: 1.5, color: on === p.id ? ink.text : ink.soft }}>
              {p.items.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </Figure>
  );
};
