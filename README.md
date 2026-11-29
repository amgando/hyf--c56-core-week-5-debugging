# Debugging deep dive

Debugging is not a tool. Debugging is a way of thinking. It's a mindset. It's a posture.

It's the same way of thinking you use when your phone doesn't charge, when a door doesn't open, when the wifi stops working, or when a car doesn't start. Something should work, it doesn't work, and you don't know why yet. You can use this way of thinking to fix broken code. You can also use it to write new code.

This way of thinking goes by many names. Mathematicians, scientists, pilots, doctors and engineers each have their own name for it, and their own list of steps. We took the best ideas from all of them and put them into one approach: a loop of six steps that you can start using today.

This repository goes with task 3 of the HackYourFuture Core program week 5 assignment, "Debug and Fix the Logic". The week 5 pages show you how to use the VS Code debugger. Here we look at the thinking that comes first. The debugger is one of the tools that helps you do it.

## Start here

| Step | Read or do | Time |
|---|---|---|
| 1 | This page | 10 minutes |
| 2 | [task-3/](task-3/README.md): task 3, done with the loop | 30 minutes |
| 3 | [bug-zoo/](bug-zoo/README.md): eight bugs to find and fix | 1 to 2 hours |
| 4 | [docs/the-loop.md](docs/the-loop.md): each step in detail | 15 minutes |
| 5 | [docs/toolbox.md](docs/toolbox.md): the tools, and what to do when you're stuck | 15 minutes |
| 6 | [docs/frameworks.md](docs/frameworks.md): the same loop in other fields | 15 minutes |
| 7 | [docs/resources.md](docs/resources.md): articles, books and courses | as needed |

## Setup

You need Node.js 24 or later.

```bash
npm install
npm test
```

`npm test` shows 14 failed tests. This is correct. Each failed test is a bug for you to find.

| Command | What it runs |
|---|---|
| `npm test` | All tests |
| `npm run task3` | The tests for the task 3 function |
| `npm run task3:fixed` | The tests for the two fixes of task 3 |
| `npm run task3:refactoring` | The tests for the three refactoring steps |
| `npm run zoo` | The tests for the bug zoo |
| `npx vitest run bug-zoo/01` | The tests for one bug |

In VS Code, click inside a code file, open the Run and Debug panel, and choose one of these two:

- **Debug the open file** runs the file you're looking at.
- **Debug the tests for the open file** runs the tests for the file you're looking at. It works from `countVowels.js` and from `countVowels.test.js`.

## Two ideas before the loop

### 1. When you don't have control, get visibility

From a "[systems thinking](https://en.wikipedia.org/wiki/Systems_thinking)" perspective, if you don't have control, the next immediate step is to gain and maintain visibility. (Systems thinking is the study of how the parts of a system work together.) In other words, if you can't make it do what you want, first find a way to see what it's doing.

Think back to the last time you were in a car that didn't start, or that made a strange noise. Now imagine that a good mechanic is there with you. What would they do? They wouldn't just throw their hands up. They would probably open the hood, or they would ask you to do a test: turn the key again, slam on the brakes. Each of these is a way to see more before they change anything.

