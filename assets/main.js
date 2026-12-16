"use strict";
document.documentElement.classList.add("js");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

/* Active pill nav */
const navLinks = [...document.querySelectorAll(".pill-nav a")];
const sections = navLinks.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  sections.forEach(s => io.observe(s));
}

/* ID card flip: click / tap / keyboard (hover handled in CSS) */
const card = document.querySelector("#id-card");
if (card) card.addEventListener("click", () => {
  const flipped = card.classList.toggle("flipped");
  card.setAttribute("aria-pressed", String(flipped));
});

/* Skills: filter + preview */
const tiles = [...document.querySelectorAll(".tile")];
const preview = {
  symbol: document.querySelector("#preview-symbol"),
  name: document.querySelector("#preview-name"),
  note: document.querySelector("#preview-note")
};
function showTile(tile) {
  tiles.forEach(t => t.classList.toggle("is-selected", t === tile));
  if (preview.symbol) preview.symbol.textContent = tile.dataset.symbol;
  if (preview.name) preview.name.textContent = tile.dataset.name;
  if (preview.note) preview.note.textContent = tile.dataset.note;
}
tiles.forEach(tile => {
  tile.addEventListener("mouseenter", () => showTile(tile));
  tile.addEventListener("focus", () => showTile(tile));
  tile.addEventListener("click", () => showTile(tile));
});
document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => {
      b.classList.toggle("is-active", b === btn);
      b.setAttribute("aria-pressed", String(b === btn));
    });
    const f = btn.dataset.filter;
    tiles.forEach(t => t.classList.toggle("is-dim", f !== "all" && !t.dataset.cat.split(" ").includes(f)));
  });
});

/* Project spine switcher */
const spines = [...document.querySelectorAll(".spine")];
spines.forEach(spine => {
  spine.addEventListener("click", () => {
    spines.forEach(s => {
      s.classList.toggle("is-active", s === spine);
      s.setAttribute("aria-pressed", String(s === spine));
    });
    document.querySelectorAll(".project-panel").forEach(p =>
      p.classList.toggle("is-active", p.id === spine.dataset.panel));
  });
});

/* Horizontal cards: buttons + drag */
const strip = document.querySelector("#h-scroll");
if (strip) {
  const step = () => Math.min(440, strip.clientWidth * 0.85);
  const prev = document.querySelector("#scroll-prev");
  const next = document.querySelector("#scroll-next");
  if (prev) prev.addEventListener("click", () => strip.scrollBy({ left: -step(), behavior: reduced ? "auto" : "smooth" }));
  if (next) next.addEventListener("click", () => strip.scrollBy({ left: step(), behavior: reduced ? "auto" : "smooth" }));
  let down = false, startX = 0, startScroll = 0;
  strip.addEventListener("pointerdown", e => { down = true; startX = e.clientX; startScroll = strip.scrollLeft; });
  window.addEventListener("pointerup", () => { down = false; });
  strip.addEventListener("pointermove", e => { if (down) strip.scrollLeft = startScroll - (e.clientX - startX); });
}

/* Hero particles: subtle, cursor-reactive, capped, pauses offscreen */
const canvas = document.querySelector("#particles");
if (canvas && !reduced) {
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, points = [], running = true, raf = 0;
  const mouse = { x: -9999, y: -9999 };
  function resize() {
    const r = canvas.parentElement.getBoundingClientRect();
    w = canvas.width = Math.floor(r.width);
    h = canvas.height = Math.floor(r.height);
    const count = Math.min(90, Math.floor((w * h) / 22000));
    points = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.5
    }));
  }
  function frame() {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    for (const p of points) {
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < 16000 && d2 > 1) { p.x += dx / Math.sqrt(d2) * 0.7; p.y += dy / Math.sqrt(d2) * 0.7; }
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.55)"; ctx.fill();
    }
    ctx.strokeStyle = "rgba(255,255,255,0.07)";
    for (let i = 0; i < points.length; i++) for (let j = i + 1; j < points.length; j++) {
      const a = points[i], b = points[j], dx = a.x - b.x, dy = a.y - b.y;
      if (dx * dx + dy * dy < 13000) { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
    }
    raf = requestAnimationFrame(frame);
  }
  canvas.parentElement.addEventListener("pointermove", e => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  canvas.parentElement.addEventListener("pointerleave", () => { mouse.x = -9999; mouse.y = -9999; });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(entries => {
      const visible = entries[0].isIntersecting;
      if (visible && !running) { running = true; frame(); }
      if (!visible) { running = false; cancelAnimationFrame(raf); }
    }).observe(canvas);
  }
  window.addEventListener("resize", resize);
  resize(); frame();
}
