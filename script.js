let total = 0;
let items = 0;

function addToCart(price) {
  total += price;
  items++;

  document.getElementById("total").innerText = total;
  document.getElementById("items").innerText = items;
  document.getElementById("cart-count").innerText = items;
}
