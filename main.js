// 1. Initialize the cart from localStorage (or create an empty array if nothing is saved yet)
let cart = JSON.parse(localStorage.getItem('freshbite_cart')) || [];

// Wait for the HTML document to fully load before running our script
document.addEventListener('DOMContentLoaded', () => {
    renderRestaurants();
    renderMenu();
    renderCart();
    renderAccount();
    renderProductDetail();
    updateCartCount(); // <-- Update the UI counter as soon as the page loads!
});

function renderRestaurants() {
    const grid = document.getElementById('restaurant-grid');
    if (!grid) return; 

    restaurants.forEach(restaurant => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <!-- FIX: Added actual image tag here -->
            <img src="${restaurant.image}" alt="${restaurant.name}" class="card-img">
            <div class="card-content">
                <h3 class="card-title">${restaurant.name}</h3>
                <div class="card-info">
                    <span>🍽️ ${restaurant.cuisine}</span>
                    <span>⭐ ${restaurant.rating}</span>
                </div>
                <a href="menu.html" class="card-btn">View Menu</a>
            </div>
        `;
        grid.appendChild(card);
    });
}

function renderMenu() {
    const menuGrid = document.getElementById('menu-grid');
    if (!menuGrid) return; 

    menuItems.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        
        const tagsHTML = item.dietary.map(tag => `<span class="diet-tag">${tag}</span>`).join('');
        
        card.innerHTML = `
            <!-- FIX: Added actual image tag here -->
            <img src="${item.image}" alt="${item.name}" class="card-img">
            <div class="card-content">
                <h3 class="card-title">
                    <a href="product.html?id=${item.id}" style="color: inherit; text-decoration: none;">${item.name}</a>
                </h3>
                <p style="color: #666; font-size: 0.9rem; margin-bottom: 1rem; min-height: 45px;">${item.description}</p>
                <div>${tagsHTML}</div>
                <div class="card-info" style="align-items: center; margin-bottom: 0;">
                    <span style="font-size: 1.2rem; font-weight: bold; color: var(--brand-orange);">$${item.price.toFixed(2)}</span>
                    <button class="card-btn" style="border: none; cursor: pointer; width: auto; padding: 8px 16px;" onclick="addToCart(${item.id})">Add to Cart</button>
                </div>
            </div>
        `;
        menuGrid.appendChild(card);
    });
}

// --- CART LOGIC ---

function addToCart(itemId) {
    const itemToAdd = menuItems.find(item => item.id === itemId);
    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...itemToAdd, quantity: 1 });
    }
    
    localStorage.setItem('freshbite_cart', JSON.stringify(cart));
    updateCartCount();
    alert(`${itemToAdd.name} was added to your cart!`);
}

function updateCartCount() {
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = totalItems;
    }
}

// --- RENDER CART PAGE ---

function renderCart() {
    const cartContainer = document.getElementById('cart-container');
    const cartSummary = document.getElementById('cart-summary');
    const cartTotal = document.getElementById('cart-total');
    
    if (!cartContainer) return; 

    cartContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div style="text-align: center; padding: 3rem;">
                <h3 style="margin-bottom: 1.5rem; color: #666;">Your cart is currently empty.</h3>
                <a href="menu.html" class="cta-button">Browse the Menu</a>
            </div>
        `;
        cartSummary.style.display = 'none';
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal; 

        const cartDiv = document.createElement('div');
        cartDiv.className = 'cart-item';
        cartDiv.innerHTML = `
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p>Quantity: ${item.quantity} x $${item.price.toFixed(2)}</p>
                <button class="remove-btn" onclick="removeFromCart(${index})">Remove Item</button>
            </div>
            <div class="cart-item-price">
                $${itemTotal.toFixed(2)}
            </div>
        `;
        cartContainer.appendChild(cartDiv);
    });

    cartTotal.textContent = total.toFixed(2);
    cartSummary.style.display = 'block';
}

function removeFromCart(index) {
    cart.splice(index, 1); 
    localStorage.setItem('freshbite_cart', JSON.stringify(cart)); 
    updateCartCount(); 
    renderCart(); 
}

// --- CHECKOUT LOGIC ---

