// A tick or a cross beside an answer, so right and wrong never rest on green
// and red alone. Screen readers get the words.
export const AnswerMark = ({ right, wrong }) => {
  if (!right && !wrong) return null;
  return (
    <span style={{ fontWeight: 700, marginRight: "8px" }}>
      <span aria-hidden="true">{right ? "✓" : "✗"}</span>
      <span className="visually-hidden">{right ? "Right answer: " : "Your answer, not right: "}</span>
    </span>
  );
};
