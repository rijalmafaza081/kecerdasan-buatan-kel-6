/* PeluangHub - halaman statis (GitHub Pages) */
(() => {
  "use strict";

  const SAVED_KEY = "peluanghub:saved";
  const USER_KEY = "peluanghub:user";
  const THEME_KEY = "peluanghub:theme";

  const fallbackSources = [
    { name: "MagangHub Kemnaker", url: "https://maganghub.kemnaker.go.id/", description: "Portal resmi Program Pemagangan Nasional.", verified_at: "2026-11-30" },
    { name: "Disnaker Kota Semarang", url: "https://disnaker.semarangkota.go.id/", description: "JOFEGA Semar, AYOkerjo, dan SIAPkerja.", verified_at: "2026-11-30" },
    { name: "Portal Karir Undip", url: "https://undip.ac.id/karir/", description: "Lowongan dan magang mahasiswa/alumni Undip.", verified_at: "2026-11-30" },
    { name: "Universitas Negeri Semarang", url: "https://unnes.ac.id/", description: "Pengumuman, beasiswa, dan call for papers.", verified_at: "2026-11-30" },
    { name: "Kemdiktisaintek RI", url: "https://kemdiktisaintek.go.id/", description: "Program prioritas termasuk Beasiswa Garuda.", verified_at: "2026-11-30" },
    { name: "Beasiswa Kemdiktisaintek", url: "https://beasiswa.kemdiktisaintek.go.id/", description: "Portal beasiswa dan pendaftaran program.", verified_at: "2026-11-30" },
    { name: "KNB Kemdiktisaintek", url: "https://knb.kemdiktisaintek.go.id/", description: "Portal resmi Kemitraan Negara Berkembang.", verified_at: "2026-11-30" },
    { name: "Bank Indonesia", url: "https://www.bi.go.id/", description: "Cek menu Pendidikan - Beasiswa.", verified_at: "2026-11-30" },
  ];

  const fallbackOpportunities = [
    { id: "maganghub-3b-2026", title: "MagangHub Batch 3B 2026 - Pendaftaran Peserta", category: "Magang", organizer: "Kementerian Ketenagakerjaan RI", location: "Nasional", mode: "Hybrid", deadline: "2026-12-01", posted: "2026-11-30", description: "Pendaftaran peserta 23 Nov-1 Des 2026, rekrutmen 2-10 Des, seleksi 11 Des, 1st day 14 Des 2026. Uang saku setara UMK, BPJS, dan sertifikasi BNSP gratis.", tags: ["Batch 3B", "UMK", "BNSP"], source: "MagangHub Kemnaker", sourceUrl: "https://maganghub.kemnaker.go.id/", verified: true },
    { id: "disnaker-semarang-loker", title: "Lowongan Kerja & Informasi Magang Disnaker Semarang", category: "Magang", organizer: "Dinas Tenaga Kerja Kota Semarang", location: "Semarang", mode: "Onsite", deadline: null, posted: "2026-11-30", description: "Kanal resmi Disnaker Kota Semarang memuat JOFEGA Semar, AYOkerjo, dan SIAPkerja untuk lowongan serta magang lokal.", tags: ["JOFEGA", "AYOkerjo", "Berkala"], source: "Disnaker Kota Semarang", sourceUrl: "https://disnaker.semarangkota.go.id/", verified: true },
    { id: "undip-karir", title: "Portal Karir Universitas Diponegoro", category: "Magang", organizer: "Universitas Diponegoro", location: "Semarang", mode: "Hybrid", deadline: null, posted: "2026-11-30", description: "Halaman Karir Undip mengarahkan mahasiswa dan alumni ke portal karir kampus untuk lowongan dan magang.", tags: ["Kampus", "Semarang"], source: "Universitas Diponegoro", sourceUrl: "https://undip.ac.id/karir/", verified: true },
    { id: "knb-2026-unnes", title: "KNB Scholarship 2026 di UNNES", category: "Beasiswa", organizer: "UNNES - KNB Kemdiktisaintek", location: "Semarang", mode: "Onsite", deadline: "2026-03-31", posted: "2026-01-28", description: "Gelombang 2026 (entry 2026/2027). Dokumen lengkap dikirim ke oia@mail.unnes.ac.id sebelum 31 Maret 2026.", tags: ["S2-S3", "Internasional", "Arsip"], source: "UNNES", sourceUrl: "https://unnes.ac.id/oia/2026/01/knb-scholarship-2026/", verified: true },
    { id: "garuda-scholarship-2026", title: "Beasiswa Garuda 2026 - S2/S3 Luar Negeri", category: "Beasiswa", organizer: "Kemdiktisaintek RI", location: "Luar Negeri", mode: "Onsite", deadline: null, posted: "2026-11-30", description: "Beasiswa penuh untuk S2/S3 di 250+ universitas di 40 negara (amerika, eropa, jepang, korea, asia, australia, uk). Cek portal beasiswa untuk pembukaan gelombang berikutnya.", tags: ["S2-S3", "Luar Negeri"], source: "Kemdiktisaintek RI", sourceUrl: "https://beasiswa.kemdiktisaintek.go.id/", verified: true },
    { id: "icconsist-2025", title: "ICCONSIST 2025 (IEEE) - Call for Papers", category: "Lomba", organizer: "UPGRIS & IEEE Indonesia", location: "Semarang", mode: "Hybrid", deadline: "2025-08-11", posted: "2025-06-06", description: "International Conference on Control Systems and Intelligent Technology. Format hybrid di UTC Hotel Semarang, 24-25 September 2025.", tags: ["IEEE", "Riset", "Arsip"], source: "UPGRIS/IEEE", sourceUrl: "https://icconsist.upgris.ac.id/", verified: true },
    { id: "beasiswa-unggulan-unnes", title: "Beasiswa Unggulan & Beasiswa Pemerintah (UNNES)", category: "Beasiswa", organizer: "Universitas Negeri Semarang", location: "Semarang", mode: "Onsite", deadline: null, posted: "2026-11-30", description: "UNNES membuka jalur Beasiswa Unggulan serta skema pemerintah (KIP Kuliah, Beasiswa Indonesia Maju, Afirmasi, LPDP, dll). Periode mengikuti pengumuman resmi.", tags: ["S1-S3", "Pemerintah"], source: "UNNES - Beasiswa", sourceUrl: "https://unnes.ac.id/admission/id/beasiswa/", verified: true },
    { id: "btf-prestasi", title: "Bakrie Talent Fellowship - Beasiswa Prestasi", category: "Beasiswa", organizer: "Yayasan Bakrie Untuk Negeri", location: "Nasional", mode: "Onsite", deadline: null, posted: "2026-11-30", description: "Beasiswa prestasi nasional. Pendaftaran BTF-Prestasi 2026 dibuka s/d 31 Desember 2025 (periode tersebut sudah lewat); pantau pembukaan berikutnya.", tags: ["Prestasi", "Arsip"], source: "BT Fellowship", sourceUrl: "https://btf.or.id/", verified: true },
    { id: "bi-scholarship-2026", title: "Beasiswa Bank Indonesia 2026", category: "Beasiswa", organizer: "Bank Indonesia", location: "Nasional", mode: "Onsite", deadline: null, posted: "2026-11-30", description: "BI menerima beasiswa via Perguruan Tinggi penerima (bukan individu). Pantau laman resmi BI bagian Pendidikan -> Beasiswa untuk pengumuman 2026.", tags: ["Mahasiswa", "Via Kampus"], source: "Bank Indonesia", sourceUrl: "https://www.bi.go.id/id/karier/pendidikan/beasiswa.aspx", verified: true },
    { id: "posbakum-2026", title: "Program Magang Posbakum Tahun 2026", category: "Magang", organizer: "Kementerian Hukum RI", location: "Nasional", mode: "Onsite", deadline: "2026-03-17", posted: "2026-03-02", description: "Pendaftaran magang Pos Bantuan Hukum (Posbakum) 2026 telah dibuka. Cek pengumuman resmi Kemenkum untuk persyaratan dan alur daftar.", tags: ["Hukum", "Pemerintah"], source: "SIPKUMHAM Kemenkum", sourceUrl: "https://sipkumham.kemenkum.go.id/", verified: true },
  ];

  const state = { opportunities: [], sources: [], userItems: [], saved: readStorage(SAVED_KEY, []), filter: { q: "", category: "Semua", location: "semua", status: "semua", sort: "deadline", savedOnly: false } };
  const dom = {
    themeToggle: document.getElementById("themeToggle"), themeIcon: document.getElementById("themeIcon"),
    navToggle: document.getElementById("navToggle"), siteNav: document.getElementById("siteNav"),
    heroSearch: document.getElementById("heroSearch"), heroSearchInput: document.getElementById("heroSearchInput"),
    categoryFilters: document.getElementById("categoryFilters"), searchInput: document.getElementById("searchInput"),
    locationFilter: document.getElementById("locationFilter"), statusFilter: document.getElementById("statusFilter"),
    sortFilter: document.getElementById("sortFilter"), savedOnly: document.getElementById("savedOnly"),
    resetFilter: document.getElementById("resetFilter"), emptyReset: document.getElementById("emptyReset"),
    resultInfo: document.getElementById("resultInfo"), countMagang: document.getElementById("countMagang"),
    countLomba: document.getElementById("countLomba"), countBeasiswa: document.getElementById("countBeasiswa"),
    deadlineList: document.getElementById("deadlineList"), opportunityGrid: document.getElementById("opportunityGrid"),
    emptyState: document.getElementById("emptyState"), sourceGrid: document.getElementById("sourceGrid"),
    statTotal: document.getElementById("statTotal"), statSemarang: document.getElementById("statSemarang"),
    statSumber: document.getElementById("statSumber"),
    detailModal: document.getElementById("detailModal"), detailContent: document.getElementById("detailContent"),
    toast: document.getElementById("toast"),
  };

  function readStorage(key, fallback) { try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch { return fallback; } }
  function writeStorage(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

  async function loadData() { state.opportunities = fallbackOpportunities; state.sources = fallbackSources; }
  function allItems() { return [...state.opportunities, ...state.userItems]; }
  function getDeadlineInfo(deadline) {
    if (!deadline) return { key: "open", label: "Cek berkala", tone: "tone-open", sort: Number.POSITIVE_INFINITY };
    const today = new Date(); today.setHours(0,0,0,0);
    const due = new Date(deadline + "T00:00:00");
    const days = Math.round((due - today) / 86400000);
    if (days < 0) return { key: "closed", label: "Arsip / lewat", tone: "tone-closed", sort: due.getTime(), days };
    if (days <= 7) return { key: "soon", label: days === 0 ? "Hari ini" : `${days} hari lagi`, tone: "tone-soon", sort: due.getTime(), days };
    return { key: "open", label: `${days} hari lagi`, tone: "tone-open", sort: due.getTime(), days };
  }
  function formatDate(dateString) { if (!dateString) return "Tidak tercantum"; return new Date(dateString + "T00:00:00").toLocaleDateString("id-ID", { day:"numeric", month:"long", year:"numeric" }); }
  function categoryClass(category) { return ({ Magang:"cat-magang", Lomba:"cat-lomba", Beasiswa:"cat-beasiswa" })[category] || "cat-magang"; }
  function iconFor(category) { const icons = { Magang:'<path d="M20 7H4a2 2 0 0 0-2 2v8h20V9a2 2 0 0 0-2-2Z"></path><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>', Lomba:'<path d="M8 21h8"></path><path d="M12 17v4"></path><path d="M7 4h10v5a5 5 0 0 1-10 0V4Z"></path><path d="M7 8H5a2 2 0 0 1-2-2V5h4"></path><path d="M17 8h2a2 2 0 0 0 2-2V5h-4"></path>', Beasiswa:'<path d="m22 10-10-5L2 10l10 5 10-5Z"></path><path d="M6 12v5c0 1.1 2.7 2 6 2s6-.9 6-2v-5"></path>' }; return icons[category] || icons.Magang; }
  function escapeHTML(value) { return String(value ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"); }
  function normalize(value) { return String(value || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }

  function applyTheme(theme) { document.documentElement.dataset.theme = theme; dom.themeIcon.textContent = theme === "dark" ? "?" : "?"; localStorage.setItem(THEME_KEY, theme); }
  function initTheme() { const saved = localStorage.getItem(THEME_KEY); if (saved) return applyTheme(saved); applyTheme(window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); }
  function syncCategoryUI() { dom.categoryFilters.querySelectorAll("[data-category]").forEach((button) => { const active = button.dataset.category === state.filter.category; button.classList.toggle("active", active); button.setAttribute("aria-selected", String(active)); }); }

  function renderSources() {
    dom.sourceGrid.innerHTML = state.sources.map((s) => `
      <article class="source-card">
        <div class="source-top"><strong>${escapeHTML(s.name)}</strong><span class="verified-pill">Resmi</span></div>
        <p>${escapeHTML(s.description)}</p>
        <a href="${escapeHTML(s.url)}" target="_blank" rel="noopener noreferrer">Buka sumber <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"></path></svg></a>
      </article>`).join("");
  }

  function updateStats(items) {
    dom.statTotal.textContent = String(items.length);
    dom.statSemarang.textContent = String(items.filter((item) => normalize(item.location).includes("semarang")).length);
    dom.statSumber.textContent = String(state.sources.length);
    const count = (category) => items.filter((item) => item.category === category).length;
    dom.countMagang.textContent = count("Magang"); dom.countLomba.textContent = count("Lomba"); dom.countBeasiswa.textContent = count("Beasiswa");
  }

  function getFilteredItems() {
    const q = normalize(state.filter.q);
    return allItems().filter((item) => {
      const haystack = normalize([item.title,item.organizer,item.location,item.description,...(item.tags||[])].join(" "));
      const deadline = getDeadlineInfo(item.deadline);
      if (state.filter.category !== "Semua" && item.category !== state.filter.category) return false;
      if (state.filter.location !== "semua" && normalize(item.location) !== normalize(state.filter.location)) return false;
      if (state.filter.status !== "semua" && deadline.key !== state.filter.status) return false;
      if (state.filter.savedOnly && !state.saved.includes(item.id)) return false;
      if (q && !haystack.includes(q)) return false;
      return true;
    }).sort((a,b) => {
      if (state.filter.sort === "terbaru") return new Date((b.posted||"1970-01-01")+"T00:00:00") - new Date((a.posted||"1970-01-01")+"T00:00:00");
      if (state.filter.sort === "judul") return a.title.localeCompare(b.title, "id");
      return getDeadlineInfo(a.deadline).sort - getDeadlineInfo(b.deadline).sort;
    });
  }

  function renderDeadlines(items) {
    const upcoming = items.filter((item) => { const d = getDeadlineInfo(item.deadline); return d.key !== "closed" && item.deadline; }).sort((a,b)=>getDeadlineInfo(a.deadline).sort-getDeadlineInfo(b.deadline).sort).slice(0,3);
    if (!upcoming.length) { dom.deadlineList.innerHTML = '<p class="empty-mini">Belum ada deadline aktif pada filter ini.</p>'; return; }
    dom.deadlineList.innerHTML = upcoming.map((item) => { const deadline = getDeadlineInfo(item.deadline); return `
      <button class="deadline-item" type="button" data-id="${escapeHTML(item.id)}">
        <div class="deadline-top"><span class="card-category ${categoryClass(item.category)}">${escapeHTML(item.category)}</span><span class="deadline-date">${escapeHTML(deadline.label)}</span></div>
        <strong>${escapeHTML(item.title)}</strong><span>${escapeHTML(formatDate(item.deadline))}</span>
      </button>`; }).join("");
  }

  function cardMarkup(item) {
    const deadline = getDeadlineInfo(item.deadline); const isSaved = state.saved.includes(item.id);
    return `
      <article class="card" data-id="${escapeHTML(item.id)}" tabindex="0" role="button" aria-label="Lihat detail ${escapeHTML(item.title)}">
        <div class="card-top">
          <span class="card-category ${categoryClass(item.category)}"><svg viewBox="0 0 24 24" aria-hidden="true">${iconFor(item.category)}</svg>${escapeHTML(item.category)}</span>
          <button class="save-btn ${isSaved ? "saved" : ""}" type="button" data-save="${escapeHTML(item.id)}" aria-label="${isSaved ? "Hapus simpanan" : "Simpan peluang"}" aria-pressed="${String(isSaved)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"></path></svg></button>
        </div>
        <h3 class="card-title">${escapeHTML(item.title)}</h3>
        <p class="card-org">${escapeHTML(item.organizer)}</p>
        <p class="card-desc">${escapeHTML(item.description)}</p>
        <div class="card-meta">
          <span class="meta"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>${escapeHTML(item.location || "-")}</span>
          <span class="meta"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 3"></path></svg><span class="status-pill ${deadline.tone}">${escapeHTML(deadline.label)}</span></span>
        </div>
        <div class="card-footer"><span class="source-link">${escapeHTML(item.source || item.organizer || "Sumber")}</span><span class="detail-link">Detail <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"></path></svg></span></div>
      </article>`;
  }

  function render() {
    const items = getFilteredItems(); updateStats(allItems()); renderDeadlines(allItems());
    dom.resultInfo.textContent = `Menampilkan ${items.length} dari ${allItems().length} peluang`;
    dom.opportunityGrid.innerHTML = items.map(cardMarkup).join("");
    dom.emptyState.hidden = items.length !== 0;
  }

  function setCategory(category) { state.filter.category = category; syncCategoryUI(); render(); }
  function resetFilters() { state.filter = { q:"", category:"Semua", location:"semua", status:"semua", sort:"deadline", savedOnly:false }; dom.searchInput.value=""; dom.heroSearchInput.value=""; dom.locationFilter.value="semua"; dom.statusFilter.value="semua"; dom.sortFilter.value="deadline"; dom.savedOnly.checked=false; syncCategoryUI(); render(); }
  function toggleSave(id) { const wasSaved = state.saved.includes(id); state.saved = wasSaved ? state.saved.filter((s)=>s!==id) : [...state.saved, id]; writeStorage(SAVED_KEY, state.saved); showToast(wasSaved ? "Dihapus dari tersimpan." : "Peluang disimpan."); render(); }
  function openModal(modal) { modal.hidden = false; document.body.style.overflow = "hidden"; modal.querySelector("button, input, select, textarea, a[href]")?.focus(); }
  function closeModal(modal) { modal.hidden = true; if (![...document.querySelectorAll(".modal")].some((m)=>!m.hidden)) document.body.style.overflow = ""; }

  function openDetail(id) {
    const item = allItems().find((entry) => entry.id === id); if (!item) return;
    const deadline = getDeadlineInfo(item.deadline); const isSaved = state.saved.includes(item.id);
    dom.detailContent.innerHTML = `
      <div class="detail-head">
        <div class="detail-meta-top">
          <span class="card-category ${categoryClass(item.category)}"><svg viewBox="0 0 24 24" aria-hidden="true">${iconFor(item.category)}</svg>${escapeHTML(item.category)}</span>
          <span class="status-pill ${deadline.tone}">${escapeHTML(deadline.label)}</span>
          ${item.verified ? '<span class="verified-pill">Sumber resmi</span>' : '<span class="status-pill tone-open">Usulan komunitas</span>'}
        </div>
        <h2 id="detailTitle">${escapeHTML(item.title)}</h2>
        <p class="detail-org">${escapeHTML(item.organizer)}</p>
      </div>
      <div class="detail-grid">
        <div class="detail-main">
          <p>${escapeHTML(item.description)}</p>
          <div class="detail-list">
            <div class="detail-item"><small>Lokasi</small><strong>${escapeHTML(item.location || "-")}</strong></div>
            <div class="detail-item"><small>Mode</small><strong>${escapeHTML(item.mode || "-")}</strong></div>
            <div class="detail-item"><small>Deadline</small><strong>${escapeHTML(formatDate(item.deadline))}</strong></div>
            <div class="detail-item"><small>Diposting</small><strong>${escapeHTML(formatDate(item.posted))}</strong></div>
          </div>
          <div class="tags">${(item.tags||[]).map((t)=>`<span class="tag">${escapeHTML(t)}</span>`).join("")}</div>
        </div>
        <aside class="detail-side">
          <p class="source-note">Selalu cek detail terbaru, syarat, dan status pendaftaran di sumber resmi.</p>
          <div class="detail-actions">
            <a class="btn btn-primary" href="${escapeHTML(item.sourceUrl || "#")}" target="_blank" rel="noopener noreferrer">Buka sumber resmi</a>
            <button class="btn btn-ghost" type="button" data-save="${escapeHTML(item.id)}">${isSaved ? "Hapus simpanan" : "Simpan peluang"}</button>
            <button class="btn btn-ghost" type="button" data-share="${escapeHTML(item.id)}">Salin ringkasan</button>
          </div>
        </aside>
      </div>`;
    openModal(dom.detailModal);
  }

  async function shareItem(id) { const item = allItems().find((e)=>e.id===id); if(!item) return; const text = `${item.title}\n${item.organizer}\nDeadline: ${formatDate(item.deadline)}\nSumber: ${item.sourceUrl||"-"}\n\n? dibagikan dari PeluangHub`; try { await navigator.clipboard.writeText(text); showToast("Ringkasan disalin."); } catch { const area=document.createElement("textarea"); area.value=text; document.body.appendChild(area); area.select(); document.execCommand("copy"); area.remove(); showToast("Ringkasan disalin."); } }

  let toastTimer;
  function showToast(message) { dom.toast.textContent = message; dom.toast.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(()=>dom.toast.classList.remove("show"), 2600); }
  function handleSaveClick(event) { const button = event.target.closest("[data-save]"); if (!button) return false; event.preventDefault(); event.stopPropagation(); toggleSave(button.dataset.save); return true; }

  dom.opportunityGrid.addEventListener("click", (event) => { if (handleSaveClick(event)) return; const card = event.target.closest("[data-id]"); if (card) openDetail(card.dataset.id); });
  dom.opportunityGrid.addEventListener("keydown", (event) => { if (event.key !== "Enter" && event.key !== " ") return; const card = event.target.closest("[data-id]"); if (!card) return; event.preventDefault(); openDetail(card.dataset.id); });
  dom.deadlineList.addEventListener("click", (event) => { if (event.target.closest("[data-id]")) openDetail(event.target.closest("[data-id]").dataset.id); });
  dom.detailContent.addEventListener("click", (event) => { if (handleSaveClick(event)) return; const share = event.target.closest("[data-share]"); if (share) shareItem(share.dataset.share); });
  dom.categoryFilters.addEventListener("click", (event) => { const button = event.target.closest("[data-category]"); if (button) setCategory(button.dataset.category); });
  [dom.searchInput, dom.locationFilter, dom.statusFilter, dom.sortFilter, dom.savedOnly].forEach((el) => { el.addEventListener("input", render); el.addEventListener("change", render); });
  dom.heroSearch.addEventListener("submit", (event) => { event.preventDefault(); dom.searchInput.value = dom.heroSearchInput.value; document.getElementById("jelajahi").scrollIntoView({ behavior: "smooth" }); render(); });
  dom.resetFilter.addEventListener("click", resetFilters); dom.emptyReset.addEventListener("click", resetFilters);
  document.addEventListener("click", (event) => { if (event.target.closest("[data-close-modal]")) { const modal = event.target.closest(".modal"); if (modal) closeModal(modal); } });
  document.addEventListener("keydown", (event) => { const open = [dom.detailModal].find((m)=>!m.hidden); if(!open) return; if (event.key === "Escape") { closeModal(open); return; } if (event.key !== "Tab") return; const focusables=[...open.querySelectorAll("button, input, select, textarea, a[href]")].filter((el)=>!el.disabled && el.offsetParent !== null); if(!focusables.length) return; const first=focusables[0], last=focusables[focusables.length-1]; if(event.shiftKey && document.activeElement===first){event.preventDefault(); last.focus();} else if(!event.shiftKey && document.activeElement===last){event.preventDefault(); first.focus();} });
  dom.themeToggle.addEventListener("click", () => { applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"); });
  dom.navToggle.addEventListener("click", () => { const isOpen = dom.siteNav.classList.toggle("is-open"); dom.navToggle.setAttribute("aria-expanded", String(isOpen)); dom.navToggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu"); });
  dom.siteNav.addEventListener("click", (event) => { if (!event.target.closest("a")) return; dom.siteNav.classList.remove("is-open"); dom.navToggle.setAttribute("aria-expanded","false"); dom.navToggle.setAttribute("aria-label","Buka menu"); });

  async function init() { initTheme(); await loadData(); renderSources(); setCategory("Semua"); }
  init();
})();
