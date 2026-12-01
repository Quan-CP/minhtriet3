// features.js — tính năng nâng cao
(() => {
  "use strict";
  const $  = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const toastStack = $("#toastStack");

  /* ================= TOAST ================= */
  function toast(msg, type = "success", ms = 2600) {
    if (!toastStack) return;
    const el = document.createElement("div");
    el.className = "toast " + type;
    el.textContent = msg;
    toastStack.appendChild(el);
    setTimeout(() => {
      el.style.transition = "opacity .3s, transform .3s";
      el.style.opacity = "0";
      el.style.transform = "translateX(120%)";
      setTimeout(() => el.remove(), 320);
    }, ms);
  }

  /* ================= WISHLIST ================= */
  const WISH_KEY = "mt_wishlist_v1";
  const getWish = () => { try { return JSON.parse(localStorage.getItem(WISH_KEY) || "[]"); } catch { return []; } };
  const setWish = arr => { try { localStorage.setItem(WISH_KEY, JSON.stringify(arr)); } catch {} };
  const inWish = id => getWish().includes(id);

  const heartSvg = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;

  function toggleWish(id) {
    const arr = getWish();
    const i = arr.indexOf(id);
    if (i >= 0) arr.splice(i, 1); else arr.push(id);
    setWish(arr);
    updateWishUI();
    toast(i >= 0 ? "Đã xoá khỏi yêu thích" : "Đã thêm vào yêu thích ♥", i >= 0 ? "info" : "success");
  }

  function updateWishUI() {
    const wish = getWish();
    const countEl = $("#wishCount");
    if (countEl) {
      countEl.textContent = wish.length > 0 ? wish.length : "";
      if (wish.length && countEl.animate) {
        countEl.animate(
          [{ transform: "scale(1)" }, { transform: "scale(1.5)" }, { transform: "scale(1)" }],
          { duration: 320, easing: "ease-out" }
        );
      }
    }
    $$(".wish-btn").forEach(btn => {
      const card = btn.closest(".product-card");
      if (card) btn.classList.toggle("active", wish.includes(Number(card.dataset.id)));
    });
  }

  function injectWishButtons() {
    $$(".product-card:not([data-wish-done])").forEach(card => {
      card.dataset.wishDone = "1";
      const id = Number(card.dataset.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "wish-btn" + (inWish(id) ? " active" : "");
      btn.setAttribute("aria-label", "Yêu thích sản phẩm");
      btn.innerHTML = heartSvg;
      btn.addEventListener("click", (e) => { e.stopPropagation(); e.preventDefault(); toggleWish(id); });
      const thumb = card.querySelector(".product-thumb");
      if (thumb) thumb.appendChild(btn);
    });
  }

  function showWishlistView() {
    const wish = getWish();
    if (!wish.length) { toast("Chưa có sản phẩm yêu thích", "info"); return; }
    currentCategory = "all";
    isExpanded = false;
    searchInput.value = "";
    brandFilter.value = "all";
    const pf = document.getElementById("priceFilter"); if (pf) pf.value = "all";
    const cf = document.getElementById("conditionFilter"); if (cf) cf.value = "all";
    sortFilter.value = "default";
    setView("list");
    const items = products.filter(p => wish.includes(p.id));
    listTitle.textContent = "Sản phẩm yêu thích ♥";
    listGrid.innerHTML = items.map(renderProductCard).join("");
    resultCount.textContent = `${items.length} sản phẩm`;
    loadMoreWrap.classList.add("hidden");
    productsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    injectWishButtons();
  }

  /* ================= RECENTLY VIEWED ================= */
  const RECENT_KEY = "mt_recent_v1";
  const getRecent = () => { try { return JSON.parse(localStorage.getItem(RECENT_KEY) || "[]"); } catch { return []; } };
  function addRecent(id) {
    const arr = [id, ...getRecent().filter(x => x !== id)].slice(0, 8);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(arr)); } catch {}
    renderRecent();
  }
  function renderRecent() {
    const el = $("#recentlyViewed");
    if (!el) return;
    const items = getRecent().map(id => products.find(p => p.id === id)).filter(Boolean);
    if (!items.length) { el.hidden = true; el.innerHTML = ""; return; }
    el.hidden = false;
    el.innerHTML = `
      <div class="container">
        <h3>Đã xem gần đây</h3>
        <div class="recent-track">
          ${items.map(p => `
            <button class="recent-item" type="button" data-id="${p.id}">
              <img src="${getImages(p)[0]}" alt="${esc(p.name)}" loading="lazy">
              <span>${esc(p.name)}</span>
            </button>`).join("")}
        </div>
      </div>`;
  }

  /* ================= SEARCH SUGGEST ================= */
  let suppressSuggest = false;

  function highlightMatch(text, q) {
    if (!q) return esc(text);
    const idx = text.toLowerCase().indexOf(q.toLowerCase());
    if (idx < 0) return esc(text);
    return esc(text.slice(0, idx))
      + "<mark>" + esc(text.slice(idx, idx + q.length)) + "</mark>"
      + esc(text.slice(idx + q.length));
  }

  function attachSuggest(input, box, isHero) {
    if (!input || !box) {
      console.warn("[suggest] thiếu input hoặc box", { input, box, isHero });
      return;
    }

    // ⚡ FIX: move hero suggest ra body
    // Escape stacking context của .hero { isolation: isolate }
    // và .hero-search { animation: rise } đang tạo stacking context tạm thời
    if (isHero && box.parentElement !== document.body) {
      document.body.appendChild(box);
      box.style.position = "fixed";
      box.style.zIndex = "60";
    }

    let activeIdx = -1;
    const items = () => [...box.querySelectorAll(".suggest-item")];
    const close = () => { box.hidden = true; box.innerHTML = ""; activeIdx = -1; };

    const reposition = () => {
      if (!isHero || box.hidden) return;
      const wrap = input.closest(".hero-search");
      if (!wrap) return;
      const r = wrap.getBoundingClientRect();
      box.style.top = (r.bottom + 8) + "px";
      box.style.left = r.left + "px";
      box.style.width = r.width + "px";
    };

    const render = () => {
      if (suppressSuggest) return;
      const raw = input.value.trim();
      const q = norm(raw);
      if (!q) return close();

      const matches = products.filter(p =>
        norm(p.name).includes(q) ||
        norm(p.brand).includes(q) ||
        norm(CATEGORIES[p.category]?.label || "").includes(q)
      ).slice(0, 6);

      if (!matches.length) {
        box.innerHTML = `<div class="suggest-empty">Không tìm thấy sản phẩm phù hợp</div>`;
        box.hidden = false;
        reposition();
        activeIdx = -1;
        return;
      }

      box.innerHTML = matches.map(p => `
        <button type="button" class="suggest-item" data-id="${p.id}">
          <img src="${getImages(p)[0]}" alt="" loading="lazy">
          <div class="suggest-body">
            <span class="s-name">${highlightMatch(p.name, raw)}</span>
            <span class="s-meta">${CATEGORIES[p.category]?.label || ""} · ${p.brand}</span>
          </div>
          <span class="s-price">${formatPrice(p.price)}</span>
        </button>`).join("");
      box.hidden = false;
      reposition();
      activeIdx = -1;
    };

    const pick = (id) => {
      const p = products.find(x => x.id === id);
      if (!p) return;
      close();
      // Sync filter nếu pick từ hero (không hiển thị suggest bên filter)
      if (input !== searchInput && searchInput) {
        suppressSuggest = true;
        searchInput.value = p.name;
        searchInput.dispatchEvent(new Event("input"));
        setTimeout(() => { suppressSuggest = false; }, 250);
      }
      openModal(p);
    };

    input.addEventListener("input", debounce(render, 100));
    input.addEventListener("focus", () => { if (input.value.trim()) render(); });

    input.addEventListener("keydown", (e) => {
      if (box.hidden) return;
      const list = items();
      if (!list.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % list.length;
        list.forEach((el, i) => el.classList.toggle("is-active", i === activeIdx));
        list[activeIdx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + list.length) % list.length;
        list.forEach((el, i) => el.classList.toggle("is-active", i === activeIdx));
        list[activeIdx].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") {
        if (activeIdx >= 0) { e.preventDefault(); pick(Number(list[activeIdx].dataset.id)); }
      } else if (e.key === "Escape") {
        close(); input.blur();
      }
    });

    box.addEventListener("mousedown", (e) => e.preventDefault());
    box.addEventListener("click", (e) => {
      const item = e.target.closest(".suggest-item");
      if (item) pick(Number(item.dataset.id));
    });

    document.addEventListener("click", (e) => {
      if (!box.hidden && !box.contains(e.target) && e.target !== input) close();
    });

    if (isHero) {
      addEventListener("scroll", () => { if (!box.hidden) reposition(); }, { passive: true });
      addEventListener("resize", () => { if (!box.hidden) reposition(); });
    }

    console.log("[suggest] attached →", input.id || "(no id)", "| hero:", isHero);
  }

  /* ================= SHARE + LIGHTBOX ================= */
  function injectShareRow() {
    if (!modalBody || modalBody.querySelector(".share-row")) return;
    const price = modalBody.querySelector(".modal-price");
    if (!price) return;
    const row = document.createElement("div");
    row.className = "share-row";
    row.innerHTML = `
      <button class="share-btn" data-share="copy" type="button">📋 Copy link</button>
      <button class="share-btn" data-share="zalo" type="button">Zalo</button>
      <button class="share-btn" data-share="facebook" type="button">Facebook</button>`;
    price.after(row);
  }

  function openLightbox(src) {
    const overlay = document.createElement("div");
    overlay.className = "lightbox";
    overlay.innerHTML = `<img src="${src}" alt="">`;
    overlay.addEventListener("click", () => overlay.remove());
    document.body.appendChild(overlay);
  }

  /* ================= INIT ================= */
  function init() {
    $("#wishlistBtn")?.addEventListener("click", showWishlistView);
    injectWishButtons();
    updateWishUI();
    if ($("#products")) {
      new MutationObserver(injectWishButtons).observe($("#products"), { childList: true, subtree: true });
    }

        /* ================= DEEP LINK + MODAL ↔ HASH SYNC ================= */
    function openFromHash() {
      const m = (location.hash || "").match(/^#product-(\d+)$/);
      if (!m) return false;
      const id = Number(m[1]);
      const p = products.find(x => x.id === id);
      if (!p) {
        toast("Sản phẩm không tồn tại hoặc đã ngừng bán", "error");
        history.replaceState(null, "", location.pathname + location.search);
        return false;
      }
      openModal(p);
      return true;
    }

    const modalEl = $("#modal");
    if (modalEl) {
      new MutationObserver(() => {
        const isOpen = modalEl.classList.contains("open");
        if (isOpen) {
          const buyBtn = modalBody.querySelector("[data-action='modal-buy']");
          if (buyBtn) {
            addRecent(Number(buyBtn.dataset.id));

            // ⚡ Cập nhật hash để URL chia sẻ được (deep-link)
            const newHash = `#product-${buyBtn.dataset.id}`;
            if (location.hash !== newHash) {
              history.replaceState(null, "", newHash);
            }
          }
          injectShareRow();
        } else {
          // Modal vừa đóng → xoá hash để URL sạch
          if (/^#product-\d+$/.test(location.hash || "")) {
            history.replaceState(null, "", location.pathname + location.search);
          }
        }
      }).observe(modalEl, { attributes: true, attributeFilter: ["class"] });
    }

    // Hỗ trợ: dán link trực tiếp, bấm back/forward, click link ngoài
    addEventListener("hashchange", () => {
      if (/^#product-\d+$/.test(location.hash)) {
        if (!modal.classList.contains("open")) openFromHash();
      } else if (modal.classList.contains("open")) {
        closeModal();
      }
    });

    modalBody?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-share]");
      if (!btn) return;
      const buyBtn = modalBody.querySelector("[data-action='modal-buy']");
      const p = buyBtn && products.find(x => x.id === Number(buyBtn.dataset.id));
      if (!p) return;
      const url = `${location.origin}${location.pathname}${location.search}#product-${p.id}`;
      if (btn.dataset.share === "copy") {
        navigator.clipboard?.writeText(url).then(
          () => toast("Đã copy liên kết", "success"),
          () => toast("Không copy được", "error")
        );
      } else if (btn.dataset.share === "zalo") {
        window.open(`https://zalo.me/${ZALO_PHONE}`, "_blank", "noopener");
      } else if (btn.dataset.share === "facebook") {
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, "_blank", "noopener");
      }
    });

    modalBody?.addEventListener("click", (e) => {
      const img = e.target.closest(".gallery-main img");
      if (img) openLightbox(img.src);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") $(".lightbox")?.remove();
    });

    $("#recentlyViewed")?.addEventListener("click", (e) => {
      const item = e.target.closest(".recent-item");
      if (!item) return;
      const p = products.find(x => x.id === Number(item.dataset.id));
      if (p) openModal(p);
    });

    // Gắn suggest cho cả 2 ô
    attachSuggest(searchInput, $("#searchSuggest"), false);
    attachSuggest($("#heroSearch"), $("#heroSuggest"), true);

    // Keyboard shortcut "/" → focus search
    document.addEventListener("keydown", (e) => {
      if (e.key !== "/") return;
      const tag = document.activeElement?.tagName;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(tag) || document.activeElement?.isContentEditable) return;
      e.preventDefault();
      if (viewMode === "home") {
        const hs = $("#heroSearch");
        if (hs) { hs.focus(); hs.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
      }
      searchInput?.focus();
    });

    // Scroll spy
    const navLinks = $$(".nav a");
    const spySections = navLinks.map(a => $(a.getAttribute("href"))).filter(Boolean);
    function updateSpy() {
      const y = scrollY + 120;
      let current = null;
      spySections.forEach(s => { if (s.offsetTop <= y) current = s; });
      navLinks.forEach(a => a.classList.toggle("active", current && a.getAttribute("href") === "#" + current.id));
    }
    if (spySections.length) {
      addEventListener("scroll", debounce(updateSpy, 80), { passive: true });
      updateSpy();
    }

    // Logo → về trang chủ
    document.querySelector(".logo")?.addEventListener("click", (e) => {
      e.preventDefault();
      if (modal.classList.contains("open")) closeModal();
      if (nav.classList.contains("open")) closeNav();
      currentCategory = "all";
      isExpanded = false;
      searchInput.value = "";
      brandFilter.value = "all";
      sortFilter.value = "default";
      setView("home");
      renderHomeView();
      updateChips();
      scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      history.replaceState(null, "", location.pathname + location.search);
    });

    renderRecent();
    openFromHash();   // ⚡ Xử lý deep-link #product-{id} khi trang vừa load
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
