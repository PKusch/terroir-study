import { useEffect, useState, lazy, Suspense } from "react";

// Each topic's diagrams load when that topic is first opened, so opening
// Principles does not download all of them at once.
const ClimateVisuals = lazy(() => import("./climate/ClimateVisuals.jsx").then((m) => ({ default: m.ClimateVisuals })));
const WinemakingVisuals = lazy(() => import("./winemaking/WinemakingVisuals.jsx").then((m) => ({ default: m.WinemakingVisuals })));
const ViticultureVisuals = lazy(() => import("./viticulture/ViticultureVisuals.jsx").then((m) => ({ default: m.ViticultureVisuals })));
const LawVisuals = lazy(() => import("./law/LawVisuals.jsx").then((m) => ({ default: m.LawVisuals })));
const TopicVisuals = lazy(() => import("./topics/TopicVisuals.jsx").then((m) => ({ default: m.TopicVisuals })));
const RevisionSheet = lazy(() => import("./RevisionSheet.jsx").then((m) => ({ default: m.RevisionSheet })));
const loading = <p style={{ color: "#9c815f", fontSize: "13px" }}>Loading the diagrams…</p>;
import { subFromHash, scrollToFigure } from "./tabs.js";
import { PRINCIPLES } from "./data/principles.js";
import { UnitsCalculator } from "./UnitsCalculator.jsx";
import { SectionCards } from "./SectionCards.jsx";
import { SECTION_VISUALS } from "./data/sectionVisuals.js";

// ─── Principles ──────────────────────────────────────────────────────────────
// The general topics behind every region: tasting, climate, viticulture,
// winemaking, wine law and price, each with its sources. Service and food
// already have their own cards in the Styles tab, so they are linked from here.

const serif = "'Cormorant Garamond', Georgia, serif";
const gold = "#C4A962";
const card = { background: "#1f1c18", border: "1px solid #2a2520", borderRadius: "8px", padding: "14px 16px" };
const pill = (on) => ({
  padding: "6px 14px", borderRadius: "6px", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer",
  background: on ? gold : "transparent", color: on ? "#1a1a1a" : "#9c815f",
  border: on ? "none" : "1px solid #2a2520", fontWeight: on ? 600 : 400
});
const link = { background: "none", border: "1px solid #3a3530", color: gold, padding: "3px 10px", borderRadius: "4px", fontSize: "12px", cursor: "pointer" };

export const PrinciplesPanel = ({ onMode, onQuizTopic }) => {
  // The topic can come from the address (#principles/law), and the address
  // follows the topic, so any topic can be bookmarked or linked to.
  const fromHash = () => {
    const sub = subFromHash(typeof window === "undefined" ? "" : window.location.hash).split("/")[0];
    return sub === "revise" || PRINCIPLES.some((p) => p.id === sub) ? sub : PRINCIPLES[0].id;
  };
  const [id, setTopic] = useState(fromHash);
  const setId = (next) => {
    setTopic(next);
    window.history.replaceState(null, "", `#principles/${next}`);
  };
  // A link can also name a diagram (#principles/climate/fig-altitude): scroll to it.
  useEffect(() => { scrollToFigure(); }, [id]);
  useEffect(() => {
    const follow = () => { setTopic(fromHash()); setTimeout(scrollToFigure, 50); };
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);
  const topic = PRINCIPLES.find((p) => p.id === id) ?? PRINCIPLES[0];
  if (id === "revise") return (
    <div>
      <TopicPills id={id} setId={setId} />
      <Suspense fallback={loading}><RevisionSheet /></Suspense>
    </div>
  );
  return (
    <div>
      <TopicPills id={id} setId={setId} />
      <p style={{ color: "#B8B0A0", fontSize: "14px", lineHeight: 1.6, margin: "0 0 14px" }}>{topic.intro}</p>
      <Suspense fallback={loading}>
      <TopicVisuals topic={topic.id} />
      {topic.tool === "units" && <UnitsCalculator />}
      {topic.tool === "viticulture" && <ViticultureVisuals onQuiz={onQuizTopic ? () => onQuizTopic("Vineyard") : null} />}
      {topic.tool === "climate" && <ClimateVisuals onQuiz={onQuizTopic ? () => onQuizTopic("Vineyard") : null} />}
      {topic.tool === "law" && <LawVisuals onQuiz={onQuizTopic ? () => onQuizTopic("Law") : null} />}
      {topic.tool === "winemaking" && <WinemakingVisuals onQuiz={onQuizTopic ? () => onQuizTopic("Winery") : null} />}
      </Suspense>

      {SECTION_VISUALS[topic.id] ? <SectionCards topic={topic} /> : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "12px" }}>
        {topic.sections.map((s) => (
          <section key={s.title} style={card}>
            <h3 style={{ fontFamily: serif, fontSize: "20px", color: "#E8E4D9", margin: "0 0 8px", fontWeight: 600 }}>{s.title}</h3>
            <ul style={{ margin: 0, paddingLeft: "18px", fontSize: "13px", lineHeight: 1.6, color: "#D5D0C4" }}>
              {s.points.map((pt) => <li key={pt} style={{ marginBottom: "4px" }}>{pt}</li>)}
            </ul>
          </section>
        ))}
      </div>
      )}

      {topic.practise?.length > 0 && (
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center", margin: "14px 0 0" }}>
          <span style={{ fontSize: "11px", color: "#9c815f", letterSpacing: "0.1em", textTransform: "uppercase" }}>Practise</span>
          {topic.practise.map(([label, tab, filter]) => (
            <button key={label} onClick={() => (filter && onQuizTopic ? onQuizTopic(filter) : onMode(tab))} style={link}>{label} →</button>
          ))}
        </div>
      )}

      <div style={{ ...card, marginTop: "14px" }}>
        <div style={{ fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#9c815f", marginBottom: "6px" }}>Sources</div>
        <ul style={{ margin: 0, paddingLeft: "18px", fontSize: "12px", lineHeight: 1.7 }}>
          {topic.sources.map((src) => (
            <li key={src.url}><a href={src.url} target="_blank" rel="noreferrer" style={{ color: gold }}>{src.title}</a></li>
          ))}
        </ul>
        <p style={{ fontSize: "11px", color: "#8e8479", margin: "8px 0 0", lineHeight: 1.5 }}>
          A study aid, not WSET's course book. Where sources disagreed, the point was left out or the disagreement is said.
        </p>
      </div>
    </div>
  );
};

// The row of topic buttons, plus the revision sheet and the Styles links.
const TopicPills = ({ id, setId }) => (
  <div role="group" aria-label="Topic" style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "8px" }}>
    {PRINCIPLES.map((p) => (
      <button key={p.id} aria-pressed={p.id === id} onClick={() => setId(p.id)} style={pill(p.id === id)}>{p.label}</button>
    ))}
    <button aria-pressed={id === "revise"} onClick={() => setId("revise")} style={pill(id === "revise")} title="Every diagram's line to remember, on one page">Revision sheet</button>
    <button onClick={() => { window.location.hash = "styles/service"; }} style={pill(false)} title="Serving, storing and faults are in the Styles tab">Service →</button>
    <button onClick={() => { window.location.hash = "styles/food"; }} style={pill(false)} title="Food and wine pairing is in the Styles tab">Food →</button>
  </div>
);
