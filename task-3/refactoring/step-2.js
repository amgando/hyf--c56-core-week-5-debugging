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
