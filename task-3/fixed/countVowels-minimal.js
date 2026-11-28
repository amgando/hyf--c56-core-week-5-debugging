// Fix 1: the smallest change.
// Two edits to the original: `<=` becomes `<`, and each character is made lowercase.

export function countVowels(text) {
  let count = 0;

  for (let i = 0; i < text.length; i++) {
    const letter = text[i].toLowerCase();

    if (
      letter === "a" ||
      letter === "e" ||
      letter === "i" ||
      letter === "o" ||
      letter === "u"
    ) {
      count++;
    }
  }

  return count;
}
