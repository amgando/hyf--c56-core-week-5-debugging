# Task 3, done with the loop

Let's do task 3 of the week 5 assignment together, using the six steps from the [main page](../README.md). You'll get the most out of this if you try each step yourself first, and then read what we found.

The function is in [countVowels.js](countVowels.js). It must return the number of vowels in a string.

## Step 1: Reproduce

The assignment says that the code "does not behave as expected". Start with the examples from the assignment.

```bash
node task-3/countVowels.js
```

```
countVowels("hello"): 2
countVowels("javascript"): 3
countVowels(""): 0
```

All three results are correct. That's unexpected. The assignment says the code is broken, but so far there's nothing wrong that you can see. And remember the second idea from the main page: if you can't reproduce the bug, you can't fix it yet.

So your first job is to find an input that fails. A good way to start is to ask which kinds of input the examples leave out:

| Kind of input | Example | In the assignment examples? |
|---|---|---|
| Usual word | `"hello"` | Yes |
| Empty string | `""` | Yes |
| No vowels | `"rhythm"` | No |
| Only vowels | `"aeiou"` | No |
| Vowel in the last position | `"data"` | No |
| Uppercase letters | `"HELLO"` | No |
| Mixed case | `"Apple"` | No |

Each row is one test in [countVowels.test.js](countVowels.test.js). Run the tests:

```bash
npm run task3
```

```
 FAIL  task-3/countVowels.test.js > inputs that the assignment does not show > uppercase vowels are counted
AssertionError: expected +0 to be 2 // Object.is equality

 FAIL  task-3/countVowels.test.js > inputs that the assignment does not show > mixed case is counted
AssertionError: expected 1 to be 2 // Object.is equality

      Tests  2 failed | 6 passed (8)
```

Now you have a reproduction, and it fails every time. The smallest one is `countVowels("A")`, which returns `0`.

## Step 2: State

> I expected `countVowels("HELLO")` to return `2`. It returned `0`.

This sentence contains a decision. The assignment asks: "Should uppercase vowels be counted?" The code can't answer that question. Somebody has to decide. Here we decide yes: "E" is a vowel, just like "e".

You'll see this a lot. Many bugs aren't really mistakes in the code. They're questions that nobody answered. Step 2 is useful because it makes you answer the question before you change anything.

## Step 3: Locate

The function is small, so the search is short. In a large program you do the same, with larger steps: find a point where the data is correct, find a point where the data is wrong, and look in the middle.

1. Open [countVowels.test.js](countVowels.test.js) in VS Code.
2. Change `test("uppercase vowels are counted"` to `test.only("uppercase vowels are counted"`. Now only this test runs.
3. Open [countVowels.js](countVowels.js). Click to the left of the line `if (` to add a breakpoint. A red dot appears.
4. Click inside the code of `countVowels.js` or `countVowels.test.js`, so that VS Code knows which file you mean. (If the last thing you clicked was this page, VS Code will show an alert that asks you to "open an editor".)
5. Open the Run and Debug panel. Choose **Debug the tests for the open file** from the list at the top, and press the green arrow.

The program starts, and then it stops at your breakpoint. The line is highlighted. Now you have the hood open: the Variables panel on the left shows `i` under "Block". Click the small arrow next to "Local" to see `text` and `count` too.

Add `text[i]` to the Watch panel, so you can see the current letter the whole time.

Before you start stepping, try one small experiment. Add a second breakpoint on the line `count++;` and press **Continue**. If a vowel is ever counted, the program must stop there.

It doesn't stop there. It only stops at the `if (` line, again and again, and then the test ends. The debugger isn't broken. This is information: the line `count++` never runs for `"HELLO"`, so the `if` condition is never true. The bug is in the condition, or in the values that go into the condition.

Remove the second breakpoint and start the debugger again.

## Step 4: Predict

Before each click on **Step Over**, say what `i`, `text[i]` and `count` will be. Then look.

For `"HELLO"`:

| `i` | `text[i]` | Is the condition true? | `count` after |
|---|---|---|---|
| 0 | `"H"` | No | 0 |
| 1 | `"E"` | No | 0 |
| 2 | `"L"` | No | 0 |
| 3 | `"L"` | No | 0 |
| 4 | `"O"` | No | 0 |
| 5 | `undefined` | No | 0 |

