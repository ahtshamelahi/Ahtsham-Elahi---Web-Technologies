const formatPrice = (amount) => `Rs.${amount.toLocaleString("en-US")}`;

const createProductCard = (product) => {
  const colorDots = product.colors
    .map(
      (color) =>
        `<span class="color-dot" style="background-color: ${color};"></span>`
    )
    .join("");

  return `
    <div class="col-12 col-md-6 col-lg-3">
      <a href="#${product.id}" class="product-card" data-product-id="${product.id}">
        <div class="card-badge">${product.badge}</div>
        <div class="product-img-wrapper">
          <img src="${product.image}" alt="${product.alt}">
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
          <div class="price-action-row">
            <div class="price-container">
              <span class="old-price">${formatPrice(product.oldPrice)}</span>
              <span class="current-price">${formatPrice(product.price)}</span>
            </div>
            <span class="buy-now-btn">Buy Now</span>
          </div>
        </div>
      </a>
    </div>
  `;
};

const createProductDetail = (product) => `
  <div class="pd" id="${product.id}">
    <a href="#home" class="pd-back">&#8592; Back</a>
    <img src="${product.image}" alt="${product.name}">
    <div class="pd-info">
      <span class="pd-badge">${product.badge}</span>
      <h1>${product.name}</h1>
      <p>${product.tagline}</p>
      <div class="pd-price">
        <span class="old-price">${formatPrice(product.oldPrice)}</span>
        <span class="current-price">${formatPrice(product.price)}</span>
        <span class="discount-badge">${product.discount}</span>
      </div>
      <a href="#" class="buy-now-btn" data-product-id="${product.id}">Buy Now</a>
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
    const products = await response.json();
    renderCatalog(products);
  } catch (error) {
    console.error("Error loading products:", error);
    categoryContainers.forEach((container) => {
      container.innerHTML =
        '<div class="col-12"><p class="text-danger">Unable to load products. Please open this page using a local server (e.g., Live Server).</p></div>';
    });
  }
};

document.addEventListener("DOMContentLoaded", loadProducts);

