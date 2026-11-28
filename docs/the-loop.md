# The loop, step by step

The [main page](../README.md) shows the loop on one screen. This page gives each step its questions, its tools and what to watch for.

## Step 1: Reproduce

Goal: make the bug happen each time, with the smallest input.

Questions to ask:

- What did I do right before the wrong result?
- Does it happen each time, or only some of the time?
- What's the smallest input that still fails? Remove parts of the input until the bug goes away, then put the last part back.
- Which inputs did nobody try? Empty, one item, the first item, the last item, negative, zero, uppercase, text where a number is expected.

How to do it:

- Write the reproduction as a test. A test is a reproduction that the computer runs for you.
- If a test is too much, write the smallest script: one call, one `console.log`.

What to watch for:

- A change to the code before the bug can be made to happen.
- A large reproduction. A reproduction with 200 lines of data has 200 places to look.

If the bug doesn't happen each time, it's an "intermittent" bug. Intermittent means "stopping and starting". Look for what's different between a good run and a bad run: data that stays from an earlier run, the time, the order of events, the network, a file. Remove these differences one at a time until the result is the same each time.

## Step 2: State

Goal: one sentence that a different person can agree with.

> I expected `<this call>` to return `<this value>`. It returned `<that value>`.

Questions to ask:

- Where does my expected value come from? The assignment, the documentation, a person, or my own guess?
- Is this a bug, or did nobody decide what must happen?

What to watch for:

- "It doesn't work." This sentence has no expected result and no actual result.
- A description of the cause ("the loop is wrong") before a description of the failure. The cause isn't known yet.

## Step 3: Locate

Goal: go from "somewhere in the program" to one line or one value.

The method is binary search:

1. Find a point where the data is correct. The input is usually correct.
2. Find a point where the data is wrong. The output is wrong.
3. Look at the data in the middle. Is it correct?
4. If it's correct, the bug is after the middle. If it's wrong, the bug is before the middle.
5. Do this again with the half that contains the bug.

With 1000 lines of code, ten looks are enough. This is the same count as binary search on an array of 1000 items.

Other ways to locate:

- Read the error message. It names a file and a line. Read it from the top. The first line of your own code in the stack trace is where to start.
- Follow the data. Where does the value come from? Where does it change? Where does it become wrong?
- Compare with a version that works. What changed since it worked? With Git, `git bisect` does this binary search through your commits.

What to watch for:

- Reading the full program from the top, in the hope of seeing the bug.
- Looking where the bug is expected, and not where the data points.

## Step 4: Predict

Goal: test what you believe.

1. Write a hypothesis: "The bug is in `<this place>` because `<this reason>`."
2. Write a prediction: "If this is true, `<this variable>` will be `<this value>` at `<this line>`."
3. Look. Use the debugger, a log, or a test.

There are two results, and you learn from each one:

- The prediction is correct. Your hypothesis is stronger. Go to step 5.
- The prediction is wrong. Something that you believed about the code isn't true. Find out what it is.

What to watch for:

- Stepping through the code and only watching. Without a prediction, a wrong value can look normal.
- Going from a hypothesis directly to the fix, without a look. If the fix doesn't work, it isn't clear whether the hypothesis or the fix was wrong.

## Step 5: Fix

Goal: the smallest change that tests your hypothesis.

Rules:

- Change one thing. Then check.
- If the change doesn't help, undo it. Don't put a second change on top of a change that didn't work.
- Fix the cause, not the result. If a total is wrong by 1, the fix isn't `total - 1`.

Sometimes the correct fix isn't small. If the structure of the code makes a type of bug easy, change the structure. See the aside on refactoring in [task 3](../task-3/README.md#an-aside-refactoring). You only refactor once you have stable testing.

What to watch for:

- Three changes together. The bug goes away, and it isn't clear which change was the fix.
- A special case for the one input that failed. The cause stays.

## Step 6: Check

Goal: proof.

1. Run the test that failed. It must pass now.
2. Run all other tests. They must still pass.
3. Keep the reproduction as a test.
4. Commit, with a message that says what the bug was.

Then look back:

- Where else? Does the same mistake exist in other places?
- Why did this happen? What made the mistake easy to make?
- Why did nobody see it earlier? Which test was missing?

If the check fails, that is new data. Go around the loop again and change one thing: the reproduction, the visibility, the location, the hypothesis, or the target of the fix.

## The loop on one card

| Step | One question |
|---|---|
| 1. Reproduce | Can I make it fail each time? |
| 2. State | What did I expect, and what did I get? |
| 3. Locate | Where is the data last correct and first wrong? |
| 4. Predict | What will I see if my hypothesis is true? |
| 5. Fix | What's the smallest change? |
| 6. Check | Does the test that failed now pass, and all other tests too? |
