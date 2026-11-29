
// Get cart data from localStorage
let cart = JSON.parse(localStorage.getItem("musicRentCart")) || [];

// Get HTML elements
const cartItems = document.getElementById("cartItems");
const totalItems = document.getElementById("totalItems");
const totalAmount = document.getElementById("totalAmount");
const checkoutBtn = document.getElementById("checkoutBtn");

// Display cart products
function displayCart() {

    cartItems.innerHTML = "";

    let itemCount = 0;
    let amount = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    cart.forEach(function(product, index) {

        itemCount += product.quantity;
        amount += product.price * product.quantity;

        const productDiv = document.createElement("div");
        productDiv.className = "cart-product";

        productDiv.innerHTML = `
            <h3>${product.name}</h3>
            <p>Price: ₹${product.price}</p>
            <p>Quantity: ${product.quantity}</p>

            <button onclick="changeQuantity(${index}, -1)">−</button>
            <button onclick="changeQuantity(${index}, 1)">+</button>
            <button onclick="removeProduct(${index})">Remove</button>

            <p>Subtotal: ₹${product.price * product.quantity}</p>
        `;

        cartItems.appendChild(productDiv);
    });

    totalItems.textContent = itemCount;
    totalAmount.textContent = "₹" + amount;

    localStorage.setItem("musicRentCart", JSON.stringify(cart));

    checkoutBtn.disabled = cart.length === 0;
}

// Increase or decrease quantity
function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}

// Remove product
function removeProduct(index) {

    cart.splice(index, 1);

    displayCart();
}


// Proceed to Checkout

document.getElementById("checkoutBtn").addEventListener("click", function() {

    let cart = JSON.parse(localStorage.getItem("musicRentCart")) || [];

    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        window.location.href = "checkout.html";
    }

});

// Display cart when page loads
displayCart();
// Checkout button functionality

document.getElementById("checkoutBtn").addEventListener("click", function() {

    let cart = JSON.parse(localStorage.getItem("musicRentCart")) || [];

    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        window.location.href = "checkout.html";
    }

});
