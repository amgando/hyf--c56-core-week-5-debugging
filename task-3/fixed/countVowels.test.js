import { describe, test, expect } from "vitest";
import { countVowels as minimal } from "./countVowels-minimal.js";
import { countVowels as rewrite } from "./countVowels-rewrite.js";

// The same cases as ../countVowels.test.js, run against the two fixes.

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
  ["minimal fix", minimal],
  ["rewrite", rewrite],
])("%s", (name, countVowels) => {
  test.each(cases)("countVowels(%j) returns %i", (text, expected) => {
    expect(countVowels(text)).toBe(expected);
  });
});
