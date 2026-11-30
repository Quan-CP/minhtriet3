// ===== CẤU HÌNH =====
const ZALO_PHONE = "0398069447";
const VISIBLE_LIMIT = 8;   // số sản phẩm/lượt xem ở list view
const HOME_PREVIEW = 4;    // số sản phẩm preview mỗi section ở home

// ===== DANH MỤC =====
const CATEGORIES = {
  all:       { label: "Tất cả",      icon: "🛍️" },
  phone:     { label: "Điện thoại",  icon: "📱" },
  laptop:    { label: "Laptop",      icon: "💻" },
  camera:    { label: "Máy ảnh",     icon: "📷" },
  monitor:   { label: "Màn hình",    icon: "🖥️" },
  mouse:     { label: "Chuột",       icon: "🖱️" },
  keyboard:  { label: "Bàn phím",    icon: "⌨️" },
  headphone: { label: "Tai nghe",    icon: "🎧" }
};


// ===== ICON DANH MỤC (SVG) =====
const ICON_PATHS = {
  all:       '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
  phone:     '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  laptop:    '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 20h20"/>',
  camera:    '<path d="M14.5 4h-5L8 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3.5"/>',
  monitor:   '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  mouse:     '<rect x="6" y="2" width="12" height="20" rx="6"/><path d="M12 6v4"/>',
  keyboard:  '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
  headphone: '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 15a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2zM3 15a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z"/>'
};
const iconSvg = k => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICON_PATHS[k] || ""}</svg>`;

// ===== DỮ LIỆU SẢN PHẨM =====
const products = [
  // ĐIỆN THOẠI
  { id: 1, category: "phone", name: "Vivo X90 Pro Plus", brand: "Vivo", price: 15990000, condition: 99, warranty: "3 tháng", international: false, note: "Full box, nguyên zin",
    images: ["https://picsum.photos/seed/vivo-x90-1/600/600","https://picsum.photos/seed/vivo-x90-2/600/600","https://picsum.photos/seed/vivo-x90-3/600/600","https://picsum.photos/seed/vivo-x90-4/600/600"] },
  { id: 2, category: "phone", name: "Huawei P60 Pro", brand: "Huawei", price: 13490000, condition: 98, serial: "356789101234562", warranty: "3 tháng", international: true, note: "Bản quốc tế, thiếu Google",
    images: ["https://picsum.photos/seed/huawei-p60-1/600/600","https://picsum.photos/seed/huawei-p60-2/600/600","https://picsum.photos/seed/huawei-p60-3/600/600","https://picsum.photos/seed/huawei-p60-4/600/600"] },
  { id: 3, category: "phone", name: "Xiaomi 13 Ultra", brand: "Xiaomi", price: 17290000, condition: 99, serial: "356789101234563", warranty: "3 tháng", international: false, note: "Full box, cáp zin",
    images: ["https://picsum.photos/seed/xiaomi-13u-1/600/600","https://picsum.photos/seed/xiaomi-13u-2/600/600","https://picsum.photos/seed/xiaomi-13u-3/600/600","https://picsum.photos/seed/xiaomi-13u-4/600/600"] },
  { id: 4, category: "phone", name: "Honor Magic5 Pro", brand: "Honor", price: 11990000, condition: 97, serial: "356789101234564", warranty: "3 tháng", international: false, note: "Màn hình xước nhẹ",
    images: ["https://picsum.photos/seed/honor-m5p-1/600/600","https://picsum.photos/seed/honor-m5p-2/600/600","https://picsum.photos/seed/honor-m5p-3/600/600","https://picsum.photos/seed/honor-m5p-4/600/600"] },
  { id: 5, category: "phone", name: "Oppo Find X6 Pro", brand: "Oppo", price: 14890000, condition: 99, serial: "356789101234565", warranty: "3 tháng", international: false, note: "Full box",
    images: ["https://picsum.photos/seed/oppo-x6p-1/600/600","https://picsum.photos/seed/oppo-x6p-2/600/600","https://picsum.photos/seed/oppo-x6p-3/600/600","https://picsum.photos/seed/oppo-x6p-4/600/600"] },
  { id: 6, category: "phone", name: "Vivo X100 Pro", brand: "Vivo", price: 18990000, condition: 99, serial: "356789101234566", warranty: "3 tháng", international: false, note: "Full box, mới 99%",
    images: ["https://picsum.photos/seed/vivo-x100p-1/600/600","https://picsum.photos/seed/vivo-x100p-2/600/600","https://picsum.photos/seed/vivo-x100p-3/600/600","https://picsum.photos/seed/vivo-x100p-4/600/600"] },
  { id: 7, category: "phone", name: "Xiaomi 14 Pro", brand: "Xiaomi", price: 16490000, condition: 98, serial: "356789101234567", warranty: "3 tháng", international: true, note: "Bản nội địa Trung",
    images: ["https://picsum.photos/seed/xiaomi-14p-1/600/600","https://picsum.photos/seed/xiaomi-14p-2/600/600","https://picsum.photos/seed/xiaomi-14p-3/600/600","https://picsum.photos/seed/xiaomi-14p-4/600/600"] },
  { id: 8, category: "phone", name: "Huawei Mate 60 Pro", brand: "Huawei", price: 19990000, condition: 99, serial: "356789101234568", warranty: "3 tháng", international: false, note: "Full box, cực hiếm",
    images: ["https://picsum.photos/seed/huawei-m60p-1/600/600","https://picsum.photos/seed/huawei-m60p-2/600/600","https://picsum.photos/seed/huawei-m60p-3/600/600","https://picsum.photos/seed/huawei-m60p-4/600/600"] },
  { id: 9, category: "phone", name: "Huawei Mate 90 Pro", brand: "Huawei", price: 19990000, condition: 99, serial: "356789101234569", warranty: "3 tháng", international: false, note: "Full box, cực hiếm",
    images: ["https://picsum.photos/seed/huawei-m90p-1/600/600","https://picsum.photos/seed/huawei-m90p-2/600/600","https://picsum.photos/seed/huawei-m90p-3/600/600","https://picsum.photos/seed/huawei-m90p-4/600/600"] },

  // LAPTOP
  { id: 10, category: "laptop", name: "MacBook Pro 14 M3", brand: "Apple", price: 42990000, condition: 99, serial: "FVFHN2XQ05", warranty: "6 tháng", international: false, note: "Like new, pin 98%, full box",
    images: ["https://picsum.photos/seed/mbp14-1/600/600","https://picsum.photos/seed/mbp14-2/600/600","https://picsum.photos/seed/mbp14-3/600/600"] },
  { id: 11, category: "laptop", name: "Dell XPS 13 Plus 9320", brand: "Dell", price: 27990000, condition: 97, serial: "DXPS9320VN01", warranty: "3 tháng", international: false, note: "i7-1260P / 16GB / 512GB",
    images: ["https://picsum.photos/seed/dell-xps-1/600/600","https://picsum.photos/seed/dell-xps-2/600/600"] },

  // MÁY ẢNH
  { id: 12, category: "camera", name: "Sony Alpha A7 III", brand: "Sony", price: 32990000, condition: 98, serial: "A7M3-4985721", warranty: "3 tháng", international: false, note: "Body + kit 28-70, shutter ~12k",
    images: ["https://picsum.photos/seed/sony-a7iii-1/600/600","https://picsum.photos/seed/sony-a7iii-2/600/600","https://picsum.photos/seed/sony-a7iii-3/600/600"] },
  { id: 13, category: "camera", name: "Canon EOS R6 Mark II", brand: "Canon", price: 48590000, condition: 99, serial: "EOSR6M2-0021834", warranty: "6 tháng", international: true, note: "Body only, full box",
    images: ["https://picsum.photos/seed/canon-r6ii-1/600/600","https://picsum.photos/seed/canon-r6ii-2/600/600"] },

  // MÀN HÌNH
  { id: 14, category: "monitor", name: "Dell UltraSharp U2723QE 4K", brand: "Dell", price: 8990000, condition: 99, serial: "U2723QE-CN-7721", warranty: "6 tháng", international: false, note: "27\" 4K IPS, full box",
    images: ["https://picsum.photos/seed/dell-u2723-1/600/600","https://picsum.photos/seed/dell-u2723-2/600/600"] },
  { id: 15, category: "monitor", name: "LG 27GP850-B 2K 165Hz", brand: "LG", price: 6490000, condition: 98, serial: "LG27GP850-0034", warranty: "3 tháng", international: false, note: "Nano IPS gaming 165Hz",
    images: ["https://picsum.photos/seed/lg-27gp850-1/600/600","https://picsum.photos/seed/lg-27gp850-2/600/600"] },

  // CHUỘT
  { id: 16, category: "mouse", name: "Logitech MX Master 3S", brand: "Logitech", price: 1990000, condition: 99, serial: "MX3S-2024-0123", warranty: "3 tháng", international: false, note: "Full box, kèm receiver",
    images: ["https://picsum.photos/seed/mx-master-1/600/600","https://picsum.photos/seed/mx-master-2/600/600"] },
  { id: 17, category: "mouse", name: "Razer DeathAdder V3 Pro", brand: "Razer", price: 2390000, condition: 97, serial: "RZ-DAV3P-8821", warranty: "3 tháng", international: false, note: "Chuột gaming không dây 63g",
    images: ["https://picsum.photos/seed/razer-dav3-1/600/600","https://picsum.photos/seed/razer-dav3-2/600/600"] },

  // BÀN PHÍM
  { id: 18, category: "keyboard", name: "Keychron K8 Pro", brand: "Keychron", price: 2190000, condition: 98, serial: "K8PRO-VN-0021", warranty: "3 tháng", international: false, note: "Hotswap, Bluetooth, full box",
    images: ["https://picsum.photos/seed/keychron-k8-1/600/600","https://picsum.photos/seed/keychron-k8-2/600/600"] },
  { id: 19, category: "keyboard", name: "Akko 5075B Plus", brand: "Akko", price: 1290000, condition: 99, serial: "AKKO5075-0912", warranty: "3 tháng", international: false, note: "75% gasket, kèm switch lube",
    images: ["https://picsum.photos/seed/akko-5075-1/600/600","https://picsum.photos/seed/akko-5075-2/600/600"] },

  // TAI NGHE
  { id: 20, category: "headphone", name: "Sony WH-1000XM5", brand: "Sony", price: 5490000, condition: 98, serial: "WH1000XM5-0231", warranty: "3 tháng", international: false, note: "Full box, chống ồn đỉnh",
    images: ["https://picsum.photos/seed/sony-xm5-1/600/600","https://picsum.photos/seed/sony-xm5-2/600/600"] },
  { id: 21, category: "headphone", name: "Apple AirPods Pro 2", brand: "Apple", price: 4290000, condition: 97, serial: "APP2-2024-8821", warranty: "3 tháng", international: false, note: "USB-C, full box",
    images: ["https://picsum.photos/seed/airpods-pro2-1/600/600","https://picsum.photos/seed/airpods-pro2-2/600/600"] }
];

// ===== DOM =====
const productsSection = document.getElementById("products");
const homeView    = document.getElementById("homeView");
const listView    = document.getElementById("listView");
const listGrid    = document.getElementById("listGrid");
const listTitle   = document.getElementById("listTitle");
const backBtn     = document.getElementById("backBtn");
const resultCount = document.getElementById("resultCount");
const loadMoreWrap = document.getElementById("loadMoreWrap");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const searchInput = document.getElementById("search");
const brandFilter = document.getElementById("brandFilter");
const sortFilter  = document.getElementById("sortFilter");
const modal       = document.getElementById("modal");
const modalBody   = document.getElementById("modalBody");
const modalClose  = document.getElementById("modalClose");
const hamburger   = document.getElementById("hamburger");
const nav         = document.getElementById("nav");
const navBackdrop = document.getElementById("navBackdrop");
const bannerSlider = document.getElementById("bannerSlider");
const bannerTrack  = document.getElementById("bannerTrack");
const bannerDots   = document.getElementById("bannerDots");
const bannerPrev   = document.getElementById("bannerPrev");
const bannerNext   = document.getElementById("bannerNext");
const chipsEl      = document.getElementById("chips");
const showcase     = document.getElementById("showcase");

// ===== STATE =====
let viewMode = "home";
let currentCategory = "all";
let isExpanded = false;
let currentList = [];
let lastFocus = null;

// ===== HELPERS =====
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// Bỏ dấu tiếng Việt để tìm "dien thoai" ra "Điện thoại"
const norm = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase();
const debounce = (fn, ms = 150) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
const productById = new Map(products.map(p => [p.id, p]));
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const FALLBACK_IMG = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'><rect width='100%' height='100%' fill='%23eaefec'/><text x='50%' y='50%' text-anchor='middle' font-size='28' fill='%2313211a'>Chưa có ảnh</text></svg>";
function formatPrice(n) { return n.toLocaleString("vi-VN") + " ₫"; }
function serialLabel(cat) { return cat === "phone" ? "IMEI" : "S/N"; }
function getImages(p) {
  if (p.images && p.images.length > 0) return p.images;
  return Array.from({ length: 4 }, (_, i) => `https://picsum.photos/seed/phone-${p.id}-${i + 1}/600/600`);
}

