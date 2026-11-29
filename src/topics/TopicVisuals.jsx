// ─── Tasting, price and health, in pictures ──────────────────────────────────
import { SatFlow PickOne } from "./SatFlow PickOne.jsx";
const BY_TOPIC = {
  tasting: [SatFlow, PickOne],
  price: [],
  health: []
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
