let cart = [];

document.addEventListener('DOMContentLoaded', () => {
    fetchProducts();
    updateCartUI();
});

// Switch between Home and Cart views
function switchView(view) {
    const homeView = document.getElementById('home-view');
    const cartView = document.getElementById('cart-view');
    const navHome = document.getElementById('nav-home');
    const navCart = document.getElementById('nav-cart');

    if (view === 'home') {
        homeView.style.display = 'block';
        cartView.style.display = 'none';
        navHome.classList.add('active');
        navCart.classList.remove('active');
    } else if (view === 'cart') {
        homeView.style.display = 'none';
        cartView.style.display = 'block';
        navCart.classList.add('active');
        navHome.classList.remove('active');
        renderCartItems();
    }
}

// Fetch products from the server for customers
async function fetchProducts() {
    try {
        const response = await fetch('/api/products');
        const products = await response.json();
        
        const grid = document.getElementById('product-grid');
        if (!grid) return;
        
        grid.innerHTML = '';

        if (products.length === 0) {
            grid.innerHTML = '<p style="text-align: center; grid-column: 1 / -1; color: #777;">No products available at the moment.</p>';
            return;
        }

        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';

            card.innerHTML = `
                <div>
                    ${product.image ? `<img src="${product.image}" alt="${product.name}">` : ''}
                    <h3>${product.name}</h3>
                    <div class="product-price">₵${product.price}</div>
                    ${product.color ? `<div class="product-meta"><strong>Color:</strong> ${product.color}</div>` : ''}
                    ${product.size ? `<div class="product-meta"><strong>Size:</strong> ${product.size}</div>` : ''}
                    <div class="product-desc">${product.description || ''}</div>
                </div>
                <button onclick='addToCart(${JSON.stringify(product)})' class="add-to-cart-btn">Add to Cart</button>
            `;

            grid.appendChild(card);
        });
    } catch (error) {
        console.error('Error fetching products:', error);
    }
}

// Add product to cart
function addToCart(product) {
    cart.push(product);
    updateCartUI();
    alert(`${product.name} has been added to your cart!`);
}

// Remove item from cart by its index
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
    renderCartItems();
}

// Update cart counter badge in navigation
function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        cartCount.innerText = cart.length;
    }
}

// Render cart items inside the cart view
function renderCartItems() {
    const container = document.getElementById('cart-items');
    const summary = document.getElementById('cart-summary');
    const totalEl = document.getElementById('cart-total');
    
    container.innerHTML = '';

    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #777;">Your cart is empty.</p>';
        summary.style.display = 'none';
        return;
    }

    summary.style.display = 'block';
    let total = 0;

    cart.forEach((item, index) => {
        total += parseFloat(item.price || 0);

        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p style="color: #d9534f; font-weight: bold; margin: 0;">₵${item.price}</p>
                <small>${item.color ? 'Color: ' + item.color : ''} ${item.size ? '| Size: ' + item.size : ''}</small>
            </div>
            <button onclick="removeFromCart(${index})" class="remove-btn">Remove</button>
        `;
        container.appendChild(itemDiv);
    });

    totalEl.innerText = total.toFixed(2);
}

// Simple checkout placeholder
function checkout() {
    alert('Thank you for shopping with Ramisha Imports! Order placed successfully.');
    cart = [];
    updateCartUI();
    switchView('home');
}