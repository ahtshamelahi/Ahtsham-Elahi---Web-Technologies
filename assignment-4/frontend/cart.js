const VALIDATION_RULES = {
  name: {
    inputId: "customer-name",
    errorId: "error-name",
    regex: /^[A-Za-z][A-Za-z\s.'-]{1,49}$/,
    message: "Please enter a valid full name (at least 2 letters, no numbers).",
  },
  email: {
    inputId: "customer-email",
    errorId: "error-email",
    regex: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    message: "Please enter a valid email address (e.g., name@example.com).",
  },
  phone: {
    inputId: "customer-phone",
    errorId: "error-phone",
    regex: /^(?:\+92[- ]?3\d{2}[- ]?\d{7}|03\d{2}[- ]?\d{7}|\+\d{1,3}[- ]?\d{7,12})$/,
    message:
      "Please enter a valid phone number (e.g., 03001234567, 0300-1234567, or +923001234567).",
  },
  address: {
    inputId: "customer-address",
    errorId: "error-address",
    regex: /^[A-Za-z0-9\s,#./-]{10,200}$/,
    message: "Please enter a complete delivery address (at least 10 characters).",
  },
};

const createCartItemMarkup = (item) => `
  <div class="cart-item" data-product-id="${item.id}">
    <div class="cart-item-left">
      <img
        src="${resolveImagePath(item.image)}"
        alt="${item.name}"
        class="cart-item-img"
      >
      <div class="cart-item-details">
        <span class="cart-item-badge">${item.badge || "ZERO LIFESTYLE"}</span>
        <h3 class="cart-item-name">${item.name}</h3>
        <p class="cart-item-unit-price">Unit Price: ${formatPrice(item.price)}</p>
      </div>
    </div>

    <div class="cart-item-controls">
      <div class="qty-selector" aria-label="Quantity controls for ${item.name}">
        <button
          type="button"
          class="qty-btn"
          data-action="decrease"
          data-product-id="${item.id}"
          aria-label="Decrease quantity of ${item.name}"
        >&minus;</button>
        <span class="qty-value">${item.quantity}</span>
        <button
          type="button"
          class="qty-btn"
          data-action="increase"
          data-product-id="${item.id}"
          aria-label="Increase quantity of ${item.name}"
        >+</button>
      </div>

      <span class="cart-item-subtotal">${formatPrice(item.price * item.quantity)}</span>

      <button
        type="button"
        class="remove-item-btn"
        data-action="remove"
        data-product-id="${item.id}"
      >Remove</button>
    </div>
  </div>
`;

const renderCartSummary = () => {
  const totalItemsEl = document.getElementById("cart-total-items");
  const subtotalEl = document.getElementById("cart-subtotal");
  const totalEl = document.getElementById("cart-total");
  const submitBtn = document.getElementById("checkout-submit-btn");

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (totalItemsEl) totalItemsEl.textContent = totalItems;
  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (totalEl) totalEl.textContent = formatPrice(subtotal);
  if (submitBtn) submitBtn.disabled = cart.length === 0;
};

const renderCartPage = () => {
  const container = document.getElementById("cart-items-container");
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart-state">
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added any products yet.</p>
        <a href="index.html" class="continue-shopping-btn">Browse Products</a>
      </div>
    `;
  } else {
    container.innerHTML = cart.map(createCartItemMarkup).join("");
  }

  renderCartSummary();
  updateCartCount();
};

const updateItemQuantity = (productId, delta) => {
  cart = cart
    .map((item) =>
      item.id === productId
        ? { ...item, quantity: item.quantity + delta }
        : item
    )
    .filter((item) => item.quantity > 0);

  saveCartToStorage();
  renderCartPage();
};

const removeCartItem = (productId) => {
  cart = cart.filter((item) => item.id !== productId);
  saveCartToStorage();
  renderCartPage();
};

const validateField = (fieldKey) => {
  const rule = VALIDATION_RULES[fieldKey];
  if (!rule) return true;

  const input = document.getElementById(rule.inputId);
  const errorEl = document.getElementById(rule.errorId);
  if (!input || !errorEl) return true;

  const value = input.value.trim();
  const isValid = rule.regex.test(value);

  if (isValid) {
    input.classList.remove("is-invalid");
    errorEl.textContent = "";
  } else {
    input.classList.add("is-invalid");
    errorEl.textContent = rule.message;
  }

  return isValid;
};

const showOrderConfirmation = (customerName, totalItems, totalAmount) => {
  const confirmationEl = document.getElementById("order-confirmation");
  if (!confirmationEl) return;

  confirmationEl.textContent = "";

  const heading = document.createElement("strong");
  heading.textContent = `Thank you, ${customerName}! Your order has been placed.`;

  const details = document.createElement("p");
  details.className = "mb-0 mt-1";
  details.textContent = `Items ordered: ${totalItems} | Total: ${formatPrice(totalAmount)}`;

  confirmationEl.appendChild(heading);
  confirmationEl.appendChild(details);
  confirmationEl.classList.remove("d-none");
};

const setupCartInteractions = () => {
  const container = document.getElementById("cart-items-container");
  if (!container) return;

  container.addEventListener("click", (event) => {
    const actionBtn = event.target.closest("[data-action]");
    if (!actionBtn) return;

    const { action, productId } = actionBtn.dataset;
    if (action === "increase") {
      updateItemQuantity(productId, 1);
    } else if (action === "decrease") {
      updateItemQuantity(productId, -1);
    } else if (action === "remove") {
      removeCartItem(productId);
    }
  });
};

const setupCheckoutForm = () => {
  const form = document.getElementById("checkout-form");
  if (!form) return;

  Object.entries(VALIDATION_RULES).forEach(([fieldKey, rule]) => {
    const input = document.getElementById(rule.inputId);
    if (!input) return;

    input.addEventListener("blur", () => validateField(fieldKey));
    input.addEventListener("input", () => {
      if (input.classList.contains("is-invalid")) {
        validateField(fieldKey);
      }
    });
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const confirmationEl = document.getElementById("order-confirmation");
    if (confirmationEl) {
      confirmationEl.classList.add("d-none");
    }

    if (cart.length === 0) {
      return;
    }

    const fieldResults = Object.keys(VALIDATION_RULES).map((fieldKey) => ({
      fieldKey,
      valid: validateField(fieldKey),
    }));

    const firstInvalid = fieldResults.find((result) => !result.valid);
    if (firstInvalid) {
      const invalidInput = document.getElementById(
        VALIDATION_RULES[firstInvalid.fieldKey].inputId
      );
      if (invalidInput) invalidInput.focus();
      return;
    }

    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      window.location.href = "login.html?next=cart.html";
      return;
    }

    const delivery = Object.fromEntries(
      Object.entries(VALIDATION_RULES).map(([key, rule]) => [
        key,
        document.getElementById(rule.inputId).value.trim(),
      ])
    );
    const items = cart.map((item) => ({ productId: item.id, quantity: item.quantity }));
    const submitBtn = document.getElementById("checkout-submit-btn");
    submitBtn.disabled = true;

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ items, delivery }),
      });
      const data = await response.json();

      if (response.status === 401) {
        localStorage.removeItem(TOKEN_KEY);
        window.location.href = "login.html?next=cart.html";
        return;
      }
      if (!response.ok) throw new Error(data.message);

      const totalItems = data.items.reduce((sum, item) => sum + item.quantity, 0);
      cart = [];
      saveCartToStorage();
      renderCartPage();
      form.reset();
      showOrderConfirmation(delivery.name, totalItems, data.total);
    } catch (error) {
      submitBtn.disabled = false;
      alert(`Order failed: ${error.message}`);
    }
  });
};

document.addEventListener("DOMContentLoaded", () => {
  renderCartPage();
  setupCartInteractions();
  setupCheckoutForm();
});