// ===== RENDER 1 PRODUCT CARD =====
function renderProductCard(p) {
  const firstImage = getImages(p)[0];
  const catMeta = CATEGORIES[p.category] || { icon: "📦", label: "Khác" };
  const sLabel = serialLabel(p.category);

  return `
    <div class="product-card" data-id="${p.id}">
      <div class="product-thumb" role="button" tabindex="0" aria-label="Xem chi tiết ${esc(p.name)}">
        <img src="${firstImage}" alt="${esc(p.name)}" width="600" height="600" loading="lazy" decoding="async">
        <span class="badge">Máy ${p.condition}%</span>
        ${p.international ? '<span class="badge intl">Quốc tế</span>' : ""}
      </div>
      <div class="product-info">
        <span class="product-cat">${catMeta.label}</span>
        <div class="product-name">${esc(p.name)}</div>
        <div class="product-meta">${sLabel}: ${p.serial}</div>
        <div class="product-meta">BH: ${p.warranty}</div>
        <div class="product-price">${formatPrice(p.price)}</div>
        <div class="product-actions">
          <button class="btn btn-primary" data-action="detail" data-id="${p.id}">Chi tiết</button>
          <button class="btn btn-zalo" data-action="buy" data-id="${p.id}">Chat Zalo</button>
        </div>
      </div>
    </div>
  `;
}

