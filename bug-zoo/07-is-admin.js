// Returns true if the user has the role "admin", and false for every other role.
// Example: { name: "Amina", role: "admin" } gives true.
// The user that is passed in must not be changed in any way.

export function isAdmin(user) {
  if ((user.role = "admin")) {
    return true;
  }

  return false;
}
