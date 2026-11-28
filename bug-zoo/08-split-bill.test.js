import { test, expect } from "vitest";
import { sharesMatchBill } from "./08-split-bill.js";

test("10 + 20 matches a bill of 30", () => {
  expect(sharesMatchBill([10, 20], 30)).toBe(true);
});

test("10 + 20 does not match a bill of 35", () => {
  expect(sharesMatchBill([10, 20], 35)).toBe(false);
});

test("0.10 + 0.20 matches a bill of 0.30", () => {
  expect(sharesMatchBill([0.1, 0.2], 0.3)).toBe(true);
});

test("0.10 + 0.20 does not match a bill of 0.31", () => {
  expect(sharesMatchBill([0.1, 0.2], 0.31)).toBe(false);
});