// ===== RENDER HOME VIEW =====
function renderHomeView() {
  homeView.innerHTML = Object.entries(CATEGORIES)
    .filter(([key]) => key !== "all")
    .map(([key, meta]) => {
      const catProducts = products.filter(p => p.category === key);
      if (catProducts.length === 0) return "";
      const preview = catProducts.slice(0, HOME_PREVIEW);

      return `
        <div class="category-section" data-cat="${key}">
          <div class="category-header">
            <h2><span class="cat-icon">${iconSvg(key)}</span>${meta.label} <span class="count">${catProducts.length} sản phẩm</span></h2>
            <button class="view-all-btn" data-cat="${key}">
              Xem tất cả
            </button>
          </div>
          <div class="product-grid">
            ${preview.map(renderProductCard).join("")}
          </div>
        </div>
      `;
    })
    .join("");
}

function renderChips() {
  chipsEl.innerHTML = Object.entries(CATEGORIES).map(([k, m]) =>
    `<button type="button" class="chip" data-cat="${k}"><span class="chip-icon">${iconSvg(k)}</span>${m.label}</button>`).join("");
  updateChips();
}
function updateChips() {
  chipsEl.querySelectorAll(".chip").forEach(c => {
    const on = viewMode === "list" && c.dataset.cat === currentCategory;
    c.classList.toggle("active", on);
    c.setAttribute("aria-pressed", on);
  });
}

