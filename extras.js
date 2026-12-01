/* =========================================================
   extras.js — mobile contact bar + FAQ accordion
   Nạp CUỐI CÙNG (sau products-v2.js)
   ========================================================= */
(() => {
  "use strict";
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ════════════════════════════════════════════════════════
     1. FAQ ACCORDION — tự đóng item khác khi mở item mới
     ════════════════════════════════════════════════════════ */
  function initFAQ() {
    const items = $$(".faq-item");
    if (!items.length) return;
    items.forEach(item => {
      item.addEventListener("toggle", () => {
        if (!item.open) return;
        items.forEach(other => {
          if (other !== item && other.open) other.open = false;
        });
      });
    });
    console.log("[extras] FAQ ready —", items.length, "items");
  }

  /* ════════════════════════════════════════════════════════
     2. MOBILE BAR — safe-area / scroll spy
     ════════════════════════════════════════════════════════ */
  function initMobileBar() {
    const bar = document.querySelector(".mobile-contact-bar");
    if (!bar) return;

    // Ẩn bar khi mở modal (tránh tranh chấp)
    const modal = document.getElementById("modal");
    if (modal) {
      new MutationObserver(() => {
        const isOpen = modal.classList.contains("open");
        bar.style.transform = isOpen ? "translateY(120%)" : "";
      }).observe(modal, { attributes: true, attributeFilter: ["class"] });
    }
  }

  /* ════════════════════════════════════════════════════════
     INIT
     ════════════════════════════════════════════════════════ */
  function init() {
    initFAQ();
    initMobileBar();
    console.log("[extras] ready");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();