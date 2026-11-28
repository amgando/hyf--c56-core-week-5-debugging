import { test, expect } from "vitest";
import { isSorted } from "./02-is-sorted.js";

test("a sorted list is sorted", () => {
  expect(isSorted([1, 2, 3, 4])).toBe(true);
});

test("a list with a number out of order at the start is not sorted", () => {
  expect(isSorted([5, 1, 2, 3])).toBe(false);
});

test("a list with a number out of order in the middle is not sorted", () => {
  expect(isSorted([1, 9, 2, 3])).toBe(false);
});

test("a list with a number out of order at the end is not sorted", () => {
  expect(isSorted([1, 2, 3, 0])).toBe(false);
});

test("an empty list is sorted", () => {
  expect(isSorted([])).toBe(true);
});
