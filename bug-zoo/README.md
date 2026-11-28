# The bug zoo

Eight small functions. Each function has one bug. Each bug is a different type. Each function has a test file, and one or more of its tests fail.

Your job: make all tests pass. Change the function. Don't change the tests.

Run the commands from the top folder of this repo, the one with `package.json` in it, not from inside `bug-zoo/`.

```bash
npm run zoo                    # all eight
npx vitest run bug-zoo/01      # one bug
```

## How to work

Use the [loop](../README.md#the-loop) for each bug. Write your answers down. A text file is enough.

1. **Reproduce.** Run the test. Which test fails? What's the smallest input that fails?
2. **State.** "I expected X. I got Y."
3. **Locate.** Which line gives the first wrong value? Use the debugger or `console.log` to see it.
4. **Predict.** Write your hypothesis before you change the code.
5. **Fix.** Make the smallest change.
6. **Check.** Run the test for this bug. Then run `npm run zoo` to make sure that nothing else changed.

Give each bug a maximum of 20 minutes. If the time is over, read [what to do when you're stuck](../docs/toolbox.md#when-youre-stuck).

## The bugs

| # | File | The function must | Tests that fail |
|---|---|---|---|
| 1 | [01-total-score.js](01-total-score.js) | Add all scores | 3 of 3 |
| 2 | [02-is-sorted.js](02-is-sorted.js) | Tell if a list is sorted | 1 of 5 |
| 3 | [03-largest.js](03-largest.js) | Find the largest number | 1 of 3 |
| 4 | [04-cart-total.js](04-cart-total.js) | Add all prices | 1 of 2 |
| 5 | [05-top-three.js](05-top-three.js) | Return the three highest scores, sorted, without changing the list it gets | 1 of 2 |
| 6 | [06-grade.js](06-grade.js) | Change a score to a grade | 2 of 5 |
| 7 | [07-is-admin.js](07-is-admin.js) | Tell if a user is an admin | 2 of 3 |
| 8 | [08-split-bill.js](08-split-bill.js) | Tell if the shares add up to the bill | 1 of 4 |

Look at the last column. Bug 1 fails all its tests: you see it immediately. Bugs 2, 3, 4, 5 and 8 fail one test only. With fewer tests, these functions look correct. This is the same lesson as [task 3](../task-3/README.md): you see a bug only when you select the correct input.

## After each bug

Answer these three questions. They are the "look back" step, and they are where most of the learning is.

1. What type of bug was this? Give it a name in your own words.
2. Which input showed it? Why did the other inputs not show it?
3. Where in your own code can the same type of bug exist?

## Solutions

The folder [solutions/](solutions) has one fixed file for each bug. Each file starts with a comment that names the bug and its type.

Don't open a solution before you have a hypothesis in writing. If you read the answer first, you practise reading. You don't practise debugging.

<details>
<summary>The eight types, without the fixes</summary>

| # | Type |
|---|---|
| 1 | Off by one, with a failure that you see immediately |
| 2 | Off by one, with a failure that you see only for some inputs |
| 3 | A start value that contains an assumption about the data |
| 4 | Text where the code expects a number |
| 5 | Two names for one array |
| 6 | Conditions in the wrong order |
| 7 | The check changes the thing it checks |
| 8 | Decimal numbers are not stored exactly |

</details>
