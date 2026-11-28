// Returns the sum of all scores.
// Example: [10, 20, 30] gives 60. An empty list gives 0.

export function totalScore(scores) {
  let total = 0;

  for (let i = 0; i <= scores.length; i++) {
    total += scores[i];
  }

  return total;
}
