// Returns a new list with the three highest scores, sorted from highest to lowest.
// Example: [40, 90, 10, 60, 70] gives [90, 70, 60]. Note that the order of items can change
// The list that is passed in must not be changed in any way.

export function topThree(scores) {
  const sorted = scores;

  sorted.sort((a, b) => b - a);

  return [sorted[0], sorted[1], sorted[2]];
}
