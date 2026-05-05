// -------------------- PRODUCT LIST --------------------
const products = [
  { name: "Denim Jacket", price: "₹1200", image: "assets/product1.jpg" },
  { name: "Cotton Kurta", price: "₹900", image: "assets/product2.jpg" },
  { name: "Leather Pants", price: "₹1500", image: "assets/product3.jpg" },
  { name: "Silk Saree", price: "₹2000", image: "assets/product4.jpg" }
];

// Load Products on Page
function loadProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  grid.innerHTML = "";
  products.forEach(p => {
    grid.innerHTML += `
      <div class="product-card">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.price}</p>
        <button>Add to Cart</button>
      </div>`;
  });
}

// Search Products
function searchProducts() {
  const input = document.getElementById("searchInput");
  const grid = document.getElementById("productGrid");
  if (!input || !grid) return;

  const search = input.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(search));
  
  grid.innerHTML = "";
  filtered.forEach(p => {
    grid.innerHTML += `
      <div class="product-card">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.price}</p>
        <button>Add to Cart</button>
      </div>`;
  });
}

// -------------------- IMAGE UPLOAD FEATURE --------------------
function handleImageUpload(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      document.getElementById("imagePreview").innerHTML = `
        <h3>Your Upload:</h3>
        <img src="${e.target.result}" alt="Uploaded">`;
      showRecommendations();
    };
    reader.readAsDataURL(file);
  }
}

function showRecommendations() {
  const recDiv = document.getElementById("recommendations");
  if (!recDiv) return;
  recDiv.innerHTML = `
    <h3>Similar Looks We Found 👇</h3>
    <img src="assets/placeholder1.jpg">
    <img src="assets/placeholder2.jpg">
    <img src="assets/placeholder3.jpg">`;
}

// -------------------- CHATBOT SECTION --------------------
window.onload = loadProducts;

const chatbotIcon = document.getElementById("chatbot-icon");
const chatbox = document.getElementById("chatbox");
const closeChat = document.getElementById("closeChat");
const chatInput = document.getElementById("chat-input");
const chatMessages = document.getElementById("chat-messages");

if (chatbotIcon && chatbox && closeChat) {
  chatbotIcon.addEventListener("click", () => {
    chatbox.classList.toggle("hidden");
  });

  closeChat.addEventListener("click", () => {
    chatbox.classList.add("hidden");
  });
}

// -------------------- SIMPLE BOT RESPONSE --------------------
if (chatInput && chatMessages) {
  chatInput.addEventListener("keypress", e => {
    if (e.key === "Enter") {
      const msg = chatInput.value.trim();
      if (msg === "") return;

      chatMessages.innerHTML += `<div class="user-message">${msg}</div>`;
      chatInput.value = "";

      setTimeout(() => {
        const responses = [
          "That sounds awesome! 🔥",
          "Totally your vibe 😎",
          "Reckless choice, I love it!",
          "We can stitch that design your way 💫"
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        chatMessages.innerHTML += `<div class="bot-message">${randomResponse}</div>`;
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 600);
    }
  });
}
