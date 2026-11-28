import { test, expect } from "vitest";
import { topThree } from "./05-top-three.js";

test("returns the three highest scores, sorted from highest to lowest", () => {
  expect(topThree([40, 90, 10, 60, 70])).toEqual([90, 70, 60]);
});

test("does not change the list that is passed in", () => {
  const scores = [40, 90, 10, 60, 70];

  topThree(scores);

  expect(scores).toEqual([40, 90, 10, 60, 70]);
});
