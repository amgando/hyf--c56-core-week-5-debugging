import { test, expect } from "vitest";
import { largest } from "./03-largest.js";

test("finds the largest of positive numbers", () => {
  expect(largest([3, 8, 5])).toBe(8);
});

test("finds the largest when it is first", () => {
  expect(largest([9, 1, 2])).toBe(9);
});

test("finds the largest of negative numbers", () => {
  expect(largest([-5, -2, -9])).toBe(-2);
});
