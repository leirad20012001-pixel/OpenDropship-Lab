/*
 * OpenDropship Lab
 * Profit Calculator — Version 1.0
 */

console.log("OpenDropship Lab loaded successfully.");

function calculateProfit({
  sellingPrice,
  productCost,
  shippingCost,
  fees
}) {
  const totalCosts = productCost + shippingCost + fees;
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

// Connect the calculator form
const profitForm = document.getElementById("profit-form");

profitForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const sellingPrice = Number(
    document.getElementById("selling-price").value
  );

  const productCost = Number(
    document.getElementById("product-cost").value
  );

  const shippingCost = Number(
    document.getElementById("shipping-cost").value
  );

  const fees = Number(
    document.getElementById("fees").value
  );

  if (
    sellingPrice <= 0 ||
    productCost < 0 ||
    shippingCost < 0 ||
    fees < 0
  ) {
    alert("Please enter valid amounts.");
    return;
  }

  const results = calculateProfit({
    sellingPrice,
    productCost,
    shippingCost,
    fees
  });

  document.getElementById("total-costs").textContent =
    "$" + results.totalCosts.toFixed(2);

  document.getElementById("net-profit").textContent =
    "$" + results.profit.toFixed(2);

  document.getElementById("profit-margin").textContent =
    results.margin.toFixed(2) + "%";
});
