# Refactoring steps

The three steps of [docs/refactoring.md](../../docs/refactoring.md), one file for each, and their tests. Step 1 starts from Fix 1 in [fixed/](../fixed/README.md).

| File | What it is |
|---|---|
| [step-1.js](step-1.js) | The five conditions become data: a string of vowels and `includes`. |
| [step-2.js](step-2.js) | The index goes away: a `for...of` loop gives each letter. |
| [step-3.js](step-3.js) | The check gets a name: the function `isVowel`. |
| [countVowels.test.js](countVowels.test.js) | The eight test cases of task 3, run against each step. |

## Run

```bash
npm run task3:refactoring
```

24 tests pass: eight for each step.