// ===== SWITCH VIEW =====
function setView(mode) {
  viewMode = mode;
  document.body.classList.toggle("view-list", mode === "list");
  updateChips();

  if (mode === "home") {
    homeView.classList.remove("hidden");
    listView.classList.add("hidden");
  } else {
    homeView.classList.add("hidden");
    listView.classList.remove("hidden");
    updateBrandOptions();
  }
}

// ===== CẬP NHẬT OPTION BỘ LỌC HÃNG =====
function updateBrandOptions() {
  const prev = brandFilter.value;
  const pool = products.filter(p =>
    currentCategory === "all" || p.category === currentCategory
  );
  const brands = [...new Set(pool.map(p => p.brand))].sort((a, b) => a.localeCompare(b));

  brandFilter.innerHTML =
    `<option value="all">Tất cả hãng</option>` +
    brands.map(b => `<option value="${b}">${b}</option>`).join("");

  brandFilter.value = brands.includes(prev) ? prev : "all";
}

// ===== UPDATE TITLE LIST VIEW =====
function updateListTitle() {
  if (currentCategory === "all") {
    const kw = searchInput.value.trim();
    listTitle.textContent = kw ? `Kết quả: "${kw}"` : "Tất cả sản phẩm";
  } else {
    const meta = CATEGORIES[currentCategory];
    listTitle.textContent = meta ? meta.label : "Sản phẩm";
  }
}

