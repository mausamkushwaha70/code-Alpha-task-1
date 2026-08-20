const API = 'http://localhost:5000/api';

function getCart() { return JSON.parse(localStorage.getItem('cart')) || []; }

function updateCartCount() {
  const cart = getCart();
  document.getElementById('cartCount').textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

const form = document.getElementById('orderForm');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const cart = getCart();
  if (!cart.length) {
    document.getElementById('orderResult').innerHTML = '<p>Your cart is empty.</p>';
    return;
  }

  const customerName = document.getElementById('customerName').value.trim();
  const address = document.getElementById('address').value.trim();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  try {
    const response = await fetch(`${API}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customerName, address, items: cart, total })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message);

    localStorage.removeItem('cart');
    form.reset();
    document.getElementById('orderResult').innerHTML = `
      <div class="success">
        <h2>Order placed successfully</h2>
        <p>Order ID: <strong>#${data.order.id}</strong></p>
        <p>Status: ${data.order.status}</p>
        <a class="button" href="index.html">Continue Shopping</a>
      </div>
    `;
    updateCartCount();
  } catch (error) {
    document.getElementById('orderResult').innerHTML = `<p>${error.message}</p>`;
  }
});

updateCartCount();
