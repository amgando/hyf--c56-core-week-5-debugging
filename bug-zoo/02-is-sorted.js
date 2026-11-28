// Returns true if the numbers are in order from lowest to highest.
// Two equal numbers next to each other are still in order.
// Example: [1, 2, 2, 5] gives true. [3, 1, 2] gives false.
// An empty list and a list with one number give true.

export function isSorted(numbers) {
  for (let i = 0; i < numbers.length - 2; i++) {
    if (numbers[i] > numbers[i + 1]) {
      return false;
    }
  }

  return true;
}
