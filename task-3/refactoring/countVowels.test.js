import { describe, test, expect } from "vitest";
import { countVowels as step1 } from "./step-1.js";
import { countVowels as step2 } from "./step-2.js";
import { countVowels as step3 } from "./step-3.js";

// The same eight cases as ../countVowels.test.js, run against each step.
// A refactoring changes how the code is written. These results must not change.

const cases = [
  ["hello", 2],
  ["javascript", 3],
  ["", 0],
  ["rhythm", 0],
  ["aeiou", 5],
  ["data", 2],
  ["HELLO", 2],
  ["Apple", 2],
];

describe.each([
  ["step 1", step1],
  ["step 2", step2],
  ["step 3", step3],
])("%s", (name, countVowels) => {
  test.each(cases)("countVowels(%j) returns %i", (text, expected) => {
    expect(countVowels(text)).toBe(expected);
  });
});