Look at row 1. `text[i]` is `"E"`. The condition compares it with `"e"`. In JavaScript, `"E" === "e"` is `false`.

Hypothesis: the function compares each letter with lowercase vowels only.

Prediction: if each letter is made lowercase before the comparison, rows 1 and 4 become true and the result is `2`.

Row 5 shows `undefined`. Leave it for now. One thing at a time.

## Step 5: Fix

The smallest change that tests the hypothesis: make each letter lowercase, then compare. Nothing else changes.

```js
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
```

A copy of this version is in [fixed/countVowels-first-try.js](fixed/countVowels-first-try.js).

## Step 6: Check

Remove `.only` from the test, then run all eight tests.

```bash
npm run task3
```

```
 FAIL  task-3/countVowels.test.js > the examples from the assignment > "hello" has 2 vowels
TypeError: Cannot read properties of undefined (reading 'toLowerCase')
 ❯ countVowels task-3/countVowels.js:8:28
      6|
      7|   for (let i = 0; i <= text.length; i++) {
      8|     const letter = text[i].toLowerCase();
       |                            ^

      Tests  8 failed (8)
```

All eight tests fail, including the three that passed before. The check did not pass. That is new data, so the loop goes around again.

Sometimes when you're debugging it feels like you're going backwards. You build a kind of patience and a tolerance for the process, as you'll see in a moment.

## The loop, a second time

This pass is short, because the error message does most of the work.

### 1. Reproduce

Every input fails now. The smallest one is `countVowels("")`.

### 2. State

> I expected `countVowels("")` to return `0`. It stopped with `TypeError: Cannot read properties of undefined (reading 'toLowerCase')`.

### 3. Locate

The error message gives the line: `const letter = text[i].toLowerCase();`. Something on that line is `undefined`, and the code calls `.toLowerCase()` on it. That something is `text[i]`.

### 4. Predict

This is row 5 of the table in step 4. `"HELLO"` has 5 letters, in positions 0 to 4. The loop runs one more time, with `i` equal to 5, and there is no letter there.

Hypothesis: the loop runs one time too many, because of `i <= text.length`.

Prediction: when the program stops with the error, `i` is equal to `text.length`.

To look, start the debugger again with the breakpoint on the `const letter` line and step until the error. The last value of `i` is 5 for `"HELLO"`.

This kind of mistake has a name: an "[off-by-one error](https://en.wikipedia.org/wiki/Off-by-one_error)". The loop is wrong by exactly one step.

### 5. Fix

One character changes: `<=` becomes `<`.

```js
for (let i = 0; i < text.length; i++) {
  const letter = text[i].toLowerCase();
```

A copy of this version is in [fixed/countVowels-minimal.js](fixed/countVowels-minimal.js).

### 6. Check

```bash
npm run task3
```

All eight tests pass.

## What the first version was hiding

The `<=` was in the original code the whole time. It gave no wrong result, because `undefined === "a"` is `false`: the extra pass through the loop did nothing. When the line next to it changed, the same `<=` became a crash.

A mistake in the code is a "defect". A wrong result that you can see is a "failure". The original code had a defect and no failure. Correct output doesn't prove correct code.

## An aside: refactoring

All eight tests pass now. This is the moment when the code can be rewritten safely, and not before.

To change how code is written without changing what it does is called "[refactoring](https://refactoring.com/)". The tests come first. They say whether the new code still does the same as the old code. You only refactor once you have stable testing. You don't start refactoring if you don't know that the code is working, because then you can end up in a tangled mess.

Here is one refactoring of `countVowels`. [docs/refactoring.md](../docs/refactoring.md) gets to it in small steps. The off-by-one error was possible because the loop counts with an index. A `for...of` loop has no index. It gives each letter and stops at the end.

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

This is [fixed/countVowels-rewrite.js](fixed/countVowels-rewrite.js). The same eight tests pass for it: `npm run task3:fixed` runs them against this file and the fixed file above.

## Next

Go to the [bug zoo](../bug-zoo/README.md) and use the loop on eight more bugs.
