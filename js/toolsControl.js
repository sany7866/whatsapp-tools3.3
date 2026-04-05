// =====================
// TOOL LIMITS
// =====================
const toolLimits = {
  free: {
    algebra: 5,
    arithmetic: 5,
    geometry: 5,
    trigonometry: 5,
    calculus: 5,
    statistics: 5,
    percentage: Infinity // always free
  },
  pro: {
    algebra: Infinity,
    arithmetic: Infinity,
    geometry: Infinity,
    trigonometry: Infinity,
    calculus: Infinity,
    statistics: Infinity,
    percentage: Infinity
  }
};

// =====================
// GET USER
// =====================
function getUser() {
  let user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
}

// =====================
// SAVE USER
// =====================
function saveUser(user) {
  localStorage.setItem("user", JSON.stringify(user));
}

// =====================
// CHECK TOOL ACCESS
// =====================
function canUseTool(toolName) {
  let user = getUser();

  // 🔐 Not logged in
  if (!user) {
    alert("Please login first!");
    window.location.href = "login.html";
    return false;
  }

  // ✅ Ensure usage object exists
  if (!user.usage) user.usage = {};

  // ✅ Initialize tool usage
  if (!user.usage[toolName]) {
    user.usage[toolName] = 0;
  }

  // ✅ Percentage always unlimited
  if (toolName === "percentage") return true;

  let plan = user.plan || "free";
  let limit = toolLimits[plan][toolName];
  let used = user.usage[toolName];

  // ❌ Limit reached
  if (used >= limit) {
    showLimitMessage("Free limit reached! Upgrade to Pro.");
    return false;
  }

  return true;
}

// =====================
// RECORD USAGE
// =====================
function recordUsage(toolName) {
  let user = getUser();
  if (!user) return;

  if (!user.usage) user.usage = {};

  if (!user.usage[toolName]) {
    user.usage[toolName] = 0;
  }

  user.usage[toolName] += 1;

  saveUser(user);
}

// =====================
// SHOW LIMIT MESSAGE
// =====================
function showLimitMessage(msg) {
  let el = document.getElementById("limitMsg");
  if (el) {
    el.innerText = msg;
  } else {
    alert(msg);
  }
}

// =====================
// UPDATE TOOL UI (Dashboard)
// =====================
function updateToolUI() {
  const tools = document.querySelectorAll("[data-tool]");
  let user = getUser();

  tools.forEach(tool => {
    let toolName = tool.dataset.tool;

    // Agar user nahi hai to sab lock
    if (!user) {
      tool.classList.add("locked");
      tool.disabled = true;
      return;
    }

    if (canUseTool(toolName)) {
      tool.classList.remove("locked");
      tool.disabled = false;
    } else {
      tool.classList.add("locked");
      tool.disabled = true;
    }
  });
}

// =====================
// UPGRADE TO PRO
// =====================
function upgradePro() {
  let user = getUser();
  if (!user) return;

  user.plan = "pro";

  saveUser(user);

  updateToolUI();

  alert("🎉 You are now PRO! Unlimited access unlocked.");
}