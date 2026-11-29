
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("show");
});

// CLOSE MOBILE MENU AFTER CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
    });
});

// PRODUCT SEARCH AND FILTER
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");
const noResults = document.getElementById("noResults");

let selectedCategory = "all";

function filterProducts() {

    const searchText = searchInput.value.toLowerCase();
    let visibleProducts = 0;

    productCards.forEach(function (card) {

        const productName = card.querySelector("h3").textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch = productName.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleProducts++;
        } else {
            card.style.display = "none";
        }

    });

    noResults.style.display =
        visibleProducts === 0 ? "block" : "none";
}

// SEARCH BUTTON
searchButton.addEventListener("click", filterProducts);

// SEARCH WHILE TYPING
searchInput.addEventListener("input", filterProducts);

// CATEGORY FILTER BUTTONS
filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        selectedCategory = button.dataset.filter;

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterProducts();

    });

});

// CATEGORY CARDS
document.querySelectorAll(".category-card").forEach(function (card) {

    card.addEventListener("click", function () {

        selectedCategory = card.dataset.filter;

        filterButtons.forEach(function (button) {

            button.classList.toggle(
                "active",
                button.dataset.filter === selectedCategory
            );

        });

        filterProducts();

    });

});


// RENT BUTTONS
document.querySelectorAll(".rent-btn").forEach(function (button) {

    button.addEventListener("click", function () {

        const productName = button.dataset.product;

        window.location.href =
            "equipment-details.html?product=" +
            encodeURIComponent(productName);

    });

});


// CONTACT FORM
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value;

    alert(
        "Thank you, " + name +
        "! Your message has been received in this demo."
    );

    contactForm.reset();

});
