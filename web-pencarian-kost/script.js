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

// Foto kamar contoh (Unsplash) — ganti dengan foto asli dengan menyimpan file
// di folder `assets/` lalu ubah daftar ini, contoh: "assets/kos-1.jpg".
const KOS_PHOTOS = [
  "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&h=620&q=75",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&h=620&q=75",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&h=620&q=75",
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&h=620&q=75",
  "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&h=620&q=75",
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&h=620&q=75",
  "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=900&h=620&q=75",
  "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&h=620&q=75",
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&h=620&q=75",
  "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=900&h=620&q=75",
  "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&h=620&q=75",
  "https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=900&h=620&q=75"
];

function photoFor(item) {
  const id = Number(item?.id);
  if (Number.isFinite(id) && id >= 1 && id <= KOS_PHOTOS.length) return KOS_PHOTOS[id - 1];
  const theme = Number(item?.theme) || 1;
  return KOS_PHOTOS[(theme - 1) % KOS_PHOTOS.length];
}

function photoStyle(item) {
  return `style="--photo:url('${photoFor(item)}')"`;
}

const rupiah = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
const KEYS = { favorites: "kostkampus:favorites", custom: "kostkampus:custom", orders: "kostkampus:orders", owners: "kostkampus:owners" };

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
let orders = store.get(KEYS.orders, []);
let currentCheckout = null;
let checkoutTimer = null;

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
const orderNav = el("orderNav");
const orderCount = el("orderCount");
const checkoutDialog = el("checkoutDialog");
const checkoutContent = el("checkoutContent");
const ordersDialog = el("ordersDialog");
const ordersContent = el("ordersContent");
const ownerDialog = el("ownerDialog");
const ownerForm = el("ownerForm");
const mobileCta = el("mobileCta");

const PAYMENT_METHODS = [
  { id: "bca", icon: "🏦", name: "Virtual Account BCA", desc: "Transfer via rekening virtual" },
  { id: "bni", icon: "🏦", name: "Virtual Account BNI", desc: "Transfer via rekening virtual" },
  { id: "qris", icon: "📷", name: "QRIS", desc: "Scan dengan aplikasi apa saja" },
  { id: "gopay", icon: "🟢", name: "GoPay", desc: "Bayar dari aplikasi Gojek" },
  { id: "ovo", icon: "🟣", name: "OVO", desc: "Bayar dari aplikasi OVO" },
  { id: "card", icon: "💳", name: "Kartu Kredit/Debit", desc: "Visa, Mastercard, atau GPN" }
];

let toastTimer;

/* ---------- Gateway: Midtrans Snap sungguhan, dengan fallback simulasi ---------- */
const gateway = { enabled: false, mode: "simulation", environment: "sandbox", clientKey: "", checked: false };
let snapPromise = null;
let statusTimer = null;

function updateGatewayBadge() {
  const badge = el("gatewayStatus");
  if (!badge) return;
  if (gateway.enabled) {
    badge.textContent = `● Midtrans ${gateway.environment} aktif — pembayaran diproses oleh Midtrans`;
    badge.classList.add("gateway-live");
  } else {
    badge.textContent = "ⓘ Mode simulasi — tidak ada transaksi uang nyata.";
    badge.classList.remove("gateway-live");
  }
}

function loadSnap() {
  if (window.snap) return Promise.resolve(window.snap);
  if (snapPromise) return snapPromise;
  snapPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = gateway.environment === "production"
      ? "https://app.midtrans.com/snap/snap.js"
      : "https://app.sandbox.midtrans.com/snap/snap.js";
    script.setAttribute("data-client-key", gateway.clientKey);
    script.onload = () => window.snap ? resolve(window.snap) : reject(new Error("Snap gagal dimuat"));
    script.onerror = () => reject(new Error("Gagal memuat script Midtrans Snap"));
    document.head.appendChild(script);
  });
  return snapPromise;
}

