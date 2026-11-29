import { SatFlow } from "./SatFlow.jsx";
import { PickOne } from "./PickOne.jsx";
import { AromaLayers } from "./AromaLayers.jsx";
import { Readiness } from "./Readiness.jsx";
import { PriceDial } from "./PriceDial.jsx";
import { WeekOfUnits } from "./WeekOfUnits.jsx";
import { Guidelines } from "./Guidelines.jsx";

// ─── Tasting, price and health, in pictures ──────────────────────────────────
const BY_TOPIC = {
  tasting: [SatFlow, PickOne, AromaLayers, Readiness],
  price: [PriceDial],
  health: [WeekOfUnits, Guidelines]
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
