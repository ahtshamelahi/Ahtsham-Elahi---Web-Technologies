const TOKEN_KEY = "zeroLifestyleToken";

// Header link: shows "Logout" when a user is logged in
const authLink = document.getElementById("auth-link");
if (authLink && localStorage.getItem(TOKEN_KEY)) {
  authLink.textContent = "Logout";
  authLink.addEventListener("click", (event) => {
    event.preventDefault();
    localStorage.removeItem(TOKEN_KEY);
    window.location.reload();
  });
}

// Login and register forms
const authForm = document.getElementById("auth-form");
if (authForm) {
  authForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const errorEl = document.getElementById("auth-error");
    errorEl.textContent = "";

    try {
      const response = await fetch(`/api/auth/${authForm.dataset.mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(authForm))),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      localStorage.setItem(TOKEN_KEY, data.token);
      const next = new URLSearchParams(window.location.search).get("next");
      window.location.href = next === "cart.html" ? "cart.html" : "index.html";
    } catch (error) {
      errorEl.textContent = error.message;
    }
  });
}
