// ─── Tasting, price and health, in pictures ──────────────────────────────────
import { SatFlow PickOne AromaLayers Readiness } from "./SatFlow PickOne AromaLayers Readiness.jsx";
import { PriceDial } from "./PriceDial.jsx";
import { WeekOfUnits } from "./WeekOfUnits.jsx";
const BY_TOPIC = {
  tasting: [SatFlow, PickOne, AromaLayers, Readiness],
  price: [PriceDial],
  health: [WeekOfUnits]
};
export const TopicVisuals = ({ topic }) => {
  const list = BY_TOPIC[topic] ?? [];
  if (!list.length) return null;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: "14px", marginBottom: "14px" }}>
      {list.map((C, i) => <C key={i} />)}
    </div>
  );
};
