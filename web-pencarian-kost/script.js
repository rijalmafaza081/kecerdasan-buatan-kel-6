// KostKampus — data contoh untuk tugas Kelompok 6. Bukan iklan kos nyata.
const kosList = [
  { id: 1, name: "Kos Bintang Timur", city: "Semarang", area: "Tembalang", distance: 3, price: 1750000, type: "Putri", rating: 4.9, reviews: 128, facilities: ["Wi-Fi", "AC", "Laundry"], theme: 1, contact: "0812-0000-1004", note: "Paling dekat kampus, cocok untuk kelas pagi dan jadwal padat. Lingkungan aman dengan akses 24 jam." },
  { id: 2, name: "Kos Pagar Emas", city: "Semarang", area: "Tembalang", distance: 5, price: 1250000, type: "Putri", rating: 4.8, reviews: 96, facilities: ["Wi-Fi", "AC", "Laundry"], theme: 2, contact: "0812-0000-1001", note: "Jalan kaki sebentar ke kampus, tersedia akses jam 5 pagi untuk berangkat kuliah." },
  { id: 3, name: "Griya Mahasiswa", city: "Salatiga", area: "Tengah kota", distance: 10, price: 1500000, type: "Campur", rating: 4.7, reviews: 74, facilities: ["Wi-Fi", "AC", "Laundry", "Parkir"], theme: 3, contact: "0812-0000-1003", note: "Ada ruang belajar bersama dan area diskusi kelompok, dekat area kampus UKSW." },
  { id: 4, name: "Kos Melati 2", city: "Surakarta", area: "Manahan", distance: 8, price: 950000, type: "Putra", rating: 4.5, reviews: 61, facilities: ["Wi-Fi", "Parkir"], theme: 4, contact: "0812-0000-1002", note: "Lingkungan tenang, dekat halte angkutan kota dan area kampus UNS." },
  { id: 5, name: "Kos Hemat Raya", city: "Kudus", area: "Kaliputu", distance: 20, price: 650000, type: "Campur", rating: 4.1, reviews: 38, facilities: ["Wi-Fi", "Parkir"], theme: 5, contact: "0812-0000-1005", note: "Harga ramah kantong, perlu angkutan atau tumpangan ke kampus." },
  { id: 6, name: "Rumah Kos Cendana", city: "Pekalongan", area: "Noyongan", distance: 12, price: 2100000, type: "Putra", rating: 4.6, reviews: 52, facilities: ["Wi-Fi", "AC", "Laundry", "Parkir"], theme: 6, contact: "0812-0000-1006", note: "Kamar luas dengan meja belajar dan akses 24 jam." },
  { id: 7, name: "Kos Diraja", city: "Demak", area: "Bintoro", distance: 14, price: 1100000, type: "Putri", rating: 4.3, reviews: 44, facilities: ["Wi-Fi", "Laundry"], theme: 1, contact: "0812-0000-1007", note: "Dekat laundry dan minimarket, jalan ke kampus sekitar 15 menit." },
  { id: 8, name: "Kos Taman Siswa", city: "Jepara", area: "Pengkolan", distance: 16, price: 800000, type: "Campur", rating: 4.2, reviews: 29, facilities: ["Parkir"], theme: 2, contact: "0812-0000-1008", note: "Pilihan budget menengah dengan halaman yang adem." },
  { id: 9, name: "Kos Cendana Biru", city: "Semarang", area: "Banjarsari", distance: 9, price: 1350000, type: "Putra", rating: 4.6, reviews: 83, facilities: ["Wi-Fi", "AC", "Parkir"], theme: 3, contact: "0812-0000-1009", note: "Dekat halte Trans Semarang dan minimarket, nyaman untuk mahasiswa aktif." },
  { id: 10, name: "Griya Kartini", city: "Surakarta", area: "Legen", distance: 11, price: 1050000, type: "Putri", rating: 4.4, reviews: 57, facilities: ["Wi-Fi", "AC", "Laundry"], theme: 4, contact: "0812-0000-1010", note: "Lingkungan putri yang tenang dengan penjaga kos dan area jemur bersama." },
  { id: 11, name: "Kos Temu Lawak", city: "Salatiga", area: "Kaloran", distance: 7, price: 900000, type: "Campur", rating: 4.5, reviews: 41, facilities: ["Wi-Fi", "Parkir"], theme: 5, contact: "0812-0000-1011", note: "Halaman luas dan udara sejuk, jalan kaki sebentar ke area kampus." },
  { id: 12, name: "Rumah Sewa Pak Raden", city: "Kudus", area: "Jekulo", distance: 18, price: 720000, type: "Putra", rating: 4.0, reviews: 22, facilities: ["Wi-Fi", "Parkir"], theme: 6, contact: "0812-0000-1012", note: "Pilihan hemat dengan kamar sederhana dan akses motor ke mana saja." }
];

