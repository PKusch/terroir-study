// Which version of a rule book a question rests on, in small print under the
// explanation: worth knowing, but not part of what to learn.
export const SourceNote = ({ note }) =>
  note ? <div style={{ fontSize: "11px", color: "#8e8479", marginTop: "6px", lineHeight: 1.5 }}>Source: {note}</div> : null;
