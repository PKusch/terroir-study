import { diagramsFor } from "./data/questionDiagrams.js";

// "See it in a diagram" links under an answer, when a diagram explains it.
export const DiagramLinks = ({ question, region }) => {
  const links = diagramsFor(question, region);
  if (!links.length) return null;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center", marginTop: "10px" }}>
      <span style={{ fontSize: "10px", textTransform: "uppercase", letterSpacing: "0.12em", color: "#8B7355" }}>See it in a diagram</span>
      {links.map((l) => (
        <a key={l.href + l.label} href={l.href} style={{ border: "1px solid #3a3530", color: "#C4A962", padding: "3px 10px", borderRadius: "12px", fontSize: "12px", textDecoration: "none" }}>{l.label} →</a>
      ))}
    </div>
  );
};
