# The toolbox

Each debugging tool gives you visibility. No tool finds the bug for you. Select the tool by the question that you have.

## Which tool for which question

| Your question | Tool | Step of the loop |
|---|---|---|
| Where did the program stop? | The error message and the stack trace | 3 |
| What's this value at this moment? | `console.log` with a label | 3, 4 |
| What are all the values at this moment? | A breakpoint in the debugger | 3, 4 |
| How do the values change, line by line? | Step Over and Step Into in the debugger | 4 |
| How did the program get to this line? | The Call Stack panel | 3 |
| Is this expression true here? | The Watch panel or the Debug Console | 4 |
| Does it fail each time? Is it fixed? | A test | 1, 6 |
| Which change caused it? | `git diff`, `git bisect` | 3 |
| What do I believe that isn't true? | Explain the code aloud, line by line | 4 |

## The error message

One of the only differences between the expert and the novice in terms of troubleshooting is that the expert knows what to ignore. The novice, on the other hand, is overwhelmed by unnecessary details and minutiae ("minutiae" are very small details). As a novice programmer you're not quite sure what to pay attention to when you see an error message. This is why it seems so complicated when your program throws an error: because you see a large, dense stack-trace and all the details of the error. The expert only sees the parts of the error message they want to see including the specific error message, line number and file name. They may also pay attention to those points in the stack-trace that relate to the code they've written themselves.

For the first week or two, spend at least 30 long seconds reading every error message you get. Really, 30 seconds, reading the error, dissecting it, savoring it, trying to figure out what this part means, what that part means, which file and line is responsible, what the error message is, why is that error message happening there and so on. This investment of 30 seconds or so on each error will seem like a lot at first, but what will happen fairly quickly, assuming you get genuinely curious about the errors, is that you'll build a deep sense of causality: when you see this error it's most likely this thing that usually happens to produce it.

Here is one error message, with the parts to read and the parts to ignore. It's the output of Node.js for a version of `countVowels` that has the loop `i <= text.length` and calls `text[i].toLowerCase()`:

```
/home/you/countVowels.js:5
    const letter = text[i].toLowerCase();
                           ^

TypeError: Cannot read properties of undefined (reading 'toLowerCase')
    at countVowels (/home/you/countVowels.js:5:28)
    at Object.<anonymous> (/home/you/countVowels.js:15:13)
    at Module._compile (node:internal/modules/cjs/loader:1761:14)
```

| Part | What it tells you |
|---|---|
| `countVowels.js:5` and the line of code | The file, the line, and a `^` under the exact place where the program stopped. |
| `TypeError` | The type of error: a value has the wrong type for the operation. |
| `Cannot read properties of undefined` | Something is `undefined`, and the code tried to use it. |
| `(reading 'toLowerCase')` | The code tried to use `.toLowerCase` on it. So `text[i]` is `undefined`. |
| `at countVowels (...:5:28)` | The function, the line (5) and the column (28). |
| `at Object.<anonymous> (...:15:13)` | The line that called `countVowels`. This is the stack trace: how the program got there. |
| `at Module._compile (node:internal...` | Lines that start with `node:` are inside Node.js. Ignore them. |

The error message doesn't say why `text[i]` is `undefined`. It tells you where to look. That's step 3 of the loop, done for you.

If you don't know an error, look it up in the [MDN list of JavaScript errors](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors).

## `console.log`

A log is fast, and it works in all environments. Use it for one or two values.

```js
console.log("i:", i, "text[i]:", text[i], "count:", count);
```

- Always add a label.
- Log before and after the line that you don't trust.
- Remove the logs when the bug is fixed.

## The debugger

The week 5 Debugging page shows the buttons. These four features aren't on that page.

| Feature | What it does | How |
|---|---|---|
| Conditional breakpoint | Stops only when an expression is true, for example `i === text.length`. Use it in long loops. | Right-click the breakpoint, select **Edit Breakpoint**. |
| Logpoint | Prints a message and doesn't stop. It's a `console.log` that isn't in your code. | Right-click to the left of the line number, select **Add Logpoint**. Put expressions in braces: `i is {i}`. |
| `debugger;` statement | A breakpoint that you write in the code. It works in VS Code and in the browser. | Type `debugger;` on a line. Remove it when you're done. |
| Debug a test | Runs the tests for one file with the debugger. | Click inside the file or its test file, then choose **Debug the tests for the open file** in this repository. |

The same debugger is in the browser. In Chrome, open DevTools and go to the **Sources** panel. The buttons have the same names.

## Tests

- A failing test is a reproduction.
- A passing test is the check.
- A test that you keep is a guard against the same bug in the future.

To work on one test, change `test(` to `test.only(`. To skip a test for a moment, change it to `test.skip(`. Change them back when you're done.

