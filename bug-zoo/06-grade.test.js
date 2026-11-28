import { test, expect } from "vitest";
import { grade } from "./06-grade.js";

test("30 is a fail", () => {
  expect(grade(30)).toBe("fail");
});

test("50 is a pass", () => {
  expect(grade(50)).toBe("pass");
});

test("75 is a pass", () => {
  expect(grade(75)).toBe("pass");
});

test("90 is excellent", () => {
  expect(grade(90)).toBe("excellent");
});

test("100 is excellent", () => {
  expect(grade(100)).toBe("excellent");
});
