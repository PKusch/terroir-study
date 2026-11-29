import { Pyramid } from "./Pyramid.jsx";
import { Bottle } from "./Bottle.jsx";
import { Blend } from "./Blend.jsx";
import { Nested } from "./Nested.jsx";
import { Label } from "./Label.jsx";
import { Timeline } from "./Timeline.jsx";

// ─── Wine law, in pictures ───────────────────────────────────────────────────
// The levels, what a label's words promise, places inside places, a label
// read part by part, and how the systems grew.
export const LawVisuals = ({ onQuiz }) => (
  <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: "14px", marginBottom: "14px" }}>
    <Pyramid />
    <Bottle />
    <Blend />
    <Nested />
    <Label />
    <Timeline />
    {onQuiz && (
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", flexWrap: "wrap", background: "#1f1c18", border: "1px solid #C4A96255", borderRadius: "8px", padding: "12px 16px" }}>
        <span style={{ fontSize: "14px", color: "#D5D0C4" }}>Test yourself: the Law quiz asks about every diagram on this page.</span>
        <button onClick={onQuiz} style={{ background: "#C4A962", color: "#1a1a1a", border: "none", borderRadius: "6px", padding: "8px 16px", fontSize: "13px", fontWeight: 600, cursor: "pointer" }}>Start the Law quiz →</button>
      </div>
    )}
  </div>
);
