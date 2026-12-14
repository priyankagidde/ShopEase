const products = [
    { id: 1, name: "T-Shirt", price: 499, image: "👕" },
    { id: 2, name: "Shoes", price: 1299, image: "👟" },
    { id: 3, name: "Watch", price: 999, image: "⌚" },
    { id: 4, name: "Headphones", price: 799, image: "🎧" },
    { id: 5, name: "Backpack", price: 699, image: "🎒" },
    { id: 6, name: "Sunglasses", price: 399, image: "🕶️" }
];

let cart = [];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");

// Display products
function displayProducts(items) {
    productList.innerHTML = "";

    items.forEach(product => {
        productList.innerHTML += `
            <div class="product-card">
                <div class="product-image">${product.image}</div>
                <h3>${product.name}</h3>
                <p>Price: ₹${product.price}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

// Add product to cart
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

// Update cart
function updateCart() {
    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.image} ${item.name}</span>
                <span>₹${item.price} × ${item.quantity}</span>
                <div>
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button onclick="removeItem(${item.id})">Remove</button>
                </div>
            </div>
        `;
    });

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
    }

    document.getElementById("total").textContent = total;
    document.getElementById("cart-count").textContent = count;
}

// Change quantity
function changeQuantity(id, amount) {
    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}

// Remove product
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Search products
document.getElementById("search").addEventListener("input", function() {
    const keyword = this.value.toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(keyword)
    );

    displayProducts(filtered);
});

// Checkout
document.getElementById("checkout").addEventListener("click", function() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Your order total is ₹" +
            cart.reduce((sum, item) =>
                sum + item.price * item.quantity, 0));
    }
});

// Initial display
displayProducts(products);
updateCart();