// product.js

// DOM refs
const pdImage = document.getElementById('pdImage');
const pdName = document.getElementById('pdName');
const pdPrice = document.getElementById('pdPrice');
const pdDesc = document.getElementById('pdDesc');
const sizeSelect = document.getElementById('sizeSelect');
const addCartBtn = document.getElementById('addCartBtn');
const buyNowBtn = document.getElementById('buyNowBtn');
const pdMessage = document.getElementById('pdMessage');
const pdCategory = document.getElementById('pdCategory');
const pdCustom = document.getElementById('pdCustom');

let selected = null;
let selectedSize = null;

// load selected product from localStorage
function loadSelectedProduct() {
  const raw = localStorage.getItem('selectedProduct');
  if (!raw) {
    pdName.textContent = "Product not found";
    pdDesc.textContent = "No product selected. Please go back to the shop.";
    pdPrice.textContent = "₹0";
    pdImage.innerHTML = `<div style="height:320px;background:#eee;border-radius:10px;display:flex;align-items:center;justify-content:center;color:#777">No Image</div>`;
    return;
  }

  selected = JSON.parse(raw);

  // Basic fields expected: name, price, image, description, sizes, category, customization (optional)
  pdImage.innerHTML = `<img src="${escapeHtml(selected.image || 'placeholder.jpg')}" alt="${escapeHtml(selected.name)}">`;
  pdName.textContent = selected.name || 'Product';
  pdPrice.textContent = (typeof selected.price === 'number') ? `₹${selected.price}` : (selected.price || '₹0');
  pdDesc.textContent = selected.description || 'A stylish piece crafted with care.';

  // category (optional)
  pdCategory.textContent = selected.category ? `Category: ${selected.category}` : 'Category: —';

  // customization (optional)
  if (selected.customization) {
    pdCustom.textContent = JSON.stringify(selected.customization);
  } else {
    pdCustom.textContent = 'No customizations';
  }

  // sizes: default list if not provided
  const sizes = Array.isArray(selected.sizes) && selected.sizes.length ? selected.sizes : ['S','M','L','XL'];
  sizeSelect.innerHTML = '';
  sizes.forEach(sz => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'size-btn';
    btn.textContent = sz;
    btn.addEventListener('click', () => {
      // toggle active
      Array.from(sizeSelect.children).forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      selectedSize = sz;
    });
    sizeSelect.appendChild(btn);
  });

  // default selection
  if (sizeSelect.firstChild) {
    sizeSelect.firstChild.classList.add('active');
    selectedSize = sizeSelect.firstChild.textContent;
  }
}

// cart helpers
function getCart() {
  const raw = localStorage.getItem('cart');
  return raw ? JSON.parse(raw) : [];
}
function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// add to cart
function addToCart() {
  if (!selected) return alert('No product selected');
  const cart = getCart();

  const priceVal = (typeof selected.price === 'number') ? selected.price : parseInt((selected.price || '0').toString().replace(/[^0-9]/g,'')) || 0;

  const item = {
    id: selected.id || Date.now(),
    name: selected.name,
    price: priceVal,
    image: selected.image,
    size: selectedSize || 'M',
    customization: selected.customization || null,
    qty: 1
  };

  // merge similar item (same name + size + customization)
  const idx = cart.findIndex(ci => ci.name === item.name && ci.size === item.size && JSON.stringify(ci.customization) === JSON.stringify(item.customization));
  if (idx > -1) cart[idx].qty += 1;
  else cart.push(item);

  saveCart(cart);
  pdMessage.textContent = 'Added to cart ✅';
  setTimeout(()=> pdMessage.textContent = '', 1600);
  showMiniToast(`${item.name} added to cart`);
}

// buy now: add to cart and go to cart/checkout
function buyNow() {
  addToCart();
  // redirect to cart page (create cart.html if not present)
  setTimeout(()=> {
    window.location.href = 'cart.html';
  }, 350);
}

// small toast UI
function showMiniToast(msg='Done') {
  let t = document.getElementById('mini-toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'mini-toast';
    t.style.position = 'fixed';
    t.style.right = '24px';
    t.style.bottom = '28px';
    t.style.background = '#111';
    t.style.color = '#fff';
    t.style.padding = '10px 14px';
    t.style.borderRadius = '8px';
    t.style.zIndex = 2200;
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.opacity = 1;
  t.style.transition = 'opacity 400ms';
  setTimeout(()=> t.style.opacity = 0, 1400);
}

// util
function escapeHtml(text) {
  if (!text) return '';
  return text.toString().replace(/[&<>"']/g, function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]; });
}

// attach listeners
addCartBtn.addEventListener('click', addToCart);
buyNowBtn.addEventListener('click', buyNow);

// init
document.addEventListener('DOMContentLoaded', loadSelectedProduct);
