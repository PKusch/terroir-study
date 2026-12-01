import { useMemo, useState } from "react";
import { REMEMBER } from "./data/remember.js";
import { buildDeck, toLearn, answer, loadKnown, saveKnown } from "./recall.js";
import { figureId } from "./Figure.jsx";

// One card at a time: the diagram's title, then its line to remember.
const gold = "#C4A962";
const btn = (main) => ({ background: main ? gold : "none", color: main ? "#1a1a1a" : "#B8B0A0", border: main ? "none" : "1px solid #3a3530", borderRadius: "6px", padding: "8px 16px", fontSize: "13px", fontWeight: main ? 600 : 400, cursor: "pointer" });

export const RecallCards = () => {
  const deck = useMemo(() => buildDeck(REMEMBER), []);
  const [known, setKnown] = useState(() => loadKnown());
  const [queue, setQueue] = useState(() => toLearn(deck, loadKnown()));
  const [shown, setShown] = useState(false);
  const card = queue[0];
  const mark = (knewIt) => {
    const next = answer(queue, known, knewIt);
    setQueue(next.queue);
    setKnown(next.known);
    saveKnown(next.known);
    setShown(false);
  };
  const restart = () => { const empty = new Set(); saveKnown(empty); setKnown(empty); setQueue(toLearn(deck, empty)); setShown(false); };
  return (
    <div style={{ maxWidth: "640px", margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#8B7355", marginBottom: "8px" }}>
        <span aria-live="polite">{known.size} of {deck.length} known</span>
        <button onClick={restart} style={{ ...btn(false), padding: "2px 10px", fontSize: "11px" }}>Start again</button>
      </div>
      <div style={{ height: "6px", background: "#2a2520", borderRadius: "3px", marginBottom: "14px" }} aria-hidden="true">
        <div style={{ width: `${(known.size / deck.length) * 100}%`, height: "100%", background: gold, borderRadius: "3px", transition: "width 0.3s" }} />
      </div>
      {!card ? (
        <div style={{ background: "#1f1c18", border: `1px solid ${gold}`, borderRadius: "10px", padding: "24px", textAlign: "center", color: "#D5D0C4" }}>
          <div style={{ fontSize: "22px", color: gold, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>All {deck.length} known.</div>
          <p style={{ fontSize: "13px" }}>Start again before a mock paper to check they have stuck.</p>
        </div>
      ) : (
        <div style={{ background: "#1f1c18", border: "1px solid #2a2520", borderRadius: "10px", padding: "18px 20px" }}>
          <div style={{ fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#8B7355" }}>{card.page}</div>
          <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "26px", color: "#E8E4D9", margin: "4px 0 10px" }}>{card.title}</div>
          {!shown ? (
            <>
              <p style={{ fontSize: "13px", color: "#B8B0A0", margin: "0 0 14px" }}>What is the line to remember? Say it to yourself, then check.</p>
              <button onClick={() => setShown(true)} style={btn(true)}>Show the line</button>
            </>
          ) : (
            <>
              <p aria-live="polite" style={{ fontSize: "15px", color: "#D5D0C4", lineHeight: 1.6, margin: "0 0 10px" }}>{card.line}</p>
              <a href={`#${card.tab}/${card.part}/${figureId(card.title)}`} style={{ fontSize: "12px", color: gold }}>Open the diagram →</a>
              <div style={{ display: "flex", gap: "8px", marginTop: "14px", flexWrap: "wrap" }}>
                <button onClick={() => mark(true)} style={btn(true)}>I knew it</button>
                <button onClick={() => mark(false)} style={btn(false)}>Not yet: show it again later</button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
