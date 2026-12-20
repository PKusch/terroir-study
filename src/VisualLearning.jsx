import { useEffect, useMemo, useRef, useState } from "react";
import { QUIZ_QUESTIONS } from "./data/quiz.js";
import { DIAGRAMS } from "./data/diagramRegistry.js";
import { rememberFor } from "./data/rememberLookup.js";
import { visualRounds, visualPages } from "./visualLearning.js";
import { withShuffledOptions } from "./random.js";
import { loadProgress, saveProgress, recordAnswer } from "./progress.js";
import { SourceNote } from "./SourceNote.jsx";
import { AnswerMark } from "./AnswerMark.jsx";
import { markStudied } from "./studyplan.js";

// ─── Visual learning ─────────────────────────────────────────────────────────
// Multiple choice first, with the picture as an explanation: each question
// comes on its own, and the diagram that explains it waits below, shown only
// when asked for. Untimed; answers count in your quiz record,
// so the Quiz's weak areas and "Diagrams to look at again" learn from them.
const gold = "#C4A962";
const serif = "'Cormorant Garamond', Georgia, serif";
const pill = (on) => ({
  background: on ? gold : "none", color: on ? "#1a1a1a" : "#B8B0A0", border: "1px solid #3a3530",
  borderRadius: "4px", padding: "4px 12px", fontSize: "12px", cursor: "pointer"
});

// Shows one diagram, loading its file the first time it is needed.
const Diagram = ({ title }) => {
  const [Comp, setComp] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    setComp(null);
    setFailed(false);
    DIAGRAMS[title]?.().then((C) => { if (live) setComp(() => C); }, () => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [title]);
  if (failed) return <p role="alert" style={{ color: "#C47B7B", fontSize: "13px" }}>The diagram could not be downloaded. Check your connection, then reload the app.</p>;
  return Comp ? <Comp /> : <p style={{ color: "#a98d69", fontSize: "13px" }}>Loading the diagram…</p>;
};