By design, good systems hide their internal state, including cars that have the engine under the hood and programs that encapsulate and build abstractions around internal complexity and implementation. (To "encapsulate" is to wrap something up so that the inside can't be seen. An "abstraction" is a simple outside for a complicated inside, like a function that you can call without knowing how it works.) On the day something breaks, the thing you need to see is hidden.

This is what debugging tools are for. They open the hood of your program:

- An **error message** tells you where the program stopped.
- **`console.log`** prints a value at the moment that line runs.
- A **test** runs your code with an input that you choose, and tells you if the result is what you expected.
- A **debugger** does the most. It lets you control the flow of time: stop the program in the middle, move forward one line at a time, and in some debuggers even reverse time. It also lets you set state artificially: change a value by hand to see what happens next.

You met these tools on the Logging, Debugging and Unit testing pages of week 5.

There's one more kind of tool that's good to know about, even if you don't use it yet. With a normal test, you choose the input. But what about the inputs you didn't think of? Some tools let the computer choose the inputs for you, hundreds of random ones, and tell you which one breaks your code. This is called "fuzzing" (to "fuzz" a program is to throw a lot of random input at it). It's a way to see the bugs that you didn't know to look for. If you want to read a little more about it, [here's a quick brief](docs/toolbox.md#let-the-computer-choose-the-input), with an example on the task 3 function.

So when you feel stuck and you don't know what to do next, try not to change the code yet. First find a way to see more.

### 2. If you can't reproduce the bug, you can't fix it yet

To "reproduce" a bug means to make it happen again, on purpose, whenever you want. A "reproduction" is the recipe: this input, these steps, this wrong result.

Why does this matter so much? Because a bug that you can repeat gives you two things:

- **A way to look.** You can run it again and again, and watch a different part each time.
- **A way to know that you're done.** When your fix is right, the same recipe now gives the right result. Without a reproduction, you can only hope that the bug is gone.

Sometimes a bug is hard to reproduce. You run the program and it fails. You run it again, the same way, and it works. These are the worst kinds of bugs, because the same input doesn't always give the same result. Usually something that you can't easily see is different between the two runs:

- data that's left from an earlier run
- the time or the date when the code runs
- the order in which things happen
- something outside your program, like the network or a file

Programmers call these "intermittent" bugs. Intermittent means "stopping and starting", like a light that flickers. You may also hear the word "non-deterministic", which means the same thing here: the same input doesn't always give the same result.

These kinds of intermittent, non-deterministic bugs are outside the scope of week 5. So every bug in this repository fails every time. But it's good to know that the approach doesn't change. It only gets harder. Your first job is still to find the conditions that let you turn the bug on and off whenever you want.

## The loop

```mermaid
flowchart TD
    R["1. Reproduce<br/>Make the bug happen every time"] --> S["2. State<br/>Expected result and actual result"]
    S --> L["3. Locate<br/>Cut the search area in half"]
    L --> P["4. Predict<br/>Say what you will see, then look"]
    P --> F["5. Fix<br/>Make the smallest change"]
    F --> C{"6. Check<br/>Does the test that failed now pass?"}
    C -- "Yes" --> K["Keep the test. Commit.<br/>Ask: where else is this bug?"]
    C -- "No" --> A["Change one thing<br/>and go around again"]
    A -. "make the reproduction smaller" .-> R
    A -. "get more visibility" .-> L
    A -. "make a new hypothesis" .-> P
    A -. "fix a different thing" .-> F
```

| Step | What you do | You're done when |
|---|---|---|
| 1. Reproduce | Find the smallest input that gives the wrong result. Write it as a test. | The test fails each time you run it. |
| 2. State | Write one sentence: "I expected X. I got Y." | A different person can read the sentence and agree that it's a bug. |
| 3. Locate | Find a point where the data is correct and a point where the data is wrong. Look in the middle. Do this again. | You can point at one line or one value. |
| 4. Predict | Make a hypothesis: "The bug is here because of this." Say what the next value will be. Then look. | Your prediction is correct, or you learned why it's wrong. |
| 5. Fix | Make the smallest change that tests your hypothesis. Change one thing only. | The code is changed in one place. |
| 6. Check | Run the test that failed. Run all other tests. | All tests pass. If not, go around the loop again. |

The loop doesn't always go to the end in one pass. A failed check isn't a failure. A failed check is new data. When you go around again, change one of these:

- **The reproduction.** Make it smaller. A smaller input has fewer places for the bug to hide.
- **The visibility.** Look at a different value, or at an earlier moment.
- **The location.** Cut the search area in half again.
- **The hypothesis.** Your prediction was wrong. That tells you something that you believed about the code isn't true.
- **The target.** Maybe the small fix is the wrong fix, and a rewrite removes the bug together with its cause. See [task-3/](task-3/README.md) for an example.

## What task 3 shows you

Run the function from task 3 with the three examples from the assignment:

```bash
node task-3/countVowels.js
```

```
countVowels("hello"): 2
countVowels("javascript"): 3
countVowels(""): 0
```

All three results are correct. The function has a defect: the loop reads one position after the end of the string. But the defect doesn't cause a failure for these inputs.

This is the most important lesson in task 3:

- A **defect** is a mistake in the code.
- A **failure** is a wrong result that you can see.
- Code can have a defect and give no failure. You see the failure only when you select the correct input.

So the first step of task 3 isn't to open the debugger. The first step is to find an input that fails. Continue in [task-3/](task-3/README.md).

## The same loop has many names

| Name | Where it comes from | Its steps |
|---|---|---|
| How to Solve It | George Pólya, mathematics, 1945 | Understand, plan, carry out, look back |
| Scientific method | Science | Observe, hypothesis, prediction, experiment, conclusion |
| OODA loop | John Boyd, military strategy | Observe, orient, decide, act |
| PDCA | Shewhart and Deming, manufacturing | Plan, do, check, act |
| DMAIC | Six Sigma, manufacturing | Define, measure, analyze, improve, control |
| Differential diagnosis | Medicine | List the possible causes, test to remove them one at a time |

[docs/frameworks.md](docs/frameworks.md) shows how each one aligns with the six steps, and adds more.

## Where this fits in week 5

| Week 5 page | The link to this repository |
|---|---|
| Problem solving | The five milestones are Pólya's four steps. The loop is the same method, used on code that exists and is wrong. |
| Basic algorithms | Step 3, locate, is binary search. You search the code, not an array. |
| Logging | A log is a tool for visibility. |
| Debugging | The debugger is a tool for visibility. It's most useful in steps 3 and 4. |
| Unit testing | A failing test is a reproduction (step 1). A passing test is the check (step 6). |
| AI, code quality & hallucinations | AI can help in each step. See [docs/toolbox.md](docs/toolbox.md). |

## Credits

The function in [task-3/countVowels.js](task-3/countVowels.js) and the text of the assignment come from the [HackYourFuture curriculum](https://hub.hackyourfuture.nl/core-program-week-5), licensed under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). This repository uses the same license.
