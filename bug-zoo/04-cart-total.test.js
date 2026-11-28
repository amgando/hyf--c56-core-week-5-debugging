import { test, expect } from "vitest";
import { cartTotal } from "./04-cart-total.js";

test("adds prices that are numbers", () => {
  expect(cartTotal([10, 5, 2])).toBe(17);
});

test("adds prices that come from a form as text", () => {
  expect(cartTotal(["10", "5", "2"])).toBe(17);
});
