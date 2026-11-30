// fx.js — hiệu ứng & tính năng bổ sung, nạp SAU main.js
(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };

  // ===== DARK MODE (nhớ lựa chọn, mặc định theo hệ thống) =====
  const setTheme = t => root.setAttribute("data-theme", t);
  setTheme(store.get("theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  const tbtn = document.createElement("button");
  tbtn.className = "theme-btn";
  tbtn.setAttribute("aria-label", "Đổi giao diện sáng/tối");
  tbtn.innerHTML = '<svg class="icon moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="icon sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  tbtn.onclick = () => { const t = root.dataset.theme === "dark" ? "light" : "dark"; setTheme(t); store.set("theme", t); };
  $(".header-actions").insertBefore(tbtn, $("#hamburger"));

  // ===== THANH TIẾN ĐỘ + HEADER + NÚT LÊN ĐẦU TRANG =====
  const bar = document.createElement("div"); bar.className = "progress"; document.body.append(bar);
  const up = document.createElement("button"); up.className = "to-top"; up.textContent = "↑"; up.setAttribute("aria-label", "Lên đầu trang");
  up.onclick = () => scrollTo({ top: 0, behavior: "smooth" }); document.body.append(up);
  const hdr = $(".header"); let tick = false;
  const onScroll = () => {
    tick = false;
    const h = root.scrollHeight - innerHeight;
    bar.style.setProperty("--p", h > 0 ? scrollY / h : 0);
    hdr.classList.toggle("scrolled", scrollY > 8);
    up.classList.toggle("show", scrollY > 600);
  };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // ===== DẢI THƯƠNG HIỆU TỰ CHẠY (bấm vào để lọc theo hãng) =====
  if (typeof products !== "undefined") {
    const brands = [...new Set(products.map(p => p.brand))];
    const half = brands.concat(brands);
    const all = half.concat(half);
    const m = document.createElement("div");
    m.className = "marquee";
    m.innerHTML = `<div class="marquee-track">${all.map((b, i) =>
      `<button type="button"${i >= brands.length ? ' tabindex="-1" aria-hidden="true"' : ""}>${esc(b)}</button>`).join("")}</div>`;
    m.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      searchInput.value = b.textContent;
      searchInput.dispatchEvent(new Event("input"));
      $("#products").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $(".trust").after(m);
  }

  // ===== HERO: ICON THIẾT BỊ TRÔI NỀN (nhích nhẹ theo chuột) =====
  const hero = $(".hero");
  const orbs = [["phone", 8, 18, 64, 20, 7], ["laptop", 82, 14, 72, -30, 9], ["camera", 13, 62, 60, 25, 8],
                ["headphone", 86, 58, 64, -20, 10], ["keyboard", 30, 6, 48, 15, 6], ["mouse", 68, 72, 48, -25, 7]];
  const wrap = document.createElement("div");
  wrap.className = "hero-orbs"; wrap.setAttribute("aria-hidden", "true");
  wrap.innerHTML = orbs.map(([k, x, y, s, kk, t], i) =>
    `<span class="orb" style="--x:${x}%;--y:${y}%;--s:${s}px;--k:${kk};--t:${t}s;--dl:-${i * 1.3}s">${iconSvg(k)}</span>`).join("");
  hero.prepend(wrap);
  if (!rm && matchMedia("(hover: hover)").matches) {
    hero.addEventListener("pointermove", e => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--px", (e.clientX - r.left) / r.width - 0.5);
      hero.style.setProperty("--py", (e.clientY - r.top) / r.height - 0.5);
    });
    hero.addEventListener("pointerleave", () => { hero.style.setProperty("--px", 0); hero.style.setProperty("--py", 0); });
  }

  // ===== HERO: Ô TÌM KIẾM (gợi ý tự gõ) + DANH MỤC NHANH =====
  const hs = $("#heroSearch");
  const go = () => {
    const v = hs.value.trim();
    if (v) { searchInput.value = v; searchInput.dispatchEvent(new Event("input")); }
    $("#products").scrollIntoView({ behavior: "smooth", block: "start" });
  };
  $("#heroSearchBtn").addEventListener("click", go);
  hs.addEventListener("keydown", e => { if (e.key === "Enter") go(); });
  $("#heroQuick").addEventListener("click", e => {
    const b = e.target.closest("[data-cat]"); if (b) enterCategory(b.dataset.cat);
  });
  if (!rm) {
    const ph = ["iPhone, Xiaomi, Huawei...", "Sony A7 III", "MacBook Pro", "tai nghe chống ồn", "bàn phím cơ"];
    let i = 0, k = 0, del = false;
    const type = () => {
      const w = ph[i]; k += del ? -1 : 1;
      hs.placeholder = "Tìm " + (w.slice(0, k) || "...");
      let d = del ? 35 : 75;
      if (!del && k === w.length) { del = true; d = 1500; }
      else if (del && k === 0) { del = false; i = (i + 1) % ph.length; d = 300; }
      setTimeout(type, d);
    };
    type();
  }

  // ===== THẺ SẢN PHẨM: HIỆN LẦN LƯỢT KHI CUỘN + ĐÈN RỌI THEO CHUỘT =====
  root.classList.add("fx");
  let n = 0;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const c = e.target; io.unobserve(c);
    c.style.setProperty("--d", (n++ % 4) * 70 + "ms");
    c.classList.add("in");
    setTimeout(() => c.style.removeProperty("--d"), 1000);
  }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  const watch = () => document.querySelectorAll(".product-card:not([data-w])").forEach(c => {
    c.dataset.w = 1; rm ? c.classList.add("in") : io.observe(c);
  });
  new MutationObserver(watch).observe($("#products"), { childList: true, subtree: true });
  watch();
  $("#products").addEventListener("pointermove", e => {
    const c = e.target.closest(".product-card"); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px");
    c.style.setProperty("--my", e.clientY - r.top + "px");
  }, { passive: true });
})();