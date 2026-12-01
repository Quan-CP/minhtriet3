/* ============================================================
   📦 products.js — DỮ LIỆU SẢN PHẨM
   ------------------------------------------------------------
   ✅ THÊM sản phẩm:
      1. Copy template ở CUỐI file
      2. Dán vào mục category tương ứng
      3. Đổi id (lấy số lớn nhất hiện có + 1)
      4. Điền thông tin

   ✏️ SỬA sản phẩm:
      Ctrl+F → tìm "id: 12" hoặc tên sản phẩm → sửa field

   🗑️ XÓA sản phẩm:
      Xóa nguyên block { ... }, (kể cả dấu phẩy cuối)

   ------------------------------------------------------------
   📌 BẢNG TRA NHANH — key specs cần điền theo category
   ┌──────────────┬──────────────────────────────────────────┐
   │ phone        │ screen, chip, ram, storage, camera,      │
   │              │ battery, os, year                        │
   │ laptop       │ cpu, ram, storage, gpu, screen, battery, │
   │              │ weight, os, year                         │
   │ camera       │ sensor, megapixel, mount, iso, shutter,  │
   │              │ video, year                              │
   │ monitor      │ size, resolution, panel, refresh, ports, │
   │              │ year                                     │
   │ mouse        │ dpi, connect, weight, battery, year      │
   │ keyboard     │ layout, switch, connect, hotswap, year   │
   │ headphone    │ type, driver, connect, battery, anc, year│
   └──────────────┴──────────────────────────────────────────┘

   ⚠️ FIELD BẮT BUỘC:
      id, category, name, brand, price, condition,
      warranty, international, note, specs, images

   💡 FIELD TÙY CHỌN:
      serial — Số IMEI/Serial (bỏ trống → hiện "—")
      images — Mảng URL ảnh (rỗng [] → tự sinh placeholder)

   🖼️ ẢNH: có thể dùng URL (https://...) hoặc file local
           ("./img/sony-a7-1.jpg"). Nên để 3–5 ảnh/sản phẩm.
   ============================================================ */


// ===== CẤU HÌNH THÔNG SỐ THEO LOẠI =====
// Thứ tự hiển thị trong modal = thứ tự khai báo ở đây
const SPECS_CONFIG = {
  phone: [
    { key: "screen",  label: "Màn hình" },
    { key: "chip",    label: "Chip" },
    { key: "ram",     label: "RAM" },
    { key: "storage", label: "Bộ nhớ" },
    { key: "camera",  label: "Camera" },
    { key: "battery", label: "Pin" },
    { key: "os",      label: "Hệ điều hành" },
    { key: "year",    label: "Năm sản xuất" }
  ],
  laptop: [
    { key: "cpu",     label: "CPU" },
    { key: "ram",     label: "RAM" },
    { key: "storage", label: "Ổ cứng" },
    { key: "gpu",     label: "Card đồ họa" },
    { key: "screen",  label: "Màn hình" },
    { key: "battery", label: "Pin" },
    { key: "weight",  label: "Khối lượng" },
    { key: "os",      label: "Hệ điều hành" },
    { key: "year",    label: "Năm sản xuất" }
  ],
  camera: [
    { key: "sensor",    label: "Cảm biến" },
    { key: "megapixel", label: "Độ phân giải" },
    { key: "mount",     label: "Ngàm ống kính" },
    { key: "iso",       label: "ISO" },
    { key: "shutter",   label: "Shutter count" },
    { key: "video",     label: "Quay video" },
    { key: "year",      label: "Năm sản xuất" }
  ],
  monitor: [
    { key: "size",       label: "Kích thước" },
    { key: "resolution", label: "Độ phân giải" },
    { key: "panel",      label: "Tấm nền" },
    { key: "refresh",    label: "Tần số quét" },
    { key: "ports",      label: "Cổng kết nối" },
    { key: "year",       label: "Năm sản xuất" }
  ],
  mouse: [
    { key: "dpi",     label: "DPI" },
    { key: "connect", label: "Kết nối" },
    { key: "weight",  label: "Khối lượng" },
    { key: "battery", label: "Pin" },
    { key: "year",    label: "Năm sản xuất" }
  ],
  keyboard: [
    { key: "layout",  label: "Layout" },
    { key: "switch",  label: "Switch" },
    { key: "connect", label: "Kết nối" },
    { key: "hotswap", label: "Hotswap" },
    { key: "year",    label: "Năm sản xuất" }
  ],
  headphone: [
    { key: "type",    label: "Loại" },
    { key: "driver",  label: "Driver" },
    { key: "connect", label: "Kết nối" },
    { key: "battery", label: "Pin" },
    { key: "anc",     label: "Chống ồn" },
    { key: "year",    label: "Năm sản xuất" }
  ]
};


