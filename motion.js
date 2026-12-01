/* =========================================================
   motion.js — hiệu ứng chuyển động bổ sung
   Nạp SAU features.js
   ========================================================= */
(() => {
  "use strict";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hover  = matchMedia("(hover: hover)").matches;
  const $  = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const raf = cb => requestAnimationFrame(cb);

  if (reduce) return;   // Tắt toàn bộ nếu user muốn giảm chuyển động

  /* ============================================================
     2. SECTION HEADER REVEAL (thêm class + IO)
     ============================================================ */
  function initSectionReveal() {
    // Áp dụng cho các H2 tiêu đề section
    const targets = $$(".category-header, .policy h2, .visit-head, .cta-inner > div, .footer-inner > div");
    targets.forEach(el => el.classList.add("section-reveal"));

    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });

    targets.forEach(el => io.observe(el));
  }

  /* ============================================================
     3. IMAGE BLUR REVEAL
     ============================================================ */
  function markImage(img) {
    if (img.complete && img.naturalWidth > 0) {
      img.classList.add("img-loaded");
    } else {
      img.addEventListener("load", () => img.classList.add("img-loaded"), { once: true });
      img.addEventListener("error", () => img.classList.add("img-loaded"), { once: true });
    }
  }

  function initImageReveal() {
    $$("img").forEach(markImage);

    // Observe ảnh mới sinh ra (từ modal, suggest, list grid...)
    const mo = new MutationObserver(muts => {
      muts.forEach(m => {
        m.addedNodes.forEach(n => {
          if (n.nodeType !== 1) return;
          if (n.tagName === "IMG") markImage(n);
          n.querySelectorAll?.("img").forEach(markImage);
        });
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  /* ============================================================
     4. CARD 3D TILT (desktop only)
     ============================================================ */
  function initCardTilt() {
    if (!hover) return;
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".product-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty("--rx", (py * -7) + "deg");
      card.style.setProperty("--ry", (px * 7) + "deg");
    }, { passive: true });

    document.addEventListener("pointerout", (e) => {
      const card = e.target.closest(".product-card");
      if (card && !card.contains(e.relatedTarget)) {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      }
    }, { passive: true });
  }

  /* ============================================================
     5. MAGNETIC BUTTONS (desktop only)
     ============================================================ */
  function initMagnetic() {
    if (!hover) return;
    const sel = ".btn-cta, .btn-fb, .hero-search button, .btn-load-more";
    document.addEventListener("pointermove", (e) => {
      const btn = e.target.closest(sel);
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      btn.style.setProperty("--mag-x", (dx * 0.25) + "px");
      btn.style.setProperty("--mag-y", (dy * 0.25) + "px");
    }, { passive: true });

    document.addEventListener("pointerout", (e) => {
      const btn = e.target.closest(sel);
      if (btn && !btn.contains(e.relatedTarget)) {
        btn.style.setProperty("--mag-x", "0px");
        btn.style.setProperty("--mag-y", "0px");
      }
    }, { passive: true });
  }

  /* ============================================================
     6. RIPPLE CLICK
     ============================================================ */
  function initRipple() {
    const sel = ".btn, .btn-cta, .btn-back, .btn-load-more, .hero-search button, .btn-fb, .chip";
    document.addEventListener("click", (e) => {
      const target = e.target.closest(sel);
      if (!target) return;
      const r = target.getBoundingClientRect();
      const size = Math.max(r.width, r.height);
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.width = ripple.style.height = size + "px";
      ripple.style.left = (e.clientX - r.left - size / 2) + "px";
      ripple.style.top  = (e.clientY - r.top  - size / 2) + "px";
      target.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  }

  /* ============================================================
     7. CONFETTI KHI THÊM WISHLIST
     ============================================================ */
  function spawnConfetti(el) {
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const colors = ["#c8ff3d", "#38e1a0", "#ffb81c", "#1877f2", "#ff4757", "#ffffff"];
    for (let i = 0; i < 26; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = cx + "px";
      piece.style.top  = cy + "px";
      piece.style.background = colors[i % colors.length];
      const angle = Math.random() * Math.PI * 2;
      const dist  = 60 + Math.random() * 120;
      piece.style.setProperty("--dx", Math.cos(angle) * dist + "px");
      piece.style.setProperty("--dy", Math.sin(angle) * dist + "px");
      piece.style.setProperty("--rot", (Math.random() * 900 - 450) + "deg");
      piece.style.setProperty("--dur", (0.7 + Math.random() * 0.6) + "s");
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 1600);
    }
  }

  function initConfettiWish() {
    // capture phase vì features.js có stopPropagation ở btn
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".wish-btn");
      if (!btn) return;
      const wasActive = btn.classList.contains("active");
      setTimeout(() => {
        if (!wasActive && btn.classList.contains("active")) spawnConfetti(btn);
      }, 40);
    }, true);
  }

  /* ============================================================
     8. HEADER SHRINK
     ============================================================ */
  function initHeaderShrink() {
    const hdr = $(".header");
    if (!hdr) return;
    let ticking = false;
    const tick = () => {
      ticking = false;
      hdr.classList.toggle("shrink", scrollY > 120);
    };
    addEventListener("scroll", () => {
      if (!ticking) { ticking = true; raf(tick); }
    }, { passive: true });
    tick();
  }

  /* ============================================================
     9. SCROLL DOTS
     ============================================================ */
  function initScrollDots() {
    if (!matchMedia("(min-width: 1200px) and (hover: hover)").matches) return;

    const sections = [
      { id: "",         label: "Đầu trang" },
      { id: "products", label: "Sản phẩm" },
      { id: "policy",   label: "Chính sách" },
      { id: "visit",    label: "Ghé thăm" },
      { id: "contact",  label: "Liên hệ" }
    ].filter(s => !s.id || document.getElementById(s.id));

    if (sections.length < 2) return;

    const nav = document.createElement("aside");
    nav.className = "scroll-dots";
    nav.setAttribute("aria-label", "Điều hướng nhanh");
    nav.innerHTML = sections.map((s, i) =>
      `<button class="scroll-dot" data-idx="${i}" data-label="${s.label}" aria-label="${s.label}"></button>`
    ).join("");
    document.body.appendChild(nav);

    const dots = [...nav.querySelectorAll(".scroll-dot")];
    const els = sections.map(s => s.id ? document.getElementById(s.id) : document.body);

    function setActive(i) {
      dots.forEach((d, k) => d.classList.toggle("active", k === i));
    }

    nav.addEventListener("click", (e) => {
      const dot = e.target.closest(".scroll-dot");
      if (!dot) return;
      const idx = Number(dot.dataset.idx);
      if (idx === 0) scrollTo({ top: 0, behavior: "smooth" });
      else els[idx].scrollIntoView({ behavior: "smooth", block: "start" });
    });

    let ticking = false;
    function tick() {
      ticking = false;
      const y = scrollY + innerHeight * 0.35;
      let active = 0;
      els.forEach((el, i) => {
        if (el && el.offsetTop <= y) active = i;
      });
      setActive(active);
    }
    addEventListener("scroll", () => {
      if (!ticking) { ticking = true; raf(tick); }
    }, { passive: true });
    tick();
  }

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    initSectionReveal();
    initImageReveal();
    initCardTilt();
    initMagnetic();
    initRipple();
    initConfettiWish();
    initHeaderShrink();
    initScrollDots();
    console.log("[motion] hiệu ứng đã bật");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();