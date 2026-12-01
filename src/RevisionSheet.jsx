import { useEffect, useState } from "react";
import { RecallCards } from "./RecallCards.jsx";
import { createPortal } from "react-dom";
import { REMEMBER } from "./data/remember.js";
import { figureId } from "./Figure.jsx";

// ─── Revision sheet ──────────────────────────────────────────────────────────
// Every diagram's one line to remember, page by page, on one screen and on
// paper. Printing from here prints this sheet instead of a region sheet.
const serif = "'Cormorant Garamond', Georgia, serif";
const gold = "#C4A962";

export const RevisionSheet = () => {
  const [mode, setMode] = useState("read");
  // Only the read view prints the sheet; elsewhere printing behaves as usual.
  useEffect(() => {
    if (mode !== "read") return undefined;
    document.body.classList.add("printing-revision");
    return () => document.body.classList.remove("printing-revision");
  }, [mode]);
  const total = REMEMBER.reduce((n, p) => n + p.lines.length, 0);
  return (
    <div>
      <div role="group" aria-label="Revision sheet mode" style={{ display: "flex", gap: "6px", marginBottom: "12px" }}>
        {[["read", "Read the sheet"], ["test", "Test me"]].map(([k, label]) => (
          <button key={k} aria-pressed={mode === k} onClick={() => setMode(k)} style={{
            background: mode === k ? gold : "none", color: mode === k ? "#1a1a1a" : "#B8B0A0", border: "1px solid #3a3530",
            borderRadius: "4px", padding: "4px 12px", fontSize: "12px", cursor: "pointer"
          }}>{label}</button>
        ))}
      </div>
      {mode === "test" ? <RecallCards /> : <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", flexWrap: "wrap", marginBottom: "12px" }}>
        <p style={{ color: "#B8B0A0", fontSize: "14px", lineHeight: 1.6, margin: 0, maxWidth: "640px" }}>
          The {total} lines to remember from every diagram, on one page. Read them before a mock paper, or print them. Each title opens its diagram.
        </p>
        <button onClick={() => window.print()} style={{ background: gold, color: "#1a1a1a", border: "none", borderRadius: "6px", padding: "8px 16px", fontSize: "13px", fontWeight: 600, cursor: "pointer" }}>Print the sheet</button>
      </div>
      <div style={{ columns: "320px 2", columnGap: "16px" }}>
        {REMEMBER.map((p) => (
          <section key={p.part} style={{ breakInside: "avoid", background: "#1f1c18", border: "1px solid #2a2520", borderRadius: "8px", padding: "10px 14px", marginBottom: "12px" }}>
            <h3 style={{ fontFamily: serif, fontSize: "20px", color: "#E8E4D9", margin: "0 0 6px", fontWeight: 600 }}>{p.label}</h3>
            {p.lines.map(([t, line]) => (
              <p key={t} style={{ fontSize: "13px", color: "#D5D0C4", lineHeight: 1.55, margin: "0 0 7px" }}>
                <a href={`#${p.tab}/${p.part}/${figureId(t)}`} style={{ color: gold, textDecoration: "none", fontWeight: 600 }}>{/[?.!]$/.test(t) ? t : `${t}.`}</a> {line}
              </p>
            ))}
          </section>
        ))}
      </div>
      {createPortal(
        <div className="print-sheet print-revision">
          <div className="print-kicker">Terroir Study · WSET Level 3</div>
          <h1>Revision sheet</h1>
          <div className="print-subtitle">One line to remember from each of {total} diagrams</div>
          {REMEMBER.map((p) => (
            <section key={p.part}>
              <h2>{p.label}</h2>
              {p.lines.map(([t, line]) => <p key={t}><b>{/[?.!]$/.test(t) ? t : `${t}.`}</b> {line}</p>)}
            </section>
          ))}
        </div>,
        document.body
      )}
      </>}
    </div>
  );
};
