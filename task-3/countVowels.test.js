import { describe, test, expect } from "vitest";
import { countVowels } from "./countVowels.js";

// These tests are the reproduction. Read task-3/README.md first.

describe("the examples from the assignment", () => {
  test('"hello" has 2 vowels', () => {
    expect(countVowels("hello")).toBe(2);
  });

  test('"javascript" has 3 vowels', () => {
    expect(countVowels("javascript")).toBe(3);
  });

  test("an empty string has 0 vowels", () => {
    expect(countVowels("")).toBe(0);
  });
});

describe("inputs that the assignment does not show", () => {
  test("a string with no vowels has 0 vowels", () => {
    expect(countVowels("rhythm")).toBe(0);
  });

  test("a string of only vowels counts all of them", () => {
    expect(countVowels("aeiou")).toBe(5);
  });

  test("a vowel in the last position is counted one time", () => {
    expect(countVowels("data")).toBe(2);
  });

  test  ("uppercase vowels are counted", () => {
    expect(countVowels("HELLO")).toBe(2);
  });

  test("mixed case is counted", () => {
    expect(countVowels("Apple")).toBe(2);
  });
});
