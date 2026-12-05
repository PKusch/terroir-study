import { useState } from "react";
import { Figure, gold, ink } from "../Figure.jsx";

// Choosing one word on a scale: the five-step and three-step scales.
const FIVE = ["low", "medium(-)", "medium", "medium(+)", "high"];
const THREE = ["low", "medium", "high"];

const Scale = ({ label, steps, value, onPick }) => (
  <div style={{ marginBottom: "12px" }}>
    <div style={{ fontSize: "12px", color: ink.soft, marginBottom: "4px" }}>{label}</div>
    <div role="radiogroup" aria-label={label} style={{ display: "grid", gridTemplateColumns: `repeat(${steps.length}, 1fr)`, gap: "3px" }}>
      {steps.map((s, i) => (
        <button key={s} role="radio" aria-checked={value === i} onClick={() => onPick(i)} style={{
          padding: "8px 2px", fontSize: "12px", cursor: "pointer", borderRadius: "4px",
          background: value === i ? gold : `rgba(196,169,98,${0.08 + i * 0.06})`, color: value === i ? "#1a1a1a" : ink.text, border: "1px solid #3a3530", fontWeight: value === i ? 700 : 400
        }}>{s}</button>
      ))}
    </div>
  </div>
);

export const PickOne = () => {
  const [acid, setAcid] = useState(3);
  const [alc, setAlc] = useState(1);
  return (
    <Figure
      title="One word, and only one"
      idea="Where the grid gives a scale, you choose a single step. Most structure lines have five steps; alcohol and colour intensity (and, for sparkling wine, the mousse) have three. Try them."
      remember="Pick exactly one step: the grid asks for one and only one, so a range such as 'medium(+) to high' does not answer it. Five steps for acidity, tannin, body and finish (with medium(-) and medium(+)); three for alcohol, colour intensity and the mousse.">
      <Scale label="Acidity (five steps)" steps={FIVE} value={acid} onPick={setAcid} />
      <Scale label="Alcohol (three steps)" steps={THREE} value={alc} onPick={setAlc} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "8px", fontSize: "13px" }}>
        <div style={{ background: "#7BC47B22", border: "1px solid #7BC47B", borderRadius: "6px", padding: "8px 10px", color: ink.text }}>✓ "Acidity: {FIVE[acid]}." One word, as the grid asks.</div>
        <div style={{ background: "#E07A5F22", border: "1px solid #E07A5F", borderRadius: "6px", padding: "8px 10px", color: ink.text }}>✗ "Acidity: medium(+) to high." A range: not one word, so it does not answer the question.</div>
      </div>
    </Figure>
  );
};