async function initGateway() {
  // Preview statis (file://, oc-preview://, htmlpreview) tidak punya API, jadi pakai simulasi.
  if (!/^https?:$/.test(location.protocol) || location.hostname.endsWith("htmlpreview.github.io")) {
    gateway.checked = true;
    updateGatewayBadge();
    return;
  }
  try {
    const response = await fetch("api/config", { cache: "no-store" });
    if (!response.ok) throw new Error("config tidak tersedia");
    const config = await response.json();
    gateway.enabled = Boolean(config.enabled);
    gateway.mode = config.mode || (gateway.enabled ? "midtrans" : "simulation");
    gateway.environment = config.environment || "sandbox";
    gateway.clientKey = config.clientKey || "";
    if (gateway.enabled && gateway.clientKey) await loadSnap();
  } catch {
    gateway.enabled = false;
    gateway.mode = "simulation";
  }
  gateway.checked = true;
  updateGatewayBadge();
}

async function fetchGatewayStatus(orderId) {
  const response = await fetch(`api/status?orderId=${encodeURIComponent(orderId)}`, { cache: "no-store" });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Gagal mengecek status");
  return data;
}

function applyGatewayResult(result, status) {
  if (!currentCheckout) return;
  stopTimer();
  stopStatusPolling();
  currentCheckout.gatewayResult = result;
  updateOrderStatus(status);
  currentCheckout.step = 3;
  renderCheckout();
  toast(status === "paid" ? "Pembayaran Midtrans berhasil ✓" : "Pembayaran Midtrans masih menunggu");
}

function startStatusPolling() {
  stopStatusPolling();
  statusTimer = setInterval(async () => {
    const orderId = currentCheckout?.orderId;
    if (!orderId || currentCheckout?.mode !== "real") return stopStatusPolling();
    try {
      const status = await fetchGatewayStatus(orderId);
      if (status.status === "paid" || status.status === "expired") {
        applyGatewayResult(status, status.status);
      }
    } catch { /* abaikan gagal sementara */ }
  }, 15000);
}

