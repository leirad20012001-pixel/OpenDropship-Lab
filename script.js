/*
 * OpenDropship Lab
 * Initial application logic
 */

console.log("OpenDropship Lab loaded successfully.");

function calculateProfit({
  sellingPrice,
  productCost,
  shippingCost,
  fees
}) {
  const totalCosts =
    productCost + shippingCost + fees;

  const profit = sellingPrice - totalCosts;

  const margin = sellingPrice > 0
    ? (profit / sellingPrice) * 100
    : 0;

  return {
    totalCosts,
    profit,
    margin
  };
}
