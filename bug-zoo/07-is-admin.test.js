import { test, expect } from "vitest";
import { isAdmin } from "./07-is-admin.js";

test("an admin is an admin", () => {
  expect(isAdmin({ name: "Amina", role: "admin" })).toBe(true);
});

test("a guest is not an admin", () => {
  expect(isAdmin({ name: "Ravi", role: "guest" })).toBe(false);
});

test("the check does not change the user", () => {
  const user = { name: "Ravi", role: "guest" };

  isAdmin(user);

  expect(user.role).toBe("guest");
});
