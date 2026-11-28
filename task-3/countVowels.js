// The function from the week 5 assignment, task 3. The code is not changed.
// The word `export` is added so that the test file can import the function.

export function countVowels(text) {
  let count = 0;

  for (let i = 0; i <= text.length; i++) {
    if (
      text[i] === "a" ||
      text[i] === "e" ||
      text[i] === "i" ||
      text[i] === "o" ||
      text[i] === "u"
    ) {
      count++;
    }
  }

  return count;
}

// Run this file directly to see the output: node task-3/countVowels.js
if (import.meta.url === `file://${process.argv[1]}`) {
  console.log('countVowels("hello"):', countVowels("hello"));
  console.log('countVowels("javascript"):', countVowels("javascript"));
  console.log('countVowels(""):', countVowels(""));
}
