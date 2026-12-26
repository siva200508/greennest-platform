let cart = [];

function addToCart(name, price) {
  cart.push({ name, price });
  showCart();
  alert(name + " added to cart");
}

function showCart() {
  let total = 0;
  let html = "";
  cart.forEach(item => {
    html += `<p>${item.name} - ₹${item.price}</p>`;
    total += item.price;
  });
  document.getElementById("cartItems").innerHTML = html || "Cart is empty";
  document.getElementById("total").innerText = total;
}

async function placeOrder() {
  if (cart.length === 0) return alert("Cart is empty");
  const data = {
    name: document.getElementById("orderName").value,
    phone: document.getElementById("orderPhone").value,
    address: document.getElementById("orderAddress").value,
    items: cart,
    total: cart.reduce((sum, item) => sum + item.price, 0)
  };
  if (!data.name || !data.phone || !data.address) return alert("Fill all order details");
  await fetch("/api/order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  alert("Order placed successfully");
  cart = [];
  showCart();
}

async function bookGardener() {
  const data = {
    name: document.getElementById("customerName").value,
    phone: document.getElementById("customerPhone").value,
    service: document.getElementById("serviceType").value,
    date: document.getElementById("serviceDate").value,
    time: document.getElementById("serviceTime").value,
    address: document.getElementById("customerAddress").value
  };
  if (!data.name || !data.phone || !data.date || !data.time) return alert("Fill all booking details");
  await fetch("/api/booking", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  alert("Gardener booked successfully");
}