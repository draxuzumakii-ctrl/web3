/* =====================================================
   RYEDZ.ID — ADMIN PANEL LOGIC
===================================================== */

const ADMIN_SECTIONS = [
  "dashboard", "prompts", "review", "users", "moderation", "analytics", "settings"
];

function showSection(id, navEl) {
  document.querySelectorAll(".admin-section").forEach(s => s.classList.remove("active"));
  document.getElementById(id)?.classList.add("active");
  document.querySelectorAll(".side-link").forEach(l => l.classList.remove("active"));
  navEl?.classList.add("active");
  document.getElementById("pageTitle").textContent = navEl?.dataset.label || id;
  // close mobile sidebar after nav
  document.querySelector(".admin-sidebar")?.classList.remove("mobile-open");
}

function toggleSidebar() {
  document.querySelector(".admin-sidebar")?.classList.toggle("mobile-open");
}

// ---------- MOCK DATA ----------
const PENDING_REVIEWS = [
  { id: "r1", title: "Prompt Naskah Video Pendek", author: "fajarku", ai: "ChatGPT", date: "2026-08-02" },
  { id: "r2", title: "Ilustrasi Karakter Anime", author: "baguspr", ai: "Midjourney", date: "2026-08-01" },
  { id: "r3", title: "Analisis Data CSV Otomatis", author: "sintaw", ai: "Claude", date: "2026-08-01" }
];

const ADMIN_USERS_LIST = [
  { id: "u1", name: "Rey Aditya", username: "reyadit", role: "Owner", status: "Aktif", prompts: 142, joined: "2024-01-10" },
  { id: "u2", name: "Nadia Putri", username: "nadiaputri", role: "Moderator", status: "Aktif", prompts: 88, joined: "2024-03-22" },
  { id: "u3", name: "Fajar Kurniawan", username: "fajarku", role: "Member", status: "Aktif", prompts: 12, joined: "2025-06-15" },
  { id: "u4", name: "Sinta Wulandari", username: "sintaw", role: "Premium", status: "Aktif", prompts: 34, joined: "2024-11-02" },
  { id: "u5", name: "Anonim99", username: "anonim99", role: "Member", status: "Suspended", prompts: 3, joined: "2025-12-01" }
];

const ADMIN_REPORTS = [
  { id: "rp1", type: "Spam", target: "Prompt: 'Klik Link Ini Sekarang'", reporter: "nadiaputri", date: "2026-08-01" },
  { id: "rp2", type: "Plagiarisme", target: "Prompt: 'Generator Copy Iklan v2'", reporter: "sintaw", date: "2026-07-31" }
];

// ---------- RENDER: DASHBOARD STATS ----------
function renderDashboard() {
  const stats = [
    { label: "Total User", value: "6.284", icon: "👥" },
    { label: "Total Prompt", value: "18.421", icon: "📄" },
    { label: "Total View", value: "2.1M", icon: "👁" },
    { label: "Total Copy", value: "984K", icon: "⧉" },
    { label: "Total Like", value: "312K", icon: "❤" },
    { label: "Pengunjung Hari Ini", value: "1.842", icon: "📈" },
    { label: "User Online", value: "213", icon: "🟢" },
    { label: "Pending Review", value: PENDING_REVIEWS.length, icon: "⏳" }
  ];
  const grid = document.getElementById("statGrid");
  if (grid) {
    grid.innerHTML = stats.map(s => `
      <div class="stat-card glass">
        <div class="stat-icon">${s.icon}</div>
        <div class="stat-value mono">${s.value}</div>
        <div class="stat-label">${s.label}</div>
      </div>
    `).join("");
  }
}

// ---------- RENDER: REVIEW QUEUE ----------
function renderReviewQueue() {
  const wrap = document.getElementById("reviewQueue");
  if (!wrap) return;
  if (PENDING_REVIEWS.length === 0) {
    wrap.innerHTML = `<div class="empty-state">Tidak ada prompt menunggu review. 🎉</div>`;
    return;
  }
  wrap.innerHTML = PENDING_REVIEWS.map(r => `
    <div class="review-row glass" id="review-${r.id}">
      <div class="review-info">
        <div class="review-title">${r.title}</div>
        <div class="review-meta mono">oleh @${r.author} &middot; ${r.ai} &middot; ${r.date}</div>
      </div>
      <div class="review-actions">
        <button class="btn btn-sm btn-primary" onclick="approvePrompt('${r.id}')">✓ Approve</button>
        <button class="btn btn-sm btn-danger" onclick="rejectPrompt('${r.id}')">✕ Reject</button>
      </div>
    </div>
  `).join("");
}

