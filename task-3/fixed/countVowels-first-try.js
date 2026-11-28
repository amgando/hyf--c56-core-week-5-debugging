// First try: one change to the original.
// Each letter is made lowercase before the comparison. The loop is not changed.
// This version stops with a TypeError. task-3/README.md shows why.

export function countVowels(text) {
  let count = 0;

  for (let i = 0; i <= text.length; i++) {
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