const rupiah = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
const KEYS = { favorites: "kostkampus:favorites", custom: "kostkampus:custom" };

const store = {
  get(key, fallback) {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* mode aman jika storage diblokir */ }
  }
};

let favorites = new Set(store.get(KEYS.favorites, []));
let customKos = store.get(KEYS.custom, []);

const el = (id) => document.getElementById(id);
const form = el("filterForm");
const keywordInput = el("keyword");
const citySelect = el("city");
const typeSelect = el("type");
const budgetInput = el("budget");
const budgetValue = el("budgetValue");
const sortSelect = el("sort");
const favOnlyInput = el("favOnly");
const listings = el("listings");
const resultCount = el("resultCount");
const emptyState = el("emptyState");
const favNav = el("favNav");
const favCount = el("favCount");
const detailDialog = el("detailDialog");
const detailContent = el("detailContent");
const addDialog = el("addDialog");
const addForm = el("addForm");
const toastEl = el("toast");

let toastTimer;

function allKos() { return [...kosList, ...customKos]; }

function escapeHtml(text) {
  return String(text ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function toast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

function getFilteredKos() {
  const keyword = keywordInput.value.trim().toLowerCase();
  const city = citySelect.value;
  const type = typeSelect.value;
  const maxPrice = Number(budgetInput.value);
  const required = [...form.querySelectorAll('input[name="facility"]:checked')].map((input) => input.value);
  const sort = sortSelect.value;
  const favOnly = favOnlyInput.checked;

  const items = allKos().filter((item) => {
    const haystack = `${item.name} ${item.city} ${item.area} ${item.type} ${item.facilities.join(" ")}`.toLowerCase();
    return (
      (!keyword || haystack.includes(keyword)) &&
      (!city || item.city === city) &&
      (!type || item.type === type) &&
      item.price <= maxPrice &&
      required.every((f) => item.facilities.includes(f)) &&
      (!favOnly || favorites.has(item.id))
    );
  });

  if (sort === "harga") items.sort((a, b) => a.price - b.price);
  if (sort === "jarak") items.sort((a, b) => a.distance - b.distance);
  if (sort === "rating") items.sort((a, b) => b.rating - a.rating);
  if (sort === "rekomendasi") items.sort((a, b) => b.rating - a.rating || a.distance - b.distance);
  return items;
}

function cardTemplate(item) {
  const active = favorites.has(item.id);
  return `
    <article class="card">
      <div class="card-banner theme-${item.theme}">
        <span class="city-chip">📍 ${escapeHtml(item.city)}</span>
        <button class="heart ${active ? "active" : ""}" type="button" data-fav="${item.id}"
          aria-pressed="${active}" aria-label="${active ? "Hapus dari" : "Simpan ke"} favorit">${active ? "♥" : "♡"}</button>
        <span aria-hidden="true">🏠</span>
      </div>
      <div class="card-body">
        <div class="card-title">
          <h4>${escapeHtml(item.name)}</h4>
          <span class="type-pill type-${item.type.toLowerCase()}">${escapeHtml(item.type)}</span>
        </div>
        <p class="card-meta">${escapeHtml(item.area)} · ${item.distance} menit ke kampus · <b>★ ${item.rating}</b> (${item.reviews} ulasan)</p>
        <div class="tags">${item.facilities.map((f) => `<span>${escapeHtml(f)}</span>`).join("")}</div>
        <div class="card-foot">
          <span class="price">${rupiah.format(item.price)}<small>per bulan</small></span>
          <button class="card-btn" type="button" data-id="${item.id}">Lihat detail</button>
        </div>
      </div>
    </article>`;
}

function render() {
  const items = getFilteredKos();
  listings.innerHTML = items.map(cardTemplate).join("");
  resultCount.textContent = `Menampilkan ${items.length} kos`;
  emptyState.hidden = items.length !== 0;
  favCount.textContent = favorites.size;
  favNav.setAttribute("aria-pressed", String(favOnlyInput.checked));
  budgetValue.textContent = rupiah.format(Number(budgetInput.value));

  const all = allKos();
  const avg = all.length ? (all.reduce((sum, item) => sum + item.rating, 0) / all.length).toFixed(1) : "0.0";
  el("statKos").textContent = all.length;
  el("showcaseCount").textContent = `${all.length} tersedia`;
  const statRating = document.querySelectorAll(".hero-stats strong")[2];
  if (statRating) statRating.textContent = avg;
  const badge = document.querySelector(".badge-bottom");
  if (badge) badge.innerHTML = `<span>★</span> ${avg} rating rata-rata`;
}

function toggleFavorite(id) {
  const item = allKos().find((k) => k.id === id);
  if (!item) return;
  if (favorites.has(id)) {
    favorites.delete(id);
    toast(`"${item.name}" dihapus dari favorit`);
  } else {
    favorites.add(id);
    toast(`"${item.name}" disimpan ke favorit ♥`);
  }
  store.set(KEYS.favorites, [...favorites]);
  render();
}

function openDetail(item) {
  const active = favorites.has(item.id);
  detailContent.innerHTML = `
    <div class="detail-banner theme-${item.theme}">🏠</div>
    <h3 id="detailTitle">${escapeHtml(item.name)}</h3>
    <p class="muted">📍 ${escapeHtml(item.area)}, ${escapeHtml(item.city)} · ${escapeHtml(item.type)}</p>
    <div class="detail-price">${rupiah.format(item.price)}<small> / bulan</small></div>
    <div class="detail-grid">
      <div><strong>${item.distance} menit</strong><span>ke kampus</span></div>
      <div><strong>★ ${item.rating}</strong><span>${item.reviews} ulasan</span></div>
      <div><strong>${item.facilities.length}</strong><span>fasilitas</span></div>
    </div>
    <p>${escapeHtml(item.note)}</p>
    <strong>Fasilitas</strong>
    <div class="detail-facilities">${item.facilities.map((f) => `<span>${escapeHtml(f)}</span>`).join("")}</div>
    <p class="muted">Kontak contoh: ${escapeHtml(item.contact)}</p>
    <div class="detail-actions">
      <a class="contact-btn" href="tel:${escapeHtml(item.contact.replace(/[^0-9]/g, ""))}">📞 Hubungi pemilik</a>
      <button class="save-btn" type="button" data-fav-detail="${item.id}">${active ? "♥ Tersimpan" : "♡ Simpan favorit"}</button>
    </div>`;
  detailDialog.showModal();
}

function syncCityOptions() {
  const cities = [...new Set(allKos().map((k) => k.city))].sort();
  const current = citySelect.value;
  citySelect.innerHTML = `<option value="">Semua kota</option>${cities.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("")}`;
  citySelect.value = cities.includes(current) ? current : "";
}

listings.addEventListener("click", (event) => {
  const favButton = event.target.closest("[data-fav]");
  if (favButton) { toggleFavorite(Number(favButton.dataset.fav)); return; }
  const detailButton = event.target.closest("[data-id]");
  if (detailButton) {
    const item = allKos().find((k) => k.id === Number(detailButton.dataset.id));
    if (item) openDetail(item);
  }
});

detailContent.addEventListener("click", (event) => {
  const button = event.target.closest("[data-fav-detail]");
  if (button) { toggleFavorite(Number(button.dataset.favDetail)); openDetail(allKos().find((k) => k.id === Number(button.dataset.favDetail))); }
});

form.addEventListener("input", render);
form.addEventListener("change", render);
form.addEventListener("reset", () => requestAnimationFrame(render));

favNav.addEventListener("click", () => {
  favOnlyInput.checked = !favOnlyInput.checked;
  render();
  document.getElementById("daftar").scrollIntoView({ behavior: "smooth" });
});

el("emptyReset").addEventListener("click", () => form.reset());

el("addBtn").addEventListener("click", () => addDialog.showModal());

addForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(addForm);
  const name = String(data.get("name")).trim();
  const city = String(data.get("city")).trim();
  const item = {
    id: Date.now(),
    name,
    city,
    area: String(data.get("area")).trim() || city,
    distance: Number(data.get("distance")) || 10,
    price: Number(data.get("price")),
    type: String(data.get("type")),
    rating: 4.5,
    reviews: 0,
    facilities: data.getAll("facility"),
    theme: Math.floor(Math.random() * 6) + 1,
    contact: String(data.get("contact")).trim() || "-",
    note: String(data.get("note")).trim() || "Data kos yang ditambahkan pengguna untuk keperluan tugas."
  };
  customKos.push(item);
  store.set(KEYS.custom, customKos);
  addForm.reset();
  addDialog.close();
  syncCityOptions();
  render();
  toast(`"${name}" berhasil ditambahkan`);
});

document.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", () => detailDialog.close()));
document.querySelectorAll("[data-close-add]").forEach((button) => button.addEventListener("click", () => addDialog.close()));
[detailDialog, addDialog].forEach((dialog) => dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
}));

const navToggle = el("navToggle");
const mainNav = el("mainNav");
navToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});
mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}));

syncCityOptions();
render();
