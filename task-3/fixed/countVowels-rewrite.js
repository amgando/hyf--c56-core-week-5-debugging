// Fix 2: the rewrite.
// There is no index, so there is no index to get wrong.
// The vowels are data, not five conditions.

const VOWELS = "aeiou";

export function countVowels(text) {
  let count = 0;

  for (const letter of text) {
    if (VOWELS.includes(letter.toLowerCase())) {
      count++;
    }
  }

  return count;
}
