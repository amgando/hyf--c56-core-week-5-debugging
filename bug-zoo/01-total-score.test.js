import { test, expect } from "vitest";
import { totalScore } from "./01-total-score.js";

test("adds three scores", () => {
  expect(totalScore([10, 20, 30])).toBe(60);
});

test("one score is its own total", () => {
  expect(totalScore([7])).toBe(7);
});

test("no scores gives 0", () => {
  expect(totalScore([])).toBe(0);
});
