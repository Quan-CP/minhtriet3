
(() => {
  "use strict";
  const $  = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ════════════════════════════════════════════════════════
     1. COMPARE (So sánh sản phẩm)
     ════════════════════════════════════════════════════════ */
  const CMP_KEY = "mt_compare_v1";
  const MAX_CMP = 4;
  const getCmp = () => { try { return JSON.parse(localStorage.getItem(CMP_KEY) || "[]"); } catch { return []; } };
  const setCmp = arr => { try { localStorage.setItem(CMP_KEY, JSON.stringify(arr)); } catch {} };
  const inCmp = id => getCmp().includes(id);

  const compareSvg = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="7" height="12" rx="1"/><rect x="14" y="6" width="7" height="12" rx="1"/></svg>`;

  function toggleCompare(id) {
    const arr = getCmp();
    const i = arr.indexOf(id);
    if (i >= 0) arr.splice(i, 1);
    else {
      if (arr.length >= MAX_CMP) {
        if (window.toast) window.toast?.(`Chỉ so sánh tối đa ${MAX_CMP} sản phẩm`, "info");
        return;
      }
      arr.push(id);
    }
    setCmp(arr);
    updateCompareUI();
    if (window.toast) {
      window.toast?.(i >= 0 ? "Đã xoá khỏi so sánh" : "Đã thêm vào so sánh", i >= 0 ? "info" : "success");
    }
  }

  function updateCompareUI() {
    const arr = getCmp();
    $$(".compare-btn").forEach(btn => {
      const card = btn.closest(".product-card");
      if (card) btn.classList.toggle("active", arr.includes(Number(card.dataset.id)));
    });
    renderCompareBar(arr);
  }

  function injectCompareButtons() {
    $$(".product-card:not([data-cmp-done])").forEach(card => {
      card.dataset.cmpDone = "1";
      const id = Number(card.dataset.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "compare-btn" + (inCmp(id) ? " active" : "");
      btn.setAttribute("aria-label", "Thêm vào so sánh");
      btn.innerHTML = compareSvg;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        e.preventDefault();
        toggleCompare(id);
      });
      const thumb = card.querySelector(".product-thumb");
      if (thumb) thumb.appendChild(btn);
    });
  }

  function renderCompareBar(arr) {
    let bar = $("#compareBar");
    if (arr.length < 2) {
      if (bar) bar.classList.remove("show");
      return;
    }
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "compareBar";
      bar.className = "compare-bar";
      bar.innerHTML = `
        <div class="compare-thumbs" id="compareThumbs"></div>
        <div class="compare-bar-actions">
          <button class="compare-clear" type="button">Xoá hết</button>
          <button class="compare-go" type="button">So sánh</button>
        </div>`;
      document.body.appendChild(bar);
      bar.querySelector(".compare-clear").addEventListener("click", () => {
        setCmp([]);
        updateCompareUI();
        if (window.toast) window.toast?.("Đã xoá danh sách so sánh", "info");
      });
      bar.querySelector(".compare-go").addEventListener("click", openCompareModal);
      bar.querySelector(".compare-thumbs").addEventListener("click", (e) => {
        const x = e.target.closest(".thumb-x");
        if (!x) return;
        const id = Number(x.dataset.id);
        toggleCompare(id);
      });
    }
    const thumbsWrap = bar.querySelector("#compareThumbs");
    const items = arr.map(id => products.find(p => p.id === id)).filter(Boolean);
    thumbsWrap.innerHTML = items.map(p => `
      <div class="compare-thumb" title="${esc(p.name)}">
        <img src="${getImages(p)[0]}" alt="">
        <button class="thumb-x" data-id="${p.id}" aria-label="Bỏ ${esc(p.name)}">✕</button>
      </div>
    `).join("");
    const empties = MAX_CMP - items.length;
    if (empties > 0) {
      thumbsWrap.insertAdjacentHTML("beforeend", Array(empties).fill(`<div class="compare-thumb-empty">+</div>`).join(""));
    }
    const goBtn = bar.querySelector(".compare-go");
    goBtn.textContent = `So sánh (${items.length})`;
    bar.classList.add("show");
  }

  function openCompareModal() {
    const arr = getCmp();
    if (arr.length < 2) return;
    const items = arr.map(id => products.find(p => p.id === id)).filter(Boolean);
    if (items.length < 2) return;

    const fields = [];
    fields.push({ label: "Hãng", get: p => p.brand });
    fields.push({ label: "Giá", get: p => p.price, isPrice: true });
    fields.push({ label: "Tình trạng", get: p => p.condition + "%" });
    fields.push({ label: "Bảo hành", get: p => p.warranty });

    const cats = [...new Set(items.map(p => p.category))];
    if (cats.length === 1 && typeof SPECS_CONFIG !== "undefined") {
      const cfg = SPECS_CONFIG[cats[0]] || [];
      cfg.forEach(s => {
        fields.push({ label: s.label, get: p => (p.specs && p.specs[s.key]) || "—" });
      });
    }

    const modal = $("#modal");
    const modalBody = $("#modalBody");
    if (!modal || !modalBody) return;

    modalBody.innerHTML = `
      <h2 id="modalTitle">So sánh sản phẩm</h2>
      <div class="compare-table-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              <th></th>
              ${items.map(p => `
                <th>
                  <img src="${getImages(p)[0]}" alt="">
                  <strong>${esc(p.name)}</strong>
                  <button class="compare-remove" type="button" data-id="${p.id}" aria-label="Xoá">✕</button>
                </th>
              `).join("")}
            </tr>
          </thead>
          <tbody>
            ${fields.map(f => `
              <tr class="${f.isPrice ? "price-row" : ""}">
                <th>${esc(f.label)}</th>
                ${items.map(p => `<td>${f.isPrice ? formatPrice(f.get(p)) : esc(String(f.get(p)))}</td>`).join("")}
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
      <button class="btn btn-zalo" style="width:100%;padding:12px;margin-top:16px;" type="button" data-cmp-clear>Xoá danh sách so sánh</button>
    `;

    modal.classList.add("open");
    modal.setAttribute("aria-labelledby", "modalTitle");
    document.body.style.overflow = "hidden";
    $("#modalClose")?.focus();

    modalBody.addEventListener("click", function handler(e) {
      const rm = e.target.closest(".compare-remove");
      if (rm) { toggleCompare(Number(rm.dataset.id)); modalBody.removeEventListener("click", handler); openCompareModal(); return; }
      if (e.target.closest("[data-cmp-clear]")) {
        setCmp([]);
        updateCompareUI();
        modal.classList.remove("open");
        if (window.closeModal) window.closeModal();
      }
    });
  }

  /* ════════════════════════════════════════════════════════
     2. RELATED PRODUCTS + 4. BREADCRUMB trong modal
     ════════════════════════════════════════════════════════ */
  function injectModalExtras() {
    const modal = $("#modal");
    const modalBody = $("#modalBody");
    if (!modal || !modalBody) return;

    new MutationObserver(() => {
      if (!modal.classList.contains("open")) return;
      const buyBtn = modalBody.querySelector("[data-action='modal-buy']");
      if (!buyBtn) return;
      const p = products.find(x => x.id === Number(buyBtn.dataset.id));
      if (!p) return;

      // Breadcrumb (thêm 1 lần)
      if (!modalBody.querySelector(".modal-breadcrumb")) {
        const catLabel = (typeof CATEGORIES !== "undefined" && CATEGORIES[p.category]?.label) || p.category;
        const bc = document.createElement("div");
        bc.className = "modal-breadcrumb";
        bc.innerHTML = `
          <a href="#" data-bc="home">Trang chủ</a>
          <span class="sep">/</span>
          <a href="#" data-bc="cat" data-cat="${p.category}">${esc(catLabel)}</a>
          <span class="sep">/</span>
          <span aria-current="page">${esc(p.name)}</span>`;
        modalBody.insertBefore(bc, modalBody.firstChild);
        bc.addEventListener("click", (e) => {
          const link = e.target.closest("[data-bc]");
          if (!link) return;
          e.preventDefault();
          if (window.closeModal) window.closeModal();
          if (link.dataset.bc === "home" && typeof goHome === "function") goHome();
          else if (link.dataset.bc === "cat" && typeof enterCategory === "function") enterCategory(link.dataset.cat);
        });
      }

      // Related products
      if (!modalBody.querySelector(".related-section")) {
        const related = products
          .filter(x => x.id !== p.id && x.category === p.category)
          .filter(x => Math.abs(x.price - p.price) < p.price * 0.7)
          .slice(0, 3);
        if (related.length) {
          const wrap = document.createElement("div");
          wrap.className = "related-section";
          wrap.innerHTML = `
            <div class="related-title">Sản phẩm tương tự</div>
            <div class="related-grid">
              ${related.map(r => `
                <button class="related-item" type="button" data-rel="${r.id}">
                  <img src="${getImages(r)[0]}" alt="" loading="lazy">
                  <span>${esc(r.name)}</span>
                  <strong>${formatPrice(r.price)}</strong>
                </button>
              `).join("")}
            </div>`;
          buyBtn.parentElement.insertBefore(wrap, buyBtn.nextSibling);
          wrap.addEventListener("click", (e) => {
            const item = e.target.closest("[data-rel]");
            if (!item) return;
            const rel = products.find(x => x.id === Number(item.dataset.rel));
            if (rel && typeof window.openModal === "function") window.openModal(rel);
            else if (rel && typeof openModal === "function") openModal(rel);
          });
        }
      }
    }).observe(modal, { attributes: true, attributeFilter: ["class"] });
  }

  /* ════════════════════════════════════════════════════════
     3. ANNOUNCEMENT BAR close
     ════════════════════════════════════════════════════════ */
  function initAnnounce() {
    const bar = $("#announce");
    if (!bar) return;
    if (localStorage.getItem("mt_announce_hidden") === "1") {
      bar.classList.add("hidden");
      return;
    }
    const close = $("#announceClose");
    close?.addEventListener("click", () => {
      bar.classList.add("hidden");
      try { localStorage.setItem("mt_announce_hidden", "1"); } catch {}
    });
  }

  /* ════════════════════════════════════════════════════════
     5. NEWSLETTER
     ════════════════════════════════════════════════════════ */
  function initNewsletter() {
    const form = $("#newsletterForm");
    const email = $("#newsletterEmail");
    if (!form || !email) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
        window.toast?.("Email không hợp lệ", "error");
        email.focus();
        return;
      }
      try {
        const list = JSON.parse(localStorage.getItem("mt_newsletter_v1") || "[]");
        if (list.includes(v)) {
          window.toast?.("Email này đã đăng ký rồi", "info");
          return;
        }
        list.push(v);
        localStorage.setItem("mt_newsletter_v1", JSON.stringify(list));
      } catch {}
      window.toast?.("Đăng ký thành công! Cảm ơn bạn 🎉", "success", 3200);
      form.reset();
    });
  }

  /* ════════════════════════════════════════════════════════
     6. PRICE + CONDITION FILTER (chỉ wire sự kiện, logic ở main.js)
     ════════════════════════════════════════════════════════ */
  function initExtraFilters() {
    ["priceFilter", "conditionFilter"].forEach(id => {
      const el = document.getElementById(id);
      if (el && typeof applyFilters === "function") {
        el.addEventListener("change", applyFilters);
      }
    });
  }
  /* ════════════════════════════════════════════════════════
     7. CLEAR FILTERS — xóa toàn bộ bộ lọc về mặc định
     ════════════════════════════════════════════════════════ */
  function initClearFilters() {
    const btn = $("#clearFilters");
    if (!btn) return;
    const countEl = $("#filterCount");
    const s  = $("#search");
    const b  = $("#brandFilter");
    const p  = $("#priceFilter");
    const c  = $("#conditionFilter");
    const so = $("#sortFilter");

    function countActive() {
      let n = 0;
      if (s  && s.value.trim())                n++;
      if (b  && b.value !== "all")             n++;
      if (p  && p.value !== "all")             n++;
      if (c  && c.value !== "all")             n++;
      if (so && so.value !== "default")        n++;
      return n;
    }

    function update() {
      const n = countActive();
      btn.hidden = n === 0;
      if (countEl) countEl.textContent = n > 0 ? String(n) : "";
    }

    // Click → reset toàn bộ
    btn.addEventListener("click", () => {
      if (s)  s.value  = "";
      if (b)  b.value  = "all";
      if (p)  p.value  = "all";
      if (c)  c.value  = "all";
      if (so) so.value = "default";

      if (typeof applyFilters === "function") applyFilters();
      update();
      window.toast?.("Đã xóa bộ lọc", "info");
    });

    // Update tức thì khi user thao tác filter
    [s, b, p, c, so].forEach(el => {
      if (!el) return;
      el.addEventListener("input", update);
      el.addEventListener("change", update);
    });

    // Catch external resets: enterCategory, showWishlistView, chip, home...
    const grid = $("#listGrid");
    if (grid) {
      new MutationObserver(() => requestAnimationFrame(update))
        .observe(grid, { childList: true });
    }

    // Catch khi view toggle (home ↔ list) ẩn/hiện
    new MutationObserver(update).observe(document.body, {
      attributes: true,
      attributeFilter: ["class"]
    });

    update();
    console.log("[pro] clear filters ready");
  }
  /* ════════════════════════════════════════════════════════
     INIT
     ════════════════════════════════════════════════════════ */
  function init() {
    initAnnounce();
    initNewsletter();
    initExtraFilters();
    initClearFilters(); 
    injectCompareButtons();
    updateCompareUI();
    injectModalExtras();

    const ps = $("#products");
    if (ps) {
      new MutationObserver(injectCompareButtons).observe(ps, { childList: true, subtree: true });
    }

    console.log("[pro] compare, related, breadcrumb, announce, newsletter — ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
