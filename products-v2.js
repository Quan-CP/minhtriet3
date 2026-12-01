/* =========================================================
   products-v2.js — thẻ sản phẩm mới + trang chi tiết
   Nạp CUỐI CÙNG (sau pro.js)
   ========================================================= */
(() => {
  "use strict";
  const $  = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ═══════════════ SPECS HIỂN THỊ TRÊN CARD ═══════════════ */
  const CARD_SPECS = {
    phone:     ["ram", "storage", "chip"],
    laptop:    ["ram", "storage", "cpu"],
    camera:    ["megapixel", "mount"],
    monitor:   ["size", "resolution"],
    mouse:     ["dpi", "weight"],
    keyboard:  ["layout", "switch"],
    headphone: ["type", "anc"]
  };

  function shortSpec(val) {
    if (!val) return "";
    return String(val).split(/[,(]/)[0].trim();
  }

  function buildSpecChips(p) {
    if (!p.specs) return "";
    const keys = CARD_SPECS[p.category] || [];
    return keys
      .map(k => shortSpec(p.specs[k]))
      .filter(Boolean)
      .slice(0, 3)
      .map(v => `<span class="pcard-spec">${esc(v)}</span>`)
      .join("");
  }

  /* ═══════════════ CARD MỚI ═══════════════ */
  function renderProductCardV2(p) {
    const images = getImages(p);
    const catMeta = CATEGORIES[p.category] || { label: "Khác" };
    const specsChips = buildSpecChips(p);

    return `
      <div class="product-card pcard" data-id="${p.id}">
        <div class="product-thumb pcard-thumb" role="button" tabindex="0" aria-label="Xem chi tiết ${esc(p.name)}">
          <img src="${images[0]}" alt="${esc(p.name)}" width="600" height="600" loading="lazy" decoding="async">
          <span class="badge">Máy ${p.condition}%</span>
          ${p.international ? '<span class="badge intl">Quốc tế</span>' : ""}
        </div>
        <div class="product-info pcard-info">
          <div class="pcard-cat">${catMeta.label} · ${esc(p.brand)}</div>
          <div class="product-name pcard-name">${esc(p.name)}</div>
          ${specsChips ? `<div class="pcard-specs">${specsChips}</div>` : ""}
          <div class="product-price">${formatPrice(p.price)}</div>
          <div class="pcard-actions">
            <button type="button" class="pcard-btn pcard-btn--ghost" data-action="detail" data-id="${p.id}">Chi tiết</button>
            <button type="button" class="pcard-btn pcard-btn--zalo" data-action="buy" data-id="${p.id}">Chat</button>
          </div>
        </div>
      </div>
    `;
  }

  /* ═══════════════ DETAIL PAGE ═══════════════ */
  const detailView = $("#detailView");
  let savedScrollY = 0;

  function buildSpecsTable(p) {
    if (!p.specs || typeof SPECS_CONFIG === "undefined") return "";
    const cfg = SPECS_CONFIG[p.category] || [];
    const rows = cfg
      .filter(s => p.specs[s.key])
      .map(s => `<tr><th>${esc(s.label)}</th><td>${esc(p.specs[s.key])}</td></tr>`)
      .join("");
    return rows
      ? `<table class="detail-spec-table">${rows}</table>`
      : `<div class="detail-note">Chưa có thông số chi tiết cho sản phẩm này.</div>`;
  }

  function buildRelated(p) {
    if (typeof products === "undefined") return "";
    const same = products
      .filter(x => x.id !== p.id && x.category === p.category)
      .filter(x => Math.abs(x.price - p.price) < p.price * 0.7)
      .slice(0, 4);
    const fallback = products
      .filter(x => x.id !== p.id && x.category === p.category)
      .slice(0, 4);
    const list = same.length ? same : fallback;
    if (!list.length) return "";

    return `
      <div class="detail-related">
        <h2>Sản phẩm tương tự</h2>
        <div class="product-grid">
          ${list.map(x => renderProductCardV2(x)).join("")}
        </div>
      </div>
    `;
  }

  function renderDetail(p) {
    if (!detailView) return;
    const images = getImages(p);
    const catMeta = CATEGORIES[p.category] || { label: "Khác" };
    const sLabel = serialLabel(p.category);
    const highlights = [
      p.note,
      `Bảo hành ${p.warranty}`,
      p.international ? "Bản quốc tế" : "Hàng chính hãng",
      `Tình trạng ${p.condition}%`
    ].filter(Boolean);

    detailView.innerHTML = `
      <div class="container">
        <nav class="detail-breadcrumb" aria-label="Breadcrumb">
          <a href="#" data-nav="home">Trang chủ</a>
          <span class="sep">/</span>
          <a href="#" data-nav="cat" data-cat="${p.category}">${esc(catMeta.label)}</a>
          <span class="sep">/</span>
          <span aria-current="page">${esc(p.name)}</span>
        </nav>

        <button type="button" class="detail-back" data-nav="back">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>
          Quay lại
        </button>

        <div class="detail-main">
          <div class="detail-gallery">
            <div class="detail-gallery-main" id="detailMainImgWrap">
              <img id="detailMainImg" src="${images[0]}" alt="${esc(p.name)}">
            </div>
            ${images.length > 1 ? `
              <div class="detail-gallery-thumbs">
                ${images.map((src, i) => `
                  <button type="button" class="detail-thumb ${i === 0 ? "active" : ""}" data-idx="${i}" aria-label="Ảnh ${i + 1}">
                    <img src="${src}" alt="">
                  </button>
                `).join("")}
              </div>
            ` : ""}
          </div>

          <div class="detail-info">
            <div class="detail-pills">
              <span class="pill pill--brand">${esc(p.brand)}</span>
              <span class="pill pill--cond">Máy ${p.condition}%</span>
              ${p.international ? '<span class="pill pill--intl">Quốc tế</span>' : ""}
            </div>

            <h1 class="detail-name" tabindex="-1">${esc(p.name)}</h1>

            <div class="detail-price">${formatPrice(p.price)}</div>

            <div class="detail-status">
              <span class="status-dot"></span>
              Còn hàng · Bảo hành ${esc(p.warranty)}
            </div>

            <div class="detail-cta-row">
              <button type="button" class="detail-btn detail-btn--primary" data-action="buy" data-id="${p.id}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                Chat Zalo
              </button>
              <button type="button" class="detail-btn detail-btn--ghost" data-detail-wish data-id="${p.id}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                Yêu thích
              </button>
              <button type="button" class="detail-btn detail-btn--ghost detail-btn--cmp" data-detail-cmp data-id="${p.id}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="7" height="12" rx="1"/><rect x="14" y="6" width="7" height="12" rx="1"/></svg>
                So sánh
              </button>
            </div>

            <div class="detail-highlights">
              <div class="detail-highlights-title">Đặc điểm nổi bật</div>
              <ul>${highlights.map(h => `<li>${esc(h)}</li>`).join("")}</ul>
            </div>

            <div class="detail-serial">
              <span>${sLabel}</span>
              <strong>${esc(p.serial || "—")}</strong>
            </div>
          </div>
        </div>

        <div class="detail-tabs">
          <div class="detail-tab-bar" role="tablist">
            <button type="button" class="detail-tab active" data-tab="specs" role="tab">Thông số kỹ thuật</button>
            <button type="button" class="detail-tab" data-tab="policy" role="tab">Chính sách</button>
            <button type="button" class="detail-tab" data-tab="note" role="tab">Mô tả</button>
          </div>
          <div class="detail-tab-panel active" data-panel="specs" role="tabpanel">
            ${buildSpecsTable(p)}
          </div>
          <div class="detail-tab-panel" data-panel="policy" role="tabpanel">
            <div class="detail-policy-grid">
              <div class="detail-policy-card"><h4>Bảo hành</h4><p>${esc(p.warranty)} cho mỗi máy. Không áp dụng cho nguồn và màn hình.</p></div>
              <div class="detail-policy-card"><h4>Đổi trả</h4><p>Test 7 ngày, 1 đổi 1 nếu có lỗi kỹ thuật từ nhà sản xuất.</p></div>
              <div class="detail-policy-card"><h4>Thanh toán</h4><p>Đặt cọc tối thiểu 10% với máy Order. Khách ở xa thanh toán full trước khi giao.</p></div>
              <div class="detail-policy-card"><h4>Vận chuyển</h4><p>Giao toàn quốc, đóng gói cẩn thận, có bảo hiểm hàng hóa.</p></div>
            </div>
          </div>
          <div class="detail-tab-panel" data-panel="note" role="tabpanel">
            <div class="detail-note">${esc(p.note || "Chưa có mô tả chi tiết.")}</div>
          </div>
        </div>

        ${buildRelated(p)}
      </div>
    `;

    // Set wish + compare state
    updateDetailButtons(p.id);

    // Bind tabs
    const tabs = $$(".detail-tab", detailView);
    const panels = $$(".detail-tab-panel", detailView);
    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        panels.forEach(p => p.classList.remove("active"));
        tab.classList.add("active");
        const panel = detailView.querySelector(`[data-panel="${tab.dataset.tab}"]`);
        if (panel) panel.classList.add("active");
      });
    });

    // Bind thumbnail gallery
    const mainImg = $("#detailMainImg", detailView);
    $$(".detail-thumb", detailView).forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        mainImg.src = images[idx];
        $$(".detail-thumb", detailView).forEach(t => t.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    // Lightbox on main image
    $("#detailMainImgWrap", detailView)?.addEventListener("click", () => {
      const overlay = document.createElement("div");
      overlay.className = "lightbox";
      overlay.innerHTML = `<img src="${mainImg.src}" alt="">`;
      overlay.addEventListener("click", () => overlay.remove());
      document.body.appendChild(overlay);
    });

    // Breadcrumb + back
    detailView.querySelector(".detail-breadcrumb")?.addEventListener("click", (e) => {
      const link = e.target.closest("[data-nav]");
      if (!link) return;
      e.preventDefault();
      hideDetail();
      requestAnimationFrame(() => {
        if (link.dataset.nav === "home") {
          if (typeof goHome === "function") goHome();
          scrollTo({top: 0, behavior: "smooth"});
        } else if (link.dataset.nav === "cat") {
          if (typeof enterCategory === "function") enterCategory(link.dataset.cat);
        }
      });
    });
    detailView.querySelector("[data-nav='back']")?.addEventListener("click", () => {
      hideDetail();
    });

    // Buy → Zalo
    detailView.querySelector("[data-action='buy']")?.addEventListener("click", () => {
      if (typeof handleBuy === "function") handleBuy(p);
    });

    // Wish toggle
    detailView.querySelector("[data-detail-wish]")?.addEventListener("click", () => {
      const key = "mt_wishlist_v1";
      try {
        const arr = JSON.parse(localStorage.getItem(key) || "[]");
        const i = arr.indexOf(p.id);
        if (i >= 0) arr.splice(i, 1); else arr.push(p.id);
        localStorage.setItem(key, JSON.stringify(arr));
        window.toast?.(i >= 0 ? "Đã xoá khỏi yêu thích" : "Đã thêm vào yêu thích ♥", i >= 0 ? "info" : "success");
        updateDetailButtons(p.id);
        // Sync card buttons
        document.dispatchEvent(new CustomEvent("wishlist-changed"));
        if (typeof updateWishUI === "function") updateWishUI();
      } catch {}
    });

    // Compare toggle
    detailView.querySelector("[data-detail-cmp]")?.addEventListener("click", () => {
      const key = "mt_compare_v1";
      try {
        const arr = JSON.parse(localStorage.getItem(key) || "[]");
        const i = arr.indexOf(p.id);
        if (i >= 0) { arr.splice(i, 1); window.toast?.("Đã xoá khỏi so sánh", "info"); }
        else {
          if (arr.length >= 4) { window.toast?.("Chỉ so sánh tối đa 4 sản phẩm", "info"); return; }
          arr.push(p.id);
          window.toast?.("Đã thêm vào so sánh", "success");
        }
        localStorage.setItem(key, JSON.stringify(arr));
        updateDetailButtons(p.id);
        // Trigger compare bar update
        document.dispatchEvent(new CustomEvent("compare-changed"));
        if (typeof updateCompareUI === "function") updateCompareUI();
      } catch {}
    });

    // Related product card clicks — use existing main.js handler
    // (fallback: manual routing)
    detailView.querySelector(".detail-related")?.addEventListener("click", (e) => {
      const card = e.target.closest(".product-card");
      if (!card) return;
      const rp = products.find(x => x.id === Number(card.dataset.id));
      if (!rp) return;
      const btn = e.target.closest("button[data-action]");
      if (btn) {
        if (btn.dataset.action === "detail") { showDetail(rp); return; }
        if (btn.dataset.action === "buy") { if (typeof handleBuy === "function") handleBuy(rp); return; }
      }
        showDetail(rp);
    });
  }

  function updateDetailButtons(id) {
    const wishBtn = detailView.querySelector("[data-detail-wish]");
    const cmpBtn = detailView.querySelector("[data-detail-cmp]");
    try {
      const wish = JSON.parse(localStorage.getItem("mt_wishlist_v1") || "[]");
      const cmp = JSON.parse(localStorage.getItem("mt_compare_v1") || "[]");
      wishBtn?.classList.toggle("active", wish.includes(id));
      cmpBtn?.classList.toggle("active", cmp.includes(id));
    } catch {}
  }

  /* ═══════════════ SHOW / HIDE ═══════════════ */
  function showDetail(p) {
    if (!p || !detailView) return;
    if (!document.body.classList.contains("view-detail")) {
      savedScrollY = scrollY;
    }
    renderDetail(p);
    document.body.classList.add("view-detail");
    detailView.hidden = false;

    if (location.hash !== `#product-${p.id}`) {
      history.replaceState(null, "", `#product-${p.id}`);
    }
    scrollTo({top: 0, behavior: "instant"});
    const h1 = detailView.querySelector(".detail-name");
    if (h1) h1.focus({preventScroll: true});
  }

  function hideDetail(clearHash = true) {
    if (!detailView) return;
    document.body.classList.remove("view-detail");
    detailView.hidden = true;
    if (clearHash && location.hash.startsWith("#product-")) {
      history.replaceState(null, "", location.pathname + location.search);
    }
    requestAnimationFrame(() => {
      scrollTo({top: savedScrollY, behavior: "instant"});
    });
  }

  /* ═══════════════ OVERRIDE MAIN.JS ═══════════════ */
  function hookOverrides() {
    if (typeof renderProductCard !== "undefined") {
      window.renderProductCard = renderProductCardV2;
    }
    if (typeof openModal !== "undefined") {
      window.openModal = function(p) {
        if (p && p.id) showDetail(p);
      };
    }
  }

  /* ═══════════════ HASH ROUTING ═══════════════ */
  function setupRouting() {
    function fromHash() {
      const m = (location.hash || "").match(/^#product-(\d+)$/);
      if (!m) {
        if (document.body.classList.contains("view-detail")) hideDetail(false);
        return;
      }
      if (document.body.classList.contains("view-detail")) return;
      const p = products.find(x => x.id === Number(m[1]));
      if (p) showDetail(p);
      else {
        window.toast?.("Sản phẩm không tồn tại", "error");
        history.replaceState(null, "", location.pathname + location.search);
      }
    }
    addEventListener("hashchange", fromHash);
    fromHash();
  }
  /* ═══════════════ CLICK ANYWHERE ON CARD ═══════════════ */
  function initCardClickAnywhere() {
    const section = $("#products");
    if (!section) return;

    // CLICK — capture phase để chạy trước main.js
    section.addEventListener("click", (e) => {
      // Các phần tử tương tác riêng → để handler của chúng xử lý
      if (e.target.closest(".wish-btn")) return;
      if (e.target.closest(".compare-btn")) return;
      if (e.target.closest("[data-action='buy']")) return;
      if (e.target.closest("[data-action='detail']")) return;   // detail button vẫn qua main.js → openModal → showDetail
      if (e.target.closest(".view-all-btn")) return;

      const card = e.target.closest(".product-card");
      if (!card) return;
      const product = productById.get(Number(card.dataset.id));
      if (!product) return;

      // Đã chắc chắn đây là click vào thân thẻ → mở detail, chặn main.js
      e.stopPropagation();
      showDetail(product);
    }, true);   // ⚡ capture: true

    // KEYBOARD — Enter/Space trên card (nếu card focusable)
    section.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      if (e.target.closest(".wish-btn, .compare-btn, [data-action], .view-all-btn")) return;
      const card = e.target.closest(".product-card");
      if (!card) return;
      e.preventDefault();
      const product = productById.get(Number(card.dataset.id));
      if (product) {
        e.stopPropagation();
        showDetail(product);
      }
    }, true);
  }
  /* ═══════════════ INIT ═══════════════ */
  function init() {
    hookOverrides();
    initCardClickAnywhere();  
    // Re-render current view với card mới
    if (typeof renderHomeView === "function" && !document.body.classList.contains("view-list")) {
      renderHomeView();
    } else if (typeof renderList === "function") {
      renderList();
    }

    setupRouting();
    console.log("[products-v2] card mới + trang chi tiết — ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();