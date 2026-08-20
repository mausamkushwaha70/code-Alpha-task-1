function getCart() { return JSON.parse(localStorage.getItem('cart')) || []; }
function saveCart(cart) { localStorage.setItem('cart', JSON.stringify(cart)); }

function renderCart() {
  const cart = getCart();
  const container = document.getElementById('cartItems');
  const summary = document.getElementById('cartSummary');
  document.getElementById('cartCount').textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (!cart.length) {
    container.innerHTML = '<p>Your cart is empty.</p>';
    summary.innerHTML = '<a class="button" href="index.html">Continue Shopping</a>';
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-info">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
      </div>
      <div class="quantity">
        <button onclick="changeQuantity(${item.id}, -1)">-</button>
        <span>${item.quantity}</span>
        <button onclick="changeQuantity(${item.id}, 1)">+</button>
      </div>
      <strong>₹${item.price * item.quantity}</strong>
      <button onclick="removeItem(${item.id})">Remove</button>
    </div>
  `).join('');

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  summary.innerHTML = `<h2>Total: ₹${total}</h2><a class="button" href="order.html">Place Order</a>`;
}

function changeQuantity(id, amount) {
  const cart = getCart();
  const item = cart.find(item => item.id === id);
  if (item) item.quantity += amount;
  const updated = cart.filter(item => item.quantity > 0);
  saveCart(updated);
  renderCart();
}

function removeItem(id) {
  saveCart(getCart().filter(item => item.id !== id));
  renderCart();
}

renderCart();
