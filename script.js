
// Welcome Message
function showMessage() {
    alert("Welcome to Royal Non-Veg Restaurant! 🍗");
}

// Order Food
function order(food) {
    let confirmOrder = confirm(
        "Do you want to order " + food + "?"
    );

    if (confirmOrder) {
        alert("Thank you! Your " + food + " order is selected.");
    } else {
        alert("Order cancelled!");
    }
}

// Contact Message
function contactMessage() {
    alert("Thank you for visiting Royal Restaurant!");
}

// Current Year
document.addEventListener("DOMContentLoaded", function() {
    let footer = document.querySelector("footer p");

    if (footer) {
        footer.innerHTML =
            "© " + new Date().getFullYear() +
            " Royal Non-Veg Restaurant. All Rights Reserved.";
    }
});
