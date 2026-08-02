/* =====================================================
   RYEDZ.ID — APP LOGIC (beranda.html)
===================================================== */

// ---------- STATE ----------
let currentUser = JSON.parse(localStorage.getItem("ryedz_user") || "null");
let activeFilter = "terbaru";
let activeCategory = null;
let searchQuery = "";
let likedPrompts = JSON.parse(localStorage.getItem("ryedz_likes") || "[]");

// ---------- TOAST ----------
function showToast(message, type = "info") {
  const wrap = document.getElementById("toastWrap");
  if (!wrap) return;
  const toast = document.createElement("div");
  toast.className = `toast glass ${type}`;
  const icons = { success: "✓", error: "✕", info: "ℹ" };
  toast.innerHTML = `<span>${icons[type] || ""}</span><span>${message}</span>`;
  wrap.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(30px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// ---------- AUTH (mock / Firebase-ready) ----------
function openModal(id) {
  document.getElementById(id)?.classList.add("open");
}
function closeModal(id) {
  document.getElementById(id)?.classList.remove("open");
}

function mockLogin(email) {
  const user = {
    name: email.split("@")[0],
    email,
    verified: false,
    badges: [],
    level: 1,
    avatarColor: "#6D5EF5"
  };
  currentUser = user;
  localStorage.setItem("ryedz_user", JSON.stringify(user));
  updateAuthUI();
  closeModal("loginModal");
  showToast(`Selamat datang kembali, ${user.name}!`, "success");
}

function mockLogout() {
  currentUser = null;
  localStorage.removeItem("ryedz_user");
  updateAuthUI();
  showToast("Berhasil logout.", "info");
}

function updateAuthUI() {
  const guestActions = document.getElementById("guestActions");
  const userActions = document.getElementById("userActions");
  if (!guestActions || !userActions) return;
  if (currentUser) {
    guestActions.style.display = "none";
    userActions.style.display = "flex";
    const nameEl = document.getElementById("userNameDisplay");
    if (nameEl) nameEl.textContent = currentUser.name;
  } else {
    guestActions.style.display = "flex";
    userActions.style.display = "none";
  }
}

// ---------- RENDER: CATEGORIES ----------
function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  if (!grid) return;
  grid.innerHTML = DEMO_CATEGORIES.map(cat => `
    <div class="cat-card glass" onclick="filterByCategory('${cat.id}')">
      <div class="cat-icon mono">${cat.name.slice(0, 2).toUpperCase()}</div>
      <div class="cat-name">${cat.name}</div>
      <div class="cat-count">${cat.count} prompt</div>
    </div>
  `).join("");
}

// ---------- RENDER: PROMPT CARDS ----------
function timeAgo(dateStr) {
  const diff = Math.floor((new Date("2026-08-02") - new Date(dateStr)) / (1000 * 60 * 60 * 24));
  if (diff <= 0) return "hari ini";
  if (diff === 1) return "1 hari lalu";
  return `${diff} hari lalu`;
}

function formatNum(n) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(".0", "") + "K";
  return n;
}

function getFilteredPrompts() {
  let list = [...DEMO_PROMPTS];
  if (activeCategory) list = list.filter(p => p.category === activeCategory);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter(p => p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.ai.toLowerCase().includes(q));
  }
  switch (activeFilter) {
    case "populer": list.sort((a, b) => b.views - a.views); break;
    case "trending": list.sort((a, b) => b.likes - a.likes); break;
    case "disalin": list.sort((a, b) => b.copies - a.copies); break;
    case "like": list.sort((a, b) => b.likes - a.likes); break;
    default: list.sort((a, b) => new Date(b.date) - new Date(a.date));
  }
  return list;
}

function renderPrompts() {
  const grid = document.getElementById("promptGrid");
  if (!grid) return;
  const list = getFilteredPrompts();

  if (list.length === 0) {
    grid.innerHTML = `<div class="text-center text-dim" style="grid-column:1/-1;padding:60px 0;">
      Tidak ada prompt yang cocok. Coba kata kunci atau filter lain.
    </div>`;
    return;
  }

  grid.innerHTML = list.map(p => {
    const isLiked = likedPrompts.includes(p.id);
    return `
    <div class="prompt-card glass" data-id="${p.id}">
      <div class="pc-titlebar">
        <div class="pc-dots"><span></span><span></span><span></span></div>
        <div class="pc-ai-tag mono">${p.ai}</div>
      </div>
      <div class="pc-thumb" onclick="openDetail('${p.id}')" style="cursor:pointer;">
        <span>&lt;/prompt&gt;</span>
      </div>
      <div class="pc-body">
        <div class="pc-title" onclick="openDetail('${p.id}')" style="cursor:pointer;">
          ${p.title}
          ${p.author.verified ? '<span class="badge-verified" title="Verified">✔</span>' : ''}
        </div>
        <div class="pc-desc">${p.desc}</div>
        <div class="pc-author">
          <div class="pc-avatar" style="background:${p.author.avatarColor}"></div>
          <span>${p.author.name}</span>
        </div>
        <div class="pc-meta">
          <span>👁 ${formatNum(p.views)}</span>
          <span>❤ ${formatNum(p.likes)}</span>
          <span>⧉ ${formatNum(p.copies)}</span>
          <span>💬 ${p.comments}</span>
          <span>★ ${p.rating}</span>
          <span>${timeAgo(p.date)}</span>
        </div>
        <div class="pc-actions">
          <button class="act-btn copy-main" onclick="copyPrompt('${p.id}', this)">⧉ Copy</button>
          <button class="act-btn ${isLiked ? 'liked' : ''}" onclick="toggleLike('${p.id}', this)">❤</button>
          <button class="act-btn" onclick="toggleFavorite('${p.id}', this)">🔖</button>
          <button class="act-btn" onclick="sharePrompt('${p.id}')">↗</button>
          <button class="act-btn" onclick="reportPrompt('${p.id}')">⚑</button>
        </div>
      </div>
    </div>`;
  }).join("");
}

