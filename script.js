const products = [
  {
    id: 1,
    name: "LED Bulb 12W",
    price: 120,
    category: "lighting",
    image: "https://images.unsplash.com/photo-1517999144091-3d9dca6d1e43?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    name: "Extension Board 4-Socket",
    price: 450,
    category: "wiring",
    image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    name: "Electrical Wire Roll",
    price: 899,
    category: "wiring",
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4,
    name: "Modular Switch Set",
    price: 299,
    category: "switches",
    image: "https://images.unsplash.com/photo-1582711012124-a56cf0c5f4f0?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 5,
    name: "Ceiling Fan Capacitor",
    price: 180,
    category: "lighting",
    image: "https://images.unsplash.com/photo-1616594039964-3f5f2f0c4e34?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 6,
    name: "Electrical Tester Screwdriver",
    price: 90,
    category: "tools",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=900&q=80"
  }
];

const cart = [];

const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const cartPanel = document.getElementById("cartPanel");
const cartButton = document.getElementById("cartButton");
const closeCart = document.getElementById("closeCart");
const clearCart = document.getElementById("clearCart");
const buyNow = document.getElementById("buyNow");
const toastMessage = document.getElementById("toastMessage");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortBy = document.getElementById("sortBy");
let toastTimer = null;

function formatCategory(category) {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

function getFilteredProducts() {
  const keyword = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  const sortType = sortBy.value;

  const filtered = products.filter((product) => {
    const matchKeyword = product.name.toLowerCase().includes(keyword);
    const matchCategory = selectedCategory === "all" || product.category === selectedCategory;
    return matchKeyword && matchCategory;
  });

  if (sortType === "lowToHigh") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortType === "highToLow") {
    filtered.sort((a, b) => b.price - a.price);
  }

  return filtered;
}

function renderProducts() {
  const filteredProducts = getFilteredProducts();
  productList.innerHTML = "";

  if (filteredProducts.length === 0) {
    productList.innerHTML = "<p>No product found for this filter.</p>";
    return;
  }

  filteredProducts.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.style.animationDelay = `${product.id * 0.09}s`;
    card.innerHTML = `
      <img class="product-image" src="${product.image}" alt="${product.name}">
      <div class="card-content">
        <span class="product-category">${formatCategory(product.category)}</span>
        <h4>${product.name}</h4>
        <p>Price: ₹${product.price}</p>
        <button class="add-button" data-id="${product.id}">Add to Cart</button>
      </div>
    `;
    productList.appendChild(card);
  });
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) {
    return;
  }

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
  showToast(`${product.name} added to cart`);
}

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  let itemCount = 0;

  cart.forEach((item) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="cart-item-row">
        <div class="cart-item-info">${item.name}<br>₹${item.price} x ${item.quantity}</div>
        <div class="cart-item-actions">
          <button class="qty-btn" data-id="${item.id}" data-action="decrease">-</button>
          <button class="qty-btn" data-id="${item.id}" data-action="increase">+</button>
          <button class="remove-btn" data-id="${item.id}" data-action="remove">Remove</button>
        </div>
      </div>
    `;
    cartItems.appendChild(li);
    total += item.price * item.quantity;
    itemCount += item.quantity;
  });

  cartTotal.textContent = total;
  cartCount.textContent = itemCount;
}

function updateItemQuantity(productId, action) {
  const item = cart.find((product) => product.id === productId);
  if (!item) {
    return;
  }

  if (action === "increase") {
    item.quantity += 1;
  } else if (action === "decrease") {
    item.quantity -= 1;
  } else if (action === "remove") {
    item.quantity = 0;
  }

  const validItems = cart.filter((product) => product.quantity > 0);
  cart.length = 0;
  cart.push(...validItems);
  updateCart();
}

function showToast(message) {
  toastMessage.textContent = message;
  toastMessage.classList.add("show");

  if (toastTimer) {
    clearTimeout(toastTimer);
  }

  toastTimer = setTimeout(() => {
    toastMessage.classList.remove("show");
  }, 1300);
}

productList.addEventListener("click", (event) => {
  if (event.target.classList.contains("add-button")) {
    const productId = Number(event.target.dataset.id);
    addToCart(productId);
  }
});

cartItems.addEventListener("click", (event) => {
  const target = event.target;
  if (!target.dataset || !target.dataset.id || !target.dataset.action) {
    return;
  }

  const productId = Number(target.dataset.id);
  updateItemQuantity(productId, target.dataset.action);
});

searchInput.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", renderProducts);
sortBy.addEventListener("change", renderProducts);

cartButton.addEventListener("click", () => {
  cartPanel.classList.add("open");
});

closeCart.addEventListener("click", () => {
  cartPanel.classList.remove("open");
});

clearCart.addEventListener("click", () => {
  cart.length = 0;
  updateCart();
  showToast("Cart cleared");
});

buyNow.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your cart is empty");
    return;
  }

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  showToast(`Purchase successful for ₹${totalAmount}`);
  cart.length = 0;
  updateCart();
  cartPanel.classList.remove("open");
});

renderProducts();
