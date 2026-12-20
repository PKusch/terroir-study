import { useDraft } from "./useDraft.js";
import { useTwoStep } from "./useTwoStep.js";
import { COUNTRIES, REGIONS, countryOf } from "./data/regions.js";
import { COMMAND_WORDS, KINDS, randomWritten, selfScore, wordCount } from "./written.js";
import { FullWritten } from "./FullWritten.jsx";

const serif = "'Cormorant Garamond', Georgia, serif";
const gold = "#C4A962";
const card = { background: "#1f1c18", border: "1px solid #2a2520", borderRadius: "8px", padding: "14px 16px", marginBottom: "12px" };
const pill = (on) => ({
  padding: "4px 10px", borderRadius: "4px", fontSize: "11px", letterSpacing: "0.08em",
  textTransform: "uppercase", cursor: "pointer",
  background: on ? gold : "transparent", color: on ? "#1a1a1a" : "#a98d69",
  border: on ? "none" : "1px solid #2a2520", fontWeight: on ? "600" : "400"
});
const button = {
  background: "none", border: "1px solid #3a3530", color: "#D5D0C4", padding: "8px 14px",
  borderRadius: "6px", fontSize: "13px", cursor: "pointer"
};

// Practice for the written part of the theory paper: write an answer, then
// tick the points from the region's notes that it covers. Nothing is saved.
const OneQuestion = ({ onStudyRegion }) => {
  const [country, setCountry] = useDraft("one-country", "All");
  const [kind, setKind] = useDraft("one-kind", "all");
  const keysFor = (c) => (c === "All" ? Object.keys(REGIONS) : COUNTRIES[c] ?? []);
  const [q, setQ] = useDraft("one-question", () => randomWritten(keysFor("All")));
  const [answer, setAnswer] = useDraft("one-answer", "");
  const [shown, setShown] = useDraft("one-shown", false);
  const [ticked, setTicked] = useDraft("one-ticked", () => new Set());

  const next = (c = country, k = kind) => {
    setQ((prev) => randomWritten(keysFor(c), Math.random, prev, k === "all" ? null : [k]));
    setAnswer("");
    setShown(false);
    setTicked(new Set());
  };
  // With an answer on the page, a new choice waits for the next question, and
  // moving on takes a second press, so nothing typed is lost by a stray tap.
  const writing = answer.trim() !== "" && !shown;
  const choose = (c) => { setCountry(c); if (!writing) next(c); };
  const chooseKind = (k) => { setKind(k); if (!writing) next(country, k); };
  const [nextArmed, clickNext] = useTwoStep(() => next());
  const KIND_LABELS = { all: "Any question", terroir: "Climate & soils", making: "Growing & making", style: "Styles", quality: "Quality levels" };
  const toggle = (i) => setTicked((t) => { const n = new Set(t); n.has(i) ? n.delete(i) : n.add(i); return n; });

  if (!q) return null;
  const score = selfScore(q.points, ticked);

  return (
    <div>
      <div role="group" aria-label="Country" style={{ display: "flex", gap: "4px", flexWrap: "wrap", marginBottom: "8px" }}>
        {["All", ...Object.keys(COUNTRIES)].map((c) => (
          <button key={c} aria-pressed={country === c} onClick={() => choose(c)} style={pill(country === c)}>{c}</button>
        ))}
      </div>

      <div role="group" aria-label="Kind of question" style={{ display: "flex", gap: "4px", flexWrap: "wrap", marginBottom: "12px" }}>
        {["all", ...KINDS.map((k) => k.id)].map((k) => (
          <button key={k} aria-pressed={kind === k} onClick={() => chooseKind(k)} style={pill(kind === k)}>{KIND_LABELS[k]}</button>
        ))}
      </div>

      <div style={card}>
        <p style={{ fontSize: "13px", color: "#B8B0A0", lineHeight: 1.6, margin: 0 }}>
          The WSET Level 3 theory paper ends with four written questions of 25 marks each, and that part needs
          55% on its own. Write your answer, then check it against the points in this app's notes and tick the
          ones you made. This is a self-check, not WSET's mark scheme, and nothing here is saved.
        </p>
      </div>

      <div style={card}>
        <div style={{ fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: "#a98d69" }}>
          {countryOf(q.regionKey)} · {REGIONS[q.regionKey].name}
        </div>
        <h3 style={{ fontFamily: serif, fontSize: "21px", color: "#E8E4D9", margin: "6px 0 8px", fontWeight: 600 }}>{q.question}</h3>
        <p style={{ fontSize: "12px", color: "#a98d69", margin: "0 0 10px" }}>
          <b style={{ color: gold }}>{q.command}</b>: {COMMAND_WORDS[q.command]}
        </p>
        <label htmlFor="written-answer" className="visually-hidden">Your answer</label>
        <textarea
          id="written-answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          rows={8}
          placeholder="Write your answer here, in full sentences."
          style={{
            width: "100%", boxSizing: "border-box", background: "#141210", color: "#E8E4D9",
            border: "1px solid #3a3530", borderRadius: "6px", padding: "10px", fontSize: "14px",
            lineHeight: 1.6, fontFamily: "inherit", resize: "vertical"
          }}
        />
        <div style={{ fontSize: "11px", color: "#a98d69", marginTop: "4px" }}>{wordCount(answer)} words</div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "10px" }}>
          {!shown && <button onClick={() => setShown(true)} style={{ ...button, borderColor: gold, color: gold }}>Show the points</button>}
          <button onClick={writing ? clickNext : () => next()} style={button}>{nextArmed && writing ? "Press again to drop this answer" : "Another question"}</button>
          <button onClick={() => onStudyRegion(q.regionKey)} style={button}>Study {REGIONS[q.regionKey].name} →</button>
        </div>
      </div>

      {shown && (
        <div style={card}>
          <div style={{ fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: "#a98d69", marginBottom: "8px" }}>
            Points from the notes: tick the ones your answer makes
          </div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {q.points.map((p, i) => (
              <li key={i} style={{ marginBottom: "8px" }}>
                <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", cursor: "pointer", fontSize: "13px", lineHeight: 1.5, color: "#D5D0C4" }}>
                  <input type="checkbox" checked={ticked.has(i)} onChange={() => toggle(i)} style={{ marginTop: "3px" }} />
                  <span>{p}</span>
                </label>
              </li>
            ))}
          </ul>
          <p role="status" style={{ fontSize: "14px", color: gold, margin: "10px 0 0" }}>
            You made {score.got} of {score.n} points ({score.percent}%).
          </p>
        </div>
      )}
    </div>
  );
};

