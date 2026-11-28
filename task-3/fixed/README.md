# Fixed versions

Three versions of `countVowels` from [task 3](../README.md), and their tests.

| File | What it is |
|---|---|
| [countVowels-first-try.js](countVowels-first-try.js) | The first try: each letter is made lowercase, and the loop is not changed. It stops with a `TypeError`. [Step 5](../README.md#step-5-fix) shows why. |
| [countVowels-minimal.js](countVowels-minimal.js) | Fix 1, the smallest change: `<=` becomes `<`, and each letter is made lowercase. |
| [countVowels-rewrite.js](countVowels-rewrite.js) | Fix 2, the rewrite: there is no index, and the vowels are data. |
| [countVowels.test.js](countVowels.test.js) | The eight test cases of task 3, run against both fixes. |

## Run

```bash
npm run task3:fixed
```

16 tests pass: eight for each fix.
