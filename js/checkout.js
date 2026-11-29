
// Get cart data from localStorage
let cart = JSON.parse(localStorage.getItem("musicRentCart")) || [];

let checkoutItems = document.getElementById("checkoutItems");
let checkoutTotal = document.getElementById("checkoutTotal");
let placeOrderBtn = document.getElementById("placeOrderBtn");

// Display cart products
function displayCheckout() {

    let total = 0;
    checkoutItems.innerHTML = "";

    if (cart.length === 0) {
        checkoutItems.innerHTML = "<p>Your cart is empty.</p>";
        checkoutTotal.innerText = "₹0";
        placeOrderBtn.disabled = true;
        return;
    }

    cart.forEach(function(item) {

        let subtotal = item.price * item.quantity;
        total += subtotal;

        checkoutItems.innerHTML += `
            <div class="summary-row">
                <span>${item.name} × ${item.quantity}</span>
                <span>₹${subtotal}</span>
            </div>
        `;
    });

    checkoutTotal.innerText = "₹" + total;
}

// Place demo order
placeOrderBtn.addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    // Clear the cart
    localStorage.removeItem("musicRentCart");

    // Hide order details
    document.querySelector(".checkout-box hr").style.display = "none";
    document.querySelector(".checkout-box h3").style.display = "none";
    placeOrderBtn.style.display = "none";

    // Show confirmation
    document.getElementById("confirmation").style.display = "block";

});

displayCheckout();
