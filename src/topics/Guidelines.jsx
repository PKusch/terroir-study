import { Figure, gold, ink } from "../Figure.jsx";

// Three authorities, three ways of putting it.
const CARDS = [
  ["UK", "14 units a week", "Chief Medical Officers (2016): safest not to regularly drink more than 14 units a week, men and women alike, spread over three or more days."],
  ["USA", "No number", "Dietary Guidelines 2025–2030 (January 2026): 'consume less alcohol for better overall health'. The old two-and-one drinks a day are gone."],
  ["WHO", "No safe level", "The World Health Organization says no form of alcohol consumption is risk-free."]
];
const HARMS = [
  ["Long term", "liver disease, heart disease and stroke; several cancers; dependence, depression and anxiety"],
  ["Short term", "accidents and injuries, misjudged risks, loss of self-control, violence, drink-driving"],
  ["Others", "family, work and money problems; violence, including against partners"]
];

export const Guidelines = () => (
  <Figure
    title="Guidelines and harms at a glance"
    idea="Countries put their advice differently, and the harms reach beyond the drinker. These are the points WSET's 'social and health issues' line asks for."
    remember="UK: 14 units a week. USA: no figure now, just drink less. WHO: no level is risk-free. Harms are long term (disease, cancer, dependence), short term (accidents, violence, drink-driving) and social (family, work, money)."
    source={{ links: [{ title: "World Health Organization: alcohol fact sheet", url: "https://www.who.int/news-room/fact-sheets/detail/alcohol" }, { title: "Dietary Guidelines for Americans 2025–2030", url: "https://www.realfood.gov/documents/DGA.pdf" }] }}>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "8px" }}>
      {CARDS.map(([who, big, say]) => (
        <div key={who} style={{ background: "#151310", border: "1px solid #2a2520", borderRadius: "8px", padding: "10px 12px" }}>
          <div style={{ fontSize: "11px", color: ink.label, letterSpacing: "0.1em", textTransform: "uppercase" }}>{who}</div>
          <div style={{ fontSize: "22px", fontWeight: 700, color: gold, lineHeight: 1.2 }}>{big}</div>
          <div style={{ fontSize: "12.5px", color: ink.text, marginTop: "4px", lineHeight: 1.5 }}>{say}</div>
        </div>
      ))}
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "8px", marginTop: "10px" }}>
      {HARMS.map(([k, v]) => (
        <div key={k} style={{ borderLeft: "3px solid #E07A5F", background: "#151310", borderRadius: "4px", padding: "8px 10px", fontSize: "12.5px", color: ink.text }}>
          <strong style={{ color: "#E8A090" }}>{k}:</strong> {v}
        </div>
      ))}
    </div>
  </Figure>
);