// ===== DANH SÁCH SẢN PHẨM =====
const products = [

  /* ═══════════════════════════════════════════════════════════
     ĐIỆN THOẠI
     ═══════════════════════════════════════════════════════════ */

  { id: 1, category: "phone", name: "Vivo X90 Pro Plus", brand: "Vivo", price: 15990000, condition: 99, serial: "", warranty: "3 tháng", international: false, note: "Full box, nguyên zin",
    specs: { screen: '6.78" AMOLED LTPO 120Hz', chip: "Snapdragon 8 Gen 2", ram: "12GB", storage: "256GB", camera: "50MP + 50MP + 64MP", battery: "4700mAh, sạc 80W", os: "Android 13 (OriginOS)", year: "2022" },
    images: ["https://picsum.photos/seed/vivo-x90-1/600/600","https://picsum.photos/seed/vivo-x90-2/600/600","https://picsum.photos/seed/vivo-x90-3/600/600"] },

  { id: 2, category: "phone", name: "Huawei P60 Pro", brand: "Huawei", price: 13490000, condition: 98, serial: "356789101234562", warranty: "3 tháng", international: true, note: "Bản quốc tế, thiếu Google",
    specs: { screen: '6.67" LTPO OLED 120Hz', chip: "Snapdragon 8+ Gen 1 (4G)", ram: "8GB", storage: "256GB", camera: "48MP + 13MP + 48MP", battery: "4815mAh, sạc 88W", os: "HarmonyOS 3.1", year: "2023" },
    images: ["https://picsum.photos/seed/huawei-p60-1/600/600","https://picsum.photos/seed/huawei-p60-2/600/600","https://picsum.photos/seed/huawei-p60-3/600/600"] },

  { id: 3, category: "phone", name: "Xiaomi 13 Ultra", brand: "Xiaomi", price: 17290000, condition: 99, serial: "356789101234563", warranty: "3 tháng", international: false, note: "Full box, cáp zin",
    specs: { screen: '6.73" LTPO AMOLED 120Hz', chip: "Snapdragon 8 Gen 2", ram: "12GB", storage: "512GB", camera: "50MP + 50MP + 50MP + 50MP", battery: "5000mAh, sạc 90W", os: "Android 13 (MIUI 14)", year: "2023" },
    images: ["https://picsum.photos/seed/xiaomi-13u-1/600/600","https://picsum.photos/seed/xiaomi-13u-2/600/600"] },

  { id: 4, category: "phone", name: "Honor Magic5 Pro", brand: "Honor", price: 11990000, condition: 97, serial: "356789101234564", warranty: "3 tháng", international: false, note: "Màn hình xước nhẹ",
    specs: { screen: '6.81" LTPO OLED 120Hz', chip: "Snapdragon 8 Gen 2", ram: "12GB", storage: "512GB", camera: "50MP + 50MP + 50MP", battery: "5100mAh, sạc 66W", os: "Android 13 (MagicOS 7.1)", year: "2023" },
    images: ["https://picsum.photos/seed/honor-m5p-1/600/600","https://picsum.photos/seed/honor-m5p-2/600/600"] },

  { id: 5, category: "phone", name: "Oppo Find X6 Pro", brand: "Oppo", price: 14890000, condition: 99, serial: "356789101234565", warranty: "3 tháng", international: false, note: "Full box",
    specs: { screen: '6.82" LTPO AMOLED 120Hz', chip: "Snapdragon 8 Gen 2", ram: "12GB", storage: "256GB", camera: "50MP + 50MP + 50MP", battery: "5000mAh, sạc 100W", os: "Android 13 (ColorOS 13)", year: "2023" },
    images: ["https://picsum.photos/seed/oppo-x6p-1/600/600","https://picsum.photos/seed/oppo-x6p-2/600/600"] },

  { id: 6, category: "phone", name: "Vivo X100 Pro", brand: "Vivo", price: 18990000, condition: 99, serial: "356789101234566", warranty: "3 tháng", international: false, note: "Full box, mới 99%",
    specs: { screen: '6.78" LTPO AMOLED 120Hz', chip: "MediaTek Dimensity 9300", ram: "16GB", storage: "512GB", camera: "50MP + 50MP + 50MP", battery: "5400mAh, sạc 100W", os: "Android 14 (OriginOS 4)", year: "2024" },
    images: ["https://picsum.photos/seed/vivo-x100p-1/600/600","https://picsum.photos/seed/vivo-x100p-2/600/600"] },

  { id: 7, category: "phone", name: "Xiaomi 14 Pro", brand: "Xiaomi", price: 16490000, condition: 98, serial: "356789101234567", warranty: "3 tháng", international: true, note: "Bản nội địa Trung",
    specs: { screen: '6.73" LTPO AMOLED 120Hz', chip: "Snapdragon 8 Gen 3", ram: "12GB", storage: "256GB", camera: "50MP + 50MP + 50MP", battery: "4880mAh, sạc 120W", os: "Android 14 (HyperOS)", year: "2023" },
    images: ["https://picsum.photos/seed/xiaomi-14p-1/600/600","https://picsum.photos/seed/xiaomi-14p-2/600/600"] },

  { id: 8, category: "phone", name: "Huawei Mate 60 Pro", brand: "Huawei", price: 19990000, condition: 99, serial: "356789101234568", warranty: "3 tháng", international: false, note: "Full box, cực hiếm",
    specs: { screen: '6.82" LTPO OLED 120Hz', chip: "Kirin 9000s", ram: "12GB", storage: "512GB", camera: "50MP + 48MP + 12MP", battery: "5000mAh, sạc 88W", os: "HarmonyOS 4.0", year: "2023" },
    images: ["https://picsum.photos/seed/huawei-m60p-1/600/600","https://picsum.photos/seed/huawei-m60p-2/600/600"] },

  { id: 9, category: "phone", name: "Huawei Mate 90 Pro", brand: "Huawei", price: 19990000, condition: 99, serial: "356789101234569", warranty: "3 tháng", international: false, note: "Full box, cực hiếm",
    specs: { screen: '6.82" LTPO OLED 120Hz', chip: "Kirin 9020", ram: "12GB", storage: "512GB", camera: "50MP + 48MP + 48MP", battery: "5200mAh, sạc 100W", os: "HarmonyOS NEXT", year: "2025" },
    images: ["https://picsum.photos/seed/huawei-m90p-1/600/600","https://picsum.photos/seed/huawei-m90p-2/600/600"] },


  /* ═══════════════════════════════════════════════════════════
     LAPTOP
     ═══════════════════════════════════════════════════════════ */

  { id: 10, category: "laptop", name: "MacBook Pro 14 M3", brand: "Apple", price: 42990000, condition: 99, serial: "FVFHN2XQ05", warranty: "6 tháng", international: false, note: "Like new, pin 98%, full box",
    specs: { cpu: "Apple M3 8-core", ram: "8GB Unified", storage: "512GB SSD", gpu: "Apple GPU 10-core", screen: '14.2" Liquid Retina XDR 120Hz', battery: "70Wh (~18 giờ)", weight: "1.55 kg", os: "macOS Sonoma", year: "2023" },
    images: ["https://picsum.photos/seed/mbp14-1/600/600","https://picsum.photos/seed/mbp14-2/600/600"] },

  { id: 11, category: "laptop", name: "Dell XPS 13 Plus 9320", brand: "Dell", price: 27990000, condition: 97, serial: "DXPS9320VN01", warranty: "3 tháng", international: false, note: "i7-1260P / 16GB / 512GB",
    specs: { cpu: "Intel Core i7-1260P", ram: "16GB LPDDR5", storage: "512GB NVMe SSD", gpu: "Intel Iris Xe", screen: '13.4" FHD+ OLED touch', battery: "55Wh (~12 giờ)", weight: "1.24 kg", os: "Windows 11 Pro", year: "2022" },
    images: ["https://picsum.photos/seed/dell-xps-1/600/600","https://picsum.photos/seed/dell-xps-2/600/600"] },


  /* ═══════════════════════════════════════════════════════════
     MÁY ẢNH
     ═══════════════════════════════════════════════════════════ */

  { id: 12, category: "camera", name: "Sony Alpha A7 III", brand: "Sony", price: 32990000, condition: 98, serial: "A7M3-4985721", warranty: "3 tháng", international: false, note: "Body + kit 28-70, shutter ~12k",
    specs: { sensor: "Full-frame BSI CMOS", megapixel: "24.2 MP", mount: "Sony E-mount", iso: "100 – 51.200 (mở 50 – 204.800)", shutter: "~12.000 shots", video: "4K 30fps / 1080p 120fps", year: "2018" },
    images: ["https://picsum.photos/seed/sony-a7iii-1/600/600","https://picsum.photos/seed/sony-a7iii-2/600/600","https://picsum.photos/seed/sony-a7iii-3/600/600"] },

  { id: 13, category: "camera", name: "Canon EOS R6 Mark II", brand: "Canon", price: 48590000, condition: 99, serial: "EOSR6M2-0021834", warranty: "6 tháng", international: true, note: "Body only, full box",
    specs: { sensor: "Full-frame CMOS", megapixel: "24.2 MP", mount: "Canon RF", iso: "100 – 102.400 (mở 50 – 204.800)", shutter: "~5.800 shots", video: "4K 60fps / 1080p 180fps", year: "2022" },
    images: ["https://picsum.photos/seed/canon-r6ii-1/600/600","https://picsum.photos/seed/canon-r6ii-2/600/600"] },


  /* ═══════════════════════════════════════════════════════════
     MÀN HÌNH
     ═══════════════════════════════════════════════════════════ */

  { id: 14, category: "monitor", name: "Dell UltraSharp U2723QE 4K", brand: "Dell", price: 8990000, condition: 99, serial: "U2723QE-CN-7721", warranty: "6 tháng", international: false, note: '27" 4K IPS, full box',
    specs: { size: '27"', resolution: "3840 × 2160 (4K UHD)", panel: "IPS Black, 98% DCI-P3", refresh: "60Hz", ports: "USB-C 90W, HDMI, DP, USB hub", year: "2022" },
    images: ["https://picsum.photos/seed/dell-u2723-1/600/600","https://picsum.photos/seed/dell-u2723-2/600/600"] },

  { id: 15, category: "monitor", name: "LG 27GP850-B 2K 165Hz", brand: "LG", price: 6490000, condition: 98, serial: "LG27GP850-0034", warranty: "3 tháng", international: false, note: "Nano IPS gaming 165Hz",
    specs: { size: '27"', resolution: "2560 × 1440 (QHD)", panel: "Nano IPS, 98% DCI-P3", refresh: "165Hz, 1ms GtG", ports: "HDMI ×2, DisplayPort, USB hub", year: "2021" },
    images: ["https://picsum.photos/seed/lg-27gp850-1/600/600","https://picsum.photos/seed/lg-27gp850-2/600/600"] },


  /* ═══════════════════════════════════════════════════════════
     CHUỘT
     ═══════════════════════════════════════════════════════════ */

  { id: 16, category: "mouse", name: "Logitech MX Master 3S", brand: "Logitech", price: 1990000, condition: 99, serial: "MX3S-2024-0123", warranty: "3 tháng", international: false, note: "Full box, kèm receiver",
    specs: { dpi: "8.000 DPI", connect: "Bluetooth + Logi Bolt USB", weight: "141g", battery: "Pin sạc (~70 ngày)", year: "2022" },
    images: ["https://picsum.photos/seed/mx-master-1/600/600","https://picsum.photos/seed/mx-master-2/600/600"] },

  { id: 17, category: "mouse", name: "Razer DeathAdder V3 Pro", brand: "Razer", price: 2390000, condition: 97, serial: "RZ-DAV3P-8821", warranty: "3 tháng", international: false, note: "Chuột gaming không dây 63g",
    specs: { dpi: "30.000 DPI", connect: "HyperSpeed Wireless + USB-C", weight: "63g", battery: "~90 giờ", year: "2022" },
    images: ["https://picsum.photos/seed/razer-dav3-1/600/600","https://picsum.photos/seed/razer-dav3-2/600/600"] },


  /* ═══════════════════════════════════════════════════════════
     BÀN PHÍM
     ═══════════════════════════════════════════════════════════ */

  { id: 18, category: "keyboard", name: "Keychron K8 Pro", brand: "Keychron", price: 2190000, condition: 98, serial: "K8PRO-VN-0021", warranty: "3 tháng", international: false, note: "Hotswap, Bluetooth, full box",
    specs: { layout: "TKL 87 phím", switch: "Gateron Pro Brown (tactile)", connect: "Bluetooth 5.1 + USB-C", hotswap: "Có (3/5-pin)", year: "2022" },
    images: ["https://picsum.photos/seed/keychron-k8-1/600/600","https://picsum.photos/seed/keychron-k8-2/600/600"] },

  { id: 19, category: "keyboard", name: "Akko 5075B Plus", brand: "Akko", price: 1290000, condition: 99, serial: "AKKO5075-0912", warranty: "3 tháng", international: false, note: "75% gasket, kèm switch lube",
    specs: { layout: "75% – 82 phím", switch: "Akko V3 Cream Yellow (linear)", connect: "Bluetooth 5.0 + 2.4G + USB-C", hotswap: "Có (3/5-pin)", year: "2023" },
    images: ["https://picsum.photos/seed/akko-5075-1/600/600","https://picsum.photos/seed/akko-5075-2/600/600"] },


  /* ═══════════════════════════════════════════════════════════
     TAI NGHE
     ═══════════════════════════════════════════════════════════ */

  { id: 20, category: "headphone", name: "Sony WH-1000XM5", brand: "Sony", price: 5490000, condition: 98, serial: "WH1000XM5-0231", warranty: "3 tháng", international: false, note: "Full box, chống ồn đỉnh",
    specs: { type: "Over-ear, không dây", driver: "30mm", connect: "Bluetooth 5.2, LDAC", battery: "~30 giờ (ANC bật)", anc: "Có – Auto NC Optimizer", year: "2022" },
    images: ["https://picsum.photos/seed/sony-xm5-1/600/600","https://picsum.photos/seed/sony-xm5-2/600/600"] },

  { id: 21, category: "headphone", name: "Apple AirPods Pro 2", brand: "Apple", price: 4290000, condition: 97, serial: "APP2-2024-8821", warranty: "3 tháng", international: false, note: "USB-C, full box",
    specs: { type: "True wireless in-ear", driver: "Apple custom 11mm", connect: "Bluetooth 5.3", battery: "6 giờ + 30 giờ (case)", anc: "Có – Adaptive Transparency", year: "2023" },
    images: ["https://picsum.photos/seed/airpods-pro2-1/600/600","https://picsum.photos/seed/airpods-pro2-2/600/600"] }

];


/* ══════════════════════════════════════════════════════════════
   📋 TEMPLATE — Copy block dưới đây để thêm sản phẩm mới
   ══════════════════════════════════════════════════════════════
   Nhớ:
     - Đổi id thành số lớn nhất + 1 (vd hiện tại max = 21 → 22)
     - Bỏ comment 2 dấu // ở mỗi dòng
     - Xóa block này SAU KHI copy ra chỗ khác
   ─────────────────────────────────────────────────────────────

  { id: 22, category: "phone", name: "TÊN SẢN PHẨM", brand: "HÃNG", price: 10000000, condition: 99, serial: "IMEI/SN", warranty: "3 tháng", international: false, note: "Ghi chú ngắn",
    specs: { screen: "6.7\" AMOLED 120Hz", chip: "Chip", ram: "8GB", storage: "256GB", camera: "50MP", battery: "5000mAh", os: "Android 14", year: "2024" },
    images: ["./img/ten-san-pham-1.jpg", "./img/ten-san-pham-2.jpg"] },

   ──────────────────────────────────────────────────────────── */