// Returns true if the shares add up to the bill, and false if they don't.
// All amounts are in euros and cents. 0.10 is ten cents.
// Example: shares [10, 20] and bill 30 gives true.

export function sharesMatchBill(shares, bill) {
  let sum = 0;

  for (const share of shares) {
    sum += share;
  }

  return sum === bill;
}
