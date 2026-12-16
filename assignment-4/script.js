const CART_STORAGE_KEY = "zeroLifestyleCart";

let productsCatalog = [];
let toastTimer = null;

const formatPrice = (amount) => `Rs.${amount.toLocaleString("en-US")}`;

const resolveImagePath = (imagePath) => {
  if (!imagePath) return "./images/watch1.jpg";
  if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
    return imagePath;
  }
  const cleaned = imagePath.replace(/^\.?\//, "");
  return cleaned.startsWith("images/") ? `./${cleaned}` : `./images/${cleaned}`;
};

const loadCartFromStorage = () => {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => ({
      ...item,
      image: resolveImagePath(item.image),
    }));
  } catch (error) {
    console.error("Failed to read cart from localStorage:", error);
    return [];
  }
};

let cart = loadCartFromStorage();

const saveCartToStorage = () => {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.error("Failed to save cart to localStorage:", error);
  }
};

const getCartItemCount = () =>
  cart.reduce((total, item) => total + item.quantity, 0);

const updateCartCount = () => {
  const countElement = document.getElementById("cart-count") || document.querySelector(".cart-count");
  if (countElement) {
    countElement.textContent = getCartItemCount();
  }
};

const showCartToast = (message) => {
  let toast = document.getElementById("cart-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "cart-toast";
    toast.className = "cart-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add("show");

  if (toastTimer) {
    clearTimeout(toastTimer);
  }
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
};

const addToCart = (productId, triggerBtn = null) => {
  const product = productsCatalog.find((item) => item.id === productId);
  if (!product) return;

  const existingItem = cart.find((item) => item.id === productId);
  if (existingItem) {
    cart = cart.map((item) =>
      item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
    );
  } else {
    cart = [
      ...cart,
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: resolveImagePath(product.image),
        badge: product.badge,
        quantity: 1,
      },
    ];
  }

  saveCartToStorage();
  updateCartCount();
  showCartToast(`${product.name} added to cart`);

  if (triggerBtn) {
    const originalText = triggerBtn.dataset.originalText || triggerBtn.textContent;
    triggerBtn.dataset.originalText = originalText;
    triggerBtn.textContent = "Added ✓";
    triggerBtn.classList.add("added");
    setTimeout(() => {
      triggerBtn.textContent = originalText;
      triggerBtn.classList.remove("added");
    }, 900);
  }
};

const createProductCard = (product) => {
  const colorDots = product.colors
    .map(
      (color) =>
        `<span class="color-dot" style="background-color: ${color};"></span>`
    )
    .join("");

  return `
    <div class="col-12 col-md-6 col-lg-3">
      <div class="product-card" data-product-id="${product.id}">
        <a href="#${product.id}" class="product-card-link">
          <div class="card-badge">${product.badge}</div>
          <div class="product-img-wrapper">
            <img src="${resolveImagePath(product.image)}" alt="${product.alt}">
          </div>
          <div class="card-info">
            <div class="card-title-row">
              <h3 class="product-name">${product.name}</h3>
              <span class="discount-badge">${product.discount}</span>
            </div>
            <p class="tagline">${product.tagline}</p>
            <div class="color-rating-row">
              <div class="color-options">
                ${colorDots}
                <span class="color-more">${product.colorMore}</span>
              </div>
              <div class="rating">
                <span class="star">&#9733;</span>
                <span class="rating-val">${product.rating}</span>
              </div>
            </div>
          </div>
        </a>
        <div class="price-action-row">
          <div class="price-container">
            <span class="old-price">${formatPrice(product.oldPrice)}</span>
            <span class="current-price">${formatPrice(product.price)}</span>
          </div>
          <button type="button" class="buy-now-btn add-to-cart-btn" data-product-id="${product.id}">Add to Cart</button>
        </div>
      </div>
    </div>
  `;
};

const createProductDetail = (product) => `
  <div class="pd" id="${product.id}">
    <a href="#home" class="pd-back">&#8592; Back</a>
    <img src="${resolveImagePath(product.image)}" alt="${product.name}">
    <div class="pd-info">
      <span class="pd-badge">${product.badge}</span>
      <h1>${product.name}</h1>
      <p>${product.tagline}</p>
      <div class="pd-price">
        <span class="old-price">${formatPrice(product.oldPrice)}</span>
        <span class="current-price">${formatPrice(product.price)}</span>
        <span class="discount-badge">${product.discount}</span>
      </div>
      <button type="button" class="buy-now-btn add-to-cart-btn" data-product-id="${product.id}">Add to Cart</button>
    </div>
  </div>
`;

const renderCatalog = (products) => {
  const categoryContainers = document.querySelectorAll("[data-category]");
  categoryContainers.forEach((container) => {
    const category = container.dataset.category;
    const categoryProducts = products.filter(
      (product) => product.category === category
    );
    container.innerHTML = categoryProducts.map(createProductCard).join("");
  });

  const detailsContainer = document.getElementById("product-details-container");
  if (detailsContainer) {
    detailsContainer.innerHTML = products.map(createProductDetail).join("");
  }
};

const loadProducts = async () => {
  const categoryContainers = document.querySelectorAll("[data-category]");
  if (!categoryContainers.length) return;

  try {
    const response = await fetch("./products.json");
    if (!response.ok) {
      throw new Error(`Failed to fetch products.json (HTTP ${response.status})`);
    }
    productsCatalog = await response.json();
    renderCatalog(productsCatalog);
  } catch (error) {
    console.error("Error loading products:", error);
    categoryContainers.forEach((container) => {
      container.innerHTML =
        '<div class="col-12"><p class="text-danger">Unable to load products. Please open this page using a local server (e.g., Live Server).</p></div>';
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  loadProducts();

  document.addEventListener("click", (event) => {
    const addButton = event.target.closest(".add-to-cart-btn");
    if (!addButton) return;

    const { productId } = addButton.dataset;
    addToCart(productId, addButton);
  });
});
