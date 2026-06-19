const API_URL = 'http://localhost:5000/api/products';
let allProductsMasterList = []; // Caches all 50 items synchronously

document.addEventListener('DOMContentLoaded', () => {
    fetchProducts();
    checkUserLoginStatus(); // Prep for step 2 later!
});

// Fetches the products from MongoDB safely
async function fetchProducts() {
    const container = document.getElementById('products-container');
    try {
        const response = await fetch(API_URL);
        allProductsMasterList = await response.json(); // Save items directly into cache
        
        // Render the items onto the screen immediately
        renderProductGrid(allProductsMasterList);
    } catch (error) {
        console.error('Error fetching data:', error);
        container.innerHTML = `<p style="color: red;">Failed to connect to backend server. Make sure node server.js is running!</p>`;
    }
}

// Separate clean grid-rendering function engine
function renderProductGrid(productsToDisplay) {
    const container = document.getElementById('products-container');
    container.innerHTML = ''; // Wipe container clean

    if (!productsToDisplay || productsToDisplay.length === 0) {
        container.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: #7f8c8d; margin-top: 40px; font-size: 1.2rem;">No items found matching this category.</p>`;
        return;
    }

    productsToDisplay.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('card');
        
        productCard.innerHTML = `
            <img src="${product.imageURL}" alt="${product.name}">
            <a href="product.html?id=${product._id}" style="text-decoration: none;">
                <h3 style="color: #2c3e50; cursor: pointer;">${product.name} ➡️</h3>
            </a>
            <p class="desc">${product.description}</p>
            <div class="card-footer">
                <div class="price">₹${product.price}</div>
                <button class="btn-add" onclick="addToCart({ id: '${product._id}', name: '${product.name.replace(/'/g, "\\'")}', price: ${product.price} })">Add to Cart</button>
            </div>
        `;
        container.appendChild(productCard);
    });
}

// Case-insensitive clean category selector logic
function filterCategory(targetCategory, clickedButton) {
    if (targetCategory === 'All') {
        renderProductGrid(allProductsMasterList);
    } else {
        // Safe check matching database categories exactly
        const matchingItems = allProductsMasterList.filter(p => 
            p.category && p.category.trim().toLowerCase() === targetCategory.trim().toLowerCase()
        );
        renderProductGrid(matchingItems);
    }

    // Reset button styles across filters
    const buttons = document.querySelectorAll('.btn-filter');
    buttons.forEach(btn => {
        btn.style.backgroundColor = '#ebf5fb';
        btn.style.color = '#2980b9';
    });

    // Directly highlight the button clicked on layout
    if (clickedButton) {
        clickedButton.style.backgroundColor = '#3498db';
        clickedButton.style.color = 'white';
    }
}

// Cart states tracker logic
let cart = [];

function addToCart(productObj) {
    cart.push(productObj);
    document.getElementById('cart-count').innerText = cart.length;
    alert(`${productObj.name} added to cart!`);
}

// Secure total billing engine checkout process
async function processCheckout() {
    if (cart.length === 0) {
        alert("Your shopping cart is empty! Add some products first.");
        return;
    }

    const customerEmail = prompt("Please enter your email to complete the order:");
    if (!customerEmail) return;

    const totalOrderValue = cart.reduce((total, item) => total + item.price, 0); 

    const orderData = {
        userEmail: customerEmail,
        cartItems: cart.map(item => item.name),
        totalPrice: totalOrderValue
    };

    try {
        const response = await fetch('http://localhost:5000/api/orders/checkout', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        });

        const data = await response.json();

        if (response.ok) {
            alert(`🎉 Success! Your order has been placed.\nTotal Bill: ₹${totalOrderValue}\nOrder ID: ${data.orderId}`);
            cart = []; 
            document.getElementById('cart-count').innerText = 0;
        } else {
            alert(`⚠️ Checkout Failed: ${data.message}`);
        }
    } catch (error) {
        console.error("Checkout connection error:", error);
        alert("🔴 Cannot connect to server.");
    }
}

// Placeholder for Step 2 personalization check
// Checks localStorage to update the header greeting after a successful login session
function checkUserLoginStatus() {
    const authContainer = document.getElementById('auth-actions-container');
    if (!authContainer) return;

    const loggedInUser = localStorage.getItem('loggedInUser');

    if (loggedInUser) {
        authContainer.innerHTML = `
            <span style="font-weight: 600; color: #2c3e50; font-size: 14px;">👋 Welcome, ${loggedInUser}!</span>
            <button onclick="handleUserLogout()" style="background: none; border: 1px solid #e74c3c; color: #e74c3c; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-weight: 600; font-size: 13px; transition: 0.2s;" onmouseover="this.style.backgroundColor='#fdf2f2'" onmouseout="this.style.backgroundColor='transparent'">Logout</button>
        `;
    }
}

// clears user sessions cleanly and resets the dashboard layout
function handleUserLogout() {
    localStorage.removeItem('loggedInUser');
    localStorage.removeItem('userEmail');
    alert('🔒 You have logged out successfully.');
    window.location.reload(); 
}
   // Checks localStorage to update the header greeting after a successful login session

// Clears user sessions cleanly and resets the dashboard layout layout
function handleUserLogout() {
    localStorage.removeItem('loggedInUser');
    localStorage.removeItem('userEmail');
    alert('🔒 You have logged out successfully.');
    window.location.reload(); // Refresh the page to bring back the default Sign In buttons
} // We will code this together next!
