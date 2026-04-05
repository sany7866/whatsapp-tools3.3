// =====================
// SAFE GET USER
// =====================
function getUser() {
  try {
    let user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  } catch (e) {
    console.error("User parse error:", e);
    localStorage.removeItem("user");
    return null;
  }
}

// =====================
// SAVE USER
// =====================
function setUser(user) {
  localStorage.setItem("user", JSON.stringify(user));
}

// =====================
// CHECK LOGIN
// =====================
function checkLogin() {
  let user = getUser();

  if (!user) {
    window.location.href = "index.html";
    return;
  }

  let welcome = document.getElementById("welcomeMsg");
  if (welcome) {
    welcome.innerText = `Welcome, ${user.name} 👋`;
  }
}

// =====================
// LOGOUT
// =====================
function logout() {
  localStorage.removeItem("user");
  window.location.href = "index.html";
}

// =====================
// USAGE SYSTEM
// =====================
function canUseTool(toolName) {
  let user = getUser();

  if (!user) return false;

  // Pro user → unlimited
  if (user.plan === "pro") return true;

  // Free user logic
  if (!user.usage) user.usage = {};

  if (!user.usage[toolName]) {
    user.usage[toolName] = 0;
  }

  if (toolName === "percentage") {
    return true; // always free
  }

  if (user.usage[toolName] >= 5) {
    alert("Free limit reached! Upgrade to Pro 🚀");
    return false;
  }

  user.usage[toolName]++;
  setUser(user);

  return true;
}

// =====================
// NAVBAR UPDATE
// =====================
function updateNavbar() {
  let nav = document.getElementById("nav-links");
  let user = getUser();

  if (!nav) return;

  if (user) {
    nav.innerHTML = `
      <a href="index.html">Home</a>
      <a href="math.html">Math</a>
      <a href="algebra.html">Algebra</a>
      <a href="geometry.html">Geometry</a>
      <a href="trigonometry.html">Trigonometry</a>
      <a href="advanced.html">Advanced</a>
      <a href="#" onclick="logout()">Logout</a>
    `;
  } else {
    nav.innerHTML = `
      <a href="index.html">Home</a>
      <a href="login.html">Login</a>
      <a href="signup.html">Signup</a>
    `;
  }
}

// =====================
// INIT (SAFE LOAD)
// =====================
document.addEventListener("DOMContentLoaded", () => {
  updateNavbar();
});