// ===== ENTER CATEGORY (từ nút Xem tất cả) =====
function enterCategory(cat) {
  currentCategory = cat;
  isExpanded = false;
  searchInput.value = "";
  brandFilter.value = "all";
  sortFilter.value = "default";

  setView("list");
  updateListTitle();
  applyFilters();

  productsSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ===== BACK TO HOME =====
function goHome() {
  currentCategory = "all";
  isExpanded = false;
  searchInput.value = "";
  brandFilter.value = "all";
  sortFilter.value = "default";

  setView("home");
  renderHomeView();

  productsSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

backBtn.addEventListener("click", goHome);

// ===== RENDER LIST VIEW =====
function renderList() {
  const total = currentList.length;
  const displayList = isExpanded ? currentList : currentList.slice(0, VISIBLE_LIMIT);

  if (total === 0) {
    listGrid.innerHTML = `<p class="empty-state">Không tìm thấy sản phẩm phù hợp. Thử từ khóa khác hoặc chọn "Tất cả".</p>`;
    resultCount.textContent = "";
    loadMoreWrap.classList.add("hidden");
    return;
  }

  resultCount.textContent = `Hiển thị ${displayList.length}/${total} sản phẩm`;
  listGrid.innerHTML = displayList.map(renderProductCard).join("");

  // Load more button
  if (total <= VISIBLE_LIMIT) {
    loadMoreWrap.classList.add("hidden");
  } else {
    loadMoreWrap.classList.remove("hidden");
    loadMoreBtn.innerHTML = isExpanded
      ? "Thu gọn"
      : `Xem thêm (còn ${total - displayList.length} sản phẩm)`;
  }
}

// ===== LỌC + SẮP XẾP =====
function applyFilters() {
  if (viewMode !== "list") return;

  let list = [...products];

  const kw = norm(searchInput.value.trim());
  if (kw) {
    list = list.filter(p => {
      const catLabel = norm(CATEGORIES[p.category]?.label || "");
      return norm(p.name).includes(kw)
        || norm(p.brand).includes(kw)
        || catLabel.includes(kw);
    });
  }

  if (currentCategory !== "all") {
    list = list.filter(p => p.category === currentCategory);
  }

  if (brandFilter.value !== "all") {
    list = list.filter(p => p.brand === brandFilter.value);
  }

  switch (sortFilter.value) {
    case "price-asc":      list.sort((a, b) => a.price - b.price); break;
    case "price-desc":     list.sort((a, b) => b.price - a.price); break;
    case "condition-desc": list.sort((a, b) => b.condition - a.condition); break;
  }

  currentList = list;
  updateListTitle();
  renderList();
}

// ===== CLICK TRONG SECTION SẢN PHẨM =====
productsSection.addEventListener("click", (e) => {
  // Nút "Xem tất cả"
  const viewAllBtn = e.target.closest(".view-all-btn");
  if (viewAllBtn) {
    enterCategory(viewAllBtn.dataset.cat);
    return;
  }

  // Card
  const card = e.target.closest(".product-card");
  if (!card) return;
  const product = productById.get(Number(card.dataset.id));
  if (!product) return;

  const btn = e.target.closest("button[data-action]");
  if (btn) {
    if (btn.dataset.action === "detail") openModal(product);
    else if (btn.dataset.action === "buy") handleBuy(product);
    return;
  }
  if (e.target.closest(".product-thumb")) openModal(product);
});

productsSection.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" && e.key !== " ") return;
  const thumb = e.target.closest(".product-thumb");
  if (!thumb) return;
  e.preventDefault();
  const p = productById.get(Number(thumb.closest(".product-card").dataset.id));
  if (p) openModal(p);
});

