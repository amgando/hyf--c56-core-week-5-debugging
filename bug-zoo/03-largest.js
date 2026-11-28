// Returns the largest number in the list.
// Example: [3, 8, 5] gives 8.
// The list has at least one number.

export function largest(numbers) {
  let max = 0;

  for (const number of numbers) {
    if (number > max) {
      max = number;
    }
  }

  return max;
}
