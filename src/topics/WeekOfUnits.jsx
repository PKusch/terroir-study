import { useState } from "react";
import { units, round1, UK_WEEKLY_GUIDELINE } from "../units.js";
import { Figure, gold, ink } from "../Figure.jsx";

// The UK's 14 units a week, drawn as glasses of wine across a week.
const SIZES = [["Small, 125 ml", 125], ["Medium, 175 ml", 175], ["Large, 250 ml", 250]];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const WeekOfUnits = () => {
  const [ml, setMl] = useState(175);
  const [abv, setAbv] = useState(13);
  const per = units(abv, ml);
  const glasses = Math.floor(UK_WEEKLY_GUIDELINE / per);
  // Spread the glasses over drinking days, leaving at least two days free.
  const days = Math.min(5, Math.max(3, Math.ceil(glasses / 2)));
  const perDay = DAYS.map((_, i) => (i < days ? Math.floor(glasses / days) + (i < glasses % days ? 1 : 0) : 0));
  return (
    <Figure
      title="What 14 units a week looks like"
      idea="The UK Chief Medical Officers advise not drinking more than 14 units a week on a regular basis, spread evenly over three or more days; drink-free days help you cut down. Pick a glass and a strength to see how many glasses that is."
      remember="Units = ABV × ml ÷ 1,000. A 175 ml glass at 13% is about 2.3 units, so 14 units is about six such glasses a week. A 750 ml bottle at 13.5% is about 10 units."
      source={{ links: [{ title: "NHS: calculating alcohol units", url: "https://www.nhs.uk/live-well/alcohol-advice/calculating-alcohol-units/" }, { title: "UK Chief Medical Officers' guidelines (2016)", url: "https://assets.publishing.service.gov.uk/media/5a80b7ed40f0b623026951db/UK_CMOs__report.pdf" }] }}>
      <div role="group" aria-label="Glass size" style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "6px" }}>
        {SIZES.map(([l, v]) => (
          <button key={v} aria-pressed={ml === v} onClick={() => setMl(v)} style={{ background: ml === v ? gold : "none", color: ml === v ? "#1a1a1a" : ink.soft, border: "1px solid #3a3530", borderRadius: "4px", padding: "3px 10px", fontSize: "11px", cursor: "pointer" }}>{l}</button>
        ))}
      </div>
      <label htmlFor="wk-abv" style={{ fontSize: "12px", color: ink.soft }}>Strength: <strong style={{ color: gold }}>{abv}%</strong></label>
      <input id="wk-abv" type="range" min="9" max="15" step="0.5" value={abv} onChange={(e) => setAbv(+e.target.value)} style={{ width: "100%", accentColor: gold }} />
      <div style={{ fontSize: "14px", color: ink.text, margin: "6px 0 10px" }}>
        One glass = <strong style={{ color: gold }}>{round1(per)} units</strong>, so 14 units ≈ <strong style={{ color: gold }}>{round1(UK_WEEKLY_GUIDELINE / per)} glasses</strong> a week.
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "4px" }} aria-label={`${glasses} whole glasses spread over ${days} days, with ${7 - days} drink-free days`} role="img">
        {DAYS.map((d, i) => (
          <div key={d} style={{ background: perDay[i] ? "#151310" : "#7BC47B18", border: `1px solid ${perDay[i] ? "#2a2520" : "#7BC47B66"}`, borderRadius: "6px", padding: "6px 2px", textAlign: "center", minHeight: "70px" }}>
            <div style={{ fontSize: "11px", color: ink.label }}>{d}</div>
            <div aria-hidden="true" style={{ fontSize: "18px", lineHeight: 1.3 }}>{perDay[i] ? "🍷".repeat(perDay[i]) : ""}</div>
            {!perDay[i] && <div style={{ fontSize: "10px", color: "#9fd89f" }}>drink-free</div>}
          </div>
        ))}
      </div>
      <p style={{ fontSize: "11px", color: ink.faint, margin: "6px 0 0" }}>Whole glasses only, spread as evenly as the week allows. The guideline is a limit, not a target.</p>
    </Figure>
  );
};
