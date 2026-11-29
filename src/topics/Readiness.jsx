import { Figure, gold, ink } from "../Figure.jsx";

// Readiness for drinking as a wine's life: too young, ready with potential,
// drink now, too old.
const STAGES = [["Too young", 0.06, 0.26], ["Can drink now, has potential to age", 0.28, 0.48], ["Drink now: not for ageing", 0.5, 0.78], ["Too old", 0.8, 0.98]];

export const Readiness = () => (
  <Figure
    title="Readiness for drinking"
    idea="The last conclusion places the wine on its life: is it still too young, ready but able to improve, one to drink now rather than keep, or past it? The curve is a picture of the idea, not a measurement."
    remember="Four answers: too young; can drink now but has potential for ageing; drink now, not suitable for ageing or further ageing; too old. For quality, courses teach the reasons as balance, length, intensity and complexity (BLIC), which is teaching, not part of the printed grid.">
    <svg viewBox="0 0 640 200" role="img" aria-label="A curve rising and falling over a wine's life, divided into too young, can drink now with potential, drink now, and too old."
      style={{ width: "100%", height: "auto", display: "block", background: "#101418", borderRadius: "8px" }}>
      <path d="M30 170 C 160 160, 230 40, 340 40 S 520 120, 620 170" fill="none" stroke={gold} strokeWidth="3" />
      {STAGES.map(([n, a, b], i) => (
        <g key={n} fontFamily="'Source Sans 3', sans-serif">
          <rect x={20 + a * 600} y="180" width={(b - a) * 600} height="8" rx="4" fill={["#6FA8DC", "#7BC47B", gold, "#E07A5F"][i]} />
          <text x={20 + ((a + b) / 2) * 600} y={i % 2 ? 24 : 12} textAnchor="middle" fontSize="11.5" fill={ink.text}>{n}</text>
          <line x1={20 + ((a + b) / 2) * 600} x2={20 + ((a + b) / 2) * 600} y1={i % 2 ? 28 : 16} y2="176" stroke={ink.faint} strokeDasharray="2 4" />
        </g>
      ))}
      <text x="24" y="150" fontSize="11" fill={ink.faint} fontFamily="'Source Sans 3', sans-serif">how good it tastes</text>
    </svg>
  </Figure>
);