// ===== SEARCH: home → list tự động =====
searchInput.addEventListener("input", debounce(() => {
  const kw = searchInput.value.trim();

  if (viewMode === "home") {
    if (!kw) return;
    currentCategory = "all";
    isExpanded = false;
    setView("list");
  } else if (viewMode === "list" && !kw && currentCategory === "all"
             && brandFilter.value === "all" && sortFilter.value === "default") {
    // Xoá search khi đang ở list view "Tất cả" và không filter gì → về home
    setView("home");
    return;
  }

  applyFilters();
}));

brandFilter.addEventListener("change", applyFilters);
sortFilter.addEventListener("change", applyFilters);

// ===== LOAD MORE / THU GỌN =====
loadMoreBtn.addEventListener("click", () => {
  isExpanded = !isExpanded;
  renderList();
  if (!isExpanded) {
    productsSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});

// ===== MODAL =====
function openModal(p) {
  const images = getImages(p);
  const catMeta = CATEGORIES[p.category] || { icon: "📦", label: "Khác" };
  const sLabel = serialLabel(p.category);

  modalBody.innerHTML = `
    <h2 id="modalTitle">${esc(p.name)}</h2>
    <div class="gallery">
      <div class="gallery-main">
        <img id="modalMainImage" src="${images[0]}" alt="${p.name}">
      </div>
      <div class="gallery-thumbs">
        ${images.map((src, i) => `
          <img src="${src}" alt="${p.name} - ảnh ${i + 1}"
               class="thumb ${i === 0 ? "active" : ""}" data-index="${i}">
        `).join("")}
      </div>
    </div>
    <div class="modal-row"><span>Loại</span><strong>${catMeta.label}</strong></div>
    <div class="modal-row"><span>Hãng</span><strong>${p.brand}</strong></div>
    <div class="modal-row"><span>Tình trạng</span><strong>${p.condition}%</strong></div>
    <div class="modal-row"><span>${sLabel}</span><strong>${p.serial}</strong></div>
    <div class="modal-row"><span>Bảo hành</span><strong>${p.warranty}</strong></div>
    <div class="modal-row"><span>Xuất xứ</span><strong>${p.international ? "Quốc tế" : "Chính hãng"}</strong></div>
    <div class="modal-row"><span>Ghi chú</span><strong>${p.note}</strong></div>
    <div class="modal-price">${formatPrice(p.price)}</div>
    <button class="btn btn-zalo" style="width:100%;padding:12px;"
            data-action="modal-buy" data-id="${p.id}">Chat Zalo để đặt mua</button>
  `;

  const mainImg = document.getElementById("modalMainImage");
  const thumbs = modalBody.querySelectorAll(".gallery-thumbs img");
  thumbs.forEach(thumb => {
    thumb.addEventListener("click", () => {
      mainImg.src = thumb.src;
      thumbs.forEach(t => t.classList.remove("active"));
      thumb.classList.add("active");
    });
  });

  lastFocus = document.activeElement;
  modal.classList.add("open");
  modal.setAttribute("aria-labelledby", "modalTitle");
  modalClose.focus();
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const wasOpen = modal.classList.contains("open");
  modal.classList.remove("open");
  if (wasOpen && lastFocus) lastFocus.focus();
  if (!nav.classList.contains("open")) document.body.style.overflow = "";
}
modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

// ===== ZALO =====
function handleBuy(p) {
  const catMeta = CATEGORIES[p.category] || { icon: "📦", label: "Khác" };
  const sLabel = serialLabel(p.category);
  const message = encodeURIComponent(
    `Xin chào, tôi muốn đặt mua:\n` +
    `${catMeta.icon} ${p.name}\n` +
    `💰 Giá: ${formatPrice(p.price)}\n` +
    `🔑 ${sLabel}: ${p.serial}\n` +
    `Tình trạng: ${p.condition}%`
  );
  window.open(`https://zalo.me/${ZALO_PHONE}?text=${message}`, "_blank", "noopener");
}
modalBody.addEventListener("click", (e) => {
  const b = e.target.closest('[data-action="modal-buy"]');
  const p = b && productById.get(Number(b.dataset.id));
  if (p) { closeModal(); handleBuy(p); }
});
window.handleBuyFromModal = function (id) {
  const p = products.find(x => x.id === id);
  if (p) { closeModal(); handleBuy(p); }
};

// ===== KEYBOARD =====
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeModal(); return; }
  if (!modal.classList.contains("open")) return;
  if (e.key === "Tab") {
    const f = [...modal.querySelectorAll("button, [tabindex]:not([tabindex='-1'])")].filter(el => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    return;
  }

  const thumbs = modalBody.querySelectorAll(".gallery-thumbs img");
  const mainImg = document.getElementById("modalMainImage");
  if (!mainImg || thumbs.length === 0) return;

  const current = [...thumbs].findIndex(t => t.classList.contains("active"));
  let next = current;
  if (e.key === "ArrowRight") next = (current + 1) % thumbs.length;
  if (e.key === "ArrowLeft")  next = (current - 1 + thumbs.length) % thumbs.length;

  if (next !== current) {
    mainImg.src = thumbs[next].src;
    thumbs.forEach(t => t.classList.remove("active"));
    thumbs[next].classList.add("active");
  }
});