## Let the computer choose the input

This part goes past week 5. Read it if you're curious.

In task 3, the three examples from the assignment all pass, and the bug only shows when you think of trying an uppercase letter. What if you don't think of it? You can ask the computer to try many inputs for you. There's a family of tools for this, and they all share one idea: use randomness to find what you didn't think of. ("Stochastic" is the formal word for "using randomness", so you may hear all of this called "stochastic testing".)

| Name | The idea in one sentence |
|---|---|
| "[Fuzzing](https://en.wikipedia.org/wiki/Fuzzing)" | Throw a lot of random input at a program and watch for a crash. |
| "Property-based testing" | You write a rule that must be true for every input, and the tool tries hundreds of random inputs to find one that breaks the rule. |
| "[Mutation testing](https://en.wikipedia.org/wiki/Mutation_testing)" | The tool puts small bugs into your code on purpose, for example it changes `<` to `<=`, and checks if your tests notice. It tests your tests. |
| "[Chaos engineering](https://en.wikipedia.org/wiki/Chaos_engineering)" | Teams with large systems switch off parts of the system at random, on purpose, to see if the rest keeps working. |

Here is property-based testing on the task 3 function, with a library called [fast-check](https://fast-check.dev/). We don't give it any example. We give it one rule: uppercase and lowercase text have the same number of vowels.

```js
import { test } from "vitest";
import fc from "fast-check";
import { countVowels } from "./countVowels.js";

test("uppercase and lowercase text have the same number of vowels", () => {
  fc.assert(
    fc.property(fc.string(), (text) => {
      return countVowels(text) === countVowels(text.toLowerCase());
    })
  );
});
```

When you run it, fast-check tries random strings, and after a few of them it reports something like this:

```
Error: Property failed after 5 tests
Counterexample: ["O"]
Shrunk 3 time(s)
```

The tool found the uppercase bug by itself. Then it did step 1 of the loop: it made the reproduction smaller until only one letter was left. This is called "shrinking". `"O"` is the smallest input that fails.

fast-check isn't installed in this repository. To try the example, run `npm install --save-dev fast-check` and save the code as `task-3/fuzz.test.js`.

One thing to notice: the tool didn't find the other defect, the `<=` in the loop. That defect gives no wrong result, so no input can show it. A random tool can only find a bug that produces a failure.

## When you're stuck

Give each bug a time limit before you start. For a small function, 20 minutes is a good limit. When the time is over, change your approach. Use the first row in this table that you didn't try.

| Try | How |
|---|---|
| Go back to step 1 | Make the reproduction smaller. A smaller input has fewer places for the bug to hide. |
| Check what you didn't check | Is the file saved? Do you run the file that you edit? Is the test the one that you think it is? Did the program start again after your change? |
| Explain the code aloud | Tell a person, or a rubber duck, what each line does. Say what the line does, not what it's supposed to do. This is called "[rubber duck debugging](https://rubberduckdebugging.com/)". |
| Take a break | Walk for ten minutes. The answer often comes away from the screen. |
| Ask for help | See the next section. |
| Think about a rewrite | If you can write the function again in less time than you already spent on the search, and you have tests, write it again. |

## How to ask for help

Before you ask, prepare these four things:

| What | Detail |
|---|---|
| The goal | What the code must do. |
| The reproduction | The smallest code and input that fail. A person must be able to copy it and run it. |
| Expected and actual | Your sentence from step 2, and the full error message if there's one. |
| What you tried | Your hypotheses, and what each one showed. |

When you prepare these four things, you often find the bug yourself. The preparation is steps 1 to 4 of the loop.

## AI in the loop

An AI assistant is a tool, the same as the debugger. It's fast, and it's sometimes wrong, with confidence. The loop tells you how to use it and how to check it.

| Step | A good use of AI | The risk |
|---|---|---|
| 1. Reproduce | "Which kinds of input can break this function?" | None. More ideas for inputs are always useful. |
| 2. State | "Here is the assignment. What must this call return?" | The AI makes a decision that's yours to make. |
| 3. Locate | "Explain this error message." "Explain this function line by line." | The explanation can be wrong. Check it with the debugger. |
| 4. Predict | Make your own prediction first. Then ask the AI for its hypothesis and compare. | If you ask first, you learn nothing about your own model of the code. |
| 5. Fix | "Here is my fix. What can go wrong with it?" | You paste a fix that you don't understand. |
| 6. Check | Run the tests. | None. The tests decide, not the AI and not you. |

Three rules:

- Give the AI the same four things that you give a person: goal, reproduction, expected and actual, what you tried.
- Don't accept a fix that you can't explain line by line.
- A fix is correct when the test that failed now passes. A fix isn't correct because the AI says so.
