import { diagramsFor } from "./data/questionDiagrams.js";
import { rememberFor } from "./data/rememberLookup.js";

// "See it in a diagram" links under an answer, when a diagram explains it.
export const DiagramLinks = ({ question, region }) => {
  const links = diagramsFor(question, region);
  if (!links.length) return null;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center", marginTop: "10px" }}>
      <span style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.12em", color: "#a98d69" }}>See it in a diagram</span>
      {links.map((l) => (
        <a className="pill-link" key={l.href + l.label} href={l.href} title={rememberFor(l.title) ?? undefined} style={{ border: "1px solid #3a3530", color: "#C4A962", padding: "3px 10px", borderRadius: "12px", fontSize: "12px", textDecoration: "none" }}>{l.label} →</a>
      ))}
      {/* With one diagram, show its line to remember too: the answer in a sentence. */}
      {links.length === 1 && rememberFor(links[0].title) && (
        <p style={{ flexBasis: "100%", margin: "4px 0 0", fontSize: "12px", color: "#B8B0A0", lineHeight: 1.55, borderLeft: "2px solid #C4A962", paddingLeft: "8px" }}>
          <span style={{ color: "#C4A962" }}>Remember: </span>{rememberFor(links[0].title)}
        </p>
      )}
    </div>
  );
};