// Two ways to practise: one short question at a time, or a whole 25-mark
// question in the shape of WSET's sample paper.
const MODES = [
  { id: "one", label: "One question" },
  { id: "full", label: "Full 25-mark question" }
];

export const WrittenPractice = ({ onStudyRegion }) => {
  const [mode, setMode] = useDraft("written-mode", "one");
  return (
    <div>
      <div role="group" aria-label="Kind of practice" style={{ display: "flex", gap: "6px", marginBottom: "12px", flexWrap: "wrap" }}>
        {MODES.map((m) => (
          <button key={m.id} aria-pressed={m.id === mode} onClick={() => setMode(m.id)} style={{
            padding: "6px 14px", borderRadius: "6px", fontSize: "11px", letterSpacing: "0.1em",
            textTransform: "uppercase", cursor: "pointer",
            background: m.id === mode ? gold : "transparent",
            color: m.id === mode ? "#1a1a1a" : "#a98d69",
            border: m.id === mode ? "none" : "1px solid #2a2520",
            fontWeight: m.id === mode ? "600" : "400"
          }}>{m.label}</button>
        ))}
      </div>
      {mode === "one" ? <OneQuestion onStudyRegion={onStudyRegion} /> : <FullWritten onStudyRegion={onStudyRegion} />}
    </div>
  );
};
