// Cart 
let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
let total = 0;
let itemCount = 0;

// Add to cart 
function addToCart(productCard) {
    const name = productCard.querySelector('.product-name').textContent;
    const priceText = productCard.querySelector('.product-price').textContent;
    const price = parseFloat(priceText.replace('#', '').replace(',', ''));
    const imgSrc = productCard.querySelector('.product-img').src;

    const existingItem = cartItems.find((item) => item.name === name);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cartItems.push({
            name,
            price,
            quantity: 1,
            image: imgSrc,
        });
    }

    updateLocalStorage();
    updateCartDisplay();
}

// Romove from cart 
function removeItem(name) {
    cartItems = cartItems.filter((item) => item.name !== name);
    updateLocalStorage();
    updateCartDisplay();
}

// Show cart items in cart 
function updateCartDisplay() {
    const cartList = document.getElementById('cart-items');
    const totalElement = document.getElementById('total-price');
    const countElement = document.getElementById('cart-count');

    cartList.innerHTML = '';
    total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    itemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

    cartItems.forEach((item) => {
        const li = document.createElement('li');
        li.classList.add('cart-item');
        li.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-img" style="width: 50px; height: 50px; object-fit: cover;">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">#${item.price} x ${item.quantity}</div>
            </div>
            <div class="quantity-controls">
                <button onclick="changeQuantity('${item.name}', -1)">-</button>
                <button onclick="changeQuantity('${item.name}', 1)">+</button>
            </div>
            <button class="remove-item" onclick="removeItem('${item.name}')">x</button>
        `;
        cartList.appendChild(li);
    });

    totalElement.textContent = total.toFixed(2);
    countElement.textContent = itemCount;
}

// Change item quantity
function changeQuantity(name, delta) {
    const item = cartItems.find(item => item.name === name);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cartItems = cartItems.filter(item => item.name !== name);
    }

    updateLocalStorage();
    updateCartDisplay();
}

// Remove item from cart
function removeItem(name) {
    cartItems = cartItems.filter(item => item.name !== name);
    updateLocalStorage();
    updateCartDisplay();
}

// Store cart in local storage to persist after refresh
function updateLocalStorage() {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
}

//load cart on page refresh
window.onload = function () {
    updateCartDisplay();
}

// Cart open/close functionality
let cartIcon = document.querySelector('.cart-icon');
let cartModel = document.querySelector('.cart-model');
let cartClose = document.querySelector('.close-btn');

cartIcon.onclick = () => {
    cartModel.classList.add('open-cart');
};

cartClose.onclick = () => {
    cartModel.classList.remove('open-cart');
};

// Initialize cart display on page load
document.addEventListener('DOMContentLoaded', updateCartDisplay);
