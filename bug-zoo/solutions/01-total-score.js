// Bug: `<=` reads one index past the end. `scores[scores.length]` is `undefined`.
// A number plus `undefined` is `NaN`.
// Fix: `<`. A `for...of` loop removes the index and is a better fix.

export function totalScore(scores) {
  let total = 0;

  for (const score of scores) {
    total += score;
  }

  return total;
}
