
// EQUIPMENT DATABASE
const equipmentData = {

    "Acoustic Guitar": {
        category: "Musical Instrument",
        price: 300,
        description: "A versatile acoustic guitar suitable for beginners, practice sessions and live performances.",
        image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=900"
    },

    "Digital Keyboard": {
        category: "Musical Instrument",
        price: 500,
        description: "A digital keyboard for creating melodies, learning music and professional performances.",
        image: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=900"
    },

    "Professional Drum Kit": {
        category: "Musical Instrument",
        price: 800,
        description: "A professional drum kit designed for practice, recording and live music performances.",
        image: "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=900"
    },

    "Studio Microphone": {
        category: "Audio Equipment",
        price: 250,
        description: "A studio microphone suitable for vocal recording, podcasts and audio production.",
        image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=900"
    },

    "Studio Headphones": {
        category: "Audio Equipment",
        price: 150,
        description: "Studio headphones designed for comfortable listening and audio monitoring.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900"
    },

    "Audio Mixing Console": {
        category: "Studio Equipment",
        price: 700,
        description: "An audio mixing console for controlling sound levels and managing studio audio.",
        image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=900"
    }

};


// GET SELECTED PRODUCT FROM URL
const params = new URLSearchParams(window.location.search);

const productName = params.get("product");

const product = equipmentData[productName];


// HTML ELEMENTS
const equipmentName = document.getElementById("equipmentName");
const equipmentImage = document.getElementById("equipmentImage");
const equipmentPrice = document.getElementById("equipmentPrice");
const equipmentDescription = document.getElementById("equipmentDescription");
const equipmentCategory = document.getElementById("equipmentCategory");

const selectedEquipment = document.getElementById("selectedEquipment");

const startDate = document.getElementById("startDate");
const endDate = document.getElementById("endDate");


// CHECK PRODUCT
if (product) {

    equipmentName.textContent = productName;

    equipmentImage.src = product.image;

    equipmentImage.alt = productName;

    equipmentPrice.textContent = "₹" + product.price;

    equipmentDescription.textContent = product.description;

    equipmentCategory.textContent = product.category;

    selectedEquipment.value = productName;

    document.getElementById("summaryEquipment").textContent =
        productName;

    document.getElementById("summaryPrice").textContent =
        "₹" + product.price + " / day";

} else {

    document.querySelector(".details-container").innerHTML =
        "<h2>Equipment not found. Please return to the homepage and select a product.</h2>";

    document.getElementById("booking").style.display = "none";

}


// SET MINIMUM RENTAL DATE
const today = new Date();

const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

startDate.min = localDate;
endDate.min = localDate;


// UPDATE RETURN DATE MINIMUM
startDate.addEventListener("change", function () {

    endDate.min = startDate.value;

    if (endDate.value && endDate.value < startDate.value) {
        endDate.value = "";
    }

    calculatePrice();

});


// CALCULATE RENTAL PRICE
function calculatePrice() {

    if (!product) return;

    if (!startDate.value || !endDate.value) {
        document.getElementById("rentalDays").textContent = "0 Days";
        document.getElementById("totalAmount").textContent = "₹0";
        return;
    }

    const start = new Date(startDate.value + "T00:00:00");
    const end = new Date(endDate.value + "T00:00:00");

    const difference = end - start;

    const days = difference / (1000 * 60 * 60 * 24);

    if (days <= 0) {

        document.getElementById("rentalDays").textContent =
            "Invalid dates";

        document.getElementById("totalAmount").textContent = "₹0";

        return;

    }

    const total = days * product.price;

    document.getElementById("rentalDays").textContent =
        days + " Days";

    document.getElementById("totalAmount").textContent =
        "₹" + total.toLocaleString("en-IN");

}


// DATE EVENT LISTENERS
endDate.addEventListener("change", calculatePrice);


// BOOKING FORM SUBMISSION
const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!product) return;

    const name = document.getElementById("customerName").value.trim();

    const email = document.getElementById("customerEmail").value.trim();

    const phone = document.getElementById("customerPhone").value.trim();

    if (!name || !email || !phone) {

        alert("Please complete all customer details.");

        return;

    }

    if (!startDate.value || !endDate.value) {

        alert("Please select your rental dates.");

        return;

    }

    if (endDate.value <= startDate.value) {

        alert("Return date must be after the rental start date.");

        return;

    }

    calculatePrice();

    const start = new Date(startDate.value + "T00:00:00");
    const end = new Date(endDate.value + "T00:00:00");

    const days = (end - start) / (1000 * 60 * 60 * 24);

    const total = days * product.price;

    document.getElementById("confirmationMessage").textContent =
        "Thank you, " + name +
        "! Your request for " + productName +
        " has been submitted. Rental duration: " +
        days + " days. Estimated total: ₹" +
        total.toLocaleString("en-IN") +
        ". This is a demo confirmation.";

    document.getElementById("confirmation").style.display = "flex";

});


// BACK TO HOMEPAGE
document.getElementById("backHome").addEventListener("click", function () {

    window.location.href = "index.html";

});


// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");

const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

});

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

    });

});
