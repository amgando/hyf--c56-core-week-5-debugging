# The same loop has many names

Here are the different ways that people think about this kind of thing. It's not just about debugging. It's a way of thinking.

People in mathematics, science, the military, medicine and manufacturing all met the same problem: something is wrong, and the cause isn't known. Each field made a method for it. The methods have different names and a different number of steps. The shape is the same.

When a colleague says "PDCA" or "five whys", it's this loop.

## How each method aligns with the six steps

| Our step | Pólya | Scientific method | OODA | PDCA | DMAIC | 8D |
|---|---|---|---|---|---|---|
| 1. Reproduce | Understand | Observe | Observe | Plan | Define, Measure | D2 Describe the problem |
| 2. State | Understand | Question | Observe | Plan | Define | D2 Describe the problem |
| 3. Locate | Plan | Hypothesis | Orient | Plan | Analyze | D4 Find the root cause |
| 4. Predict | Plan | Prediction | Decide | Plan | Analyze | D4 Find the root cause |
| 5. Fix | Carry out | Experiment | Act | Do | Improve | D5, D6 Select and apply the correction |
| 6. Check | Look back | Conclusion | Observe again | Check, Act | Control | D7 Prevent it from happening again |

## The methods

### How to Solve It

George Pólya, a mathematician, wrote [How to Solve It](https://en.wikipedia.org/wiki/How_to_Solve_It) in 1945. It has four steps: understand the problem, make a plan, carry out the plan, look back.

The five milestones on the week 5 Problem solving page are these four steps. Pólya's book also contains a list of questions to ask when you're stuck. Two of them carry over to debugging: "Do you know a related problem?" and "Can you solve a part of the problem?"

### The scientific method

[The scientific method](https://en.wikipedia.org/wiki/Scientific_method): observe, ask a question, make a hypothesis, predict what an experiment will show, do the experiment, and compare.

Debugging is the scientific method with a very fast experiment. The important part is the prediction. A hypothesis that predicts nothing can't be wrong, so it can't teach you anything.

### The OODA loop

John Boyd, a colonel in the United States Air Force, described the [OODA loop](https://en.wikipedia.org/wiki/OODA_loop): observe, orient, decide, act. He made it for pilots in air combat.

Boyd's idea is that speed around the loop is more important than a perfect decision in one pass. For debugging: many small experiments are better than one long period of thought. If each pass through the loop takes one minute, a wrong hypothesis costs you one minute.

"Orient" means: update your picture of the situation with what you observed. In debugging, this is the moment when a prediction was wrong and you change what you believe about the code.

### PDCA

[PDCA](https://en.wikipedia.org/wiki/PDCA) is plan, do, check, act. Walter Shewhart made it, and W. Edwards Deming made it well known in manufacturing.

"Act" here means: if the check is good, make the change the new standard. In code: keep the test and commit.

### DMAIC and Six Sigma

[Six Sigma](https://en.wikipedia.org/wiki/Six_Sigma) started at Motorola in 1986. Its method is [DMAIC](https://en.wikipedia.org/wiki/DMAIC): define, measure, analyze, improve, control. People who are trained in it get a belt, as in martial arts: green belt, black belt, master black belt.

Two ideas from DMAIC carry over to code:

| Idea | In code |
|---|---|
| Measure before you analyze | Get data about the failure before you form an opinion about the cause. |
| Control | A fix isn't complete until something stops the problem from coming back. That thing is a test. |

### Five whys

[Five whys](https://en.wikipedia.org/wiki/Five_whys) comes from Sakichi Toyoda and the Toyota Motor Corporation. When you find a cause, ask "why?" again, until you get to a cause that you can remove.

For task 3:

1. Why does `countVowels("HELLO")` return 0? Because `"E" === "e"` is false.
2. Why does the code compare with lowercase only? Because the author thought only of lowercase input.
3. Why? Because the examples in the assignment are all lowercase.
4. Why did no test find it? Because there was no test with uppercase input.

The first answer gives you the fix. The last answer gives you the way to prevent the next bug of this type.

### A3

[A3 problem solving](https://en.wikipedia.org/wiki/A3_problem_solving) also comes from Toyota. The full problem goes on one sheet of A3 paper: the background, the situation now, the goal, the analysis of the cause, the correction, and the result.

The limit is one sheet. A good bug report and a good commit message follow the same rule.

### 8D

[Eight disciplines](https://en.wikipedia.org/wiki/Eight_disciplines_problem_solving), or 8D, comes from the Ford Motor Company. It has eight steps, from "make a team" to "thank the team".

One step is new compared with the methods above. Step D3 is "contain the problem": stop the damage first, and look for the cause after that. In software, this is the difference between a rollback and a fix. When a website is down, you first put the last good version back. Then you debug.

### Kepner-Tregoe

Charles Kepner and Benjamin Tregoe described this method in 1965. Its best-known tool is the "is / is not" table.

| | Is | Is not |
|---|---|---|
| Which input fails? | `"HELLO"`, `"Apple"` | `"hello"`, `"data"`, `""` |
| Which letters aren't counted? | `"A"`, `"E"`, `"O"` | `"a"`, `"e"`, `"o"` |

The cause must explain the two columns. Something that's true for the "is" column and not true for the "is not" column is where to look. Here that's uppercase.

### Ishikawa diagram

Kaoru Ishikawa made the [fishbone diagram](https://en.wikipedia.org/wiki/Ishikawa_diagram). You write the problem at the head of a fish, and each bone is a category of possible causes.

For a program, useful categories are: the input, the code, the state, the environment, and time. When you have no hypothesis, go through the categories one at a time.

### CMMI

[CMMI](https://en.wikipedia.org/wiki/Capability_Maturity_Model_Integration) comes from the Software Engineering Institute at Carnegie Mellon University. It describes how mature the processes of an organization are, in five levels.

At the highest level there's a process named Causal Analysis and Resolution. The idea: an organization doesn't only fix each defect. It finds the cause of groups of defects and changes the way it works so that the group can't happen. This is the "where else?" and "why did this happen?" of step 6, done by a full company.

### Differential diagnosis

A doctor uses [differential diagnosis](https://en.wikipedia.org/wiki/Differential_diagnosis). The doctor lists all conditions that can cause the symptoms, then selects tests that remove conditions from the list.

Two things carry over to debugging:

- Have more than one hypothesis. With only one, you look only for proof that it's correct.
- Select the test that removes the most hypotheses, not the test that's easiest to do.

### Incident response

Teams that operate large systems have a method for failures in production. Google describes it in the [Site Reliability Engineering book](https://sre.google/sre-book/effective-troubleshooting/).

Two ideas from it:

- Stop the damage first, as in 8D.
- The "blameless postmortem". After the fix, the team writes what happened, why, and what will change. The text doesn't name a person who is at fault. The question is "what in our system made this mistake easy?", not "who made the mistake?". See the chapter on [postmortem culture](https://sre.google/sre-book/postmortem-culture/).

### Systems thinking

"[Systems thinking](https://en.wikipedia.org/wiki/Systems_thinking)" is the study of how the parts of a system work together. From a systems thinking perspective, if you don't have control, the next immediate step is to gain and maintain visibility. The [main page](../README.md) starts from this idea.

### Agile: estimation, prioritization, slicing

[Agile](https://en.wikipedia.org/wiki/Agile_software_development) teams plan their work with three habits. Each one has a use in debugging.

| Habit | In debugging |
|---|---|
| Estimation | Decide before you start how much time the bug gets. This is called "[timeboxing](https://en.wikipedia.org/wiki/Timeboxing)". When the time is over, change the approach. |
| Prioritization | Not every bug is worth a fix today. Ask what it costs to leave it. |
| Slicing | Slice the problem in different ways until one piece is small enough to solve: by input, by step, by function. |

Sometimes the bug itself can be resolved by a refactoring, an overhaul or a rewrite. Rethinking the data structures might solve a lot of the problem to begin with. [refactoring.md](refactoring.md) has an example.

## Methods made for software

### The nine rules of David Agans

David Agans wrote [Debugging: The 9 Indispensable Rules](https://debuggingrules.com/) in 2002.

| Rule | Our step |
|---|---|
| 1. Understand the system | Before the loop |
| 2. Make it fail | 1. Reproduce |
| 3. Quit thinking and look | 3. Locate |
| 4. Divide and conquer | 3. Locate |
| 5. Change one thing at a time | 5. Fix |
| 6. Keep an audit trail | All steps: write down what you tried |
| 7. Check the plug | When you're stuck: check what you didn't check |
| 8. Get a fresh view | When you're stuck: ask for help |
| 9. If you didn't fix it, it ain't fixed | 6. Check |

### TRAFFIC

Andreas Zeller wrote [Why Programs Fail](https://www.whyprogramsfail.com/). His method is TRAFFIC: track the problem, reproduce it, automate and simplify the test case, find possible origins, focus on the most likely origins, isolate the chain of cause and effect, correct the defect.

Zeller also gives exact words for what the main page says about task 3. A "defect" is a mistake in the code. When the code runs, the defect can make an "infection": a wrong value in the state of the program. If the infection gets to the output, you see a "failure". In task 3, the defect `<=` runs each time, but it doesn't infect the state, so there's no failure.
