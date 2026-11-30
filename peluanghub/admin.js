/* PeluangHub — panel admin */
(() => {
  "use strict";

  const dom = {
    authCard: document.getElementById("authCard"),
    dashboard: document.getElementById("dashboard"),
    loginForm: document.getElementById("loginForm"),
    loginError: document.getElementById("loginError"),
    logoutBtn: document.getElementById("logoutBtn"),
    adminUser: document.getElementById("adminUser"),
    showAddForm: document.getElementById("showAddForm"),
    editorForm: document.getElementById("editorForm"),
    editorTitle: document.getElementById("editorTitle"),
    editorError: document.getElementById("editorError"),
    cancelEdit: document.getElementById("cancelEdit"),
    opportunityRows: document.getElementById("opportunityRows"),
    suggestionList: document.getElementById("suggestionList"),
    sourceList: document.getElementById("sourceList"),
    dashTotal: document.getElementById("dashTotal"),
    dashVerified: document.getElementById("dashVerified"),
    dashPending: document.getElementById("dashPending"),
    dashSources: document.getElementById("dashSources"),
    suggestionCount: document.getElementById("suggestionCount"),
    toast: document.getElementById("adminToast"),
  };

  const state = {
    opportunities: [],
    suggestions: [],
    sources: [],
    editingId: null,
    toastTimer: null,
  };

  function escapeHtml(value = "") {
    return String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;",
    })[char]);
  }

  function safeUrl(value) {
    if (!value) return "";
    try {
      const url = new URL(value, window.location.href);
      return ["http:", "https:"].includes(url.protocol) ? url.href : "";
    } catch {
      return "";
    }
  }

  function formatDate(value) {
    if (!value) return "—";
    const date = new Date(`${value}T00:00:00`);
    if (Number.isNaN(date.getTime())) return escapeHtml(value);
    return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric" }).format(date);
  }

  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => { dom.toast.hidden = true; }, 3000);
  }

  async function api(url, options = {}) {
    const response = await fetch(url, { credentials: "same-origin", cache: "no-store", ...options });
    let payload;
    try {
      payload = await response.json();
    } catch {
      payload = { ok: false, error: "Respons server tidak valid." };
    }
    if (!response.ok || payload.ok === false) {
      throw new Error(payload.error || `HTTP ${response.status}`);
    }
    return payload;
  }

  function showLogin() {
    dom.authCard.hidden = false;
    dom.dashboard.hidden = true;
    dom.logoutBtn.hidden = true;
    dom.adminUser.hidden = true;
  }

  function showDashboard(user) {
    dom.authCard.hidden = true;
    dom.dashboard.hidden = false;
    dom.logoutBtn.hidden = false;
    dom.adminUser.hidden = false;
    dom.adminUser.textContent = `Masuk sebagai ${user.username}`;
  }

  function updateStats() {
    const pending = state.suggestions.filter((item) => item.status === "pending").length;
    dom.dashTotal.textContent = state.opportunities.length;
    dom.dashVerified.textContent = state.opportunities.filter((item) => item.verified).length;
    dom.dashPending.textContent = pending;
    dom.dashSources.textContent = state.sources.length;
    dom.suggestionCount.textContent = pending;
  }

  function renderOpportunities() {
    dom.opportunityRows.innerHTML = state.opportunities.map((item) => {
      const deadline = item.deadline ? formatDate(item.deadline) : "Berkala";
      const expired = item.deadline && new Date(`${item.deadline}T00:00:00`) < new Date();
      return `
        <tr>
          <td><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.organizer)}</small></td>
          <td><span class="admin-badge">${escapeHtml(item.category)}</span></td>
          <td>${escapeHtml(item.location)}</td>
          <td>${escapeHtml(deadline)}${expired ? " · lewat" : ""}</td>
          <td>${item.verified ? '<span class="admin-badge verified">✓ Terverifikasi</span>' : '<span class="admin-badge">Belum diverifikasi</span>'}</td>
          <td>
            <div class="row-actions">
              <button class="mini-btn" type="button" data-edit="${escapeHtml(item.id)}">Edit</button>
              <button class="mini-btn danger" type="button" data-delete="${escapeHtml(item.id)}">Hapus</button>
            </div>
          </td>
        </tr>`;
    }).join("") || '<tr><td colspan="6" class="empty-admin">Belum ada peluang.</td></tr>';
  }

  function renderSuggestions() {
    const statusLabel = { pending: "Menunggu", approved: "Disetujui", rejected: "Ditolak" };
    dom.suggestionList.innerHTML = state.suggestions.map((item) => {
      const link = safeUrl(item.source_url);
      return `
        <article class="suggestion-card">
          <h3>${escapeHtml(item.title)}</h3>
          <div class="suggestion-meta">
            <span class="admin-badge">${escapeHtml(item.category)}</span>
            <span>${escapeHtml(item.organizer)}</span>
            <span>· ${escapeHtml(item.location)}</span>
            <span>· ${formatDate(item.created_at.slice(0, 10))}</span>
            <span class="admin-badge">${statusLabel[item.status] || item.status}</span>
          </div>
          <p>${escapeHtml(item.description)}</p>
          ${link ? `<p><a href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer">Tautan sumber ↗</a></p>` : ""}
          ${item.status === "pending" ? `
            <div class="suggestion-actions">
              <button class="mini-btn" type="button" data-suggestion="${escapeHtml(item.id)}" data-action="approve">Setujui & tampilkan</button>
              <button class="mini-btn danger" type="button" data-suggestion="${escapeHtml(item.id)}" data-action="reject">Tolak</button>
            </div>` : ""}
        </article>`;
    }).join("") || '<div class="empty-admin">Belum ada usulan dari pembaca.</div>';
  }

  function renderSources() {
    dom.sourceList.innerHTML = state.sources.map((source) => {
      const url = safeUrl(source.url);
      return `
        <article class="source-item">
          <div>
            <strong>${escapeHtml(source.name)}</strong>
            <small>${escapeHtml(source.description || "Sumber resmi")} · Dicek ${escapeHtml(source.verified_at || "-")}</small>
          </div>
          ${url ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">Buka ↗</a>` : ""}
        </article>`;
    }).join("") || '<div class="empty-admin">Belum ada sumber.</div>';
  }

  function renderAll() {
    updateStats();
    renderOpportunities();
    renderSuggestions();
    renderSources();
  }

  async function loadData() {
    const [opportunities, suggestions, sources] = await Promise.all([
      api("/api/opportunities"),
      api("/api/suggestions"),
      api("/api/sources"),
    ]);
    state.opportunities = opportunities.data || [];
    state.suggestions = suggestions.data || [];
    state.sources = sources.data || [];
    renderAll();
  }

  function clearEditor() {
    state.editingId = null;
    dom.editorForm.reset();
    dom.editorForm.hidden = true;
    dom.editorTitle.textContent = "Tambah peluang";
    dom.editorError.hidden = true;
  }

  function openEditor(item) {
    state.editingId = item.id;
    dom.editorTitle.textContent = "Edit peluang";
    dom.editorError.hidden = true;
    const form = dom.editorForm.elements;
    form.title.value = item.title;
    form.category.value = item.category;
    form.organizer.value = item.organizer;
    form.location.value = item.location;
    form.mode.value = item.mode || "";
    form.deadline.value = item.deadline || "";
    form.source.value = item.source;
    form.sourceUrl.value = item.sourceUrl || "";
    form.tags.value = (item.tags || []).join(", ");
    form.description.value = item.description;
    form.verified.checked = Boolean(item.verified);
    dom.editorForm.hidden = false;
    dom.editorForm.scrollIntoView({ behavior: "smooth", block: "start" });
    form.title.focus({ preventScroll: true });
  }

  function switchTab(name) {
    document.querySelectorAll(".tab").forEach((tab) => {
      const active = tab.dataset.tab === name;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    ["opportunities", "suggestions", "sources"].forEach((tab) => {
      document.getElementById(`panel-${tab}`).hidden = tab !== name;
    });
    if (name !== "opportunities") clearEditor();
  }

  dom.loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    dom.loginError.hidden = true;
    const data = new FormData(dom.loginForm);
    try {
      const result = await api("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: String(data.get("username") || ""),
          password: String(data.get("password") || ""),
        }),
      });
      dom.loginForm.reset();
      showDashboard(result.user);
      await loadData();
      showToast("Berhasil masuk.");
    } catch (error) {
      dom.loginError.textContent = error.message;
      dom.loginError.hidden = false;
    }
  });

  dom.logoutBtn.addEventListener("click", async () => {
    try {
      await api("/api/auth/logout", { method: "POST" });
    } catch { /* tetap keluar dari tampilan */ }
    showLogin();
    showToast("Berhasil keluar.");
  });

  dom.showAddForm.addEventListener("click", () => {
    clearEditor();
    dom.editorForm.hidden = false;
    dom.editorForm.scrollIntoView({ behavior: "smooth", block: "start" });
    dom.editorForm.elements.title.focus({ preventScroll: true });
  });

  dom.cancelEdit.addEventListener("click", clearEditor);

  dom.editorForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    dom.editorError.hidden = true;
    const data = new FormData(dom.editorForm);
    const payload = {
      title: String(data.get("title") || "").trim(),
      category: String(data.get("category") || "Magang"),
      organizer: String(data.get("organizer") || "").trim(),
      location: String(data.get("location") || "").trim(),
      mode: String(data.get("mode") || "").trim(),
      deadline: String(data.get("deadline") || "") || null,
      source: String(data.get("source") || "").trim(),
      sourceUrl: String(data.get("sourceUrl") || "").trim(),
      tags: String(data.get("tags") || ""),
      description: String(data.get("description") || "").trim(),
      verified: data.get("verified") === "on",
    };

    const wasEditing = Boolean(state.editingId);
    try {
      await api(
        wasEditing ? `/api/opportunities/${encodeURIComponent(state.editingId)}` : "/api/opportunities",
        {
          method: wasEditing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      clearEditor();
      await loadData();
      showToast(wasEditing ? "Peluang diperbarui." : "Peluang ditambahkan.");
    } catch (error) {
      dom.editorError.textContent = error.message;
      dom.editorError.hidden = false;
    }
  });

  dom.opportunityRows.addEventListener("click", async (event) => {
    const editButton = event.target.closest("[data-edit]");
    if (editButton) {
      const item = state.opportunities.find((entry) => entry.id === editButton.dataset.edit);
      if (item) openEditor(item);
      return;
    }
    const deleteButton = event.target.closest("[data-delete]");
    if (!deleteButton) return;
    const item = state.opportunities.find((entry) => entry.id === deleteButton.dataset.delete);
    if (!item || !window.confirm(`Hapus peluang "${item.title}"?`)) return;
    try {
      await api(`/api/opportunities/${encodeURIComponent(item.id)}`, { method: "DELETE" });
      if (state.editingId === item.id) clearEditor();
      await loadData();
      showToast("Peluang dihapus.");
    } catch (error) {
      showToast(error.message);
    }
  });

  dom.suggestionList.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-suggestion]");
    if (!button) return;
    try {
      const result = await api(`/api/suggestions/${encodeURIComponent(button.dataset.suggestion)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: button.dataset.action }),
      });
      await loadData();
      showToast(result.message || "Usulan diperbarui.");
    } catch (error) {
      showToast(error.message);
    }
  });

  document.querySelector(".tabs").addEventListener("click", (event) => {
    const tab = event.target.closest("[data-tab]");
    if (tab) switchTab(tab.dataset.tab);
  });

  async function init() {
    try {
      const result = await api("/api/auth/me");
      if (result.authenticated) {
        showDashboard(result.user);
        await loadData();
      } else {
        showLogin();
      }
    } catch {
      showLogin();
    }
  }

  init();
})();
