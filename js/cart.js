
// Get saved cart data
let cart = JSON.parse(localStorage.getItem("musicRentCart")) || [];

// Get cart count element
const cartCount = document.getElementById("cartCount");

// Update cart count
function updateCartCount() {
    let totalItems = 0;

    cart.forEach(function(item) {
        totalItems += item.quantity;
    });

    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}

// Save cart
function saveCart() {
    localStorage.setItem("musicRentCart", JSON.stringify(cart));
    updateCartCount();
}

// Add click events to buttons
const buttons = document.querySelectorAll(".add-cart-btn");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const name = button.dataset.product;
        const price = Number(button.dataset.price);

        const existingProduct = cart.find(function(item) {
            return item.name === name;
        });

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        saveCart();

        alert(name + " added to your cart!");
    });

});

// Update count when page opens
updateCartCount();
