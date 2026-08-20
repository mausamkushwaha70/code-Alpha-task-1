const API = 'http://localhost:5000/api';

async function loadProduct() {
  const id = new URLSearchParams(location.search).get('id');
  const container = document.getElementById('productDetails');
  if (!id) { container.innerHTML = '<p>Product not found.</p>'; return; }

  try {
    const response = await fetch(`${API}/products/${id}`);
    if (!response.ok) throw new Error();
    const product = await response.json();
    container.innerHTML = `
      <div class="details">
        <img src="${product.image}" alt="${product.name}">
        <div>
          <h1>${product.name}</h1>
          <p class="price">₹${product.price}</p>
          <p>${product.description}</p>
          <button onclick='addToCart(${JSON.stringify(product)})'>Add to Cart</button>
        </div>
      </div>
    `;
  } catch (error) {
    container.innerHTML = '<p>Product not found.</p>';
  }
  updateCartCount();
}

function addToCart(product) {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existing = cart.find(item => item.id === product.id);
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, quantity: 1 });
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  alert('Product added to cart.');
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  document.getElementById('cartCount').textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

loadProduct();