function stopStatusPolling() {
  if (statusTimer) { clearInterval(statusTimer); statusTimer = null; }
}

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
      <div class="card-banner theme-${item.theme}" ${photoStyle(item)}>
        <span class="city-chip">📍 ${escapeHtml(item.city)}</span>
        <button class="heart ${active ? "active" : ""}" type="button" data-fav="${item.id}"
          aria-pressed="${active}" aria-label="${active ? "Hapus dari" : "Simpan ke"} favorit">${active ? "♥" : "♡"}</button>
        <span class="verified-chip">✓ Terverifikasi</span>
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
  orderCount.textContent = orders.length;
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
    <div class="detail-banner theme-${item.theme}" ${photoStyle(item)}></div>
    <h3 id="detailTitle">${escapeHtml(item.name)}</h3>
    <span class="verified-inline">✓ Terverifikasi</span>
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
      <button class="pay-btn" type="button" data-pay="${item.id}">💳 Booking &amp; Bayar</button>
      <a class="contact-btn" href="tel:${escapeHtml(item.contact.replace(/[^0-9]/g, ""))}">📞 Hubungi pemilik</a>
      <button class="save-btn" type="button" data-fav-detail="${item.id}">${active ? "♥ Tersimpan" : "♡ Simpan favorit"}</button>
    </div>`;
  detailDialog.showModal();
}

/* ---------- Payment gateway simulasi (untuk tugas, tanpa transaksi nyata) ---------- */
const ADMIN_FEE = 25000;

function stopTimer() {
  if (checkoutTimer) { clearInterval(checkoutTimer); checkoutTimer = null; }
}

function generateVA() {
  return "8808" + Array.from({ length: 10 }, () => Math.floor(Math.random() * 10)).join("");
}

function pseudoQr(seed) {
  const size = 21;
  let hash = 0;
  for (const char of String(seed)) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  const random = () => { hash = (hash * 1664525 + 1013904223) >>> 0; return hash / 4294967296; };
  let modules = "";
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      let on;
      if ((row < 7 && col < 7) || (row < 7 && col > size - 8) || (row > size - 8 && col < 7)) {
        const x = col < 7 ? col : col - size + 7;
        const y = row < 7 ? row : row - size + 7;
        on = x === 0 || x === 6 || y === 0 || y === 6 || (x >= 2 && x <= 4 && y >= 2 && y <= 4);
      } else {
        on = random() > 0.52;
      }
      modules += `<i class="${on ? "on" : ""}"></i>`;
    }
  }
  return modules;
}

function checkoutSteps(active) {
  const labels = ["Pilih metode", "Bayar", "Selesai"];
  return `<div class="checkout-steps">${labels.map((label, index) => {
    const n = index + 1;
    const cls = n < active ? "done" : n === active ? "active" : "";
    return `<span class="cs-step ${cls}"><span>${n < active ? "✓" : n}</span>${label}</span>${index < 2 ? '<i class="cs-line"></i>' : ""}`;
  }).join("")}</div>`;
}

function createPendingOrder(orderId = null) {
  if (!currentCheckout || currentCheckout.orderId) return;
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const id = orderId || `KK-${stamp}-${Math.floor(1000 + Math.random() * 9000)}`;
  currentCheckout.orderId = id;
  orders.unshift({
    id,
    itemId: currentCheckout.item.id,
    kosName: currentCheckout.item.name,
    city: currentCheckout.item.city,
    price: currentCheckout.item.price,
    total: currentCheckout.item.price + ADMIN_FEE,
    method: currentCheckout.method,
    customer: { ...currentCheckout.customer },
    va: currentCheckout.va,
    mode: currentCheckout.mode,
    status: "pending",
    createdAt: new Date().toISOString()
  });
  store.set(KEYS.orders, orders);
  render();
}

function updateOrderStatus(status) {
  const order = orders.find((o) => o.id === currentCheckout?.orderId);
  if (order) {
    order.status = status;
    if (status === "paid") order.paidAt = new Date().toISOString();
    store.set(KEYS.orders, orders);
  }
  if (currentCheckout) currentCheckout.status = status;
  render();
}

function openCheckout(item, existingOrder = null) {
  stopTimer();
  stopStatusPolling();
  const mode = existingOrder?.mode || (gateway.enabled ? "real" : "simulation");
  currentCheckout = {
    item,
    mode,
    step: existingOrder ? 2 : 1,
    method: existingOrder?.method || null,
    customer: existingOrder?.customer ? { ...existingOrder.customer } : { name: "", email: "", phone: "" },
    va: existingOrder?.va || generateVA(),
    endTime: Date.now() + 15 * 60 * 1000,
    orderId: existingOrder?.id || null,
    status: existingOrder?.status || "pending",
    gatewayResult: null
  };
  if (existingOrder) createPendingOrder(existingOrder.id);
  checkoutDialog.showModal();
  renderCheckout();
}

function paymentInstruction(c) {
  const method = PAYMENT_METHODS.find((m) => m.id === c.method) || PAYMENT_METHODS[0];
  const total = c.item.price + ADMIN_FEE;
  if (c.method === "bca" || c.method === "bni") {
    return `<div class="va-box"><div><small>Nomor Virtual Account</small><div class="va-number">${escapeHtml(c.va)}</div></div><button class="copy-btn" type="button" data-copy="${escapeHtml(c.va)}">Salin</button></div>
      <ol><li>Buka aplikasi mobile banking / ATM</li><li>Pilih menu Transfer → Virtual Account</li><li>Masukkan nomor di atas dan nominal ${rupiah.format(total)}</li></ol>`;
  }
  if (c.method === "qris") {
    return `<div class="qr-wrap"><div class="qr-modules">${pseudoQr(c.va + c.orderId)}</div><span class="qr-caption">Scan QRIS ini untuk membayar <strong>${rupiah.format(total)}</strong></span></div>`;
  }
  if (c.method === "gopay" || c.method === "ovo") {
    return `<div class="ewallet-box"><span>Buka aplikasi <strong>${escapeHtml(method.name)}</strong> Anda.</span><span>Kirim pembayaran ke nomor <strong>${escapeHtml(c.customer.phone || "08xxxxxxxxxx")}</strong>.</span><span>Total tagihan: <strong>${rupiah.format(total)}</strong></span></div>
      <ol><li>Pastikan saldo mencukupi</li><li>Konfirmasi pembayaran di aplikasi</li><li>Klik tombol simulasi di bawah setelah selesai</li></ol>`;
  }
  return `<div class="card-pay-grid"><label class="wide">Nomor kartu<input id="cardNumber" inputmode="numeric" placeholder="0000 0000 0000 0000" /></label><label>Berlaku s/d<input placeholder="MM/YY" /></label><label>CVV<input inputmode="numeric" placeholder="123" /></label></div>
    <ol><li>Isi data kartu Anda (contoh saja, jangan pakai data asli)</li><li>Klik tombol simulasi untuk menyelesaikan pembayaran</li></ol>`;
}

async function startRealCheckout() {
  const submit = checkoutContent.querySelector('#checkoutForm [type="submit"]');
  if (submit) { submit.disabled = true; submit.textContent = "Menyiapkan pembayaran…"; }

  try {
    const response = await fetch("api/create-transaction", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        item: currentCheckout.item,
        customer: currentCheckout.customer,
        method: currentCheckout.method
      })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Gagal membuat transaksi Midtrans");

    createPendingOrder(data.orderId);
    currentCheckout.snapToken = data.token;
    currentCheckout.step = 2;
    renderCheckout();

    payWithSnap(data.token);
  } catch (error) {
    if (submit && submit.isConnected) { submit.disabled = false; submit.textContent = "Lanjut bayar →"; }
    toast(error.message || "Gagal memulai pembayaran");
  }
}

// Dialog situs memakai <dialog> (selalu di lapisan paling atas browser), sehingga popup
// Snap akan tertutup dialog. Jadi tutup dialog dulu, buka Snap, lalu tampilkan lagi dialognya.
function payWithSnap(token) {
  const reopen = () => {
    if (!currentCheckout || checkoutDialog.open) return;
    checkoutDialog.showModal();
    renderCheckout();
  };
  loadSnap()
    .then((snap) => {
      if (checkoutDialog.open) checkoutDialog.close();
      snap.pay(token, {
        onSuccess: (result) => { applyGatewayResult(result, "paid"); reopen(); },
        onPending: (result) => { applyGatewayResult(result, "pending"); reopen(); },
        onError: () => { toast("Pembayaran Midtrans gagal, silakan coba lagi"); reopen(); },
        onClose: () => { if (currentCheckout?.step !== 3) toast("Jendela pembayaran ditutup — cek status jika sudah bayar"); reopen(); }
      });
    })
    .catch((error) => {
      toast(error.message || "Gagal memuat Midtrans");
      reopen();
    });
}

async function checkPaymentStatus() {
  const c = currentCheckout;
  if (!c?.orderId) return;
  try {
    const data = await fetchGatewayStatus(c.orderId);
    c.gatewayResult = data;
    updateOrderStatus(data.status);
    if (data.status === "paid" || data.status === "expired") {
      stopStatusPolling();
      c.step = 3;
      renderCheckout();
      toast(data.status === "paid" ? "Pembayaran dikonfirmasi lunas ✓" : "Transaksi kedaluwarsa");
    } else {
      toast("Pembayaran masih menunggu konfirmasi");
      if (ordersDialog.open) renderOrders();
    }
  } catch (error) {
    toast(error.message || "Gagal mengecek status");
  }
}

function reopenPayment() {
  const token = currentCheckout?.snapToken;
  if (!token) { toast("Token pembayaran tidak tersedia, silakan buat pesanan baru"); return; }
  payWithSnap(token);
}

function renderCheckout() {
  const c = currentCheckout;
  if (!c) return;
  const method = PAYMENT_METHODS.find((m) => m.id === c.method);
  const total = c.item.price + ADMIN_FEE;
  let body = "";

  if (c.step === 1) {
    body = `<div class="summary-box">
        <div class="summary-row"><span>Kos</span><strong>${escapeHtml(c.item.name)}</strong></div>
        <div class="summary-row"><span>Lokasi</span><strong>${escapeHtml(c.item.area)}, ${escapeHtml(c.item.city)}</strong></div>
        <div class="summary-row"><span>Harga kos</span><strong>${rupiah.format(c.item.price)}</strong></div>
        <div class="summary-row"><span>Biaya layanan</span><strong>${rupiah.format(ADMIN_FEE)}</strong></div>
        <div class="summary-row total"><span>Total tagihan</span><b>${rupiah.format(total)}</b></div>
      </div>
      <form class="checkout-form" id="checkoutForm">
        <label>Nama lengkap<input name="customerName" required placeholder="Nama Anda" value="${escapeHtml(c.customer.name)}" /></label>
        <label>Email<input name="customerEmail" type="email" required placeholder="nama@email.com" value="${escapeHtml(c.customer.email)}" /></label>
        <label>Nomor HP<input name="customerPhone" required placeholder="08xxxxxxxxxx" value="${escapeHtml(c.customer.phone)}" /></label>
        <div class="form-label">Pilih metode pembayaran</div>
        <div class="method-grid">${PAYMENT_METHODS.map((m) => `<button class="method-card ${c.method === m.id ? "selected" : ""}" type="button" data-method="${m.id}"><strong>${m.icon} ${m.name}</strong><small>${m.desc}</small></button>`).join("")}</div>
        <div class="checkout-actions">
          <button class="btn btn-ghost" type="button" data-cancel>Batal</button>
          <button class="btn btn-primary" type="submit">Lanjut bayar →</button>
        </div>
      </form>`;
  } else if (c.step === 2) {
    if (c.mode === "real") {
      body = `<div class="pay-instruction">
          <h4>💳 Midtrans Checkout</h4>
          <div class="summary-row"><span>Total tagihan</span><strong>${rupiah.format(total)}</strong></div>
          <div class="summary-row"><span>ID pesanan</span><strong>${escapeHtml(c.orderId)}</strong></div>
          <p class="muted">Jendela pembayaran Midtrans sudah ditutup. Klik “Buka lagi pembayaran” untuk melanjutkan, atau “Cek status” jika sudah membayar.</p>
          <div class="checkout-actions">
            <button class="btn btn-ghost" type="button" data-back>← Kembali</button>
            <button class="btn btn-outline" type="button" data-reopen>Buka lagi pembayaran</button>
            <button class="btn btn-primary" type="button" data-check>Cek status</button>
          </div>
        </div>`;
    } else {
      body = `<div class="pay-instruction">
          <h4>${method ? method.name : "Metode pembayaran"}</h4>
          <div class="summary-row"><span>Total tagihan</span><strong>${rupiah.format(total)}</strong></div>
          ${paymentInstruction(c)}
          <div class="timer">⏱ Selesaikan dalam <b id="payTimer">15:00</b></div>
        </div>
        <div class="checkout-actions">
          <button class="btn btn-ghost" type="button" data-back>← Kembali</button>
          <button class="btn btn-primary" type="button" data-confirm>Simulasikan pembayaran ✓</button>
        </div>`;
    }
  } else {
    const success = c.status === "paid";
    const pending = c.status === "pending";
    const result = c.gatewayResult || {};
    const title = success ? "Pembayaran berhasil!" : pending ? "Pembayaran menunggu konfirmasi" : "Waktu pembayaran habis";
    const description = success
      ? "Pesanan kos Anda tersimpan di riwayat pesanan."
      : pending
        ? "Status akan berubah otomatis setelah Midtrans mengonfirmasi pembayaran."
        : "Silakan buat pesanan lagi untuk melanjutkan.";
    body = `<div class="success-box">
        <div class="success-icon">${success ? "✓" : pending ? "⏳" : "⏱"}</div>
        <h3>${title}</h3>
        <p>${description}</p>
        <div class="receipt">
          <div class="receipt-row"><span>ID Pesanan</span><strong>${escapeHtml(c.orderId || "-")}</strong></div>
          <div class="receipt-row"><span>Kos</span><strong>${escapeHtml(c.item.name)}</strong></div>
          <div class="receipt-row"><span>Metode</span><strong>${escapeHtml(method?.name || "-")}</strong></div>
          <div class="receipt-row"><span>Total</span><strong>${rupiah.format(total)}</strong></div>
          ${result.transaction_id ? `<div class="receipt-row"><span>ID transaksi</span><strong>${escapeHtml(result.transaction_id)}</strong></div>` : ""}
          ${result.payment_type ? `<div class="receipt-row"><span>Pembayaran</span><strong>${escapeHtml(result.payment_type)}</strong></div>` : ""}
          <div class="receipt-row"><span>Status</span><strong>${success ? "Lunas" : pending ? "Menunggu" : "Kedaluwarsa"}</strong></div>
        </div>
        <div class="checkout-actions">
          ${c.mode === "real" ? '<button class="btn btn-outline" type="button" data-check>Cek status</button>' : ""}
          <button class="btn btn-outline" type="button" data-orders>Lihat pesanan</button>
          <button class="btn btn-primary" type="button" data-done>Selesai</button>
        </div>
      </div>`;
  }

  const note = c.mode === "real"
    ? `ⓘ Transaksi diproses Midtrans (${gateway.environment}). Jangan masukkan data kartu di website ini — kartu diisi di halaman aman Midtrans.`
    : "ⓘ Mode simulasi — tidak ada transaksi uang nyata. Jangan gunakan data kartu asli.";
  checkoutContent.innerHTML = `<h3 id="checkoutTitle">Booking &amp; pembayaran</h3>${checkoutSteps(c.step)}<p class="checkout-note">${note}</p>${body}`;

  if (c.step === 2 && c.mode === "real") {
    startStatusPolling();
  }

  if (c.step === 2 && c.mode === "simulation") {
    stopTimer();
    const tick = () => {
      const remain = Math.max(0, c.endTime - Date.now());
      const minutes = String(Math.floor(remain / 60000)).padStart(2, "0");
      const seconds = String(Math.floor((remain % 60000) / 1000)).padStart(2, "0");
      const timerEl = el("payTimer");
      if (timerEl) timerEl.textContent = `${minutes}:${seconds}`;
      if (remain <= 0) {
        stopTimer();
        updateOrderStatus("expired");
        c.step = 3;
        renderCheckout();
        toast("Waktu pembayaran habis");
      }
    };
    tick();
    checkoutTimer = setInterval(tick, 1000);
  }
}

function copyText(text) {
  const done = () => toast("Nomor VA berhasil disalin");
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(done).catch(() => toast("Gagal menyalin, silakan pilih manual"));
  else {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); done(); } catch { toast("Gagal menyalin, silakan pilih manual"); }
    area.remove();
  }
}

function renderOrders() {
  const note = gateway.enabled
    ? "Pesanan Midtrans tersimpan di browser ini. Status terbaru diambil langsung dari Midtrans."
    : "Pesanan simulasi tersimpan di browser ini.";
  ordersContent.innerHTML = `<h3 id="ordersTitle">Riwayat pesanan</h3><p class="muted">${note}</p>
    <div class="orders-list">${orders.length ? orders.map((order) => {
      const label = order.status === "paid" ? "Lunas" : order.status === "expired" ? "Kedaluwarsa" : "Menunggu pembayaran";
      const cls = order.status === "paid" ? "status-paid" : order.status === "expired" ? "status-expired" : "status-pending";
      return `<article class="order-item">
        <div class="order-head"><div><strong>${escapeHtml(order.id)}</strong><small>${escapeHtml(order.kosName)} · ${escapeHtml(order.city)}</small></div><span class="status-pill ${cls}">${label}</span></div>
        <div class="order-meta"><span>Total: <b>${rupiah.format(order.total)}</b></span><span>Metode: <b>${escapeHtml(PAYMENT_METHODS.find((m) => m.id === order.method)?.name || "-")}</b></span><span>Mode: <b>${order.mode === "real" ? "Midtrans" : "Simulasi"}</b></span><span>Dibuat: <b>${new Date(order.createdAt).toLocaleDateString("id-ID")}</b></span></div>
        <div class="order-actions">${order.status === "pending" ? `<button type="button" data-resume="${escapeHtml(order.id)}">Lanjut bayar</button>` : ""}${order.mode === "real" ? `<button type="button" data-check-order="${escapeHtml(order.id)}">Cek status</button>` : ""}<button type="button" data-delete="${escapeHtml(order.id)}">Hapus</button></div>
      </article>`;
    }).join("") : '<div class="order-empty">Belum ada pesanan. Buka detail kos lalu klik <strong>Booking &amp; Bayar</strong>.</div>'}</div>`;
}

checkoutContent.addEventListener("click", (event) => {
  const c = currentCheckout;
  if (!c) return;
  const methodButton = event.target.closest("[data-method]");
  if (methodButton) {
    c.method = methodButton.dataset.method;
    checkoutContent.querySelectorAll("[data-method]").forEach((button) => button.classList.toggle("selected", button === methodButton));
    return;
  }
  const copyButton = event.target.closest("[data-copy]");
  if (copyButton) { copyText(copyButton.dataset.copy); return; }
  if (event.target.closest("[data-cancel]")) { checkoutDialog.close(); return; }
  if (event.target.closest("[data-back]")) { c.step = 1; stopTimer(); stopStatusPolling(); renderCheckout(); return; }
  if (event.target.closest("[data-reopen]")) { reopenPayment(); return; }
  if (event.target.closest("[data-check]")) { checkPaymentStatus(); return; }
  if (event.target.closest("[data-confirm]")) {
    stopTimer();
    updateOrderStatus("paid");
    c.step = 3;
    renderCheckout();
    toast("Pembayaran simulasi berhasil");
    return;
  }
  if (event.target.closest("[data-orders]")) { checkoutDialog.close(); renderOrders(); ordersDialog.showModal(); return; }
  if (event.target.closest("[data-done]")) { checkoutDialog.close(); }
});

checkoutContent.addEventListener("submit", (event) => {
  if (event.target.id !== "checkoutForm") return;
  event.preventDefault();
  const data = new FormData(event.target);
  currentCheckout.customer = {
    name: String(data.get("customerName")).trim(),
    email: String(data.get("customerEmail")).trim(),
    phone: String(data.get("customerPhone")).trim()
  };
  if (!currentCheckout.method) { toast("Pilih metode pembayaran dulu, ya"); return; }
  if (currentCheckout.mode === "real") { startRealCheckout(); return; }
  createPendingOrder();
  currentCheckout.step = 2;
  renderCheckout();
});

checkoutContent.addEventListener("input", (event) => {
  if (event.target.id === "cardNumber") {
    const digits = event.target.value.replace(/\D/g, "").slice(0, 16);
    event.target.value = digits.replace(/(.{4})/g, "$1 ").trim();
  }
});

ordersContent.addEventListener("click", async (event) => {
  const resume = event.target.closest("[data-resume]");
  if (resume) {
    const order = orders.find((o) => o.id === resume.dataset.resume);
    const item = order && allKos().find((k) => k.id === order.itemId);
    if (item) { ordersDialog.close(); openCheckout(item, order); }
    return;
  }
  const checkOrder = event.target.closest("[data-check-order]");
  if (checkOrder) {
    const order = orders.find((o) => o.id === checkOrder.dataset.checkOrder);
    if (!order) return;
    try {
      const data = await fetchGatewayStatus(order.id);
      order.status = data.status;
      store.set(KEYS.orders, orders);
      renderOrders();
      render();
      toast(data.status === "paid" ? "Pesanan dikonfirmasi lunas ✓" : data.status === "expired" ? "Transaksi kedaluwarsa" : "Pembayaran masih menunggu");
    } catch (error) {
      toast(error.message || "Gagal mengecek status");
    }
    return;
  }
  const remove = event.target.closest("[data-delete]");
  if (remove) {
    orders = orders.filter((o) => o.id !== remove.dataset.delete);
    store.set(KEYS.orders, orders);
    renderOrders();
    render();
    toast("Pesanan dihapus");
  }
});

orderNav.addEventListener("click", () => { renderOrders(); ordersDialog.showModal(); });
checkoutDialog.addEventListener("close", () => { stopTimer(); stopStatusPolling(); });
ordersDialog.addEventListener("close", () => { stopTimer(); stopStatusPolling(); });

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
  const payButton = event.target.closest("[data-pay]");
  if (payButton) {
    const item = allKos().find((k) => k.id === Number(payButton.dataset.pay));
    if (item) { detailDialog.close(); openCheckout(item); }
    return;
  }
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
    note: String(data.get("note")).trim() || "Data kos yang ditambahkan pengguna."
  };
  customKos.push(item);
  store.set(KEYS.custom, customKos);
  addForm.reset();
  addDialog.close();
  syncCityOptions();
  render();
  toast(`"${name}" berhasil ditambahkan`);
});

// Pengajuan verifikasi pemilik kos (mode demo: disimpan di perangkat).
const ownerBtn = el("ownerBtn");
if (ownerBtn && ownerDialog && ownerForm) {
  ownerBtn.addEventListener("click", () => ownerDialog.showModal());
  ownerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(ownerForm);
    const list = store.get(KEYS.owners, []);
    list.push({
      ownerName: String(data.get("ownerName") || "").trim(),
      kosName: String(data.get("kosName") || "").trim(),
      city: String(data.get("city") || "").trim(),
      phone: String(data.get("phone") || "").trim(),
      photo: String(data.get("photo") || "").trim(),
      note: String(data.get("note") || "").trim(),
      at: new Date().toISOString()
    });
    store.set(KEYS.owners, list);
    ownerForm.reset();
    ownerDialog.close();
    toast("Pengajuan diterima. Tim akan menghubungi Anda.");
  });
}

document.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", () => detailDialog.close()));
document.querySelectorAll("[data-close-add]").forEach((button) => button.addEventListener("click", () => addDialog.close()));
document.querySelectorAll("[data-close-checkout]").forEach((button) => button.addEventListener("click", () => checkoutDialog.close()));
document.querySelectorAll("[data-close-orders]").forEach((button) => button.addEventListener("click", () => ordersDialog.close()));
document.querySelectorAll("[data-close-owner]").forEach((button) => button.addEventListener("click", () => ownerDialog.close()));
[detailDialog, addDialog, checkoutDialog, ordersDialog, ownerDialog].forEach((dialog) => dialog.addEventListener("click", (event) => {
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
initGateway();

/* ---------- Visual polish: header, tombol ke atas, animasi reveal ---------- */
const siteHeader = document.getElementById("siteHeader");
if (siteHeader) {
  const syncHeader = () => siteHeader.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", syncHeader, { passive: true });
  syncHeader();
}

const toTop = document.getElementById("toTop");
if (toTop) {
  const syncTop = () => toTop.classList.toggle("show", window.scrollY > 600);
  window.addEventListener("scroll", syncTop, { passive: true });
  syncTop();
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

// CTA bawah untuk HP: muncul setelah pengguna mulai menjelajah.
if (mobileCta) {
  const syncMobileCta = () => mobileCta.classList.toggle("show", window.scrollY > 420);
  window.addEventListener("scroll", syncMobileCta, { passive: true });
  syncMobileCta();
  mobileCta.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    if (mainNav) mainNav.classList.remove("open");
    if (navToggle) navToggle.setAttribute("aria-expanded", "false");
  }));
}

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealTargets = document.querySelectorAll(
    ".section-head, .problem-card, .solution-copy, .solution-visual, .filters, .step-grid article, .payment-banner, .payment-steps article, .voice-card, .owner-copy, .owner-visual, .owner-steps article, .faq-list, .cta"
  );
  if (revealTargets.length) {
    document.body.classList.add("reveal-ready");
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealTargets.forEach((target) => {
      target.setAttribute("data-reveal", "");
      revealObserver.observe(target);
    });
  }
}

// Pengaman: pastikan elemen yang sudah terlewati tetap tampil walau observer meleset.
function revealNearViewport() {
  if (!document.body.classList.contains("reveal-ready")) return;
  document.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((target) => {
    if (target.getBoundingClientRect().top < window.innerHeight * 0.92) target.classList.add("is-visible");
  });
}
window.addEventListener("scroll", revealNearViewport, { passive: true });
window.addEventListener("resize", revealNearViewport);
window.addEventListener("load", revealNearViewport);
revealNearViewport();
