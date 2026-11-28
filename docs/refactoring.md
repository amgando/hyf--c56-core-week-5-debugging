# Refactoring

To "refactor" code is to change how it is written without changing what it does. The name and the method come from Martin Fowler's book [Refactoring](https://refactoring.com/).

Two rules.

1. Tests first. Refactor only code that works and has tests that pass. The tests say whether the new code still does the same as the old code. Without them, you can end up in a tangled mess.
2. One small change, then run the tests. If a test fails, the last change is the cause. Undo it and try a smaller change.

## The starting point

The fixed `countVowels` from [task 3](../task-3/README.md). All eight tests pass.

```js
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
```

Source: [task-3/fixed/countVowels-minimal.js, lines 4 to 22](../task-3/fixed/countVowels-minimal.js#L4-L22).

The code works. Three things about how it is written can be better, and each one gets its own step.

## Step 1: the five conditions become data

The five comparisons say one thing: "is this letter in the list of vowels?" The list can be a string, and [`includes`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes) can do the check.

```js
const VOWELS = "aeiou";

export function countVowels(text) {
  let count = 0;

  for (let i = 0; i < text.length; i++) {
    const letter = text[i].toLowerCase();

    if (VOWELS.includes(letter)) {
      count++;
    }
  }

  return count;
}
```

Source: [task-3/refactoring/step-1.js](../task-3/refactoring/step-1.js).

The loop is not changed. Run the tests before the next step.

## Step 2: the index goes away

The loop uses `i` for one purpose: to get each letter. A [`for...of`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of) loop gives each letter directly.

```js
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
```

Source: [task-3/refactoring/step-2.js](../task-3/refactoring/step-2.js).

There is no `i`, no `<` and no `.length`. The off-by-one error from task 3 can't be written in this loop.

## Step 3: the check gets a name

The condition answers a question: is this letter a vowel? A small function can carry that question as its name. This refactoring is called "[Extract Function](https://refactoring.com/catalog/extractFunction.html)".

```js
const VOWELS = "aeiou";

function isVowel(letter) {
  return VOWELS.includes(letter.toLowerCase());
}

export function countVowels(text) {
  let count = 0;

  for (const letter of text) {
    if (isVowel(letter)) {
      count++;
    }
  }

  return count;
}
```

Source: [task-3/refactoring/step-3.js](../task-3/refactoring/step-3.js).

The loop now reads close to the sentence it implements: for each letter of the text, if it is a vowel, count it.

## The check

The same eight cases run against each of the three steps.

```bash
npm run task3:refactoring
```

```
 Test Files  1 passed (1)
      Tests  24 passed (24)
```

Eight cases, three versions, 24 results. None changed.

## When not to refactor

- A test is failing. Fix the bug first.
- The code has no tests. Write the tests first.
- You are in the middle of a bug fix. Finish the fix, see the tests pass, then refactor.
