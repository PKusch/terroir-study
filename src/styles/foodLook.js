// Shared look for the three Food pictures (FoodSides, FoodMatch, FoodRisk),
// drawn only from what the Food cards say.
import { ink } from "../Figure.jsx";
export const HARD = "#E8A090";
export const SOFT = "#9fd89f";
export const chip = (c) => ({ display: "inline-block", border: `1px solid ${c}66`, background: `${c}1f`, color: c, borderRadius: "12px", padding: "3px 10px", fontSize: "12px", margin: "3px" });
export const box = { flex: "1 1 200px", minWidth: 0, background: "#1a1714", borderRadius: "8px", padding: "10px 12px" };
export const small = { fontSize: "12px", color: ink.soft, lineHeight: 1.5, margin: "6px 0 0" };
