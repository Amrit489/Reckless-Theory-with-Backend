const USER_ID = localStorage.getItem('recklessUserId');
const cartContainer = document.getElementById('cartContainer');
const cartCountText = document.getElementById('cartCountText');

async function renderCart() {
    if (!USER_ID) {
        cartContainer.innerHTML = `<div class="cart-empty"><p>Please <a href="login.html">Login</a> to see your gear.</p></div>`;
        return;
    }

    try {
        const response = await fetch(`http://localhost:5001/api/cart/${USER_ID}`);
        const cart = await response.json();

        if (!cart || cart.length === 0) {
            cartCountText.textContent = "You have 0 items in your cart.";
            cartContainer.innerHTML = `<div class="cart-empty"><p>Your cart is empty.</p><a href="men.html">Go to Shop</a></div>`;
            return;
        }

        cartCountText.textContent = `You have ${cart.length} item(s) in your cart.`;
        let subtotal = 0;

        let html = `<div class="cart-items">`;
        cart.forEach((item) => {
            const p = item.productId;
            subtotal += p.price * item.quantity;
            html += `
                <div class="cart-item">
                    <div class="cart-img"><img src="${p.image}"></div>
                    <div class="cart-info">
                        <h3>${p.name}</h3>
                        <p class="cart-price">₹${p.price}</p>
                    </div>
                    <div class="cart-controls">
                        <button class="remove-btn" onclick="removeItem('${p._id}')">Remove</button>
                    </div>
                </div>`;
        });
        html += `</div><div class="cart-summary"><div>Total: <span>₹${subtotal}</span></div><button class="checkout-btn">Checkout</button></div>`;
        cartContainer.innerHTML = html;

    } catch (err) {
        console.error(err);
    }
}

async function removeItem(productId) {
    await fetch('http://localhost:5001/api/cart/remove', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: USER_ID, productId: productId })
    });
    renderCart();
}

document.addEventListener('DOMContentLoaded', renderCart);