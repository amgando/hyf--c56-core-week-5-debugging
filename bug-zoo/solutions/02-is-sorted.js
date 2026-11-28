// Bug: the loop stops one pair too early. The last pair is never compared.
// The pairs are (0,1), (1,2) ... (length - 2, length - 1).
// So the last value of `i` must be `length - 2`: `i < numbers.length - 1`.

export function isSorted(numbers) {
  for (let i = 0; i < numbers.length - 1; i++) {
    if (numbers[i] > numbers[i + 1]) {
      return false;
    }
  }

  return true;
}