// ===== HAMBURGER HEADER =====
function openNav() {
  nav.classList.add("open");
  hamburger.classList.add("active");
  hamburger.setAttribute("aria-expanded", "true");
  navBackdrop.classList.add("show");
  document.body.style.overflow = "hidden";
}
function closeNav() {
  nav.classList.remove("open");
  hamburger.classList.remove("active");
  hamburger.setAttribute("aria-expanded", "false");
  navBackdrop.classList.remove("show");
  if (!modal.classList.contains("open")) document.body.style.overflow = "";
}
hamburger.addEventListener("click", () => {
  nav.classList.contains("open") ? closeNav() : openNav();
});
navBackdrop.addEventListener("click", closeNav);
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", closeNav));

// ===== BANNER =====
const banners = [
  { image: "./img/861826553_122155113501130946_3123151001068508684_n.jpg",
    title: "Laptop cũ giá tốt", subtitle: "Giảm đến 40% — Bảo hành 6 tháng, đổi mới trong 7 ngày" },
  { image: "https://picsum.photos/seed/banner-flagship/1600/600",
    title: "Flagship chính hãng", subtitle: "iPhone · Samsung · Xiaomi — Hàng tuyển chọn, test kỹ" },
  { image: "https://picsum.photos/seed/banner-camera/1600/600",
    title: "Máy ảnh chuyên nghiệp", subtitle: "Sony · Canon · Fujifilm — Giá tốt nhất thị trường" },
  { image: "https://picsum.photos/seed/banner-gear/1600/600",
    title: "Phụ kiện Gaming", subtitle: "Chuột · Phím cơ · Tai nghe — Chính hãng, BH 3 tháng" }
];

const BANNER_AUTOPLAY_MS = 4500;
let bannerIndex = 0;
let bannerTimer = null;

