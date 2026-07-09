const messageEl = document.getElementById("authMessage");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const returnTo = new URLSearchParams(window.location.search).get("returnTo") || "/";

function showMessage(text) {
  messageEl.textContent = text;
}

async function submitAuth(url, payload, successRedirect) {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Authentication failed");
    }

    localStorage.setItem("authToken", result.data.token);
    localStorage.setItem("authUser", JSON.stringify(result.data.user));

    showMessage(result.message + " Redirecting...");
    window.setTimeout(() => {
      window.location.href = successRedirect;
    }, 500);
  } catch (error) {
    showMessage(error.message);
  }
}

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    showMessage("Logging in...");

    const payload = Object.fromEntries(new FormData(loginForm).entries());
    submitAuth("/api/auth/login", payload, returnTo);
  });
}

if (registerForm) {
  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    showMessage("Creating account...");

    const payload = Object.fromEntries(new FormData(registerForm).entries());
    submitAuth("/api/auth/register", payload, returnTo);
  });
}
