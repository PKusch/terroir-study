import { PASS_MARK } from "./mockexam.js";

// One bar per row of a marked paper ("3 of 5"), red under the pass mark.
// rows: [{ key, name, correct, total }]
export const ScoreRows = ({ rows }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
    {rows.map((row) => {
      const low = row.correct / row.total < PASS_MARK;
      return (
        <div key={row.key}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#D5D0C4" }}>
            <span>{row.name}</span>
            <span style={{ color: low ? "#C47B7B" : "#B8B0A0" }}>{row.correct} of {row.total}</span>
          </div>
          <div style={{ height: "4px", background: "#2a2520", borderRadius: "2px", marginTop: "3px" }}>
            <div style={{ height: "4px", width: `${(row.correct / row.total) * 100}%`, background: low ? "#C47B7B" : "#7BC47B", borderRadius: "2px" }} />
          </div>
        </div>
      );
    })}
  </div>
);
