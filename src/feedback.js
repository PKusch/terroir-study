// What the quiz says once a question is answered. A map question's answer is a
// region's key and has no options; every other question's answer is the place
// of the right option in its list.

/** Was it right, and the line that says so. */
export function quizFeedback(q, { selected = null, mapAnswer = null } = {}, regions = {}) {
  const isMap = q.type === "map";
  const right = (isMap ? mapAnswer : selected) === q.answer;
  const answer = isMap ? regions[q.answer]?.name ?? q.answer : q.options[q.answer];
  return { right, answer, line: right ? "Correct." : `Not quite. The answer is: ${answer}` };
}
