const API = 'http://localhost:5000/api';

async function loadProducts() {
  const container = document.getElementById('productList');
  try {
    const response = await fetch(`${API}/products`);
    const products = await response.json();
    container.innerHTML = products.map(product => `
      <article class="card">
        <img src="${product.image}" alt="${product.name}">
        <div class="card-content">
          <h2>${product.name}</h2>
          <p>${product.description}</p>
          <p class="price">₹${product.price}</p>
          <a class="button" href="product.html?id=${product.id}">View Details</a>
        </div>
      </article>
    `).join('');
  } catch (error) {
    container.innerHTML = '<p>Unable to load products.</p>';
  }
  updateCartCount();
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  document.getElementById('cartCount').textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}

loadProducts();