export const VisualLearning = () => {
  const pages = useMemo(() => visualPages(QUIZ_QUESTIONS), []);
  const [part, setPart] = useState(null);
  const [rounds, setRounds] = useState(() => visualRounds(QUIZ_QUESTIONS));
  const [r, setR] = useState(0);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  // The picture waits below the question until asked for.
  const [showPic, setShowPic] = useState(false);
  const [score, setScore] = useState({ right: 0, done: 0 });

  const round = rounds[r];
  const q = useMemo(() => (round ? withShuffledOptions(round.questions[i]) : null), [round, i]);

  // After an answer, focus goes to the next button, so Enter or Space moves on
  // and a screen reader is not left on a button that no longer works.
  const nextButton = useRef(null);
  useEffect(() => {
    if (picked !== null) nextButton.current?.focus({ preventScroll: true });
  }, [picked]);

  const start = (p) => {
    setPart(p); setRounds(visualRounds(QUIZ_QUESTIONS, { part: p }));
    setR(0); setI(0); setPicked(null); setShowPic(false); setScore({ right: 0, done: 0 });
  };
  const choose = (k) => {
    if (picked !== null) return;
    setPicked(k);
    const right = k === q.answer;
    setScore((s) => ({ right: s.right + (right ? 1 : 0), done: s.done + 1 }));
    saveProgress(recordAnswer(loadProgress(), q.id, right));
    markStudied();
  };
  const next = () => {
    setPicked(null);
    setShowPic(false);
    if (i + 1 < round.questions.length) setI(i + 1);
    else { setR(r + 1); setI(0); }
    window.scrollTo?.({ top: 0 });
  };

  return (
    <div>
      <p style={{ color: "#B8B0A0", fontSize: "14px", lineHeight: 1.6, margin: "0 0 10px" }}>
        Multiple choice with a picture to explain it. Answer the question first; when you want the explanation, open
        the diagram below it. Untimed; your answers count in your quiz record.
      </p>
      <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap", marginBottom: "12px" }}>
        <label htmlFor="visual-page" style={{ fontSize: "12px", color: "#a98d69" }}>Diagrams from </label>
        <select id="visual-page" value={part ?? ""} onChange={(e) => start(e.target.value || null)}
          style={{ background: "#1f1c18", color: "#D5D0C4", border: "1px solid #3a3530", borderRadius: "4px", padding: "3px 8px", fontSize: "12px" }}>
          <option value="">every page</option>
          {pages.map((p) => <option key={p.part} value={p.part}>{p.label}</option>)}
        </select>
        <span aria-live="polite" style={{ fontSize: "12px", color: "#a98d69", marginLeft: "auto" }}>
          {score.done > 0 ? `${score.right} of ${score.done} right · ` : ""}diagram {Math.min(r + 1, rounds.length)} of {rounds.length}
        </span>
      </div>

      {!round ? (
        <div style={{ background: "#1f1c18", border: `1px solid ${gold}`, borderRadius: "10px", padding: "24px", textAlign: "center" }}>
          <div style={{ fontFamily: serif, fontSize: "24px", color: gold }}>All done: {score.right} of {score.done} right.</div>
          <button onClick={() => start(part)} style={{ ...pill(true), marginTop: "12px", padding: "8px 16px", fontWeight: 600 }}>Go round again</button>
        </div>
      ) : (
        <>
          <div style={{ fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "#a98d69", marginBottom: "8px" }}>{round.page}</div>
          <section aria-label="Question" style={{ background: "#1E1E1E", border: "1px solid #3a3530", borderRadius: "10px", padding: "16px" }}>
            <div style={{ fontSize: "11px", color: "#a98d69", marginBottom: "6px" }}>Question {i + 1} of {round.questions.length} on this diagram</div>
            <div style={{ fontFamily: serif, fontSize: "19px", color: "#E8E4D9", lineHeight: 1.4, marginBottom: "12px" }}>{q.question}</div>
            <div role="group" aria-label="Options" style={{ display: "grid", gap: "8px" }}>
              {q.options.map((o, k) => {
                const done = picked !== null;
                const isRight = k === q.answer, isPicked = k === picked;
                return (
                  <button key={o} onClick={() => choose(k)} disabled={done} style={{
                    textAlign: "left", padding: "10px 12px", borderRadius: "8px", fontSize: "14px", cursor: done ? "default" : "pointer",
                    background: done && isRight ? "#1f3a24" : done && isPicked ? "#3a1f1f" : "#151310",
                    border: `1px solid ${done && isRight ? "#7BC47B" : done && isPicked ? "#C47B7B" : "#3a3530"}`,
                    color: done && isRight ? "#9fd89f" : done && isPicked ? "#E8A090" : "#D5D0C4"
                  }}><AnswerMark right={done && isRight} wrong={done && isPicked && !isRight} />{o}</button>
                );
              })}
            </div>
            {picked !== null && (
              <div role="status" style={{ marginTop: "12px", fontSize: "13px", color: "#D5D0C4", lineHeight: 1.6 }}>
                <strong style={{ color: picked === q.answer ? "#7BC47B" : "#C47B7B" }}>{picked === q.answer ? "Correct." : `Not quite. The answer is: ${q.options[q.answer]}`}</strong>
                <div style={{ marginTop: "4px" }}>{q.explanation}</div>
                <SourceNote note={q.sourceNote} />
                {rememberFor(round.title) && (
                  <p style={{ margin: "8px 0 0", borderLeft: `2px solid ${gold}`, paddingLeft: "8px", color: "#B8B0A0" }}>
                    <span style={{ color: gold }}>Remember: </span>{rememberFor(round.title)}
                  </p>
                )}
                <button ref={nextButton} onClick={next} style={{ ...pill(true), marginTop: "12px", padding: "8px 16px", fontWeight: 600 }}>
                  {i + 1 < round.questions.length ? "Next question →" : r + 1 < rounds.length ? "Next diagram →" : "Finish"}
                </button>
              </div>
            )}
          </section>

          {/* The visual explanation: below the question, shown only when asked for. */}
          <div style={{ marginTop: "14px" }}>
            <button aria-expanded={showPic} onClick={() => setShowPic(!showPic)} style={{ ...pill(showPic), padding: "8px 14px" }}>
              {showPic ? "Hide the visual explanation" : "Show the visual explanation"}
            </button>
            {showPic && <div style={{ marginTop: "10px" }}><Diagram title={round.title} /></div>}
          </div>
        </>
      )}
    </div>
  );
};