function approvePrompt(id) {
  document.getElementById(`review-${id}`)?.remove();
  adminToast("Prompt disetujui dan dipublikasikan.", "success");
  updatePendingCount();
}
function rejectPrompt(id) {
  document.getElementById(`review-${id}`)?.remove();
  adminToast("Prompt ditolak.", "error");
  updatePendingCount();
}
function updatePendingCount() {
  const remaining = document.querySelectorAll(".review-row").length;
  const badge = document.getElementById("pendingBadge");
  if (badge) badge.textContent = remaining;
}

// ---------- RENDER: USERS TABLE ----------
function renderUsersTable() {
  const body = document.getElementById("usersTableBody");
  if (!body) return;
  body.innerHTML = ADMIN_USERS_LIST.map(u => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="pc-avatar" style="width:30px;height:30px;background:linear-gradient(135deg,#6D5EF5,#00D9C0)"></div>
          <div>
            <div style="font-weight:600;font-size:0.85rem;">${u.name}</div>
            <div class="text-dim mono" style="font-size:0.72rem;">@${u.username}</div>
          </div>
        </div>
      </td>
      <td><span class="role-pill role-${u.role.toLowerCase()}">${u.role}</span></td>
      <td><span class="status-pill ${u.status === 'Aktif' ? 'status-active' : 'status-suspended'}">${u.status}</span></td>
      <td class="mono">${u.prompts}</td>
      <td class="mono text-dim">${u.joined}</td>
      <td>
        <div style="display:flex;gap:6px;">
          <button class="btn btn-sm btn-outline" onclick="adminToast('Membuka profil ${u.username}...', 'info')">Lihat</button>
          ${u.status === 'Aktif'
            ? `<button class="btn btn-sm btn-danger" onclick="suspendUser('${u.id}', this)">Suspend</button>`
            : `<button class="btn btn-sm btn-primary" onclick="unbanUser('${u.id}', this)">Unban</button>`}
        </div>
      </td>
    </tr>
  `).join("");
}

function suspendUser(id, btn) {
  const row = btn.closest("tr");
  row.querySelector(".status-pill").textContent = "Suspended";
  row.querySelector(".status-pill").className = "status-pill status-suspended";
  btn.outerHTML = `<button class="btn btn-sm btn-primary" onclick="unbanUser('${id}', this)">Unban</button>`;
  adminToast("User disuspend sementara.", "error");
}
function unbanUser(id, btn) {
  const row = btn.closest("tr");
  row.querySelector(".status-pill").textContent = "Aktif";
  row.querySelector(".status-pill").className = "status-pill status-active";
  btn.outerHTML = `<button class="btn btn-sm btn-danger" onclick="suspendUser('${id}', this)">Suspend</button>`;
  adminToast("User diaktifkan kembali.", "success");
}

// ---------- RENDER: REPORTS ----------
function renderReports() {
  const wrap = document.getElementById("reportsList");
  if (!wrap) return;
  wrap.innerHTML = ADMIN_REPORTS.map(r => `
    <div class="review-row glass">
      <div class="review-info">
        <div class="review-title">${r.target}</div>
        <div class="review-meta mono">Jenis: <span style="color:var(--danger)">${r.type}</span> &middot; dilaporkan oleh @${r.reporter} &middot; ${r.date}</div>
      </div>
      <div class="review-actions">
        <button class="btn btn-sm btn-outline" onclick="adminToast('Laporan ditinjau.', 'info')">Tinjau</button>
        <button class="btn btn-sm btn-danger" onclick="this.closest('.review-row').remove(); adminToast('Konten dihapus.', 'success')">Hapus Konten</button>
      </div>
    </div>
  `).join("");
}

// ---------- TOAST ----------
function adminToast(message, type = "info") {
  const wrap = document.getElementById("adminToastWrap");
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

// ---------- SIMPLE CHART (canvas, no deps) ----------
function drawLineChart(canvasId, data, color) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);
  const w = rect.width, h = rect.height, pad = 10;
  const max = Math.max(...data), min = Math.min(...data);
  ctx.clearRect(0, 0, w, h);

  // grid lines
  ctx.strokeStyle = "rgba(139,147,167,0.1)";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 3; i++) {
    const y = pad + (h - pad * 2) * (i / 3);
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }

  // line
  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  data.forEach((val, i) => {
    const x = pad + (w - pad * 2) * (i / (data.length - 1));
    const y = h - pad - ((val - min) / (max - min || 1)) * (h - pad * 2);
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.stroke();

  // fill gradient
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, color + "33");
  grad.addColorStop(1, color + "00");
  ctx.lineTo(w - pad, h);
  ctx.lineTo(pad, h);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();
}

// ---------- INIT ----------
document.addEventListener("DOMContentLoaded", () => {
  renderDashboard();
  renderReviewQueue();
  renderUsersTable();
  renderReports();

  drawLineChart("chartVisitors", [420, 680, 540, 900, 1120, 980, 1842], "#6D5EF5");
  drawLineChart("chartUploads", [12, 18, 9, 24, 31, 20, 28], "#00D9C0");
});
