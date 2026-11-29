import { Figure, gold, ink } from "../Figure.jsx";

// Where aromas come from: grape, winemaking, ageing.
const LAYERS = [
  { name: "Primary", from: "the grape (and alcoholic fermentation)", eg: "fruit and floral aromas", colour: "#7BC47B" },
  { name: "Secondary", from: "winemaking after fermentation", eg: "oak, malolactic conversion (butter), lees (bread, biscuit)", colour: gold },
  { name: "Tertiary", from: "ageing", eg: "notes that develop with time in barrel or bottle", colour: "#B07AA1" }
];

export const AromaLayers = () => (
  <Figure
    title="Where the aromas come from"
    idea="The grid sorts aromas and flavours by where they come from. A young wine shows mostly the first layer; age adds the third."
    remember="Primary: from the grape and alcoholic fermentation. Secondary: from winemaking after fermentation, such as oak or malolactic conversion. Tertiary: from ageing. The nose's 'development' line, from youthful to tired, follows the same story.">
    <div style={{ display: "grid", gap: "6px" }}>
      {LAYERS.map((l, i) => (
        <div key={l.name} style={{ display: "grid", gridTemplateColumns: `${12 + i * 10}% 1fr`, gap: "10px", alignItems: "stretch" }}>
          <div style={{ background: l.colour, borderRadius: "6px", minHeight: "44px" }} aria-hidden="true" />
          <div style={{ background: "#151310", borderRadius: "6px", padding: "8px 10px", fontSize: "13px", color: ink.text }}>
            <strong style={{ color: l.colour }}>{l.name}</strong>, from {l.from}: {l.eg}.
          </div>
        </div>
      ))}
    </div>
  </Figure>
);
