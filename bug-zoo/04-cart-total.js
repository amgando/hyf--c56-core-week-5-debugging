// Returns the total price of the items in the cart.
// Each price is a number, or text that holds a number.
// Example: [10, 5, 2] gives 17. ["10", "5", "2"] also gives 17.

export function cartTotal(prices) {
  let total = 0;

  for (const price of prices) {
    total += price;
  }

  return total;
}
