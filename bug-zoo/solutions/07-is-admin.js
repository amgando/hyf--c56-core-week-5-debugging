// Bug: `=` assigns, `===` compares. The condition sets the role to "admin".
// The result of the assignment is "admin", which is truthy, so the answer is always true.
// Fix: `===`. The function can also return the comparison directly.

export function isAdmin(user) {
  return user.role === "admin";
}
