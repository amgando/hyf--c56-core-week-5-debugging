// Bug: `+` with text joins text. 0 + "10" is "010", then "0105", then "01052".
// Fix: change each price to a number at the moment it comes in.

export function cartTotal(prices) {
  let total = 0;

  for (const price of prices) {
    total += Number(price);
  }

  return total;
}
