// Bug: `const sorted = scores` does not make a copy. The two names point to the same array.
// `sort` changes that array, so the list that was passed in changes too.
// Fix: copy the array with spread before the sort.

export function topThree(scores) {
  const sorted = [...scores];

  sorted.sort((a, b) => b - a);

  return [sorted[0], sorted[1], sorted[2]];
}
