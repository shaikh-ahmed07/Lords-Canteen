let cart = [];

function loadCart() {
    try {
        const stored = sessionStorage.getItem("cart");
        if (stored) {
            cart = JSON.parse(stored);
        }
    } catch (e) {
        cart = [];
    }
}

function saveCart() {
    try {
        sessionStorage.setItem("cart", JSON.stringify(cart));
    } catch (e) {
        console.log("Storage not available");
    }
}

function updateCartCount() {
    const cartCountEl = document.getElementById("cart-count");
    if (cartCountEl) {
        const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountEl.textContent = totalQuantity;
    }
}

function increaseQuantity(button) {
    const quantitySpan = button.previousElementSibling;
    let quantity = parseInt(quantitySpan.textContent, 10);
    quantity++;
    quantitySpan.textContent = quantity;
}

function decreaseQuantity(button) {
    const quantitySpan = button.nextElementSibling;
    let quantity = parseInt(quantitySpan.textContent, 10);
    if (quantity > 1) {
        quantity--;
        quantitySpan.textContent = quantity;
    }
}

function addToOrder(name, price, button) {
    const quantitySpan = button.parentElement.querySelector(".quantity");
    const quantity = parseInt(quantitySpan.textContent, 10);

    const existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ name, price, quantity });
    }

    saveCart();
    updateCartCount();

    // Change button to "Added" with success styling
    const originalText = button.textContent;
    const originalBackground = button.style.backgroundColor;
    
    button.textContent = "Added ✓";
    button.style.backgroundColor = "#059669";
    button.disabled = true;
    
    // Reset button after 2 seconds
    setTimeout(() => {
        button.textContent = originalText;
        button.style.backgroundColor = originalBackground;
        button.disabled = false;
        quantitySpan.textContent = "1";
    }, 2000);
}

loadCart();
updateCartCount();