function filterByCategory(catId) {
  activeCategory = activeCategory === catId ? null : catId;
  renderPrompts();
  document.getElementById("promptGrid")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function setFilter(filter, el) {
  activeFilter = filter;
  document.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
  el.classList.add("active");
  renderPrompts();
}

function handleSearch(value) {
  searchQuery = value;
  renderPrompts();
}

// ---------- ACTIONS ----------
function copyPrompt(id, btn) {
  const p = DEMO_PROMPTS.find(x => x.id === id);
  if (!p) return;
  navigator.clipboard?.writeText(p.content).catch(() => {});
  const original = btn.textContent;
  btn.textContent = "✓ Tersalin";
  btn.classList.add("copied", "copy-flash");
  setTimeout(() => {
    btn.textContent = original;
    btn.classList.remove("copied", "copy-flash");
  }, 1500);
  showToast("Prompt disalin ke clipboard.", "success");
}

function toggleLike(id, btn) {
  if (!currentUser) { openModal("loginModal"); return; }
  const idx = likedPrompts.indexOf(id);
  if (idx > -1) {
    likedPrompts.splice(idx, 1);
    btn.classList.remove("liked");
  } else {
    likedPrompts.push(id);
    btn.classList.add("liked");
  }
  localStorage.setItem("ryedz_likes", JSON.stringify(likedPrompts));
}

function toggleFavorite(id, btn) {
  if (!currentUser) { openModal("loginModal"); return; }
  btn.style.color = btn.style.color === "rgb(0, 217, 192)" ? "" : "#00D9C0";
  showToast("Ditambahkan ke favorit.", "success");
}

function sharePrompt(id) {
  const url = `${location.origin}${location.pathname}?prompt=${id}`;
  navigator.clipboard?.writeText(url).catch(() => {});
  showToast("Tautan prompt disalin.", "info");
}

function reportPrompt(id) {
  showToast("Laporan terkirim. Tim moderasi akan meninjau.", "info");
}

function openDetail(id) {
  window.location.href = `detail-prompt.html?id=${id}`;
}

// ---------- UPLOAD ----------
function handleUploadClick() {
  if (!currentUser) {
    openModal("loginModal");
    showToast("Silakan login terlebih dahulu untuk mengunggah prompt.", "error");
    return;
  }
  openModal("uploadModal");
}

function submitUpload(e) {
  e.preventDefault();
  closeModal("uploadModal");
  showToast("Prompt berhasil dikirim. Status: Menunggu Review Admin.", "success");
  e.target.reset();
}

// ---------- TICKER ----------
function typeTickerLoop() {
  const el = document.getElementById("tickerText");
  if (!el) return;
  let i = 0;
  function next() {
    const line = DEMO_TICKER[i % DEMO_TICKER.length];
    let charIdx = 0;
    el.textContent = "";
    const typeInt = setInterval(() => {
      el.textContent += line[charIdx];
      charIdx++;
      if (charIdx >= line.length) {
        clearInterval(typeInt);
        setTimeout(() => { i++; next(); }, 2200);
      }
    }, 28);
  }
  next();
}

// ---------- INIT ----------
document.addEventListener("DOMContentLoaded", () => {
  renderCategories();
  renderPrompts();
  updateAuthUI();
  typeTickerLoop();

  document.getElementById("loginForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value;
    mockLogin(email);
  });

  document.getElementById("registerForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("registerEmail").value;
    mockLogin(email);
    closeModal("registerModal");
    showToast("Akun berhasil dibuat!", "success");
  });

  document.getElementById("uploadForm")?.addEventListener("submit", submitUpload);

  document.getElementById("navToggle")?.addEventListener("click", () => {
    document.querySelector(".nav-links")?.classList.toggle("mobile-open");
  });
});
