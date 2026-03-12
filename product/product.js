"use strict";
/* ================= PRODUCTS ================= */
const products = [
  {
    id: 1,
    name: "Red Pepper",
    price: "₦39,995 / Basket",
    description: "Red pepper used to give flavour and spiciness to your meal.",
    image: "../img/Red pepper.jfif",
    keyword: "Pepper",
    buttonType: "outline"
  },
  {
    id: 2,
    name: "Maize",
    price: "₦19,995 / bowl",
    description: "Corn produce .",
    image: "../img/maize.jfif",
    keyword: "maize",
    buttonType: "solid"
  },
  {
    id: 3,
    name: "Tomatoes",
    price: "₦4,500 / basket",
    description: "juicy tomatoe vegetable to make a proper soup",
    image: "../img/vegitable.jfif",
    keyword: "tomatoes",
    buttonType: "outline"
  },
  {
    id: 4,
    name: "Carrot",
    price: "₦4,900 / basket",
    description: "Vegetable fruit for a proper meal.",
    image: "../img/carrot.jfif",
    keyword: "carrot",
    buttonType: "solid"
  },
  {
    id: 5,
    name: "Sweet Potatoes",
    price: "₦15,000 / basket",
    description: "Sweet potatoes for fries.",
    image: "../img/sweet potatoe.jfif",
    keyword: "potatoes",
    buttonType: "outline"
  },
  {
    id: 6,
    name: "Wheat",
    price: "₦4,500 / bag",
    description: "Proper produced wheat for you cereals.",
    image: "../img/wheat.jfif",
    keyword: "wheat",
    buttonType: "solid"
  },
  {
    id: 7,
    name: "Fresh Tomatoes",
    price: "₦4,500 / basket",
    description: "Juicy farm tomatoes grown naturally without chemicals.",
    image: "../img/vegitable.jfif",
    keyword: "tomatoes",
    buttonType: "outline"
  },
  {
    id: 8,
    name: "Fresh Tomatoes",
    price: "₦4,500 / basket",
    description: "Juicy farm tomatoes grown naturally without chemicals.",
    image: "../img/carrot.jfif",
    keyword: "tomatoes",
    buttonType: "solid"
  },
  {
    id: 9,
    name: "Fresh Tomatoes",
    price: "₦4,500 / basket",
    description: "Juicy farm tomatoes grown naturally without chemicals.",
    image: "../img/بطاطس مشروع.jfif",
    keyword: "tomatoes",
    buttonType: "outline"
  },
];

/*  CART (LOCAL STORAGE) */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* PRODUCT PAGE  */
const productGrid = document.getElementById("productGrid");
const cartCountEl = document.getElementById("cartCount");
const searchInput = document.getElementById("searchInput");

if (productGrid) {
  renderProducts(products);
  updateCartCount();
}
// check

function renderProducts(list) {
  productGrid.innerHTML = "";

  list.forEach(product => {
    productGrid.innerHTML += `
      <div data-name="${product.keyword}" class="product">
        <img src="${product.image}" alt="${product.name}" onclick="viewProduct(${product.id})" style="cursor: pointer;">
        <div class="product-content">
          <h3 onclick="viewProduct(${product.id})" style="cursor: pointer;">${product.name}</h3>
          <p class="price">${product.price}</p>
          <p class="desc">${product.description}</p>
          <button
            class="${product.buttonType === "solid" ? "btn-solid" : "btn-outline"}"
            onclick="addToCart(${product.id})">
            ADD TO CART
          </button>
        </div>
      </div>
    `;
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  updateCartCount();
}
// check

function updateCartCount() {
  if (!cartCountEl) return;
  const total = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountEl.textContent = total;
}

// searchInput
if (searchInput) {
  searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();
    const filtered = products.filter(p =>
      p.name.toLowerCase().includes(value) ||
      p.keyword.includes(value)
    );
    renderProducts(filtered);
  });
}

/* ================= CART PAGE ================= */
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");

if (cartItemsEl) renderCart();

function renderCart() {
  cartItemsEl.innerHTML = "";

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="empty">Your cart is empty</p>`;
    cartTotalEl.textContent = "₦0";
    return;
  }

  cart.forEach(item => {
    cartItemsEl.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div class="cart-info">
          <h3>${item.name}</h3>
          <p>${item.price}</p>
        </div>

        <div class="quantity">
          <button onclick="decreaseQty(${item.id})">-</button>
          <span>${item.quantity}</span>
          <button onclick="increaseQty(${item.id})">+</button>
        </div>

        <button class="remove-btn" onclick="removeItem(${item.id})">
          Remove
        </button>
      </div>
    `;
  });

  calculateTotal();
}

function formatPrice(price) {
  if (typeof price === 'number') return price;
  return Number(price.replace(/[₦,]/g, "").split(" ")[0]);
}

function calculateTotal() {
  const total = cart.reduce(
    (sum, item) => sum + formatPrice(item.price) * item.quantity,
    0
  );
  cartTotalEl.textContent = `₦${total.toLocaleString()}`;
}

function increaseQty(id) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.quantity++;
  saveAndRender();
}

function decreaseQty(id) {
  const item = cart.find(i => i.id === id);
  if (!item) return;

  item.quantity > 1
    ? item.quantity--
    : cart = cart.filter(i => i.id !== id);

  saveAndRender();
}

function removeItem(id) {
  cart = cart.filter(item => item.id !== id);
  saveAndRender();
}

/* ================= HELPERS ================= */
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function saveAndRender() {
  saveCart();
  renderCart();
  updateCartCount();
}


function goToCart(){
  window.location.href ="../cart/cart.html"
}

function viewProduct(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  
  // Extract just the number from price string for storage
  const priceNum = formatPrice(product.price);
  const productWithPrice = { ...product, price: priceNum };
  
  localStorage.setItem("selectedProduct", JSON.stringify(productWithPrice));
  window.location.href = "./productDes.html";
}

function goTOPayment(){
  // ensure user is logged in before checkout
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) {
    alert("You must be logged in to checkout. Redirecting to sign up.");
    window.location.href = "../signup/signup.html";
    return;
  }

  // Calculate total from cart before going to payment
  const total = cart.reduce(
    (sum, item) => sum + formatPrice(item.price) * item.quantity,
    0
  );
  localStorage.setItem("cartTotal", total);
  window.location.href ="./CheckOut/payment.html"
}