function renderBanner() {
  bannerTrack.innerHTML = banners.map((b, i) => `
    <div class="banner-slide">
      <img src="${b.image}" alt="${b.title}" loading="${i === 0 ? "eager" : "lazy"}" width="1600" height="600" decoding="async"${i === 0 ? ' fetchpriority="high"' : ""}>
      <div class="banner-caption"><h2>${b.title}</h2><p>${b.subtitle}</p></div>
    </div>
  `).join("");
  bannerDots.innerHTML = banners.map((_, i) =>
    `<button data-index="${i}" aria-label="Chuyển đến ảnh ${i + 1}"></button>`
  ).join("");
  updateBannerView();
}
function updateBannerView() {
  bannerTrack.style.transform = `translateX(-${bannerIndex * 100}%)`;
  bannerDots.querySelectorAll("button").forEach((d, i) =>
    d.classList.toggle("active", i === bannerIndex)
  );
}
function goToBanner(i) { bannerIndex = (i + banners.length) % banners.length; updateBannerView(); }
function nextBanner() { goToBanner(bannerIndex + 1); }
function prevBanner() { goToBanner(bannerIndex - 1); }
function startBannerAutoPlay() { stopBannerAutoPlay(); if (reduceMotion) return; bannerTimer = setInterval(nextBanner, BANNER_AUTOPLAY_MS); }
function stopBannerAutoPlay() { if (bannerTimer) clearInterval(bannerTimer); bannerTimer = null; }

bannerNext.addEventListener("click", () => { nextBanner(); startBannerAutoPlay(); });
bannerPrev.addEventListener("click", () => { prevBanner(); startBannerAutoPlay(); });
bannerDots.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-index]");
  if (!btn) return;
  goToBanner(Number(btn.dataset.index));
  startBannerAutoPlay();
});
bannerSlider.addEventListener("mouseenter", stopBannerAutoPlay);
bannerSlider.addEventListener("mouseleave", startBannerAutoPlay);
bannerSlider.addEventListener("focusin", stopBannerAutoPlay);
bannerSlider.addEventListener("focusout", startBannerAutoPlay);

let bannerTouchX = 0;
bannerSlider.addEventListener("touchstart", (e) => { bannerTouchX = e.touches[0].clientX; }, { passive: true });
bannerSlider.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - bannerTouchX;
  if (Math.abs(dx) > 40) {
    dx < 0 ? nextBanner() : prevBanner();
    startBannerAutoPlay();
  }
}, { passive: true });

document.addEventListener("visibilitychange", () => {
  document.hidden ? stopBannerAutoPlay() : startBannerAutoPlay();
});

// ===== RESIZE =====
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (window.innerWidth > 900 && nav.classList.contains("open")) closeNav();
  }, 100);
});

// Ảnh lỗi → ảnh dự phòng (chỉ thử 1 lần)
document.addEventListener("error", (e) => {
  const t = e.target;
  if (t.tagName === "IMG" && !t.dataset.fb) { t.dataset.fb = "1"; t.src = FALLBACK_IMG; }
}, true);


// ===== HERO: SẢN PHẨM NỔI BẬT =====
const SHOWCASE_IDS = [6, 10, 12];
function renderShowcase() {
  if (!showcase) return;
  showcase.innerHTML = SHOWCASE_IDS.map(id => productById.get(id)).filter(Boolean).map((p, i) => `
    <button type="button" class="show-tile t${i + 1}" data-id="${p.id}" aria-label="Xem chi tiết ${esc(p.name)}">
      <img src="${getImages(p)[0]}" alt="" width="600" height="600" decoding="async"${i === 0 ? ' fetchpriority="high"' : ""}>
      <span class="show-info">
        <span class="show-cond">Máy ${p.condition}%</span>
        <span class="show-name">${esc(p.name)}</span>
        <span class="show-price">${formatPrice(p.price)}</span>
      </span>
    </button>
  `).join("");
}
if (showcase) showcase.addEventListener("click", (e) => {
  const t = e.target.closest(".show-tile");
  const p = t && productById.get(Number(t.dataset.id));
  if (p) openModal(p);
});

// ===== KHỞI CHẠY =====
renderShowcase();
renderChips();
renderBanner();
startBannerAutoPlay();
renderHomeView();
setView("home");
// ===== CHIP DANH MỤC =====
chipsEl.addEventListener("click", (e) => {
  const c = e.target.closest(".chip");
  if (c) enterCategory(c.dataset.cat);
});
