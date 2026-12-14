# Assignment 3 — Interactive E-Commerce Store (ZeroLifeStyle)

**Reference Site:** Same reference site as Assignment 2 ([ZeroLifestyle.co](https://zerolifestyle.co/)).

## Overview
This project upgrades the static Assignment 2 storefront into an interactive plain-JavaScript web application covering ES6+, DOM manipulation, array methods (`map`, `filter`, `reduce`), regular-expression form validation, and the Fetch API.

## Files Included
- `index.html` — Main storefront page with category sections (`#smart-watches`, `#earbuds`, `#headphones`, `#speakers`, `#power-banks`) populated dynamically from `products.json`.
- `cart.html` — Dedicated shopping cart and checkout page.
- `products.json` — Product catalog (20 products across 5 categories).
- `script.js` — Fetches `products.json`, renders product cards & detail views, manages the in-memory `cart` array synced with `localStorage`, resolves product image paths, and updates the header cart badge.
- `cart.js` — Renders cart items on `cart.html`, handles quantity changes and item removal (`map` / `filter`), computes running totals (`reduce`), and validates the checkout form using regular expressions.
- `style.css` — Storefront, product detail, cart, and checkout page styling.

## Features Implemented
1. **Dynamic Product Catalog (`fetch`)**: Product cards and detail panels are fetched from `products.json` on page load instead of hardcoded HTML.
2. **Add to Cart & Header Counter**: Clicking **Add to Cart** on any product adds/increments it in the in-memory cart (`localStorage`-synced), displays a toast confirmation, and updates the live header cart counter.
3. **Interactive Cart Page (`cart.html`)**: Lists cart items with thumbnails, quantity `+`/`-` controls, item removal, and live subtotal/total calculations using `map()`, `filter()`, and `reduce()`.
4. **Regex Checkout Validation**: Validates Full Name, Email, Phone Number (`03XXXXXXXXX`, `03XX-XXXXXXX`, or `+923XXXXXXXXX`), and Delivery Address client-side using regular expressions, displaying clear inline error messages and blocking invalid submissions.

## How to Run Locally
Because `fetch("./products.json")` requires HTTP/HTTPS (browsers block `fetch()` over `file://`), open the `assignment-3/` folder with a local server such as:
- **VS Code Live Server**, or
- `python -m http.server 8000` and visit `http://localhost:8000`

