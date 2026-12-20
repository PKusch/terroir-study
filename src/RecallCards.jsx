import { useEffect, useMemo, useState } from "react";
import { REMEMBER } from "./data/remember.js";
import { buildDeck, toLearn, answer, loadKnown, saveKnown, pagesOf, onPage, recallShortcut, weakCards } from "./recall.js";
import { loadProgress } from "./progress.js";
import { markStudied } from "./studyplan.js";
import { figureId } from "./Figure.jsx";

// One card at a time: the diagram's title, then its line to remember.
const gold = "#C4A962";
const btn = (main) => ({ background: main ? gold : "none", color: main ? "#1a1a1a" : "#B8B0A0", border: main ? "none" : "1px solid #3a3530", borderRadius: "6px", padding: "8px 16px", fontSize: "13px", fontWeight: main ? 600 : 400, cursor: "pointer" });

export const RecallCards = () => {
  const all = useMemo(() => buildDeck(REMEMBER), []);
  const pages = useMemo(() => pagesOf(all), [all]);
  const [part, setPart] = useState(null);
  // "weak": the diagrams behind quiz answers you get wrong. The question bank
  // is large, so it loads only when this is picked.
  const [weakDeck, setWeakDeck] = useState(null);
  const deck = useMemo(() => (part === "weak" ? weakDeck ?? [] : onPage(all, part)), [all, part, weakDeck]);
  const [known, setKnown] = useState(() => loadKnown());
  const [queue, setQueue] = useState(() => toLearn(all, loadKnown()));
  const pick = async (p) => {
    setShown(false);
    if (p === "weak") {
      const [{ QUIZ_QUESTIONS }, { weakDiagrams }] = await Promise.all([import("./data/quiz.js"), import("./data/questionDiagrams.js")]);
      const cards = weakCards(all, weakDiagrams(QUIZ_QUESTIONS, loadProgress()));
      setWeakDeck(cards);
      setPart(p);
      // Here every card is shown, known or not: these are the ones to revisit.
      setQueue(cards);
      return;
    }
    setPart(p);
    setQueue(toLearn(onPage(all, p), known));
  };
  const [shown, setShown] = useState(false);
  const card = queue[0];
  const mark = (knewIt) => {
    const next = answer(queue, known, knewIt);
    setQueue(next.queue);
    setKnown(next.known);
    saveKnown(next.known);
    setShown(false);
    markStudied();
  };
  // Space shows the line; 1 or Y, 2 or N answer it.
  useEffect(() => {
    const onKey = (e) => {
      if (!queue[0]) return;
      const act = recallShortcut({ key: e.key, ctrlKey: e.ctrlKey, metaKey: e.metaKey, altKey: e.altKey, targetTag: e.target?.tagName }, shown);
      if (!act) return;
      e.preventDefault();
      if (act === "show") setShown(true);
      else mark(act === "knew");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  // Start again clears only the cards on show (one page, or every page).
  const restart = () => {
    const keep = new Set([...known].filter((k) => !deck.some((c) => c.key === k)));
    saveKnown(keep); setKnown(keep); setQueue(toLearn(deck, keep)); setShown(false);
  };
  const knownHere = deck.filter((c) => known.has(c.key)).length;
  return (
    <div style={{ maxWidth: "640px", margin: "0 auto" }}>
      <label htmlFor="recall-page" style={{ display: "block", fontSize: "12px", color: "#a98d69", marginBottom: "8px" }}>
        Cards from{" "}
        <select id="recall-page" value={part ?? ""} onChange={(e) => pick(e.target.value || null)} style={{ background: "#1f1c18", color: "#D5D0C4", border: "1px solid #3a3530", borderRadius: "4px", padding: "2px 6px", fontSize: "12px" }}>
          <option value="">every page</option>
          <option value="weak">the diagrams I get wrong in the quiz</option>
          {pages.map((p) => <option key={p.part} value={p.part}>{p.page}</option>)}
        </select>
      </label>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#a98d69", marginBottom: "8px" }}>
        <span aria-live="polite">{knownHere} of {deck.length} known</span>
        <button onClick={restart} style={{ ...btn(false), padding: "2px 10px", fontSize: "11px" }}>Start again</button>
      </div>
      <div style={{ height: "6px", background: "#2a2520", borderRadius: "3px", marginBottom: "14px" }} aria-hidden="true">
        <div style={{ width: `${deck.length ? (knownHere / deck.length) * 100 : 0}%`, height: "100%", background: gold, borderRadius: "3px", transition: "width 0.3s" }} />
      </div>
      {!card ? (
        <div style={{ background: "#1f1c18", border: `1px solid ${gold}`, borderRadius: "10px", padding: "24px", textAlign: "center", color: "#D5D0C4" }}>
          <div style={{ fontSize: "22px", color: gold, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>{part === "weak" && deck.length === 0 ? "No weak diagrams yet." : part === "weak" ? "Done: all looked at again." : `All ${deck.length} known.`}</div>
          <p style={{ fontSize: "13px" }}>
            {part === "weak" && deck.length === 0
              ? "A diagram appears here once you have answered at least two quiz questions on it and got more than a quarter wrong."
              : "Start again before a mock paper to check they have stuck."}
          </p>
        </div>
      ) : (
        <div style={{ background: "#1f1c18", border: "1px solid #2a2520", borderRadius: "10px", padding: "18px 20px" }}>
          <div style={{ fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#a98d69" }}>{card.page}</div>
          <div style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: "26px", color: "#E8E4D9", margin: "4px 0 10px" }}>{card.title}</div>
          {!shown ? (
            <>
              <p style={{ fontSize: "13px", color: "#B8B0A0", margin: "0 0 14px" }}>What is the line to remember? Say it to yourself, then check.<span className="key-hint"> (Keys: Space to show, then 1 if you knew it, 2 if not.)</span></p>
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
