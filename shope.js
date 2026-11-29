
const products = [
    {
        id: 1,
        name: "Men's T-Shirt",
        category: "Fashion",
        price: 599,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    },
    {
        id: 2,
        name: "Women's Dress",
        category: "Fashion",
        price: 1299,
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500"
    },
    {
        id: 3,
        name: "Headphones",
        category: "Electronics",
        price: 1999,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 4,
        name: "Smart Watch",
        category: "Electronics",
        price: 2499,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 5,
        name: "Running Shoes",
        category: "Shoes",
        price: 1799,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 6,
        name: "Handbag",
        category: "Accessories",
        price: 999,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    }
];

let cart = [];

function displayProducts(list) {
    const container = document.getElementById("products");

    container.innerHTML = list.map(product => `
        <div class="product">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.category}</p>
            <p class="price">₹${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join("");
}

function filterProducts(category) {
    const filtered = category === "All"
        ? products
        : products.filter(p => p.category === category);

    displayProducts(filtered);
}

function addToCart(id) {
    const item = cart.find(p => p.id === id);

    if (item) {
        item.quantity++;
    } else {
        const product = products.find(p => p.id === id);
        cart.push({...product, quantity: 1});
    }

    updateCart();
    alert("Product added to cart!");
}

function updateCart() {
    const count = cart.reduce((sum, p) => sum + p.quantity, 0);
    document.getElementById("cart-count").textContent = count;

    const container = document.getElementById("cart-items");

    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <span>${item.name}</span>
            <span>₹${item.price}</span>
            <button onclick="changeQuantity(${item.id}, -1)">-</button>
            <span>${item.quantity}</span>
            <button onclick="changeQuantity(${item.id}, 1)">+</button>
            <button onclick="removeItem(${item.id})">Remove</button>
        </div>
    `).join("");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("total").textContent = total;
}

function changeQuantity(id, change) {
    const item = cart.find(p => p.id === id);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}

function removeItem(id) {
    cart = cart.filter(p => p.id !== id);
    updateCart();
}

function showCart() {
    document.getElementById("cart-section").style.display = "block";
    document.getElementById("cart-section").scrollIntoView({
        behavior: "smooth"
    });
}

function closeCart() {
    document.getElementById("cart-section").style.display = "none";
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for shopping with ShopEase!");
    cart = [];
    updateCart();
    closeCart();
}

document.getElementById("search").addEventListener("input", function() {
    const query = this.value.toLowerCase();

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
    );

    displayProducts(filtered);
});

displayProducts(products);
