/**
 * RECKLESS THEORY - Universal Search & Cart Logic
 * Updated to use Dynamic User Sessions
 */

// 1. Get the real logged-in User ID from Browser Storage
const USER_ID = localStorage.getItem('recklessUserId');

// 2. Perform Search Logic
async function performSearch(query) {
    console.log(`🔎 Searching for: "${query}"`);
    try {
        const response = await fetch(`http://localhost:5001/api/search?q=${encodeURIComponent(query)}`);
        const results = await response.json();
        renderResults(results);
    } catch (err) {
        console.error("❌ Search failed:", err);
    }
}

// 3. Add to Cart Logic (Using the Dynamic User ID)
async function addToCart(productId) {
    // SECURITY CHECK: If no ID found, user isn't logged in
    if (!USER_ID) {
        alert("You must be logged in to shop recklessly!");
        window.location.href = 'login.html';
        return;
    }

    console.log("🚀 Sending $push request for User:", USER_ID, "Product:", productId);

    try {
        const response = await fetch('http://localhost:5001/api/cart/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userId: USER_ID, // Sending the real ID
                productId: productId
            })
        });

        const data = await response.json();
        
        if (response.ok) {
            alert("Added to Reckless Cart! (Saved in MongoDB)");
            console.log("Current DB Cart State:", data.cart);
        } else {
            alert("Cart error. Ensure you are logged in properly.");
        }
    } catch (err) {
        console.error("Network error adding to cart:", err);
    }
}

// 4. UI Rendering (Displays search results on the grid)
function renderResults(products) {
    const grid = document.querySelector('.product-grid');
    if (!grid) return;

    if (products.length === 0) {
        grid.innerHTML = `<h2 style="grid-column: 1/-1; text-align: center;">No gear found.</h2>`;
        return;
    }

    grid.innerHTML = products.map(p => `
        <div class="product-card">
            <img src="${p.image}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
            <!-- Passing the MongoDB _id to the function -->
            <button onclick="addToCart('${p._id}')">Add to Cart</button>
        </div>
    `).join('');
}

// 5. Initialization (Attaches listeners to search bars across different pages)
function initSearch() {
    const searchBars = ['searchInput', 'searchInputWomen', 'searchInputAcc'];
    searchBars.forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') performSearch(e.target.value);
            });
        }
    });
}

document.addEventListener('DOMContentLoaded', initSearch);