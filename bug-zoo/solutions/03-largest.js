// Bug: `max` starts at 0. This is an assumption that all numbers are positive.
// Fix: start with a value from the list.
// Question to decide: what must an empty list return? Here it returns `undefined`.

export function largest(numbers) {
  let max = numbers[0];

  for (const number of numbers) {
    if (number > max) {
      max = number;
    }
  }

  return max;
}
