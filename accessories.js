async function loadAccessories() {
    try {
        const response = await fetch('http://localhost:5001/api/products?category=accessories');
        const products = await response.json();

        const grid = document.querySelector('.product-grid');
        grid.innerHTML = "";

        products.forEach(product => {
            grid.innerHTML += `
                <div class="product-card">
                    <img src="${product.image}">
                    <h3>${product.name}</h3>
                    <p>₹${product.price}</p>
                    <button onclick="addToCart('${product._id}')">Add to Cart</button>
                </div>
            `;
        });

    } catch (err) {
        console.error("Accessories load error:", err);
    }
}

function addToCart(id) {
    alert("Added to cart");
}

window.onload = loadAccessories;