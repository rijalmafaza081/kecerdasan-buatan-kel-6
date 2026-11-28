// Data contoh untuk prototype tugas di Jawa Tengah. Bukan iklan kos nyata.
const kosList = [
  {
    id: 1,
    name: "Kos Pagar Emas",
    area: "Semarang",
    distance: 5,
    price: 1250000,
    type: "Putri",
    rating: 4.8,
    facilities: ["Wi-Fi", "AC", "Laundry"],
    contact: "0812-0000-1001",
    note: "Dekat area Tembalang, jalan kaki ke kampus, ada akses jam 5 pagi untuk berangkat kuliah."
  },
  {
    id: 2,
    name: "Kos Melati 2",
    area: "Surakarta",
    distance: 8,
    price: 950000,
    type: "Putra",
    rating: 4.5,
    facilities: ["Wi-Fi", "Parkir"],
    contact: "0812-0000-1002",
    note: "Lingkungan tenang, dekat halte angkutan kota dan area kampus UNS."
  },
  {
    id: 3,
    name: "Griya Mahasiswa",
    area: "Salatiga",
    distance: 10,
    price: 1500000,
    type: "Campur",
    rating: 4.7,
    facilities: ["Wi-Fi", "AC", "Laundry", "Parkir"],
    contact: "0812-0000-1003",
    note: "Ada ruang belajar bersama dan area diskusi kelompok, dekat kampus UKSW."
  },
  {
    id: 4,
    name: "Kos Bintang Timur",
    area: "Semarang",
    distance: 3,
    price: 1750000,
    type: "Putri",
    rating: 4.9,
    facilities: ["Wi-Fi", "AC", "Laundry"],
    contact: "0812-0000-1004",
    note: "Paling dekat kampus, cocok untuk kelas pagi dan jadwal padat."
  },
  {
    id: 5,
    name: "Kos Hemat Raya",
    area: "Kudus",
    distance: 20,
    price: 650000,
    type: "Campur",
    rating: 4.1,
    facilities: ["Wi-Fi", "Parkir"],
    contact: "0812-0000-1005",
    note: "Harga ramah kantong, perlu angkutan atau tumpangan ke kampus."
  },
  {
    id: 6,
    name: "Rumah Kos Cendana",
    area: "Pekalongan",
    distance: 12,
    price: 2100000,
    type: "Putra",
    rating: 4.6,
    facilities: ["Wi-Fi", "AC", "Laundry", "Parkir"],
    contact: "0812-0000-1006",
    note: "Kamar luas dengan meja belajar dan akses 24 jam."
  },
  {
    id: 7,
    name: "Kos Diraja",
    area: "Demak",
    distance: 14,
    price: 1100000,
    type: "Putri",
    rating: 4.3,
    facilities: ["Wi-Fi", "Laundry"],
    contact: "0812-0000-1007",
    note: "Dekat laundry dan minimarket, jalan ke kampus sekitar 15 menit."
  },
  {
    id: 8,
    name: "Kos Taman Siswa",
    area: "Jepara",
    distance: 16,
    price: 800000,
    type: "Campur",
    rating: 4.2,
    facilities: ["Parkir"],
    contact: "0812-0000-1008",
    note: "Pilihan budget menengah dengan halaman yang adem."
  }
];

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
});

const form = document.getElementById("filterForm");
const keywordInput = document.getElementById("keyword");
const areaSelect = document.getElementById("area");
const budgetInput = document.getElementById("budget");
const budgetValue = document.getElementById("budgetValue");
const sortSelect = document.getElementById("sort");
const listings = document.getElementById("listings");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const dialog = document.getElementById("detailDialog");
const detailContent = document.getElementById("detailContent");

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function getFilteredKos() {
  const keyword = keywordInput.value.trim().toLowerCase();
  const area = areaSelect.value;
  const maxPrice = Number(budgetInput.value);
  const required = [...form.querySelectorAll('input[name="facility"]:checked')].map((el) => el.value);
  const sort = sortSelect.value;

  const result = kosList.filter((item) => {
    const haystack = `${item.name} ${item.area} ${item.type} ${item.facilities.join(" ")}`.toLowerCase();
    return (
      (!keyword || haystack.includes(keyword)) &&
      (!area || item.area === area) &&
      item.price <= maxPrice &&
      required.every((facility) => item.facilities.includes(facility))
    );
  });

  if (sort === "harga") result.sort((a, b) => a.price - b.price);
  if (sort === "jarak") result.sort((a, b) => a.distance - b.distance);
  if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
  if (sort === "rekomendasi") result.sort((a, b) => b.rating - a.rating || a.distance - b.distance);

  return result;
}

function cardTemplate(item) {
  return `
    <article class="card">
      <div class="card-head">
        <h4>${escapeHtml(item.name)}</h4>
        <span class="card-type type-${item.type.toLowerCase()}">${escapeHtml(item.type)}</span>
      </div>
      ${item.rating >= 4.8 ? '<span class="card-badge">★ Pilihan teratas</span>' : ""}
      <p class="card-loc">📍 ${escapeHtml(item.area)} · ${item.distance} menit ke kampus · ★ ${item.rating}</p>
      <div class="tags">${item.facilities.map((f) => `<span>${escapeHtml(f)}</span>`).join("")}</div>
      <div class="card-foot">
        <span class="price">${rupiah.format(item.price)}<small>per bulan</small></span>
        <button class="card-btn" type="button" data-id="${item.id}">Lihat detail</button>
      </div>
    </article>`;
}

function render() {
  const items = getFilteredKos();
  listings.innerHTML = items.map(cardTemplate).join("");
  resultCount.textContent = `Menampilkan ${items.length} kos`;
  emptyState.hidden = items.length !== 0;
}

function openDetail(item) {
  detailContent.innerHTML = `
    <h3 id="detailTitle">${escapeHtml(item.name)}</h3>
    <p class="muted">${escapeHtml(item.area)} · ${item.distance} menit ke kampus · ${escapeHtml(item.type)}</p>
    <div class="detail-price">${rupiah.format(item.price)}<small> / bulan</small></div>
    <p>${escapeHtml(item.note)}</p>
    <strong>Fasilitas:</strong>
    <ul class="detail-list">${item.facilities.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}</ul>
    <p class="muted">Kontak contoh: ${escapeHtml(item.contact)}</p>
    <a class="contact-btn" href="tel:${escapeHtml(item.contact.replace(/[^0-9]/g, ""))}">Hubungi pemilik</a>`;
  dialog.showModal();
}

form.addEventListener("input", () => {
  budgetValue.textContent = rupiah.format(Number(budgetInput.value));
  render();
});

form.addEventListener("reset", () => {
  requestAnimationFrame(() => {
    budgetValue.textContent = rupiah.format(Number(budgetInput.value));
    render();
  });
});

listings.addEventListener("click", (event) => {
  const button = event.target.closest("[data-id]");
  if (!button) return;
  const item = kosList.find((kos) => kos.id === Number(button.dataset.id));
  if (item) openDetail(item);
});

document.querySelector("[data-demo-detail]").addEventListener("click", () => {
  const top = [...kosList].sort((a, b) => b.rating - a.rating)[0];
  openDetail(top);
});
document.querySelector("[data-close]").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

render();