function placeOrder(event) {
    event.preventDefault();
    
    if (cart.length === 0) {
        alert("Your cart is empty! Please add some delicious food first.");
        window.location.href = 'menu.html'; 
        return;
    }
    
    alert("🎉 Thank you for your order! Your food is being prepared and will be delivered soon.");
    
    cart = [];
    localStorage.removeItem('freshbite_cart');
    updateCartCount();
    window.location.href = 'index.html';
}

// --- AUTHENTICATION & ACCOUNT LOGIC ---

function handleLogin(event) {
    event.preventDefault(); 
    
    const nameInput = document.getElementById('login-name').value;
    const emailInput = document.getElementById('login-email').value;
    
    const user = {
        name: nameInput,
        email: emailInput,
        isLoggedIn: true
    };
    
    localStorage.setItem('freshbite_user', JSON.stringify(user));
    window.location.href = 'account.html';
}

function renderAccount() {
    const welcomeDiv = document.getElementById('account-welcome');
    if (!welcomeDiv) return;
    
    const savedUser = JSON.parse(localStorage.getItem('freshbite_user'));
    
    if (!savedUser || !savedUser.isLoggedIn) {
        window.location.href = 'login.html';
        return;
    }
    
    welcomeDiv.innerHTML = `
        <h1 class="section-title" style="margin-bottom: 0.5rem;">Hello, ${savedUser.name}! 👋</h1>
        <p style="color: #666; font-size: 1.1rem;">Manage your profile, orders, and addresses here.</p>
    `;
    
    document.getElementById('profile-email').textContent = savedUser.email;
}

function handleLogout() {
    localStorage.removeItem('freshbite_user');
    window.location.href = 'index.html';
}

// --- PRODUCT DETAIL LOGIC ---

function renderProductDetail() {
    const container = document.getElementById('product-container');
    if (!container) return; 

    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id')) || 101; 

    const item = menuItems.find(i => i.id === productId);
    
    if (!item) {
        container.innerHTML = '<h2 class="section-title">Product not found.</h2>';
        return;
    }

    const tagsHTML = item.dietary.map(tag => `<span class="diet-tag">${tag}</span>`).join('');

    container.innerHTML = `
        <a href="menu.html" style="color: var(--brand-orange); text-decoration: none; font-weight: bold;">&larr; Back to Menu</a>
        
        <div class="grid" style="grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; margin-top: 2rem;">
            <!-- FIX: Added actual image tag here -->
            <div style="width: 100%; height: 400px; border-radius: 15px; overflow: hidden; box-shadow: 0 4px 10px rgba(0,0,0,0.08);">
                <img src="${item.image}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            
            <!-- Right Side: Details -->
            <div>
                <h1 style="color: var(--text-brown); font-size: 2.5rem; margin-bottom: 1rem;">${item.name}</h1>
                <div style="margin-bottom: 1rem;">${tagsHTML}</div>
                
                <p style="font-size: 2rem; font-weight: bold; color: var(--brand-orange); margin-bottom: 1.5rem;">$${item.price.toFixed(2)}</p>
                
                <p style="color: #666; font-size: 1.1rem; line-height: 1.6; margin-bottom: 2rem;">${item.description}</p>
                
                <!-- Mock Data for Ingredients & Nutrition -->
                <div style="background-color: var(--white); padding: 1.5rem; border-radius: 10px; margin-bottom: 2rem; box-shadow: 0 2px 5px rgba(0,0,0,0.05);">
                    <h3 style="margin-bottom: 0.5rem; color: var(--text-brown);">Ingredients</h3>
                    <p style="color: #666; margin-bottom: 1.5rem; font-size: 0.95rem;">Fresh locally sourced produce, secret house spices, and premium quality ingredients.</p>
                    
                    <h3 style="margin-bottom: 0.5rem; color: var(--text-brown);">Nutritional Info</h3>
                    <p style="color: #666; font-size: 0.95rem;">Calories: 450kcal | Protein: 18g | Carbs: 42g | Fat: 12g</p>
                </div>
                
                <button class="cta-button" style="border: none; cursor: pointer; font-size: 1.1rem; width: 100%; padding: 15px;" onclick="addToCart(${item.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
}