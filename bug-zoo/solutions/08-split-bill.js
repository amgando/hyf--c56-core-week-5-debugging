// Bug: this is not a typing mistake. It is a wrong model of how numbers work.
// 0.1 + 0.2 is 0.30000000000000004 in JavaScript, and in most other languages.
// Fix: do the math in cents. Whole numbers are exact.

export function sharesMatchBill(shares, bill) {
  let sumInCents = 0;

  for (const share of shares) {
    sumInCents += Math.round(share * 100);
  }

  return sumInCents === Math.round(bill * 100);
}
