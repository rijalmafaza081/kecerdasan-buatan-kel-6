/* PeluangHub — frontend full-stack (API with offline fallback) */
(() => {
  "use strict";

  const SAVED_KEY = "peluagsemarang:saved";
  const USER_KEY = "peluagsemarang:user";
  const THEME_KEY = "peluagsemarang:theme";

  const fallbackSources = [
    { name: "MagangHub Kemnaker", url: "https://maganghub.kemnaker.go.id/", description: "Portal resmi Program Pemagangan Nasional.", verified_at: "2026-11-30" },
    { name: "Disnaker Kota Semarang", url: "https://disnaker.semarangkota.go.id/", description: "JOFEGA Semar, AYOkerjo, dan SIAPkerja.", verified_at: "2026-11-30" },
    { name: "Portal Karir Undip", url: "https://undip.ac.id/karir/", description: "Lowongan dan magang mahasiswa/alumni Undip.", verified_at: "2026-11-30" },
    { name: "Universitas Negeri Semarang", url: "https://unnes.ac.id/", description: "Pengumuman, beasiswa, dan call for papers.", verified_at: "2026-11-30" },
    { name: "Kemdiktisaintek RI", url: "https://kemdiktisaintek.go.id/", description: "Program prioritas termasuk Beasiswa Garuda.", verified_at: "2026-11-30" },
    { name: "Beasiswa Kemdiktisaintek", url: "https://beasiswa.kemdiktisaintek.go.id/", description: "Portal beasiswa dan pendaftaran program.", verified_at: "2026-11-30" },
    { name: "KNB Kemdiktisaintek", url: "https://knb.kemdiktisaintek.go.id/", description: "Portal resmi Kemitraan Negara Berkembang.", verified_at: "2026-11-30" },
    { name: "Bank Indonesia", url: "https://www.bi.go.id/", description: "Cek menu Pendidikan → Beasiswa.", verified_at: "2026-11-30" },
  ];

  const fallbackOpportunities = [
    {
      id: "maganghub-3b-2026", title: "MagangHub Batch 3B 2026 — Pendaftaran Peserta", category: "Magang",
      organizer: "Kementerian Ketenagakerjaan RI", location: "Nasional", mode: "Hybrid", deadline: "2026-12-01", posted: "2026-11-30",
      description: "Pendaftaran peserta 23 Nov–1 Des 2026, rekrutmen 2–10 Des, seleksi 11 Des, 1st day 14 Des 2026. Uang saku setara UMK, BPJS, dan sertifikasi BNSP gratis.",
      tags: ["Batch 3B", "UMK", "BNSP"], source: "MagangHub Kemnaker", sourceUrl: "https://maganghub.kemnaker.go.id/", verified: true,
    },
    {
      id: "disnaker-semarang-loker", title: "Lowongan Kerja & Informasi Magang Disnaker Semarang", category: "Magang",
      organizer: "Dinas Tenaga Kerja Kota Semarang", location: "Semarang", mode: "Onsite", deadline: null, posted: "2026-11-30",
      description: "Kanal resmi Disnaker Kota Semarang memuat JOFEGA Semar, AYOkerjo, dan SIAPkerja untuk lowongan serta magang lokal.",
      tags: ["JOFEGA", "AYOkerjo", "Berkala"], source: "Disnaker Kota Semarang", sourceUrl: "https://disnaker.semarangkota.go.id/", verified: true,
    },
    {
      id: "undip-karir", title: "Portal Karir Universitas Diponegoro", category: "Magang",
      organizer: "Universitas Diponegoro", location: "Semarang", mode: "Hybrid", deadline: null, posted: "2026-11-30",
      description: "Halaman Karir Undip mengarahkan mahasiswa dan alumni ke portal karir kampus untuk lowongan dan magang.",
      tags: ["Kampus", "Semarang"], source: "Universitas Diponegoro", sourceUrl: "https://undip.ac.id/karir/", verified: true,
    },
    {
      id: "knb-2026-unnes", title: "KNB Scholarship 2026 di UNNES", category: "Beasiswa",
      organizer: "UNNES · KNB Kemdiktisaintek", location: "Semarang", mode: "Onsite", deadline: "2026-03-31", posted: "2026-01-28",
      description: "Beasiswa penuh untuk mahasiswa internasional di UNNES. Pendaftaran 2 Feb–31 Mar 2026. Status: arsip.",
      tags: ["KNB", "Full funded", "Arsip"], source: "UNNES", sourceUrl: "https://unnes.ac.id/knb-2026-unnes/", verified: true,
    },
    {
      id: "knb-portal", title: "Portal Pendaftaran KNB Scholarship", category: "Beasiswa",
      organizer: "Kemdiktisaintek RI", location: "Nasional", mode: "Online", deadline: null, posted: "2026-11-30",
      description: "Portal resmi KNB. Pantau menu Application dan Announcement untuk gelombang berikutnya.",
      tags: ["KNB", "Berkala"], source: "KNB Kemdiktisaintek", sourceUrl: "https://knb.kemdiktisaintek.go.id/", verified: true,
    },
    {
      id: "doktor-penyelesaian-studi-2026", title: "Beasiswa Program Doktor Penyelesaian Studi 2026", category: "Beasiswa",
      organizer: "Kemdiktisaintek · PPAPT", location: "Nasional", mode: "Online", deadline: "2026-11-11", posted: "2026-11-04",
      description: "Bantuan lumsum untuk dosen aktif PTN/PTS yang menyelesaikan S3. Pendaftaran 4–11 Nov 2026. Status: arsip.",
      tags: ["Dosen", "S3", "Arsip"], source: "Beasiswa Kemdiktisaintek", sourceUrl: "https://beasiswa.kemdiktisaintek.go.id/", verified: true,
    },
    {
      id: "beasiswa-garuda", title: "Beasiswa Garuda", category: "Beasiswa",
      organizer: "Kemdiktisaintek RI", location: "Nasional", mode: "Online", deadline: null, posted: "2026-11-30",
      description: "Program prioritas Kemdiktisaintek. Informasi melalui portal resmi kementerian, menu Program Prioritas.",
      tags: ["Program prioritas", "Berkala"], source: "Kemdiktisaintek RI", sourceUrl: "https://kemdiktisaintek.go.id/", verified: true,
    },
    {
      id: "icconsist-2025-arsip", title: "Call for Papers ICCONSIST 2025 — Arsip", category: "Lomba",
      organizer: "Fakultas Hukum UNNES", location: "Semarang", mode: "Hybrid", deadline: "2025-06-14", posted: "2025-05-20",
      description: "International Conference on Law, Conservation, and Sustainable Development. Batas abstract 14 Jun 2025. Status: arsip.",
      tags: ["Call for papers", "Hukum", "Arsip"], source: "UNNES", sourceUrl: "https://unnes.ac.id/call-for-papers-the-3rd-icconsist-2025-en/", verified: true,
    },
    {
      id: "unnes-pengumuman", title: "Pengumuman & Call for Papers UNNES", category: "Lomba",
      organizer: "Universitas Negeri Semarang", location: "Semarang", mode: "Online", deadline: null, posted: "2026-11-30",
      description: "Kanal pengumuman resmi UNNES untuk call for papers, kompetisi, dan program mahasiswa.",
      tags: ["Call for papers", "Kampus"], source: "UNNES", sourceUrl: "https://unnes.ac.id/", verified: true,
    },
    {
      id: "undip-pengumuman", title: "Pengumuman & Event Universitas Diponegoro", category: "Lomba",
      organizer: "Universitas Diponegoro", location: "Semarang", mode: "Hybrid", deadline: null, posted: "2026-11-30",
      description: "Berita dan pengumuman Undip memuat event, summer course, dan aktivitas kompetisi tingkat kampus.",
      tags: ["Event kampus", "Semarang"], source: "Universitas Diponegoro", sourceUrl: "https://undip.ac.id/", verified: true,
    },
  ];

  const dom = {
    cardGrid: document.getElementById("cardGrid"),
    emptyState: document.getElementById("emptyState"),
    resultInfo: document.getElementById("resultInfo"),
    searchInput: document.getElementById("searchInput"),
    heroSearch: document.getElementById("heroSearch"),
    heroSearchInput: document.getElementById("heroSearchInput"),
    categoryFilters: document.getElementById("categoryFilters"),
    locationFilter: document.getElementById("locationFilter"),
    statusFilter: document.getElementById("statusFilter"),
    sortFilter: document.getElementById("sortFilter"),
    savedOnly: document.getElementById("savedOnly"),
    resetFilter: document.getElementById("resetFilter"),
    emptyReset: document.getElementById("emptyReset"),
    statTotal: document.getElementById("statTotal"),
    statSemarang: document.getElementById("statSemarang"),
    statSumber: document.getElementById("statSumber"),
    sourceGrid: document.getElementById("sourceGrid"),
    detailModal: document.getElementById("detailModal"),
    detailContent: document.getElementById("detailContent"),
    addModal: document.getElementById("addModal"),
    addForm: document.getElementById("addForm"),
    toast: document.getElementById("toast"),
    themeToggle: document.getElementById("themeToggle"),
    themeIcon: document.getElementById("themeIcon"),
    navToggle: document.getElementById("navToggle"),
    siteNav: document.getElementById("siteNav"),
  };

  const state = {
    category: "Semua",
    saved: readStorage(SAVED_KEY, []),
    userItems: readStorage(USER_KEY, []),
    opportunities: [],
    sources: [],
    useApi: false,
    lastFocused: null,
    toastTimer: null,
  };

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      showToast("Penyimpanan browser tidak tersedia.");
    }
  }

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

  async function loadData() {
    try {
      const [opportunityResponse, sourceResponse] = await Promise.all([
        fetch("/api/opportunities", { cache: "no-store" }),
        fetch("/api/sources", { cache: "no-store" }),
      ]);
      if (!opportunityResponse.ok || !sourceResponse.ok) throw new Error("API tidak tersedia");
      const [opportunityJson, sourceJson] = await Promise.all([
        opportunityResponse.json(),
        sourceResponse.json(),
      ]);
      state.opportunities = opportunityJson.data || [];
      state.sources = sourceJson.data || [];
      state.useApi = true;
    } catch {
      state.opportunities = fallbackOpportunities;
      state.sources = fallbackSources;
      state.useApi = false;
    }
  }

  function allItems() {
    return state.useApi
      ? state.opportunities
      : [...state.userItems, ...state.opportunities];
  }

  function findItem(id) {
    return allItems().find((item) => item.id === id);
  }

  function daysLeft(deadline) {
    if (!deadline) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(`${deadline}T00:00:00`);
    if (Number.isNaN(target.getTime())) return null;
    return Math.ceil((target - today) / 86400000);
  }

  function statusOf(item) {
    const days = daysLeft(item.deadline);
    if (days === null) return { key: "buka", label: "Info berkala" };
    if (days < 0) return { key: "ditutup", label: "Sudah berakhir" };
    if (days <= 14) return { key: "segera", label: "Segera ditutup" };
    return { key: "buka", label: "Masih dibuka" };
  }

  function formatDate(deadline) {
    if (!deadline) return "Cek jadwal resmi";
    const date = new Date(`${deadline}T00:00:00`);
    if (Number.isNaN(date.getTime())) return "Cek jadwal resmi";
    return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric" }).format(date);
  }

  function deadlineText(item) {
    if (!item.deadline) return "Cek jadwal resmi";
    const days = daysLeft(item.deadline);
    if (days === null) return formatDate(item.deadline);
    if (days < 0) return `${formatDate(item.deadline)} · sudah berakhir`;
    if (days === 0) return `${formatDate(item.deadline)} · hari ini`;
    return `${formatDate(item.deadline)} · ${days} hari lagi`;
  }

  function iconPin() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z"></path><circle cx="12" cy="9" r="2.5"></circle></svg>';
  }

  function iconCalendar() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"></rect><path d="M8 3v4M16 3v4M3 10h18"></path></svg>';
  }

  function iconBookmark() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4V4Z"></path></svg>';
  }

  function isSaved(id) {
    return state.saved.includes(id);
  }

  function toggleSave(id) {
    const index = state.saved.indexOf(id);
    if (index >= 0) {
      state.saved.splice(index, 1);
      showToast("Dihapus dari daftar tersimpan.");
    } else {
      state.saved.push(id);
      showToast("Peluang disimpan.");
    }
    writeStorage(SAVED_KEY, state.saved);
    render();
  }

  function filteredItems() {
    const query = dom.searchInput.value.trim().toLowerCase();
    const location = dom.locationFilter.value;
    const status = dom.statusFilter.value;
    const sort = dom.sortFilter.value;

    const result = allItems().filter((item) => {
      if (state.category !== "Semua" && item.category !== state.category) return false;
      if (location !== "Semua" && !item.location.toLowerCase().includes(location.toLowerCase())) return false;
      if (status !== "Semua" && statusOf(item).key !== status) return false;
      if (dom.savedOnly.checked && !isSaved(item.id)) return false;
      if (query) {
        const haystack = [item.title, item.organizer, item.location, item.description, item.source, ...(item.tags || [])]
          .join(" ").toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    result.sort((a, b) => {
      if (sort === "nama") return a.title.localeCompare(b.title, "id");
      if (sort === "terbaru") return (b.posted || "").localeCompare(a.posted || "");
      const aDays = daysLeft(a.deadline);
      const bDays = daysLeft(b.deadline);
      if (aDays === null && bDays === null) return (b.posted || "").localeCompare(a.posted || "");
      if (aDays === null) return 1;
      if (bDays === null) return -1;
      return aDays - bDays;
    });

    return result;
  }

  function verifiedBadge(item) {
    return item.verified
      ? '<span class="verified-chip" title="Tautan sumber telah diverifikasi">✓ Sumber resmi</span>'
      : "";
  }

  function cardTemplate(item) {
    const status = statusOf(item);
    const saved = isSaved(item.id);
    const link = safeUrl(item.sourceUrl);
    const tags = (item.tags || []).slice(0, 3).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("");

    return `
      <article class="opportunity-card" data-id="${escapeHtml(item.id)}" tabindex="0" role="button"
        aria-label="Lihat detail ${escapeHtml(item.title)}">
        <div class="card-top">
          <span class="badge badge-${escapeHtml(item.category.toLowerCase())}">${escapeHtml(item.category)}</span>
          <button class="save-btn ${saved ? "is-saved" : ""}" type="button" data-save="${escapeHtml(item.id)}"
            aria-label="${saved ? "Hapus dari" : "Simpan ke"} daftar tersimpan" aria-pressed="${saved}">
            ${iconBookmark()}
          </button>
        </div>
        <h3>${escapeHtml(item.title)}</h3>
        <p class="card-org">${escapeHtml(item.organizer)}</p>
        <p class="card-desc">${escapeHtml(item.description)}</p>
        <div class="card-meta">
          <span>${iconPin()} ${escapeHtml(item.location)}${item.mode ? ` · ${escapeHtml(item.mode)}` : ""}</span>
          <span>${iconCalendar()} ${escapeHtml(deadlineText(item))}</span>
        </div>
        <div class="tags">${verifiedBadge(item)}${tags}</div>
        <div class="card-footer">
          <span class="status status-${status.key}">${escapeHtml(status.label)}</span>
          ${link ? `<a class="card-link" href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer" aria-label="Buka sumber ${escapeHtml(item.title)}">Sumber ↗</a>` : '<span class="card-link">Cek kampus/komunitas</span>'}
        </div>
      </article>`;
  }

  function renderSources() {
    if (!dom.sourceGrid) return;
    dom.sourceGrid.innerHTML = state.sources.map((source) => {
      const url = safeUrl(source.url);
      return `
        <a class="source-card" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">
          <span class="source-icon">${escapeHtml(source.name.slice(0, 2).toUpperCase())}</span>
          <div>
            <strong>${escapeHtml(source.name)}</strong>
            <small>${escapeHtml(source.description || "Sumber resmi")}</small>
          </div>
          <span aria-hidden="true">↗</span>
        </a>`;
    }).join("");
  }

  function updateStats() {
    const items = allItems();
    dom.statTotal.textContent = items.length;
    dom.statSemarang.textContent = items.filter((item) => item.location.toLowerCase().includes("semarang")).length;
    dom.statSumber.textContent = state.sources.length || new Set(items.map((item) => item.source).filter(Boolean)).size;
  }

  function render() {
    const items = filteredItems();
    dom.cardGrid.innerHTML = items.map(cardTemplate).join("");
    dom.emptyState.hidden = items.length > 0;
    dom.resultInfo.textContent = `Menampilkan ${items.length} dari ${allItems().length} peluang${state.category !== "Semua" ? ` · kategori ${state.category}` : ""}${state.useApi ? "" : " · mode offline"}.`;
    updateStats();
  }

  function resetFilters() {
    dom.searchInput.value = "";
    dom.heroSearchInput.value = "";
    dom.locationFilter.value = "Semua";
    dom.statusFilter.value = "Semua";
    dom.sortFilter.value = "deadline";
    dom.savedOnly.checked = false;
    setCategory("Semua");
  }

  function setCategory(category) {
    state.category = category;
    dom.categoryFilters.querySelectorAll("[data-category]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.category === category);
      button.setAttribute("aria-pressed", String(button.dataset.category === category));
    });
    render();
  }

  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => { dom.toast.hidden = true; }, 3000);
  }

  function openModal(modal) {
    state.lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    const focusable = modal.querySelector("button, input, select, textarea, a[href]");
    if (focusable) focusable.focus();
  }

  function closeModal(modal) {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (state.lastFocused && typeof state.lastFocused.focus === "function") state.lastFocused.focus();
    state.lastFocused = null;
  }

  function openDetail(id) {
    const item = findItem(id);
    if (!item) return;
    const status = statusOf(item);
    const link = safeUrl(item.sourceUrl);
    const tags = (item.tags || []).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("");

    dom.detailContent.innerHTML = `
      <div class="detail-header">
        <span class="badge badge-${escapeHtml(item.category.toLowerCase())}">${escapeHtml(item.category)}</span>
        <span class="status status-${status.key}">${escapeHtml(status.label)}</span>
        ${item.verified ? '<span class="verified-chip">✓ Sumber resmi</span>' : ""}
      </div>
      <h2 id="detailTitle">${escapeHtml(item.title)}</h2>
      <p class="modal-note">Diselenggarakan oleh <strong>${escapeHtml(item.organizer)}</strong></p>
      <div class="detail-meta">
        <div><span>Lokasi</span><strong>${escapeHtml(item.location)}${item.mode ? ` · ${escapeHtml(item.mode)}` : ""}</strong></div>
        <div><span>Deadline</span><strong>${escapeHtml(deadlineText(item))}</strong></div>
        <div><span>Sumber</span><strong>${escapeHtml(item.source)}</strong></div>
        <div><span>Diperbarui</span><strong>${escapeHtml(formatDate(item.posted))}</strong></div>
      </div>
      <p class="detail-desc">${escapeHtml(item.description)}</p>
      <div class="tags">${tags}</div>
      <div class="detail-actions">
        ${link ? `<a class="btn btn-primary" href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer">Buka sumber resmi ↗</a>` : ""}
        <button class="btn btn-outline" type="button" data-share="${escapeHtml(item.id)}">Bagikan info</button>
        <button class="btn btn-outline" type="button" data-save="${escapeHtml(item.id)}">${isSaved(item.id) ? "Hapus dari tersimpan" : "Simpan peluang"}</button>
      </div>`;
    openModal(dom.detailModal);
  }

  async function shareItem(id) {
    const item = findItem(id);
    if (!item) return;
    const text = `${item.title} — ${item.organizer}. ${deadlineText(item)}. Cek detailnya di PeluangHub.`;
    try {
      if (navigator.share) await navigator.share({ title: item.title, text });
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        showToast("Teks info disalin ke clipboard.");
      } else showToast("Bagikan tidak didukung di browser ini.");
    } catch {
      // Dibatalkan pengguna.
    }
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    dom.themeIcon.textContent = theme === "dark" ? "☀" : "☾";
    dom.themeToggle.setAttribute("aria-label", theme === "dark" ? "Ganti tema terang" : "Ganti tema gelap");
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* abaikan */ }
  }

  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch { saved = null; }
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved || (prefersDark ? "dark" : "light"));
  }

  function handleSaveClick(event) {
    const button = event.target.closest("[data-save]");
    if (!button) return false;
    event.stopPropagation();
    event.preventDefault();
    toggleSave(button.dataset.save);
    if (!dom.detailModal.hidden) openDetail(button.dataset.save);
    return true;
  }

  dom.cardGrid.addEventListener("click", (event) => {
    if (handleSaveClick(event)) return;
    if (event.target.closest("a")) return;
    const card = event.target.closest(".opportunity-card");
    if (card) openDetail(card.dataset.id);
  });

  dom.cardGrid.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    if (event.target.classList.contains("opportunity-card")) {
      event.preventDefault();
      openDetail(event.target.dataset.id);
    }
  });

  dom.detailContent.addEventListener("click", (event) => {
    if (handleSaveClick(event)) return;
    const share = event.target.closest("[data-share]");
    if (share) shareItem(share.dataset.share);
  });

  dom.categoryFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (button) setCategory(button.dataset.category);
  });

  [dom.searchInput, dom.locationFilter, dom.statusFilter, dom.sortFilter, dom.savedOnly].forEach((element) => {
    element.addEventListener("input", render);
    element.addEventListener("change", render);
  });

  dom.heroSearch.addEventListener("submit", (event) => {
    event.preventDefault();
    dom.searchInput.value = dom.heroSearchInput.value;
    document.getElementById("jelajahi").scrollIntoView({ behavior: "smooth" });
    render();
  });

  dom.resetFilter.addEventListener("click", resetFilters);
  dom.emptyReset.addEventListener("click", resetFilters);

  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-open-add]")) openModal(dom.addModal);
    if (event.target.closest("[data-close-modal]")) {
      const modal = event.target.closest(".modal");
      if (modal) closeModal(modal);
    }
  });

  document.addEventListener("keydown", (event) => {
    const open = [dom.detailModal, dom.addModal].find((modal) => !modal.hidden);
    if (!open) return;
    if (event.key === "Escape") { closeModal(open); return; }
    if (event.key !== "Tab") return;
    const focusables = [...open.querySelectorAll("button, input, select, textarea, a[href]")]
      .filter((element) => !element.disabled && element.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });

  dom.addForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(dom.addForm);
    const payload = {
      title: String(data.get("title") || "").trim(),
      category: String(data.get("category") || "Magang"),
      organizer: String(data.get("organizer") || "").trim(),
      location: String(data.get("location") || "").trim(),
      deadline: String(data.get("deadline") || "") || null,
      sourceUrl: String(data.get("sourceUrl") || "").trim(),
      description: String(data.get("description") || "").trim(),
    };

    if (state.useApi) {
      try {
        const response = await fetch("/api/suggestions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const json = await response.json();
        if (!response.ok) throw new Error(json.error || "Gagal mengirim usulan.");
        showToast("Usulan terkirim. Menunggu tinjauan admin.");
      } catch (error) {
        showToast(error.message || "Gagal mengirim usulan.");
        return;
      }
    } else {
      state.userItems.unshift({
        ...payload,
        id: `offline-${Date.now()}`,
        mode: "",
        posted: new Date().toISOString().slice(0, 10),
        tags: ["Usulan offline"],
        source: payload.organizer,
        verified: false,
      });
      writeStorage(USER_KEY, state.userItems);
      showToast("Usulan tersimpan di perangkat ini.");
      resetFilters();
    }

    dom.addForm.reset();
    closeModal(dom.addModal);
  });

  dom.themeToggle.addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });

  dom.navToggle.addEventListener("click", () => {
    const isOpen = dom.siteNav.classList.toggle("is-open");
    dom.navToggle.setAttribute("aria-expanded", String(isOpen));
    dom.navToggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
  });

  dom.siteNav.addEventListener("click", (event) => {
    if (!event.target.closest("a")) return;
    dom.siteNav.classList.remove("is-open");
    dom.navToggle.setAttribute("aria-expanded", "false");
    dom.navToggle.setAttribute("aria-label", "Buka menu");
  });

  async function init() {
    initTheme();
    await loadData();
    renderSources();
    setCategory("Semua");
  }

  init();
})();
