// Add product to cart
function addToCart(name, price) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to cart!");
}

// Display cart items
function displayCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let cartItems = document.getElementById("cartItems");
    let total = document.getElementById("total");

    if (!cartItems) return;

    cartItems.innerHTML = "";

    let totalPrice = 0;

    cart.forEach((item, index) => {

        cartItems.innerHTML += `
            <div class="product">
                <h2>${item.name}</h2>
                <p>₹${item.price}</p>
                <button onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        `;

        totalPrice += item.price;

    });

    total.innerHTML = "Total: ₹" + totalPrice;
}

// Remove item from cart
function removeItem(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}

// Checkout
function placeOrder() {

    alert("Order placed successfully!");

    localStorage.removeItem("cart");

    window.location.href = "index.html";
}

// Login
function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "admin" && password === "admin123") {

        alert("Login Successful!");

        window.location.href = "index.html";

    } else {

        alert("Invalid Username or Password");

    }

}

// Automatically load cart items
window.onload = displayCart;