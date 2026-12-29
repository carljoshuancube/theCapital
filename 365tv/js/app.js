/* 365 TV. Content is in data/mockData.js; this file is behaviour only. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const money = n => DATA.currency + n.toLocaleString("en");
const pad = n => String(n).padStart(2, "0");
const app = $("#app"), layersEl = $("#layers");

/* ---------- saved on this TV only ---------- */
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("365tv-" + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("365tv-" + k, JSON.stringify(v)); } catch { /* storage unavailable */ } }
};
const S = { fl: { ap: DATA.flights.home, dir: "D", p: 0 }, route: ["welcome"], back: [], cart: store.get("cart", {}), reqs: store.get("reqs", []), list: store.get("list", []), plan: store.get("plan", []), stay: store.get("stay", null), pv: { src: 0, day: 0, i: 0 }, pos: store.get("pos", {}), f: false, live: true, lay: DATA.layoutPicker ? store.get("lay", DATA.watchLayout - 1) : DATA.watchLayout - 1 };
const save = () => ["cart", "reqs", "list", "pos", "plan", "stay"].forEach(k => store.set(k, S[k]));

/* ---------- icons ---------- */
const P = {
  home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>', pause: '<path d="M8 5v14M16 5v14" stroke-width="3.4"/>',
  tv: '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8 3l4 4 4-4M10 11v5l4-2.5z"/>', bell: '<path d="M4 18h16M6 18a6 6 0 0 1 12 0M12 12V9M9.5 8.5h5M3 21h18"/>',
  pulse: '<path d="M3 13h4l2.5-7 4 13 2.5-6h5"/>', list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>', check: '<path d="M4.5 12.5l5 5L20 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  right: '<path d="M5 12h14M13 6l6 6-6 6"/>', left: '<path d="M14 6l-6 6 6 6"/>', next: '<path d="M10 6l6 6-6 6"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.01"/>',
  bed: '<path d="M3 18v-6h18v6M3 15.5h18M5 12V7h14v5M8 12v-2h3v2M13 12v-2h3v2M3 18v2M21 18v2"/>', people: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.3"/><path d="M3 19c0-4 2.5-6 6-6s6 2 6 6M16 13.5c3 0 5 1.8 5 5"/>',
  fork: '<path d="M7 3v6M4.500 3v4.500a2.500 2.500 0 0 0 5 0V3M7 10v11M17 21v-7M17 14c-2 0-3-1.500-3-5s1.500-6 3-6z"/>',
  cal: '<rect x="3.500" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2"/>', phonep: '<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M11 18.500h2"/>',
  dish: '<path d="M3 17h18M5 17a7 7 0 0 1 14 0M12 10V8M8 20h8"/>', phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4c0 1-1 2-2 2C10 20 4 14 3 6c0-1 1-2 2-2z"/>', map: '<path d="M9 4L3 6.500v13.500l6-2.500 6 2.500 6-2.500V4l-6 2.500zM9 4v13.500M15 6.500V20"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l3 3"/>', plane: '<path d="M12 3c1 0 1.500 1.500 1.500 3v3l7 4.500v2l-7-2v4l2 1.500V20.500L12 19.500l-3.500 1V19l2-1.500v-4l-7 2v-2l7-4.500V6c0-1.500.5-3 1.500-3z"/>', car: '<path d="M4 16v-4l2-5h12l2 5v4zM4 12h16M7 16v2M17 16v2M7.500 14h.01M16.500 14h.01"/>',
  broom: '<path d="M14 4l-3 8M7 12h8l2 8H4zM8.500 20v-3M12 20v-3"/>', towel: '<path d="M7 4h11v13H7zM7 4a2.500 2.500 0 0 0-3 2.500V20h11v-3M7 13h11"/>', wrench: '<path d="M14 7a4 4 0 0 1 5-4l-2.500 3 1.500 2 3-1.500a4 4 0 0 1-5.500 4.500L8 19a2.100 2.100 0 0 1-3-3l8-7.500z"/>', door: '<path d="M6 21V3h11v18M3 21h18M13.500 12h.01"/>', alarm: '<circle cx="12" cy="13" r="7"/><path d="M12 9v4l2.500 2M4 6l3-3M20 6l-3-3"/>', chat: '<path d="M4 5h16v11H11l-5 4v-4H4z"/>',
  wifi: '<path d="M3 9a13 13 0 0 1 18 0M6 12.500a8.500 8.500 0 0 1 12 0M9 16a4 4 0 0 1 6 0M12 19.200v.01"/>', bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>', battery: '<rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21.500 10.500v3M7 10v4M11 10v4"/>', drop: '<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>', pool: '<path d="M3 17c2-1.500 3 0 4.500 0S10 15.500 12 17s3 0 4.500 0 2.500-1.500 4.500 0M3 21c2-1.500 3 0 4.500 0s2.500-1.500 4.500 0 3 0 4.500 0 2.500-1.500 4.500 0M8 14V6a2 2 0 0 1 4 0M16 14V6a2 2 0 0 0-4 0M8 10h8"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400"/>', cloud: '<path d="M7 18a4 4 0 0 1 0-8 5.500 5.500 0 0 1 10.500 1.500A3.300 3.300 0 0 1 17 18z"/>', partly: '<path d="M8 19a3.500 3.500 0 0 1 0-7 4.800 4.800 0 0 1 9 1.200A3 3 0 0 1 17 19zM8.500 9A4 4 0 0 1 16 8.500M12 2.500v1.300M6 5l1 1M18 5l-1 1"/>', storm: '<path d="M7 15a4 4 0 0 1 0-8 5.500 5.500 0 0 1 10.500 1.500A3.300 3.300 0 0 1 17 15M12.500 12l-2.500 4h4l-2.500 4.500"/>',
  up: '<path d="M6 15l6-6 6 6"/>', refresh: '<path d="M20 11a8 8 0 0 0-14-4L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4l2-2M20 20v-5h-5"/>', film: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9v6l5-3z"/>', star: '<path d="M12 2.500l2.900 6.200 6.800.8-5 4.700 1.300 6.700-6-3.400-6 3.400 1.300-6.700-5-4.700 6.800-.8z"/>'
};
const ic = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const stars = n => `<span class="stars" role="img" aria-label="${n} out of 5">${[1, 2, 3, 4, 5].map(i => {
  if (n >= i) return `<svg class="i f" viewBox="0 0 24 24">${P.star}</svg>`;
  if (n >= i - .5) return `<span style="position:relative;display:block"><svg class="i" viewBox="0 0 24 24">${P.star}</svg><svg class="i f" viewBox="0 0 24 24" style="position:absolute;inset:0;clip-path:inset(0 50% 0 0)">${P.star}</svg></span>`;
  return `<svg class="i" viewBox="0 0 24 24">${P.star}</svg>`; }).join("")}</span>`;

/* ---------- pictures: a missing file becomes a titled placeholder ---------- */
const url = p => /^(https?:|data:|blob:)/.test(p) ? p : p.split("/").map(encodeURIComponent).join("/");
const img = (src, title = "", eager) => `<span class="ph"><span class="pt">${esc(title)}</span><img src="${esc(url(src))}" alt="${esc(title)}" ${eager ? "" : 'loading="lazy"'} draggable="false"></span>`;
document.addEventListener("error", e => {
  const t = e.target;
  if (t.tagName === "IMG" && t.closest(".ph")) { t.closest(".ph").classList.add("missing"); t.remove(); }
  if (t.tagName === "VIDEO" && t.dataset.bg) t.remove();
}, true);
/* A focusable control. a = "action|arg|arg" run on Enter or click, h = the same on focus */
const B = (cls, a, inner, extra = "") => `<button class="${cls}" data-f data-a="${esc(a)}" ${extra}>${inner}</button>`;

/* ---------- content helpers ---------- */
const cat = id => DATA.categories.find(c => c.id === id);
const media = (id, n) => { const c = cat(id), m = c.items[n - 1]; return { ...m, c, n, key: id + "-" + n, img: m.image || `assets/${c.folder}/${c.prefix}_${pad(n)}.jpg` }; };
const mins = m => m >= 60 ? `${Math.floor(m / 60)}h ${pad(m % 60)}m` : `${m} min`;
const length = m => m.eps ? `${m.seasons ? `${m.seasons} season${m.seasons > 1 ? "s" : ""}, ` : ""}${m.eps} episodes` : mins(m.mins);
const T = c => S.f ? Math.round(c * 9 / 5 + 32) + "°F" : Math.round(c) + "°C";
const now = () => new Date();
const clock = (d = now()) => pad(d.getHours()) + ":" + pad(d.getMinutes());
const longDate = () => now().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
const greet = () => { const h = now().getHours(); return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening"; };
const days = (from = 0, n = 7) => Array.from({ length: n }, (_, i) => { const d = now(); d.setDate(d.getDate() + from + i); return from + i === 0 ? "Today" : from + i === 1 ? "Tomorrow" : d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }); });
const cartN = () => Object.values(S.cart).reduce((a, b) => a + b, 0);
const cartSum = () => DATA.menu.reduce((a, d) => a + d.price * (S.cart[d.id] || 0), 0);

/* =====================================================================
   FOCUS ENGINE: arrows move to the nearest control in that direction,
   staying inside the current zone (row, page, menu) while it can.
   ===================================================================== */
const layers = [];                                   // open overlays, last is on top
const menu = $("#fold"), icon = $("#foldicon"), root = document.documentElement;
const scope = () => layers.length ? layers.at(-1).el : app;
const inScope = e => scope().contains(e) || !layers.length && (menu.contains(e) || e === icon);
const shown = e => e.getClientRects().length && !e.disabled;
let last = null, quiet = false;
function focus(e, scroll = true) {
  if (!e) return;
  quiet = !scroll; e.focus({ preventScroll: true }); quiet = false;
}
function reveal(e) {
  const smooth = matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth";
  const tri = e.closest(".tri");
  if (tri) { const w = tri.children[3].offsetLeft - tri.children[0].offsetLeft; tri.scrollTo({ left: Math.floor(e.dataset.i / 3) * w, behavior: smooth }); }
  const tr = e.closest(".track,.cats,.nav,.prow");
  if (tr) { const a = tr.getBoundingClientRect(), b = e.getBoundingClientRect(); tr.scrollTo({ left: tr.scrollLeft + b.left - a.left - (a.width - b.width) / 2, behavior: smooth }); }
  const rows = e.closest(".rows");
  if (rows) return rows.scrollTo({ top: e.closest("section").offsetTop, behavior: smooth });
  const pg = e.closest(".page,.panel,.dr,.dr8,.detail");
  if (!pg) return;
  if (e.closest(".first,.top0")) return pg.scrollTo({ top: 0, behavior: smooth });
  const ws = e.closest(".ws"); if (ws) return pg.scrollTo({ top: ws.offsetTop - parseFloat(getComputedStyle(pg).scrollPaddingTop) + 20, behavior: smooth });
  const a = pg.getBoundingClientRect(), b = e.getBoundingClientRect(), u = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const top = a.top + (pg.matches(".page") ? 23 : 4) * u, bot = a.bottom - (pg.matches(".page") ? 13 : 4) * u;
  if (b.top < top) pg.scrollBy({ top: b.top - top, behavior: smooth }); else if (b.bottom > bot) pg.scrollBy({ top: Math.min(b.bottom - bot, b.top - top), behavior: smooth });
}
function move(dir) {
  const box = scope(), cur = inScope(document.activeElement) && document.activeElement.matches("[data-f]") ? document.activeElement : null;
  if (!cur) return focus(first(box));
  const inMenu = menu.contains(cur);
  if (inMenu && dir === "right" || cur === icon && dir !== "left") return leaveMenu();
  const r = cur.getBoundingClientRect(), zone = cur.closest("[data-z]"), H = dir === "left" || dir === "right";
  const best = pool => {
    let win = null, ws = 1e9;
    for (const e of pool) {
      const c = e.getBoundingClientRect();
      const gap = { right: c.left - r.right, left: r.left - c.right, down: c.top - r.bottom, up: r.top - c.bottom }[dir];
      if (gap < -0.3 * Math.min(H ? r.width : r.height, H ? c.width : c.height)) continue;
      const side = H ? Math.max(0, c.top - r.bottom, r.top - c.bottom) : Math.max(0, c.left - r.right, r.left - c.right);
      if (H && side > 0 && side > gap) continue;
      const mid = H ? Math.abs(c.top + c.height / 2 - r.top - r.height / 2) : r.width > c.width * 1.6 ? Math.abs(c.left - r.left) : Math.abs(c.left + c.width / 2 - r.left - r.width / 2);
      const s = Math.max(0, gap) * (H ? 1 : 3) + side * (H ? 4 : 1.2) + mid * (H ? .3 : .15);
      if (s < ws) { ws = s; win = e; }
    }
    return win;
  };
  const all = $$("[data-f]", inMenu ? menu : box).filter(e => {
    if (e === cur || !shown(e)) return false; if (H && cur.closest(".ws") !== e.closest(".ws")) return false; const c = e.closest(".tri"); if (!c || c.contains(cur)) return true;
    const a = c.getBoundingClientRect(), b = e.getBoundingClientRect(), x = b.left + b.width / 2; return x > a.left && x < a.right; });
  let t = best(all.filter(e => e.closest("[data-z]") === zone));
  if (!t) {
    t = best(all.filter(e => {
      const z = e.closest("[data-z]"); if (z === zone) return false;
      const clip = e.closest(".rows"); if (!clip) return true;
      const a = clip.getBoundingClientRect(), b = e.getBoundingClientRect(), y = b.top + b.height / 2; return y > a.top && y < a.bottom;
    }));
    const z = t?.closest("[data-z]"); if (z?.dataset.enter) t = $(".on", z) || t;
  }
  if (!t && dir === "left" && !layers.length && S.route[0] !== "welcome") t = root.classList.contains("folded") ? icon : $(".on", menu);
  if (t) focus(t);
}
const first = root => $("[data-first]", root) || $$("[data-f]", root).find(shown);
document.addEventListener("focusin", e => {
  const t = e.target.closest?.("[data-f]"); if (!t) return;
  if (app.contains(t)) last = t; if (!quiet) reveal(t);
  if (t.dataset.h) run(t.dataset.h, t);
  if (t.closest(".player")) wake(); hints();
});
let mx = 0, my = 0;
document.addEventListener("pointermove", e => {
  if (e.pointerType === "touch" || (Math.abs(e.clientX - mx) + Math.abs(e.clientY - my)) < 3) return;
  mx = e.clientX; my = e.clientY; wake();
  const t = e.target.closest("[data-f]"); if (t && t !== document.activeElement && inScope(t) && !menu.contains(t) && t !== icon) focus(t, false);
});
document.addEventListener("click", e => {
  wake(); const m = e.target.closest("[data-m]"); if (m) return run(m.dataset.m, m);
  const t = e.target.closest("[data-f]");
  if (t && inScope(t)) { focus(t, false); run(t.dataset.a, t, e); }
  else if (layers.length && e.target.matches(".dim,.detail") ) goBack();
});
function run(a, el, ev) { const [name, ...args] = a.split("|"); acts[name]?.(...args, el, ev); }

const KEY = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right" };
document.addEventListener("keydown", e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const top = layers.at(-1), back = ["Escape", "Backspace", "GoBack", "BrowserBack"].includes(e.key) || e.keyCode === 461 || e.keyCode === 10009;
  if (top?.key?.(e)) return e.preventDefault();
  const row = !top && S.route[0] === "flights" && document.activeElement.matches(".frows .fr"), turn = row && { ArrowRight: 1, ArrowLeft: -1 }[e.key];
  if (turn && fpages() > 1 && S.fl.p + turn >= 0) { e.preventDefault(); acts.fpage(turn); }
  else if (KEY[e.key]) { e.preventDefault(); move(KEY[e.key]); }
  else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (!e.repeat) { const a = document.activeElement; if (a?.matches("[data-f]") && inScope(a)) run(a.dataset.a, a); else focus(first(scope())); } }
  else if (back) { e.preventDefault(); if (!e.repeat) goBack(); }
  else if (e.key === "m" || e.key === "M" || e.key === "ContextMenu") { if (!layers.length && S.route[0] !== "welcome") { e.preventDefault(); acts.menu(root.classList.contains("folded") || !inMenuNow() ? "open" : "fold"); } }
  else if (/^[1-9]$/.test(e.key) && DATA.layoutPicker && S.route[0] === "watch" && !layers.length && DATA.watchLayouts[e.key - 1]) { e.preventDefault(); acts.lay(e.key - 1); }
  else if (e.key === "Tab") { e.preventDefault(); const l = [...(layers.length || S.route[0] === "welcome" ? [] : $$("[data-f]", menu)), ...$$("[data-f]", scope())].filter(shown), i = l.indexOf(document.activeElement); focus(l[(i + (e.shiftKey ? -1 : 1) + l.length) % l.length]); }
});

/* ---------- pages and overlays ---------- */
function go(name, ...args) {
  while (layers.length) close(false);
  if (name === S.route[0] && String(args) === String(S.route.slice(1))) return render();
  if (["home", "watch", "guest", "health", "plan", "flights"].includes(name)) S.back = name === "home" ? [["welcome"]] : [["welcome"], ["home"]]; else S.back.push(S.route);
  S.route = [name, ...args]; S.keep = null; render();
}
function goBack() {
  if (layers.length) return close();
  if (inMenuNow()) return acts.menu("fold");
  if (!S.back.length) return;
  const from = S.route; S.route = S.back.pop(); S.keep = `go|${from.join("|")}`; render();
}
function render() {
  const [name, ...args] = S.route; document.body.dataset.page = name;
  S.hero = null; app.className = name; app.innerHTML = pages[name](...args);
  paintMenu(); const k = S.keep && $$("[data-f]", app).find(e => e.dataset.a === S.keep && !e.closest(".nav")); S.keep = null;
  focus(k || first(app)); hints();
}
/* Redraw the current page or overlay and put focus back on the same control */
function redraw() {
  const l = layers.at(-1), a = document.activeElement?.dataset?.a, box = l ? l.el : app, sc = $(".page,.panel,.dr,.dr8", box), y = sc?.scrollTop;
  if (l) l.el.innerHTML = l.html(); else app.innerHTML = pages[S.route[0]](...S.route.slice(1));
  const s2 = $(".page,.panel,.dr,.dr8", box); if (s2 && y) s2.scrollTop = y;
  focus($$("[data-f]", box).find(e => e.dataset.a === a) || first(box));
}
function open(html, o = {}) {
  $("#toast").classList.remove("on");
  const el = document.createElement("div"); el.className = "layer " + (o.cls ?? "dim"); el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true");
  el.innerHTML = html(); layersEl.append(el); app.inert = menu.inert = icon.inert = true; layers.forEach(l => l.el.inert = true);
  const l = { el, html, from: document.activeElement?.dataset?.a, ...o }; layers.push(l); focus(first(el)); hints(); return l;
}
function close(refocus = true) {
  const l = layers.pop(); if (!l) return; l.end?.(); l.el.remove();
  if (layers.length) layers.at(-1).el.inert = false; else app.inert = menu.inert = icon.inert = false;
  if (refocus) { if (l.redraw) redraw(); focus($$("[data-f]", scope()).find(e => e.dataset.a === l.from) || first(scope())); hints(); }
}
/* carousel counter, and darken the film once the page is scrolled */
function triN() { const r = $(".tri", app), s = $(".trin span", app); if (!r || !s) return; const n = r.children.length, w = r.children[3].offsetLeft - r.children[0].offsetLeft, a = Math.round(r.scrollLeft / w) * 3; s.textContent = `${Math.min(a + 1, n)} to ${Math.min(a + 3, n)} of ${n}`; }
document.addEventListener("scroll", e => { const t = e.target; if (t.matches?.(".tri")) triN(); if (t.matches?.(".watch .page")) app.classList.toggle("down", t.scrollTop > innerHeight * .25); }, true);
let tt; function toast(m, bad) { const t = $("#toast"); t.classList.toggle("bad", !!bad); t.innerHTML = ic(bad ? "info" : "check") + `<span>${esc(m)}</span>`; t.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("on"), 4200); }
function hints() {
  const l = layers.at(-1), a = document.activeElement, step = a?.matches?.(".step:not([data-text])");
  const h = l?.hints || (step ? [["◀ ▶", "Change"], ["▲ ▼", "Move"], ["Esc", "Back"]] : a?.matches?.(".frows .fr") ? [["▲ ▼", "Choose a flight"], ["◀ ▶", "Earlier and later"], ["Enter", "Flight details"], ["Esc", "Back"]] : inMenuNow() ? [["▲ ▼", "Choose"], ["Enter", "Open"], ["▶", "Back to page"], ["Esc", "Fold menu"]] : [["▲ ▼ ◀ ▶", "Navigate"], ["Enter", "Select"], ...(S.back.length || l ? [["Esc", "Back"]] : []), ...(l || S.route[0] === "welcome" ? [] : [["M", "Menu"]])]);
  $("#hints").innerHTML = h.map(([k, t]) => `<span><kbd>${k}</kbd>${t}</span>`).join("");
  $("#hints").style.display = "";
}

/* =====================================================================
   PAGES
   ===================================================================== */
const bgPic = (src, video) => `<div class="bg">${img(src, "", true)}${video ? `<video data-bg="1" src="${esc(url(video))}" autoplay muted loop playsinline></video>` : ""}</div><div class="scrim"></div>`;
const nav = () => `<header class="nav"><div class="sp"></div><div class="wx">${ic(DATA.telemetry.weather.icon)}<span data-temp>${T(tel.weather)}</span><b data-clock>${clock()}</b></div></header>`;
const wide = (src, t, p, a) => B("card wide", a, img(src, t) + `<div class="b"><h3>${esc(t)}</h3><p>${esc(p)}</p></div>`);

/* ---------- the eight ways a category can be shown on Watch ---------- */
const ways = {
  poster: L => `<div class="track">${L.map(m => B("card poster", `detail|${m.c.id}|${m.n}`, img(m.img, m.title) + `<i style="background:${m.c.accent}"></i><h3>${esc(m.title)}</h3>`)).join("")}</div>`,
  ranked: L => `<div class="track rk">${L.map((m, i) => B("card rank", `detail|${m.c.id}|${m.n}`, `<span class="no">${i + 1}</span><span class="rp">${img(m.img, m.title)}<b>${esc(m.title)}</b></span>`)).join("")}</div>`,
  cinema: L => `<div class="track">${L.map(m => B("card cine", `detail|${m.c.id}|${m.n}`, img(m.img, m.title) + `<span class="cx"><b>${esc(m.title)}</b><small>${length(m)}, ${esc(m.by)}</small></span>`)).join("")}</div>`,
  wide: L => `<div class="track">${L.map(m => wide(m.img, m.title, `${m.c.kind}, ${length(m)}`, `detail|${m.c.id}|${m.n}`)).join("")}</div>`,
  circles: L => `<div class="track">${L.map(m => B("circ", `detail|${m.c.id}|${m.n}`, img(m.img, m.title) + `<b>${esc(m.title)}</b><small>${esc(m.by)}</small>`)).join("")}</div>`,
  mosaic: L => `<div class="mos">${L.map((m, i) => B("card mo " + (i === 0 ? "bg2" : [1, 2, 3, 6, 7].includes(i) ? "wd" : ""), `detail|${m.c.id}|${m.n}`, img(m.img, m.title) + `<b>${esc(m.title)}</b>`)).join("")}</div>`,
  accordion: L => `<div class="acc">${L.map((m, i) => B("ac" + (i ? "" : " on"), `detail|${m.c.id}|${m.n}`, img(m.img, m.title) + `<em>${esc(m.title)}</em><span class="cx"><b>${esc(m.title)}</b><small>${length(m)}, ${esc(m.by)}</small></span>`, 'data-h="acc"')).join("")}</div>`,
  spotlight: L => `<div class="spot"><div class="sp-p">${spotPanel(L[0])}</div><div class="sp-l">${L.map((m, i) => B("sl" + (i ? "" : " on"), `detail|${m.c.id}|${m.n}`, `<b>${esc(m.title)}</b><small>${length(m)}</small>`, `data-h="spot|${m.c.id}|${m.n}"`)).join("")}</div></div>`
};
const spotPanel = m => `${img(m.img, m.title)}<div><h3>${esc(m.title)}</h3><p class="meta">${stars(m.stars)}<b>${m.year}</b><span>${esc(m.by)}</span></p><p>${esc(m.synopsis)}</p></div>`;
const section = (id, name, blurb, way, items) => `<section data-cat="${id}" class="ws"><h2 class="rowh">${name}<small>${esc(blurb)}</small></h2>${ways[way](items.map(([c, n]) => media(c, +n)))}</section>`;

const pages = {
  welcome: () => bgPic(DATA.welcomeImage, DATA.videos.welcome) + `<div class="top"><span></span><div class="wx">${ic(DATA.telemetry.weather.icon)}<span>${T(tel.weather)}</span><b data-clock>${clock()}</b></div></div>
    <div class="mid"><div><p class="hi">${greet()}, ${esc(DATA.guest.name)}</p><h1>${esc(DATA.guest.suite)}</h1></div>${B("btn go", "go|home", "Welcome to your room" + ic("right"), "data-first")}</div>`,

  home: () => { const w = DATA.telemetry.weather, h = now().getHours();
    const L = (p, src, t, x) => B("card lc", `go|${p}`, img(src, t, true) + `<div class="t"><h3>${t}</h3><p>${x}</p></div><span class="ar">${ic("right")}</span>`, p === "watch" ? "data-first" : "");
    return bgPic(DATA.homeImage, DATA.videos.home) + nav("home") + `<div class="page" data-z><div class="first">
      <div class="hello"><div class="lt">Local time</div><div class="ck" data-clock>${clock()}</div><h1>Welcome,<br>${esc(DATA.guest.name)} ${esc(DATA.guest.surname)}</h1><p class="rm">${esc(DATA.guest.room)}, ${esc(DATA.brand.property)}. ${esc(DATA.guest.checkout)}.</p></div>
      <div class="launch">${L("watch", media("movies", 4).img, "Watch", "Films, series, shows and podcasts")}${L("guest", DATA.concierge[0].image, "Guest Centre", "Room service, tours and help")}${L("plan", act("dr").image, "Plan My Stay", "Suggested days, or build your own")}${L("health", DATA.roomTour[0].image, "Hotel Health", "The lodge on sun and rain")}</div>
      <div class="foot"><div class="now"><small>${esc(w.condition)} right now</small><b><span data-temp>${T(tel.weather)}</span><em>${T(w.outlook[0][2])}</em></b></div>
        <div class="hrs">${w.later.map(([i, d], n) => `<div><small>${pad((h + 2 * n + 2) % 24)}:00</small>${ic(i)}${T(w.temp + d)}</div>`).join("")}</div>
        <div class="wifi">${ic("wifi")}<div>${esc(DATA.wifi.network)} password<b>${esc(DATA.wifi.password)}</b></div><div class="qr"><img src="${esc(url(DATA.qr.image))}" alt="QR code to ${esc(DATA.qr.url)}"></div><div>${esc(DATA.qr.label)}<b style="font-size:2.1rem">${esc(DATA.qr.url)}</b></div></div></div></div>
      ${homeDay()}
      <h2 class="rowh">Next flights from ${esc(DATA.flights.airports[DATA.flights.home].short)}</h2>${B("fmini", "go|flights", flights(DATA.flights.home, "D").slice(0, 4).map(f => `<span class="fr">${flapRow(f)}</span>`).join(""), `aria-label="Open the airport flight boards"`)}
      <h2 class="rowh">Tonight on 365</h2><div class="track">${DATA.featured.map(([c, n]) => { const m = media(c, n); return wide(m.img, m.title, `${m.c.name}, ${length(m)}`, `detail|${c}|${n}`); }).join("")}</div>
      <h2 class="rowh">From the kitchen</h2><div class="track">${DATA.menu.map(d => wide(d.image, d.name, `${money(d.price)}, about ${d.mins} min`, `dish|${d.id}`)).join("")}</div>
      <h2 class="rowh">Walk the property</h2><div class="track">${DATA.roomTour.map((s, i) => wide(s.image, s.title, s.specs[0], `go|gallery|room|${i}`)).slice(0, 6).join("")}${DATA.conferencing.map((s, i) => wide(s.image, s.title, s.specs[0], `go|gallery|conf|${i}`)).slice(0, 4).join("")}</div>
      <p class="sample">Demonstration build. Names, prices, passwords and readings are sample content.</p></div>`; },

  watch: () => { const mine = S.list.map(k => k.split("-")).filter(([c]) => cat(c)), F = DATA.watchFeatured, Y = DATA.watchLayouts[S.lay] || DATA.watchLayouts[0];
    const order = [cat("movies"), cat("series"), ...DATA.categories.filter(c => !["movies", "series"].includes(c.id))];
    setTimeout(() => acts.hero(...F[0]));
    return `<div class="bg"></div><div class="scrim"></div><div class="deep"></div>${nav()}<div class="page" data-z>
      <div class="first wfirst"><div class="cats">${(mine.length ? [{ id: "mine", name: "My List" }] : []).concat(order).map(c => B("cat", `jump|${c.id}`, c.name)).join("")}</div>
        <div class="whero"></div>
        <div class="side3"><div class="tri">${F.map(([c, n], i) => { const m = media(c, n); return B("card lc", `detail|${c}|${n}`, img(m.img, m.title, i < 3) + `<div class="t"><h3>${esc(m.title)}</h3><p>${m.c.name}, ${length(m)}</p></div><span class="ar">${ic("play")}</span>`, `data-i="${i}" data-h="hero|${c}|${n}" ${i ? "" : "data-first"}`); }).join("")}</div>
          <div class="trin"><button data-m="tri|-1" tabindex="-1" aria-label="Previous three">${ic("left")}</button><span></span><button data-m="tri|1" tabindex="-1" aria-label="Next three">${ic("next")}</button></div></div>
        <div class="wfoot"><span class="dn">${ic("up")}Scroll down for all ${DATA.categories.reduce((x, c) => x + c.items.length, 0)} titles</span>${DATA.layoutPicker ? `<div class="pick"><span>Layout</span>${DATA.watchLayouts.map((l, i) => B("pk" + (i === S.lay ? " on" : ""), `lay|${i}`, `${i + 1}. ${l.name}`)).join("")}</div>` : ""}</div></div>
      ${mine.length ? section("mine", "My List", "Saved on this TV", "poster", mine) : ""}${order.map(c => section(c.id, c.name, c.blurb, Y.show[c.id] || "poster", c.items.map((_, i) => [c.id, i + 1]))).join("")}</div>`; },

  guest: () => { const X = [["gallery|room", "bed", "Room Tour", "Ten stops around your suite", DATA.roomTour[1].image], ["gallery|conf", "people", "Conferencing", "Six spaces for 6 to 120 guests", DATA.conferencing[1].image], ["service", "fork", "Room Service", "Ten dishes from our kitchen", DATA.menu[3].image], ["reception", "phone", "Contact Reception", "Towels, housekeeping, wake-up call", pic("Promotional", "Promotional", 4)],
      ["tours", "map", "Book Tours", "Safari, river, culture and stars", DATA.tours[0].image], ["concierge", "key", "Concierge", "Ideas for tonight, and special requests", DATA.concierge[0].image], ["transfers", "key", "Transfers", "Airport and lodge shuttle", pic("Promotional", "Promotional", 8)], ["cars", "car", "Car Hire", "Five vehicles, from " + money(DATA.cars[0].price) + " a day", pic("Travel", "Travel", 2)]];
    return bgPic(DATA.conferencing[9].image) + nav("guest") + `<div class="page gc-p" data-z><div class="gcw top0"><div class="tiles">${X.map(([p, i, t, s, im], n) => B("tile", `go|${p}`, img(im, "") + ic(i) + `<h3>${t}</h3><p>${s}</p>`, n ? "" : "data-first")).join("")}</div>
      <div class="side"><h1>Guest Centre<small>Choose a service. A person at reception looks after every request.</small></h1><div class="w">${ic(DATA.telemetry.weather.icon)}<span data-temp>${T(tel.weather)}</span></div><div class="t" data-clock>${clock()}</div><div class="dt">${longDate()}</div></div></div></div>`; },

  gallery: (kind, i = 0) => { const D = kind === "room" ? DATA.roomTour : DATA.conferencing; setTimeout(() => acts.stop(kind, i));
    return `<div class="bg"></div><div class="scrim"></div>${nav("guest")}<div class="gtx" data-z></div><div class="strip" data-z data-enter="1"><div class="track">${B("thumb", `walk|${kind}`, img(D[0].image) + `<em>${ic("film")}Walkthrough</em>`)}${D.map((s, n) => B("thumb", `stop|${kind}|${n}`, img(s.image, s.title, true), `data-n="${n}" data-h="stop|${kind}|${n}" aria-label="${esc(s.title)}" ${n == i ? "data-first" : ""}`)).join("")}</div></div>`; },

  service: () => { const lines = DATA.menu.filter(d => S.cart[d.id]);
    return nav("guest") + `<div class="page" data-z><div class="head top0"><div><h1>Order Room Service</h1><p>Cooked to order and carried to ${esc(DATA.guest.room)}. Tell us about any allergy before you order.</p></div><div class="sp"></div>${B("btn", "walk|rest", ic("film") + "See the restaurant")}</div>
      <div class="svc"><div class="grid" data-z>${DATA.menu.map((d, i) => B("card dish", `dish|${d.id}`, img(d.image, d.name) + `<div class="b"><h3>${esc(d.name)}</h3><div class="r"><b>${money(d.price)}</b><span class="pill">${esc(d.diet[0])}</span></div></div>` + (S.cart[d.id] ? `<span class="badge">${S.cart[d.id]} in order</span>` : ""), i ? "" : "data-first")).join("")}</div>
      <aside class="cart" data-z><h2>Your order</h2>${lines.length ? lines.map(d => `<div class="ln"><span>${esc(d.name)}</span>${B("round", `qty|${d.id}|-1`, ic("minus"), `aria-label="One less ${esc(d.name)}"`)}<b>${S.cart[d.id]}</b>${B("round", `qty|${d.id}|1`, ic("plus"), `aria-label="One more ${esc(d.name)}"`)}</div>`).join("") + `<div class="sum"><span>Tray charge</span><span>${money(DATA.trayCharge)}</span></div><div class="sum t"><span>Total</span><span>${money(cartSum() + DATA.trayCharge)}</span></div>${B("btn p", "checkout", "Review order")}${B("btn", "clear", "Clear order")}` : `<p style="color:var(--dim)">Nothing here yet. Choose a dish to see what is in it and add it to your tray.</p>`}</aside></div></div>`; },

  reception: () => nav("guest") + `<div class="page" data-z><div class="head"><div><h1>Contact Reception</h1><p>One press sends a request from ${esc(DATA.guest.room)}. If it is urgent, please use the room phone.</p></div></div><div class="grid">${DATA.reception.map((r, i) => B("card rq", `ask|${r.id}`, ic(r.icon) + `<h3>${r.name}</h3><p>${r.text}</p>`, i ? "" : "data-first")).join("")}</div></div>`,
  tours: () => nav("guest") + `<div class="page" data-z><div class="head"><div><h1>Book Tours</h1><p>Small groups with licensed local guides. Prices are per person.</p></div></div><div class="grid two">${DATA.tours.map((t, i) => B("card fcard", `tour|${i}`, img(t.image, t.name) + `<div class="b"><h3>${t.name}</h3><p>${t.text}</p><div class="r"><span class="pill">${t.cat}</span><span class="pill">${t.slots.join(" or ")}</span><b>${money(t.price)}</b></div></div>`, i ? "" : "data-first")).join("")}</div></div>`,
  concierge: () => nav("guest") + `<div class="page" data-z><div class="head"><div><h1>Concierge</h1><p>What we would do with an evening here. Or ask for something of your own.</p></div><div class="sp"></div>${B("btn p", "special", ic("chat") + "Special request")}</div><div class="grid two">${DATA.concierge.map((c, i) => B("card fcard", `rec|${i}`, img(c.image, c.name) + `<div class="b"><h3>${c.name}</h3><p>${c.text}</p><div class="r"><span class="pill">${c.when}</span></div></div>`, i ? "" : "data-first")).join("")}</div></div>`,
  transfers: () => bgPic(pic("Promotional", "Promotional", 8)) + nav("guest") + `<div class="page" data-z><div class="panel form" style="position:relative;left:0;top:0;transform:none;max-height:none"></div></div>`,
  cars: () => nav("guest") + `<div class="page" data-z><div class="head"><div><h1>Car Hire</h1><p>Delivered to the lodge steps. Daily rates include insurance and 200 km a day.</p></div></div><div class="grid two">${DATA.cars.map((c, i) => B("card fcard", `car|${i}`, `<div class="carpic">${carArt(c.body)}</div><div class="b"><h3>${c.name}</h3><p>${c.text}</p><div class="r"><span class="pill">${c.seats} seats</span><span class="pill">${c.gear}</span><b>${money(c.price)}<small style="font-size:2rem;font-weight:400"> a day</small></b></div></div>`, i ? "" : "data-first")).join("")}</div></div>`,

  plan: () => { const v = S.pv, my = v.src === "my", D = stayDays(), all = v.day === "all"; if (!all && v.day >= D.length) v.day = 0;
    const L = planItems(), P = planFull(), sum = guide(P), st = my ? null : DATA.stayStyles[v.src];
    setTimeout(() => slide(v.i, true));
    const side = my ? B("btn p", "pick", ic("plus") + "Add an activity", P.length ? "" : "data-first") + (P.length ? B("btn", "pshow", ic("play") + "Slideshow") + B("btn", "psend", ic("phonep") + "Send to my phone") + B("btn", "pquote", ic("bell") + "Publish for a quote") : "")
      : B("btn p", "puse|all", ic("check") + "Use this whole plan") + (all ? "" : B("btn", "puse|day", ic("plus") + "Use this day only")) + B("btn", "pshow", ic("play") + "Slideshow") + B("btn", "psend", ic("phonep") + "Send to my phone");
    const info = `<h2>${my ? "My plan" : esc(st.name)}</h2><p>${my ? P.length ? `${P.length} activities over ${new Set(P.map(x => x.d)).size} day${new Set(P.map(x => x.d)).size > 1 ? "s" : ""}` : "Start from a suggestion, or choose activities yourself." : esc(st.text)}</p>${P.length ? `<div class="gt"><span>${my ? `<em class="st ${planState() === "Sent for a quote" ? "ok" : ""}">${planState()}</em>` : `For ${DATA.stay.guests} guests`}</span><b>${money(sum)}<small>guide total</small></b></div>` : ""}`;
    return `<div class="bg pbg"></div><div class="scrim"></div>${nav()}<div class="page pl ${all ? "all" : ""}" data-z>
      <div class="prow" data-z data-enter="1">${DATA.stayStyles.map((s, i) => B("pt" + (v.src === i ? " on" : ""), `psrc|${i}`, esc(s.name))).join("")}${B("pt" + (my ? " on" : ""), "psrc|my", `My plan${S.plan.length ? ` <em>${S.plan.length}</em>` : ""}`)}</div>
      <div class="prow pdays" data-z data-enter="1">${B("pd" + (all ? " on" : ""), "pday|all", "<b>Whole stay</b><small>" + D.length + (D.length > 1 ? " days" : " day") + "</small>")}${D.map((d, i) => B("pd" + (v.day === i ? " on" : ""), `pday|${i}`, `<b>${dayName(i)}</b><small>${d.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</small>`, v.day === i || all && !i ? "data-first" : "")).join("")}${DATA.stay.arrive ? "" : `<span class="len">${B("round", "plen|-1", ic("minus"), 'aria-label="One day less"')}${B("round", "plen|1", ic("plus"), 'aria-label="One day more"')}<small>Length of stay</small></span>`}</div>
      ${all ? `<div class="allh" data-z><div>${info}</div><div class="acts">${side}</div></div><div class="cols" data-z style="--n:${D.length}">${D.map((d, i) => { const X = P.filter(x => x.d === i); return `<div class="col"><h3>${dayName(i)}<small>${X.length ? `${X.length} planned` : "Free"}</small></h3>${X.map(x => { const a = act(x.id); return B("card pc", `pitem|${P.indexOf(x)}|all`, img(a.image, a.name) + `<span><b>${x.t}</b>${esc(a.name)}</span>`); }).join("")}${my ? B("addc", `pick|${i}`, ic("plus") + "Add") : ""}</div>`; }).join("")}</div>`
      : `<div class="pmid"><div class="ptx" data-z></div><div class="pside" data-z>${info}<div class="sbtn">${side}</div></div></div>
        <div class="track tl" data-z>${L.length ? L.map((x, i) => { const a = act(x.id); return B("tc" + (isGone(x) ? " gone" : ""), `pitem|${i}`, `<span class="tm">${x.t}</span>${img(a.image, a.name, true)}<b>${esc(a.name)}</b>`, `data-i="${i}" data-h="pslide|${i}"`); }).join("") : ""}${my ? B("tc add", `pick|${v.day}`, `<span class="tm">Any time</span><span class="ph">${ic("plus")}</span><b>Add an activity</b>`) : ""}</div>`}</div>`; },

  flights: () => { const X = DATA.flights, V = S.fl; return bgPic(DATA.homeImage) + nav("flights") + `<div class="page" data-z><div class="fbar"><div class="fset" role="group" aria-label="Airport">${Object.entries(X.airports).map(([k, a]) => B("cat" + (k === V.ap ? " on" : ""), `fair|${k}`, esc(a.short), `aria-pressed="${k === V.ap}"`)).join("")}</div><span class="sp"></span><div class="fset" role="group" aria-label="Direction">${[["D", "Departures"], ["A", "Arrivals"]].map(([k, t]) => B("cat" + (k === V.dir ? " on" : ""), `fdir|${k}`, t, `aria-pressed="${k === V.dir}"`)).join("")}</div></div>
    <div class="fboard"><header><span class="fsign">${ic("plane")}</span><div><h1 data-ft></h1><p data-fn></p></div><span class="fclock" data-fc aria-hidden="true">${flaps("", 5)}</span></header>
      <div class="fcols" aria-hidden="true"><span>Time</span><span data-fto></span><span>Flight</span><span>Airline</span><span>Remarks</span></div>
      <div class="frows">${Array.from({ length: ROWS }, (_, i) => B("fr", `flt|${i}`, flapRow(), i ? "" : "data-first")).join("")}</div>
      <footer><p data-fnote></p>${B("btn", "fpage|-1", ic("left") + "Earlier")}<b data-fpg></b>${B("btn", "fpage|1", "Later" + ic("next"))}</footer></div></div>`; },

  health: () => bgPic(DATA.healthImage) + nav("health") + `<div class="page" data-z><div class="head top0"><div><h1>Hotel Health</h1><p data-sum></p></div><div class="sp"></div><div class="acts" style="margin:0">${B("btn", "unit", `<span data-u>Show ${S.f ? "°C" : "°F"}</span>`)}${B("btn", "live", ic(S.live ? "pause" : "play") + `<span>${S.live ? "Pause updates" : "Resume updates"}</span>`)}${B("btn", "refresh", ic("refresh") + "Refresh")}</div></div>
    <div class="kgrid">${Object.keys(kpis).map((k, i) => B("kpi glass", `kpi|${k}`, water() + `<span class="in"></span>`, `data-kpi="${k}" ${i ? "" : "data-first"}`)).join("")}</div><p class="sample">Simulated readings, updated every three seconds while live.</p></div>`
};

const water = () => DATA.waterShimmer ? `<canvas class="water" width="200" height="124" aria-hidden="true"></canvas><span class="sheen" aria-hidden="true"></span>` : "";
/* Water light: one small shader draws rippling caustics, and each glass panel shows its own part of it */
let gl = null, glc, uT;
function startWater() {
  if (gl !== null) return; glc = document.createElement("canvas"); glc.width = 600; glc.height = 248; gl = glc.getContext("webgl", { preserveDrawingBuffer: true, antialias: false }) || false; if (!gl) return;
  const sh = (k, s) => { const x = gl.createShader(k); gl.shaderSource(x, s); gl.compileShader(x); return x; }, pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision highp float;uniform float t;
    void main(){vec2 u=gl_FragCoord.xy/50.;u+=.12*vec2(sin(u.y*1.7+t*1.3),cos(u.x*1.4+t));mat3 m=mat3(-2.,-1.,2.,3.,-2.,1.,1.,2.,2.);
    vec3 a=vec3(u,t)*m*.2;float d=length(.5-fract(a));a*=m*.4;d=min(d,length(.5-fract(a)));a*=m*.35;d=min(d,length(.5-fract(a)));
    float c=clamp(pow(d,6.)*26.,0.,1.);gl_FragColor=vec4(vec3(.8,.97,1.)*c,c);}`));
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { gl = false; return; } gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, "p"); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); uT = gl.getUniformLocation(pr, "t");
}
let wl = 0; const still = matchMedia("(prefers-reduced-motion:reduce)");
function waterLoop(ts) {
  requestAnimationFrame(waterLoop); if (ts - wl < 33) return; const cs = document.getElementsByClassName("water"); if (!cs.length) return; startWater(); if (!gl) return;
  if (still.matches && cs[0].done) return; wl = ts; gl.uniform1f(uT, still.matches ? 4 : ts / 2600); gl.drawArrays(gl.TRIANGLES, 0, 3);
  for (let i = 0; i < cs.length; i++) { const x = cs[i].getContext("2d"); x.clearRect(0, 0, 200, 124); x.drawImage(glc, i % 3 * 200, (i / 3 | 0) % 2 * 124, 200, 124, 0, 0, 200, 124); cs[i].done = true; }
}
requestAnimationFrame(waterLoop);
/* Drawn vehicles, so no brand is shown */
function carArt(b) {
  const w = (x, y = 78, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#1a1412"/><circle cx="${x}" cy="${y}" r="${r * .5}" fill="#cfc4b9"/>`, g = "#2f3f45", c = { hatch: "#c8553d", suv: "#e9e1d6", cab: "#4c6a5a", van: "#ece5da", safari: "#7d7a52" }[b];
  const body = { hatch: `<path d="M22 78V60q2-8 14-9l22-19q4-3 10-3h42q8 0 13 5l17 18q24 3 27 12l3 14z" fill="${c}"/><path d="M50 50l15-13q2-2 6-2h15v15zM92 35h17q5 0 8 3l12 12H92z" fill="${g}"/>`,
    suv: `<path d="M16 78V50q0-6 6-8l12-16q3-4 9-4h72q7 0 11 5l15 19q29 3 33 12l3 20z" fill="${c}"/><path d="M34 44l9-13q2-3 6-3h18v16zM73 28h36q5 0 8 4l9 12H73z" fill="${g}"/><path d="M38 18h72" stroke="#1a1412" stroke-width="3"/>`,
    cab: `<path d="M10 78V46h66l0-16q0-6 7-6h30q7 0 11 5l13 17q31 3 35 11l3 21z" fill="${c}"/><path d="M83 30h12v15H83zM100 30h12q4 0 7 4l9 11h-28z" fill="${g}"/>`,
    van: `<path d="M12 78V24q0-8 8-8h112q8 0 13 7l17 26q11 3 12 12v17z" fill="${c}"/><path d="M22 26h28v20H22zM56 26h28v20H56zM90 26h28v20H90zM124 26h7q4 0 7 4l11 16h-25z" fill="${g}"/>`,
    safari: `<path d="M14 78V50h108l6-4 40 5q6 1 6 8v19z" fill="${c}"/><path d="M18 12h108M24 12v38M58 12v38M92 12v38M122 12l4 36" stroke="#2b231e" stroke-width="4" fill="none"/><path d="M10 10q58-8 122 0v5H10z" fill="#c9b48c"/><path d="M34 50V36h6v8h12v6zM68 50V36h6v8h12v6z" fill="#3d3326"/>` }[b];
  return `<svg viewBox="0 0 186 94" aria-hidden="true"><ellipse cx="94" cy="90" rx="84" ry="3.500" fill="rgba(20,12,8,.45)"/>${body}${w(46)}${w(140)}</svg>`;
}

/* =====================================================================
   FORMS: every field is changed with left and right, or typed on the
   on-screen keyboard, so a TV remote is enough.
   ===================================================================== */
function formHtml(F) {
  const v = values(F);
  return `${F.image ? img(F.image, F.title) : ""}<div><h2>${esc(F.title)}</h2><p>${esc(F.text || "")}</p>${F.fields.map((f, i) => `<button class="step" data-f data-a="fstep|${i}" ${f.type === "text" ? "data-text" : ""} ${i ? "" : "data-first"}><span>${f.label}</span>${f.type === "text" ? `<b>${esc(f.v || f.ph)}</b><u>${ic("chat")}</u>` : `<u data-d="-1">${ic("left")}</u><b>${esc(show(f))}</b><u data-d="1">${ic("next")}</u>`}</button>`).join("")}${F.total ? `<div class="sum t" style="margin:2rem 0 0"><span>${F.totalLabel || "Total"}</span><span>${money(F.total(v))}</span></div>` : ""}<div class="acts">${B("btn p", "fsend", F.cta)}${F.extra ? B("btn", ...F.extra) : ""}${F.inline ? "" : B("btn", "back", "Cancel")}</div></div>`;
}
const show = f => f.type === "num" ? (f.fmt ? f.fmt(f.v) : f.v) : f.type === "text" ? f.v : f.opts[f.v];
const values = F => Object.fromEntries(F.fields.map(f => [f.k, f.type === "num" ? f.v : show(f)]));
let F = null;
const fkey = e => { const a = document.activeElement; if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && a?.matches(".step:not([data-text])")) { bump(+a.dataset.a.split("|")[1], e.key === "ArrowRight" ? 1 : -1); return true; } };
function form(o) { F = { ...o, fields: o.fields.map(f => ({ v: 0, ...f })) }; const me = F; open(() => `<div class="panel ${me.image ? "pic" : ""}">${formHtml(me)}</div>`, { key: fkey, form: me, end: () => { F = null; } }); }
function bump(i, d) {
  const f = F.fields[i];
  if (f.type === "num") f.v = Math.min(f.max, Math.max(f.min, f.v + d * (f.by || 1))); else f.v = (f.v + d + f.opts.length) % f.opts.length;
  redrawForm();
}
function redrawForm() {
  if (!F.inline) return redraw();
  const a = document.activeElement?.dataset?.a; $(".panel.form", app).innerHTML = formHtml(F); const t = $$("[data-f]", $(".panel.form", app)).find(e => e.dataset.a === a) || $("[data-first]", app); focus(t);
}
const half = n => `${pad(Math.floor(n / 2))}:${n % 2 ? "30" : "00"}`;
const isPast = (day, time) => day === "Today" && time <= clock();
function transferForm() {
  F = { inline: true, title: "Transfers", text: "Tell us where and when. A driver will meet you with a name board and cold water.", cta: "Request transfer", fields: [
    { k: "from", label: "Pick up", opts: DATA.transferPlaces, v: 0 }, { k: "to", label: "Drop off", opts: DATA.transferPlaces, v: 1 }, { k: "day", label: "Day", opts: days(0, 10), v: 1 }, { k: "time", label: "Time", type: "num", min: 0, max: 47, v: 20, fmt: half }, { k: "flight", label: "Flight number", type: "text", v: "", ph: "Optional, press Enter to type" }, { k: "n", label: "Passengers", type: "num", min: 1, max: 9, v: 2 }],
    send: v => { if (v.from === v.to) return "Choose two different places."; if (isPast(v.day, half(v.time))) return "That time has passed. Choose a later one.";
      request("Transfer", `${v.from} to ${v.to.replace("The lodge", "the lodge")}, ${v.day} at ${half(v.time)}, ${v.n} passenger${v.n > 1 ? "s" : ""}${v.flight ? `, flight ${v.flight}` : ""}`, "Transfer requested. Reception will confirm your driver."); go("guest"); } };
  if (S.tf) { const t = S.tf, d = zdate(t.at), g = k => F.fields.find(f => f.k === k); S.tf = null; g("from").v = t.out ? 0 : 1; g("to").v = t.out ? 1 : 0; g("day").v = Math.max(0, Math.round((Date.parse(d) - Date.parse(zdate(Date.now()))) / 864e5)); g("time").v = Math.round(toMin(zt(t.at)) / 30); g("flight").v = t.flight; }
  F.fields.forEach(f => f.v ??= 0); $(".panel.form", app).innerHTML = formHtml(F); focus(first(app));
}
document.addEventListener("keydown", e => { if (!layers.length && F?.inline && S.route[0] === "transfers" && fkey(e)) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);

function keyboard(title, val, done) {
  let v = val, l; const K = "1234567890QWERTYUIOPASDFGHJKL-ZXCVBNM,.'".split("");
  const html = () => `<div class="panel" style="width:120rem"><h2>${esc(title)}</h2><div class="typed">${esc(v)}</div><div class="osk">${K.map(k => B("key", `osk|${k === "'" ? "apos" : k}`, k, k === "Q" ? "data-first" : "")).join("")}${B("key w3", "osk|space", "Space")}${B("key w3", "osk|del", "Delete")}${B("key w4", "osk|done", "Done")}</div></div>`;
  const put = k => { if (k === "done") { const x = v.trim(); close(); done(x); return; } v = k === "del" ? v.slice(0, -1) : (v + (k === "space" ? " " : k === "apos" ? "'" : v && !/[ -]$/.test(v) && !/\d/.test(v) ? k.toLowerCase() : k)).slice(0, 120); $(".typed", l.el).textContent = v; };
  l = open(html, { put, key: e => { if (e.key === "Backspace") { put("del"); return true; } if (e.key.length === 1) { v = (v + e.key).slice(0, 120); $(".typed", l.el).textContent = v; return true; } }, hints: [["▲ ▼ ◀ ▶", "Choose a letter"], ["Enter", "Type it"], ["Esc", "Cancel"]] });
}

/* =====================================================================
   FOLD MENU: folded icon, rail of icons, drawer with live detail lines.
   Reaching it with the remote opens the drawer while focus is inside.
   ===================================================================== */
/* =====================================================================
   FLIGHT BOARD: a weekly timetable, or a live feed when one is set
   ===================================================================== */
const ROWS = 8, ZT = 2 * 36e5;                          // Zimbabwe is always two hours ahead of UTC
const zd = ms => new Date(ms + ZT).toISOString(), zdate = ms => zd(ms).slice(0, 10), zt = ms => zd(ms).slice(11, 16);
let live = null, liveAt = 0, board = [];
function flights(ap, dir) {
  const X = DATA.flights, t0 = Date.now(), today = Date.parse(zdate(t0)) - ZT, out = [];
  const add = (no, code, city, airline, at, o = {}) => { const shownAt = o.est || at; if (shownAt < t0 - 10 * 6e4 || at > t0 + 864e5) return; const left = Math.ceil((shownAt - t0) / 6e4), day = zdate(at) !== zdate(t0);
    out.push({ ap, dir, no, city, airline, at: shownAt, time: zt(at), day, dom: X.domestic.includes(code), live: !!o.status, tone: "", remark: left <= 0 ? "Due now" : left < 60 ? `In ${left} min` : left <= 180 ? `In ${Math.floor(left / 60)}h ${pad(left % 60)}m` : day ? "Tomorrow" : "Scheduled", ...(left <= 180 ? { tone: "soon" } : {}), ...(o.status ? { remark: o.status + (o.est && o.est !== at ? " " + zt(o.est) : ""), tone: /cancel|delay|divert|clos/i.test(o.status) ? "bad" : /board|gate|check|land|arriv/i.test(o.status) ? "fgo" : "" } : {}) }); };
  if (live) live.filter(f => f.airport === ap && f.dir === dir).forEach(f => { const z = t => Date.parse(`${f.date}T${t}:00+02:00`), at = z(f.time); if (!isNaN(at)) add(f.flight, f.code || "", f.place, f.airline || X.airlines[f.flight.split(" ")[0]] || "", at, { status: f.status || "On time", est: f.est ? z(f.est) : 0 }); });
  else for (const d of [0, 1]) { const base = today + d * 864e5, wd = String(new Date(base + ZT).getUTCDay() || 7);
    for (const l of X.timetable[`${ap}_${dir}`] || []) { const [no, code, w] = l.split("|"); for (const p of w.split(";")) { const [dd, t] = p.split("="); if (dd.includes(wd)) add(no, code, X.cities[code] || code, X.airlines[no.split(" ")[0]] || "", base + toMin(t) * 6e4); } } }
  return out.sort((a, b) => a.at - b.at || a.no.localeCompare(b.no));
}
const flaps = (s, n) => { s = String(s).toUpperCase().slice(0, n).padEnd(n); return `<span class="fl" aria-hidden="true">${[...s].map(c => `<i>${esc(c)}</i>`).join("")}</span>`; };
const chip = f => f ? `<em>${esc(f.no.split(" ")[0])}</em>${esc(f.airline)}` : "";
const flapRow = f => flaps(f ? f.time : "", 5) + flaps(f ? f.city : "", 14) + flaps(f ? f.no : "", 7) + `<span class="fa">${chip(f)}</span>` + flaps(f ? f.remark : "", 13).replace('class="fl"', `class="fl fm ${f?.tone || ""}"`);
const fpages = () => Math.max(1, Math.ceil(board.length / ROWS));
/* each tile flips through a few letters before it stops, left to right */
const AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", turning = new Map(); let flapT = null;
function setFlaps(el, s, wait = 0) {
  const t = [...el.children], want = String(s).toUpperCase().slice(0, t.length).padEnd(t.length);
  t.forEach((i, n) => { const c = want[n]; if (i.dataset.c === c) return; i.dataset.c = c; if (!DATA.flights.flap || still.matches) { i.textContent = c; return; } turning.set(i, { c, n: 3 + Math.random() * 4 | 0, w: wait + (n >> 1) }); });
  if (turning.size && !flapT) flapT = setInterval(() => {
    for (const [i, o] of turning) { if (!i.isConnected) { turning.delete(i); continue; } if (o.w-- > 0) continue; const end = --o.n <= 0; i.textContent = end ? o.c : AZ[Math.random() * 36 | 0]; i.classList.toggle("t", !i.classList.contains("t")); i.classList.toggle("u", !i.classList.contains("t")); if (end) turning.delete(i); }
    if (!turning.size) { clearInterval(flapT); flapT = null; } }, 60);
}
function paintBoard() {
  if (S.route[0] !== "flights") return; const V = S.fl, X = DATA.flights, dep = V.dir === "D"; board = flights(V.ap, V.dir); V.p = Math.min(V.p, fpages() - 1);
  $$(".fset .cat", app).forEach(b => { const on = b.dataset.a === `fair|${V.ap}` || b.dataset.a === `fdir|${V.dir}`; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
  $("[data-ft]", app).textContent = dep ? "Departures" : "Arrivals"; $("[data-fn]", app).textContent = X.airports[V.ap].name; $("[data-fto]", app).textContent = dep ? "To" : "From"; $(".fsign", app).classList.toggle("in", !dep);
  setFlaps($("[data-fc] .fl", app), zt(Date.now()));
  $$(".frows .fr", app).forEach((b, i) => { const f = board[V.p * ROWS + i], [t, c, n, m] = $$(".fl", b); setFlaps(t, f?.time || "", i); setFlaps(c, f?.city || "", i + 2); setFlaps(n, f?.no || "", i + 5); setFlaps(m, f?.remark || "", i + 8); m.className = "fl fm " + (f?.tone || ""); $(".fa", b).innerHTML = chip(f); b.disabled = !f;
    b.setAttribute("aria-label", f ? `${f.time}, ${f.city}, flight ${f.no}, ${f.airline}, ${f.remark}` : "Empty row"); });
  const old = (Date.now() - Date.parse(X.collected)) / 864e5 > 28, N = $("[data-fnote]", app); N.classList.toggle("old", !live && old);
  N.textContent = !board.length ? "No flights listed in the next 24 hours." : live ? `Live information, updated ${zt(liveAt)}.` : old ? "This timetable is over a month old. Check every flight with your airline." : "Timetable for the next 24 hours, not live. Check with your airline before you travel.";
  $("[data-fpg]", app).textContent = `${V.p + 1} of ${fpages()}`; const [e, l] = $$(".fboard footer .btn", app); e.disabled = V.p === 0; l.disabled = V.p >= fpages() - 1;
}
async function pullFlights() {
  try { const r = await fetch(DATA.flights.feed, { cache: "no-store" }); if (!r.ok) throw 0; const j = await r.json(); if (!Array.isArray(j)) throw 0; live = j.filter(f => f && f.airport && f.dir && f.date && f.time && f.flight && f.place); liveAt = Date.now(); }
  catch { if (Date.now() - liveAt > 9e5) live = null; }  // after 15 minutes without the feed, go back to the timetable
  paintBoard();
}
if (DATA.flights.feed) { pullFlights(); setInterval(pullFlights, DATA.flights.feedSeconds * 1000); }
let fmin = ""; setInterval(() => { const m = zt(Date.now()); if (m !== fmin) { fmin = m; paintBoard(); } }, 1000);

const inMenuNow = () => menu.contains(document.activeElement) || document.activeElement === icon;
const waiting = () => S.reqs.filter(r => status(r)[1] === "").length;
const M = [
  ["go|home", "home", "Home", () => `${T(tel.weather)}, ${DATA.telemetry.weather.condition.toLowerCase()}`],
  ["go|watch", "tv", "Watch", () => S.list.length ? `${S.list.length} saved in My List` : `${DATA.categories.reduce((a, c) => a + c.items.length, 0)} titles to choose from`],
  ["go|service", "fork", "Room Service", () => cartN() ? `${cartN()} in your order, ${money(cartSum() + DATA.trayCharge)}` : "Nothing in your order"],
  ["go|guest", "bell", "Guest Centre", () => "Reception, rooms, transfers"],
  ["go|plan", "cal", "Plan My Stay", () => S.plan.length ? `${S.plan.length} in your plan, ${planState().toLowerCase()}` : "Suggested days and times"],
  ["go|flights", "plane", "Flights", () => { const f = flights(DATA.flights.home, "D")[0]; return f ? `Next out: ${f.city}, ${f.time}` : "Airport boards"; }],
  ["go|tours", "map", "Tours", () => `Next out: ${DATA.tours[0].slots[0]} tomorrow`],
  ["go|health", "pulse", "Hotel Health", () => `${Math.round((tel.solar + tel.bat) / tel.load * 100)}% sun and battery power`],
  ["requests", "list", "My Requests", () => waiting() ? `${waiting()} waiting` : S.reqs.length ? "All up to date" : "Nothing sent yet"]];
const activeItem = () => { const r = S.route[0]; return "go|" + (["home", "watch", "service", "tours", "health", "plan", "flights"].includes(r) ? r : "guest"); };
function paintMenu() {
  const had = menu.contains(document.activeElement) ? document.activeElement.dataset.a : null, on = activeItem(), light = root.classList.contains("lightmenu");
  const it = (a, i, l, d, cls = "", n = 0) => `<button class="mi ${cls} ${a === on ? "on" : ""}" data-f data-a="${a}" ${a === on ? 'aria-current="page"' : ""} aria-label="${esc(l)}"><span class="mc">${ic(i)}${n ? `<em>${n}</em>` : ""}</span><span class="ml"><b>${esc(l)}</b><small>${esc(d)}</small></span></button>`;
  menu.innerHTML = it("menu|fold", "x", "Fold menu", "Tuck it into the icon") + it("menu|drawer", "next", "Details", "Show or hide this text", "chev")
    + `<button class="mi" data-f data-a="go|reception" aria-label="Your stay"><span class="mc"><span class="av">${esc(DATA.guest.name[0] + DATA.guest.surname[0])}</span></span><span class="ml"><b>${esc(DATA.guest.name)} ${esc(DATA.guest.surname)}</b><small>${esc(DATA.guest.room)}, ${esc(DATA.guest.checkout.toLowerCase())}</small></span></button><hr>`
    + M.map(([a, i, l, d]) => it(a, i, l, d(), "", a === "requests" ? waiting() : a === "go|service" ? cartN() : 0)).join("")
    + `<span class="sp"></span><hr>` + it("menu|light", light ? "cloud" : "sun", light ? "Dark menu" : "Light menu", "Change the menu colour") + it("menu|end", "door", "End my stay", "Clear this TV", "out");
  if (had) { const t = $$("[data-f]", menu).find(e => e.dataset.a === had); if (t) { quiet = true; t.focus({ preventScroll: true }); quiet = false; } }
}
function leaveMenu() { focus(last?.isConnected && app.contains(last) ? last : first(app)); }
let auto = true, pinned = false;
const narrow = () => document.body.classList.contains("narrow");
function menuOpen() { const o = !root.classList.contains("folded") && (pinned || auto && !narrow() && (menu.contains(document.activeElement) || menu.matches(":hover"))); root.classList.toggle("mdrawer", o); $(".chev", menu)?.setAttribute("aria-expanded", o); }
function setMenu(state) {
  const u = icon.getBoundingClientRect(), m = menu.getBoundingClientRect();
  menu.style.setProperty("--cx", u.left + u.width / 2 - m.left + "px"); menu.style.setProperty("--cy", u.top + u.height / 2 - m.top + "px");
  root.classList.toggle("folded", state === "folded"); root.classList.toggle("rail", state !== "folded"); icon.setAttribute("aria-expanded", state !== "folded");
  try { localStorage.setItem("365tv-menu", state); } catch { /* storage unavailable */ }
}
menu.addEventListener("focusin", menuOpen); menu.addEventListener("pointerenter", menuOpen);
menu.addEventListener("pointerleave", () => { if (!menu.contains(document.activeElement)) auto = true; menuOpen(); });
menu.addEventListener("focusout", e => { if (!menu.contains(e.relatedTarget)) { auto = true; if (!narrow()) pinned = false; setTimeout(menuOpen); } });
$("#foldback").addEventListener("click", () => { pinned = false; setMenu("folded"); menuOpen(); });
let sy = 0; document.addEventListener("scroll", e => { if (!narrow() || !e.target.matches?.(".page,.rows")) return; const y = e.target.scrollTop; if (Math.abs(y - sy) > 8) { root.classList.toggle("mhide", y > sy && y > 40); sy = y; } }, true);

/* =====================================================================
   PLAN MY STAY: suggested days, the guest's own plan, and sending it on.
   A plan item is { id: activity, d: day number from 0, t: start, n: guests }.
   ===================================================================== */
function act(id) { return DATA.activities.find(a => a.id === id); }
const toMin = t => +t.slice(0, 2) * 60 + +t.slice(3), endOf = x => { const m = toMin(x.t) + act(x.id).mins; return `${pad(Math.floor(m / 60) % 24)}:${pad(m % 60)}`; };
const dur = m => m < 60 ? `${m} minutes` : `${m / 60 % 1 ? (m / 60).toFixed(m % 30 ? 2 : 1) : m / 60} hour${m === 60 ? "" : "s"}`;
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`, fromYmd = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
function stayDays() {
  const n = S.stay?.days || DATA.stay.days, today = fromYmd(ymd(now())); let s = DATA.stay.arrive || S.stay?.start;
  if (!s) s = ymd(today); else if (!DATA.stay.arrive) { const e = fromYmd(s); e.setDate(e.getDate() + n); if (e <= today) s = ymd(today); }
  if (!DATA.stay.arrive && s !== S.stay?.start) { S.stay = { start: s, days: n }; save(); }
  return Array.from({ length: n }, (_, i) => { const d = fromYmd(s); d.setDate(d.getDate() + i); return d; });
}
const dayName = i => { const d = stayDays()[i], k = Math.round((d - fromYmd(ymd(now()))) / 864e5); return k === 0 ? "Today" : k === 1 ? "Tomorrow" : d.toLocaleDateString("en-GB", { weekday: "long" }); };
const dayLong = i => stayDays()[i].toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
const isGone = x => { const d = new Date(stayDays()[x.d] || 0); d.setHours(0, toMin(x.t)); return d <= now(); };
const byTime = (a, b) => a.d - b.d || toMin(a.t) - toMin(b.t);
function suggested(i) {
  const s = DATA.stayStyles[i], n = stayDays().length;
  return Array.from({ length: n }, (_, d) => (n === 1 ? s.middle[0] : d === 0 ? s.first : d === n - 1 ? s.last : s.middle[(d - 1) % s.middle.length]).map(e => { const [id, t] = e.split("@"); return { id, t, d, n: Math.min(DATA.stay.guests, act(id).max) }; })).flat();
}
const planFull = () => S.pv.src === "my" ? S.plan.filter(x => x.d < stayDays().length).sort(byTime) : suggested(S.pv.src);
const planItems = () => S.pv.day === "all" ? planFull() : planFull().filter(x => x.d === S.pv.day);
const guide = L => L.reduce((s, x) => s + act(x.id).price * x.n, 0);
const clash = (L, c) => L.find(x => x !== c.was && x.d === c.d && toMin(x.t) < toMin(c.t) + act(c.id).mins && toMin(c.t) < toMin(x.t) + act(x.id).mins);
const snap = () => JSON.stringify([stayDays().length, ...[...S.plan].sort(byTime).map(x => [x.id, x.d, x.t, x.n])]);
function planState() { const r = S.reqs.find(q => q.kind === "quote" && !q.off); return !r ? "Draft" : r.snap !== snap() ? "Changed since sent" : r.sent ? "Sent for a quote" : "Ready to scan"; }
const homeDay = () => { const L = suggested(0).filter(x => !isGone(x)), d = L[0]?.d; if (d === undefined) return ""; return `<h2 class="rowh">Suggested for ${dayName(d).replace("Tod", "tod").replace("Tom", "tom")}</h2><div class="track">${L.filter(x => x.d === d).map(x => { const a = act(x.id); return wide(a.image, a.name, `${x.t} to ${endOf(x)}`, `planat|${d}|${x.id}`); }).join("")}</div>`; };

/* the picture behind the page, cross-fading through the day */
function slide(i, first) {
  const L = planItems(), box = $(".pbg", app); if (!box) return;
  const x = L[i % (L.length || 1)], a = x ? act(x.id) : null, src = a ? a.image : DATA.homeImage; S.pv.i = x ? i % L.length : 0; S.slideAt = Date.now();
  if (box.dataset.src !== src) { const e = document.createElement("div"); e.className = `sl8 k${i % 3}`; e.innerHTML = img(src, "", true); if (first) e.style.animation = "none"; box.append(e); box.dataset.src = src; setTimeout(() => { while (e.isConnected && box.firstChild !== e) box.firstChild.remove(); }, 1500); }
  $$(".tc", app).forEach(c => c.classList.toggle("on", !!x && c.dataset.i === String(S.pv.i)));
  const w = $(".ptx", app); if (!w) return; const my = S.pv.src === "my", k = S.pv.src + "|" + S.pv.day + "|" + i; if (w.dataset.k === k) return; w.dataset.k = k;
  w.innerHTML = x ? `<div class="when">${x.t}<small>to ${endOf(x)}</small></div><h1>${esc(a.name)}</h1><p>${esc(a.text)}</p><div class="tags"><span class="tag">${dur(a.mins)}</span><span class="tag">${a.price ? `${money(a.price)} a person` : "Included in your stay"}</span><span class="tag">${my ? `${x.n} guest${x.n > 1 ? "s" : ""}` : `Up to ${a.max} guests`}</span></div><div class="acts">${my ? B("btn", `pitem|${S.pv.i}`, "Change time or guests") + B("btn", `premove|${S.pv.i}`, ic("x") + "Remove") : B("btn", `pitem|${S.pv.i}`, ic("plus") + "Add only this")}</div>`
    : `<h1>${my ? `Nothing planned for ${dayName(S.pv.day).replace("Tod", "tod").replace("Tom", "tom")}` : "A free day"}</h1><p>Leave it open, or add something you would love to do.</p>`;
}
setInterval(() => { if (S.route[0] !== "plan" || layers.length || document.hidden || Date.now() - (S.slideAt || 0) < 6500 || document.activeElement?.closest(".tl,.ptx,.cols")) return; slide(S.pv.i + 1); }, 500);

/* full-screen slideshow of the day or the whole stay */
function slideshow() {
  const all = S.pv.day === "all", L = planItems(), Q = []; if (!L.length) return toast("Add an activity first.", true);
  L.forEach((x, i) => { if (!i || L[i - 1].d !== x.d) Q.push({ day: x.d, image: act(x.id).image, count: L.filter(y => y.d === x.d).length }); Q.push(x); });
  let i = 0, on = true, at = Date.now(), run8;
  const draw = first => { const x = Q[i], a = x.id && act(x.id), src = a ? a.image : x.image, box = $(".sb", l.el);
    const e = document.createElement("div"); e.className = `sl8 k${i % 3}`; e.innerHTML = img(src, "", true); box.append(e); setTimeout(() => { while (e.isConnected && box.firstChild !== e) box.firstChild.remove(); }, 1500);
    $(".stxt", l.el).innerHTML = a ? `<div class="when">${x.t}<small>to ${endOf(x)}</small></div><h1>${esc(a.name)}</h1><p>${esc(a.text)}</p>` : `<div class="when">Day ${x.day + 1}</div><h1>${stayDays()[x.day].toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</h1><p>${x.count} thing${x.count > 1 ? "s" : ""} to look forward to.</p>`;
    $(".segs", l.el).innerHTML = Q.map((_, n) => `<i class="${n < i ? "dn8" : n === i ? "now8" : ""}"><u></u></i>`).join(""); l.el.classList.toggle("held", !on); at = Date.now(); };
  const step = d => { i = (i + d + Q.length) % Q.length; draw(); };
  const l = open(() => `<div class="sb"></div><div class="scrim"></div><div class="stxt"></div><div class="segs"></div>${B("round close", "back", ic("x"), 'data-first aria-label="Close slideshow"')}`, { cls: "slides", hints: [["◀ ▶", "Previous or next"], ["Enter", "Pause or play"], ["Esc", "Close"]], end: () => clearInterval(run8),
    key: e => { if (e.key === "ArrowRight" || e.key === "ArrowDown") step(1); else if (e.key === "ArrowLeft" || e.key === "ArrowUp") step(-1); else if (e.key === "Enter" || e.key === " ") { if (!e.repeat) { on = !on; at = Date.now(); l.el.classList.toggle("held", !on); } } else return false; return true; } });
  l.el.addEventListener("click", e => { if (!e.target.closest("[data-f]")) step(e.clientX < innerWidth / 3 ? -1 : 1); });
  draw(true); run8 = setInterval(() => { if (on && !document.hidden && Date.now() - at > 6000) step(1); }, 200);
}

/* add an activity, or change one already in the plan */
function actForm(id, was, d0, t0) {
  const a = act(id), D = stayDays(), D2 = D.map((_, i) => i).filter(i => a.slots.some(t => !isGone({ id, d: i, t }))); if (!D2.length) return toast("There are no times left for this during your stay.", true);
  const open1 = i => a.slots.some(t => !isGone({ id, d: i, t }) && !clash(S.plan, { id, d: i, t }));
  let d = was ? was.d : d0 ?? D2.find(open1) ?? D2[0]; if (!D2.includes(d)) d = D2[0]; const lab = D2.map(i => `${dayName(i)}, ${D[i].toLocaleDateString("en-GB", { day: "numeric", month: "short" })}`);
  const free = a.slots.findIndex(t => !isGone({ id, d, t }) && !clash(S.plan, { id, d, t, was }));
  form({ title: a.name, text: `${a.text} ${dur(a.mins)[0].toUpperCase()}${dur(a.mins).slice(1)}${a.price ? `, ${money(a.price)} a person` : ", included in your stay"}.`, image: a.image, cta: was ? "Save changes" : "Add to my plan", total: a.price ? v => v.n * a.price : null, totalLabel: "Guide price",
    extra: was ? ["pdel", "Remove"] : null, was,
    fields: [{ k: "day", label: "Day", opts: lab, v: D2.indexOf(d) }, { k: "t", label: "Start time", opts: a.slots, v: Math.max(0, was || t0 ? a.slots.indexOf(was ? was.t : t0) : free) }, { k: "n", label: "Guests", type: "num", min: 1, max: a.max, v: Math.min(a.max, was ? was.n : DATA.stay.guests) }],
    send: v => { const c = { id, d: D2[lab.indexOf(v.day)], t: v.t, was }; if (isGone(c)) return "That time has already passed. Choose a later one.";
      const x = clash(S.plan, c); if (x) return `That overlaps with ${act(x.id).name}, ${x.t} to ${endOf(x)}.`;
      if (was) S.plan = S.plan.filter(y => y !== was); S.plan.push({ id, d: c.d, t: v.t, n: v.n }); S.plan.sort(byTime); save(); S.pv = { src: "my", day: S.pv.day === "all" ? "all" : c.d, i: 0 }; if (S.pv.day !== "all") S.pv.i = Math.max(0, planItems().findIndex(y => y.id === id && y.t === v.t));
      toast(was ? "Plan updated" : `Added to ${dayName(c.d).replace("Tod", "tod").replace("Tom", "tom")} at ${v.t}`); setTimeout(() => { while (layers.length) close(false); render(); }); } });
}
/* the activity selector */
function picker(d) {
  let type = "All"; const inPlan = id => S.plan.some(x => x.id === id && x.d < stayDays().length);
  open(() => `<div class="pick8"><div class="ph8"><div><h2>Choose your activities</h2><p>${d === undefined ? "Pick one, then choose a day and time." : `Adding to ${dayName(d).replace("Tod", "tod").replace("Tom", "tom")}. You can change the day on the next step.`}</p></div>${B("round close", "back", ic("x"), 'aria-label="Close"')}</div>
    <div class="prow" data-z data-enter="1">${["All", ...DATA.activityTypes].map(x => B("pt" + (x === type ? " on" : ""), `ptype|${x}`, x, x === type ? "data-first" : "")).join("")}</div>
    <div class="panel8 dr8" data-z><div class="grid g4">${DATA.activities.filter(a => type === "All" || a.type === type).map(a => B("card ap", `pchoose|${a.id}`, img(a.image, a.name) + `<span class="apx"><b>${esc(a.name)}</b><small>${dur(a.mins)}, ${a.price ? `${money(a.price)} a person` : "included"}</small></span>${inPlan(a.id) ? `<span class="badge">In your plan</span>` : ""}`)).join("")}</div></div></div>`, { set: x => { type = x; redraw(); }, d });
}
/* the plan in words, in parts of a size that scans well from the sofa */
function planText(L, head, tail) {
  const mode = L.map(x => x.n).sort((a, b) => L.filter(y => y.n === b).length - L.filter(y => y.n === a).length)[0], top = `${head}\n${DATA.guest.room}, ${DATA.guest.name} ${DATA.guest.surname}\nFor ${mode} guest${mode > 1 ? "s" : ""}`;
  const blocks = [...new Set(L.map(x => x.d))].map(d => `*${dayLong(d)}*\n` + L.filter(x => x.d === d).map(x => `${x.t} ${act(x.id).name}${x.n !== mode ? ` (${x.n} guest${x.n > 1 ? "s" : ""})` : ""}`).join("\n"));
  const out = [top]; blocks.forEach(b => { const t = out.at(-1) + "\n\n" + b; if (encodeURIComponent(t).length > 900 && out.at(-1) !== top) out.push(`${head}, continued\n\n${b}`); else out[out.length - 1] = t; });
  out[out.length - 1] += tail; return out;
}
const planCode = L => ymd(stayDays()[0]).replace(/-/g, "") + "_" + L.map(x => `${x.d}${x.id}${x.t.replace(":", "")}${pad(x.n)}`).join("_");

/* ---------- WhatsApp order: a QR code the guest scans ---------- */
const waLink = text => `https://wa.me/${DATA.whatsapp.number}?text=${encodeURIComponent(text)}`;
function qrSvg(text) {
  const q = qrcode(0, "L"); q.addData(text); q.make(); const n = q.getModuleCount(); let d = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x + 4} ${y + 4}h1v1h-1z`;
  return `<svg viewBox="0 0 ${n + 8} ${n + 8}" shape-rendering="crispEdges" role="img" aria-label="QR code that opens your order in WhatsApp"><path fill="#fff" d="M0 0h${n + 8}v${n + 8}H0z"/><path fill="#111" d="${d}"/></svg>`;
}
function orderText(no, L, cart, v, total) {
  return [`*365 TV room service order ${no}*`, `${DATA.guest.room}, ${DATA.guest.name} ${DATA.guest.surname}`, "", ...L.map(d => `${cart[d.id]} x ${d.name}${L.length < 6 ? `, ${money(d.price * cart[d.id])}` : ""}`), `Tray charge, ${money(DATA.trayCharge)}`, `*Total ${money(total)}*`, "", `Deliver: ${v.w}`, `Place: ${v.p}`, ...(v.note ? [`Allergies, notes: ${v.note}`] : []), `Ordered ${clock()}, ${now().toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}`].join("\n");
}
/* One panel for every code. o.parts holds one or more {link, text}; long plans are split so each code stays easy to scan */
function qrPanel(o) {
  let p = 0; const n = o.parts.length;
  const l = open(() => { const c = o.parts[p]; return `<div class="panel qrp"><a class="qrbig" href="${esc(c.link)}" target="_blank" rel="noopener" tabindex="-1">${qrSvg(c.link)}</a><div><h2>${esc(o.title)}</h2><ol>${o.steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>${n > 1 ? `<p class="ptn">Code ${p + 1} of ${n}. Scan and send each one.</p>` : ""}<div class="ord">${esc(c.text).replace(/\*(.+?)\*/g, "<b>$1</b>").replace(/\n/g, "<br>")}</div><div class="acts">${n > 1 && p < n - 1 ? B("btn p", "qrnext", "Next code", "data-first") : o.acts}${n > 1 && p ? B("btn", "qrprev", "Previous code") : ""}</div><p class="sample" style="margin-top:2rem">${esc(o.foot)}</p></div></div>`; }, { step: d => { p += d; redraw(); } });
}
function showQr(id) {
  const r = S.reqs.find(x => x.id === id), q = r.kind === "quote", parts = [].concat(r.wa).map(text => ({ text, link: waLink(text) }));
  qrPanel({ parts, title: q ? "Scan to ask for your quote" : "Scan to send your order", steps: ["Point your phone camera at the code.", `WhatsApp opens with your ${q ? "itinerary" : "order"} written out.`, `Press send. It goes to ${DATA.whatsapp.display}.`],
    acts: r.sent ? B("btn p", "back", "Done", "data-first") : B("btn p", `wasent|${id}`, "I have sent it", "data-first") + B("btn", `waedit|${id}`, q ? "Change plan" : "Change order") + B("btn", "back", "Later"),
    foot: q ? "Nothing is booked yet. Reception will reply with availability and a quotation." : "The kitchen starts once your WhatsApp message arrives." });
}

/* ---------- requests ---------- */
function request(title, detail, msg, kind = "") { S.reqs.unshift({ id: Date.now() + "" + S.reqs.length, title, detail, at: Date.now(), kind }); S.reqs = S.reqs.slice(0, 40); save(); toast(msg); refreshNav(); }
function status(r) { if (r.off) return ["Cancelled", "no"]; if (r.wa) return r.sent ? ["Sent on WhatsApp", "ok"] : ["Scan to send", ""]; const s = (Date.now() - r.at) / 1000; return s < 20 ? ["Sent", ""] : ["Confirmed", "ok"]; }
function refreshNav() { paintMenu(); }
const ago = t => { const m = Math.floor((Date.now() - t) / 60000); return m < 1 ? "just now" : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.floor(m / 60)} h ago` : `${Math.floor(m / 1440)} d ago`; };

/* =====================================================================
   PLAYER: real video when a file is there, otherwise a timed preview
   ===================================================================== */
let pl = null, idle;
function wake() { if (!pl) return; pl.l.el.classList.remove("idle"); $("#hints").style.opacity = 1; clearTimeout(idle); idle = setTimeout(() => { if (pl && pl.on) { pl.l.el.classList.add("idle"); $("#hints").style.opacity = 0; } }, 4500); }
const hms = s => { s = Math.floor(s); const h = Math.floor(s / 3600); return (h ? h + ":" + pad(Math.floor(s / 60) % 60) : Math.floor(s / 60)) + ":" + pad(s % 60); };
/** @param o {title, sub, shots:[{image,title}], video, dur, key, accent, next} */
function play(o) {
  const L = open(() => `<div class="screen"></div><div class="scrim ui"></div><div class="ui"><div class="ptop"><div><h2>${esc(o.title)}</h2><p data-sub>${esc(o.sub)}</p></div>${B("round close", "back", ic("x"), 'aria-label="Back to browse"')}</div>
    <div class="pbot" style="--c:${o.accent || "#f0435f"}">${B("bar", "seekto", "<i><u></u></i><s></s>", 'aria-label="Progress. Left and right to seek"')}<div class="time"><span data-t></span><span data-d></span></div><div class="ctl">${B("round", "skip|start", ic("refresh"), 'aria-label="Start again"')}${B("round", "skip|-30", '<span class="lab">−30</span>', 'aria-label="Back 30 seconds"')}${B("round big", "toggle", ic("pause"), 'data-first aria-label="Play or pause"')}${B("round", "skip|30", '<span class="lab">+30</span>', 'aria-label="Forward 30 seconds"')}${o.next ? B("round", "pnext", ic("next"), 'aria-label="Next title"') : ""}</div></div></div>`,
    { cls: "player", hints: [["Enter", "Play or pause"], ["◀ ▶", "Move or seek"], ["Esc", "Back to browse"]],
      key: e => { const was = L.el.classList.contains("idle"); wake();
        if (e.key === " " || e.key === "MediaPlayPause") { acts.toggle(); return true; } if (e.key === "MediaFastForward") { acts.skip(30); return true; } if (e.key === "MediaRewind") { acts.skip(-30); return true; }
        if (was && (KEY[e.key] || e.key === "Enter")) return true;
        if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && document.activeElement?.matches(".bar")) { seek(pl.t + (e.key === "ArrowRight" ? 1 : -1) * Math.max(5, pl.dur * .02)); return true; } },
      end: () => { if (o.key) { if (pl.t < pl.dur - 5 && pl.t > 5) S.pos[o.key] = Math.floor(pl.t); else delete S.pos[o.key]; save(); } pl = null; clearTimeout(idle); $("#hints").style.opacity = 1; } });
  pl = { o, l: L, t: o.key && S.pos[o.key] || 0, dur: o.dur, on: true, shot: -1, at: performance.now() };
  const mine = pl;
  if (o.video) { const v = document.createElement("video"); v.src = url(o.video); v.playsInline = true; v.autoplay = true;
    v.onloadedmetadata = () => { if (pl !== mine) return; pl.v = v; pl.dur = v.duration; $(".screen", L.el).replaceChildren(v); $(".ptop h2", L.el).textContent = o.title; v.play().catch(() => { v.muted = true; v.play().catch(() => { }); }); };
    v.onerror = () => { pl === mine && note(); }; } else note();
  function note() { const p = $("[data-sub]", L.el); p.textContent = o.sub + (o.shots.length > 1 ? " (photo walkthrough, video file not added yet)" : " (preview, video file not added yet)"); }
  tickPlayer(); wake();
}
function seek(t) { if (!pl) return; t = Math.min(pl.dur, Math.max(0, t)); if (pl.v) pl.v.currentTime = t; pl.t = t; tickPlayer(); }
function tickPlayer() {
  if (!pl) return; const n = performance.now();
  if (pl.v) { pl.t = pl.v.currentTime; pl.on = !pl.v.paused && !pl.v.ended; } else if (pl.on) { pl.t += (n - pl.at) / 1000; if (pl.t >= pl.dur) { pl.t = pl.dur; pl.on = false; } }
  pl.at = n; const E = pl.l.el, s = pl.o.shots, i = Math.min(s.length - 1, Math.floor(pl.t / pl.dur * s.length));
  if (!pl.v && i !== pl.shot) { pl.shot = i; $(".screen", E).innerHTML = img(s[i].image, s[i].title, true); if (s.length > 1) $(".ptop h2", E).textContent = s[i].title; }
  const p = pl.t / pl.dur * 100 || 0; $(".bar u", E).style.width = p + "%"; $(".bar s", E).style.left = p + "%"; $("[data-t]", E).textContent = hms(pl.t); $("[data-d]", E).textContent = hms(pl.dur);
  if (pl.was !== pl.on) { pl.was = pl.on; $(".big", E).innerHTML = ic(pl.on ? "pause" : "play"); E.classList.toggle("paused", !pl.on); wake(); }
}
setInterval(tickPlayer, 250);

/* =====================================================================
   ACTIONS
   ===================================================================== */
const acts = {
  go: (...a) => { a = a.filter(x => typeof x === "string"); pinned = false; if (narrow() && inMenuNow()) setMenu("folded"); go(...a); menuOpen(); }, back: () => goBack(),
  hero(c, n) { const m = media(c, +n), w = $(".whero", app); if (!w || S.hero === m.key && w.innerHTML) return; S.hero = m.key;
    $(".bg", app).innerHTML = img(m.img, "", true) + (m.video ? `<video data-bg="1" src="${esc(url(m.video))}" autoplay muted loop playsinline></video>` : "");
    const saved = S.list.includes(m.key);
    w.innerHTML = `<p class="kind">${esc(m.c.kind)}</p><h1>${esc(m.title)}</h1><div class="meta">${stars(m.stars)}<b>${m.year}</b><b>${length(m)}</b><span>${esc(m.by)}</span></div><p class="syn">${esc(m.synopsis)}</p><div class="acts">${B("btn p", `watch|${c}|${n}`, ic("play") + (S.pos[m.key] ? "Resume" : "Play"))}${B("btn", `detail|${c}|${n}`, ic("info") + "Details")}${B("btn", `mine|${c}|${n}`, ic(saved ? "check" : "plus") + (saved ? "In My List" : "My List"))}</div>`; triN(); },
  tri(d) { const r = $(".tri", app); r.scrollBy({ left: +d * r.clientWidth, behavior: "smooth" }); },
  acc(el) { $$(".ac", el.parentNode).forEach(x => x.classList.toggle("on", x === el)); },
  spot(c, n, el) { const s = el.closest(".spot"); if (el.classList.contains("on")) return; $$(".sl", s).forEach(x => x.classList.toggle("on", x === el)); $(".sp-p", s).innerHTML = spotPanel(media(c, +n)); },
  lay(i) { const here = document.activeElement?.closest(".ws")?.dataset.cat; S.lay = +i; store.set("lay", S.lay); S.hero = null; render(); if (here) acts.jump(here); else focus($(".pk.on", app) || first(app)); toast(`Layout ${S.lay + 1}, ${DATA.watchLayouts[S.lay].name}`); },
  jump(id) { const s = $(`section[data-cat="${id}"]`, app); focus($("[data-f]", s)); },
  mine(c, n) { const k = c + "-" + n, i = S.list.indexOf(k); i < 0 ? S.list.push(k) : S.list.splice(i, 1); save(); toast(i < 0 ? "Added to My List" : "Removed from My List"); if (layers.length) redraw(); else { S.hero = null; acts.hero(c, n); focus($(`.whero [data-a="mine|${c}|${n}"]`, app)); } },
  detail(c, n) { const D = { c, n: +n };
    const html = () => { const m = media(D.c, D.n), N = m.c.items.length, k = i => (D.n - 1 + i + N) % N + 1, saved = S.list.includes(m.key);
      return `${B("round close", "back", ic("x"), 'aria-label="Close"')}<div class="detail">${B("round", "turn|-1", ic("left"), 'aria-label="Previous title"')}<div class="dcard" style="--c:${m.c.accent}"><div class="dtop">${img(m.img, m.title, true)}<div class="dtx"><h2>${esc(m.title)}</h2><p class="y">${m.year} • ${esc(m.by)}</p><p class="d">${length(m)}</p>${stars(m.stars)}<div class="tags">${m.tags.map(t => `<span class="tag">#${t.replace(/ /g, "")}</span>`).join("")}</div></div></div>${B("drawer", `watch|${D.c}|${D.n}`, `<span style="color:${["#F2C230", "#C9A26B", "#2FB7A3", "#FF7A2F"].includes(m.c.accent) ? "#1b1512" : ""}">${ic("play")}${S.pos[m.key] ? "Resume" : "Watch now"}</span>`, "data-first")}</div>
        <div class="dside"><p class="syn">${esc(m.synopsis)}</p><div class="facts"><div><small>Category</small><b>${m.c.name}</b></div><div><small>${m.eps ? "Each episode" : "Running time"}</small><b>${mins(m.mins)}</b></div><div><small>${m.eps ? "Episodes" : "Released"}</small><b>${m.eps || m.year}</b></div></div><div class="acts">${B("btn", `mine|${D.c}|${D.n}`, ic(saved ? "check" : "plus") + (saved ? "In My List" : "Add to My List"))}</div><h3>More in ${m.c.name}</h3><div class="more">${[1, 2, 3].map(i => { const x = media(D.c, k(i)); return B("card", `turn|${i}`, img(x.img, x.title, true) + `<b>${esc(x.title)}</b>`); }).join("")}</div></div>${B("round", "turn|1", ic("next"), 'aria-label="Next title"')}</div>`; };
    open(html, { D, turn: i => { const N = cat(D.c).items.length; D.n = (D.n - 1 + i + N) % N + 1; redraw(); } }); },
  turn(i) { layers.at(-1).turn(+i); },
  watch(c, n) { const m = media(c, n), N = m.c.items.length; play({ title: m.title, sub: m.eps ? "Episode 1" : m.by, shots: [{ image: m.img, title: m.title }], video: m.video, dur: m.mins * 60, key: m.key, accent: m.c.accent, next: () => { close(false); acts.watch(c, +n % N + 1); } }); },
  toggle() { if (!pl) return; if (pl.v) pl.v.paused ? pl.v.play() : pl.v.pause(); else { if (pl.t >= pl.dur) pl.t = 0; pl.on = !pl.on; pl.at = performance.now(); } setTimeout(tickPlayer, 30); },
  skip(d) { seek(d === "start" ? 0 : pl.t + +d); }, pnext() { pl.o.next(); },
  seekto(el, ev) { if (!ev?.clientX) return acts.toggle(); const r = el.getBoundingClientRect(); seek((ev.clientX - r.left) / r.width * pl.dur); },

  stop(kind, i) { const D = kind === "room" ? DATA.roomTour : DATA.conferencing, s = D[i], w = $(".gtx", app); if (!w || w.dataset.i === kind + i) return; w.dataset.i = kind + i;
    $$(".thumb", app).forEach(t => t.classList.toggle("on", t.dataset.n === String(i))); $(".bg", app).innerHTML = img(s.image, "", true);
    w.innerHTML = `<div><h1>${esc(s.title)}</h1><p>${esc(s.text)}</p><div class="tags">${s.specs.map(x => `<span class="tag">${esc(x)}</span>`).join("")}</div></div><div class="sp"></div><div class="acts">${B("btn" + (kind === "room" ? " p" : ""), `walk|${kind}`, ic("play") + "Walkthrough")}${kind === "conf" ? B("btn p", `conf|${i}`, "Request booking") : ""}</div>`; },
  walk(kind) { const X = { room: ["Room walkthrough", DATA.videos.room, DATA.roomTour], conf: ["Conferencing walkthrough", DATA.videos.conferencing, DATA.conferencing], rest: ["Restaurant walkthrough", DATA.videos.restaurant, [{ image: DATA.conferencing[9].image, title: "Dinner in the main hall" }, { image: DATA.concierge[0].image, title: "The acacia table" }, ...DATA.menu.map(d => ({ image: d.image, title: d.name }))]] }[kind];
    play({ title: X[0], sub: DATA.brand.property, video: X[1], shots: X[2], dur: X[2].length * 7 }); },
  conf(i) { const map = [5, 0, 1, 2, 0, 3, 5, 4, 5, 0]; form({ title: "Request a booking", text: "Our events team will reply with availability and a quote.", cta: "Send request", image: DATA.conferencing[i].image, fields: [{ k: "s", label: "Space", opts: DATA.conferenceSpaces, v: map[i] }, { k: "day", label: "Date", opts: days(1, 30) }, { k: "l", label: "Length", opts: ["Half day", "Full day", "Two days", "Three days"], v: 1 }, { k: "n", label: "Guests", type: "num", min: 6, max: 120, by: 2, v: 12 }, { k: "c", label: "Catering", opts: ["Tea and lunch", "Tea only", "Tea, lunch and dinner", "None"] }],
    send: v => { const cap = { "Baobab Hall": 120, "Msasa Boardroom": 12, "Mopane Room": 30, "Breakaway Lounge": 24, "Delegates' Deck": 40, "Whole centre": 120 }[v.s]; if (v.n > cap) return `${v.s} holds up to ${cap}. Choose fewer guests or a larger space.`; request("Conference booking", `${v.s}, ${v.day}, ${v.l.toLowerCase()}, ${v.n} guests, catering: ${v.c.toLowerCase()}`, "Booking request sent to our events team."); } }); },

  dish(id) { const d = DATA.menu.find(x => x.id === id); let n = 1;
    const l = open(() => `<div class="panel pic">${img(d.image, d.name, true)}<div><h2>${esc(d.name)}</h2><p>${esc(d.text)}</p><div class="tags">${d.diet.map(x => `<span class="tag">${x}</span>`).join("")}<span class="tag">About ${d.mins} min</span></div><p style="font-size:2.1rem">Contains: ${esc(d.contains)}</p><button class="step" data-f data-a="dq|1" data-first><span>How many</span><u data-d="-1">${ic("left")}</u><b>${n}</b><u data-d="1">${ic("next")}</u></button><div class="acts">${B("btn p", `addn|${id}`, `Add to order, ${money(d.price * n)}`)}${B("btn", "back", "Not now")}</div></div></div>`,
      { redraw: S.route[0] === "service", key: e => { if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && document.activeElement?.matches(".step")) { l.dq(e.key === "ArrowRight" ? 1 : -1); return true; } }, dq: x => { n = Math.min(12, Math.max(1, n + x)); redraw(); }, n: () => n }); },
  dq(_, el, ev) { layers.at(-1).dq(side(ev)); },
  addn(id) { const n = layers.at(-1).n(); S.cart[id] = Math.min(20, (S.cart[id] || 0) + n); save(); const onPage = S.route[0] === "service"; close(); toast(onPage ? "Added to your order" : "Added. Finish your order in Room Service."); },
  qty(id, x) { S.cart[id] = Math.max(0, (S.cart[id] || 0) + +x); if (!S.cart[id]) delete S.cart[id]; save(); redraw(); if (document.activeElement?.matches(".dish")) focus($(".cart [data-f]", app) || document.activeElement); },
  clear() { S.cart = {}; save(); redraw(); toast("Order cleared"); },
  checkout() { const L = DATA.menu.filter(d => S.cart[d.id]), wait = Math.max(...L.map(d => d.mins)); form({ title: "Send your order", text: L.map(d => `${S.cart[d.id]} × ${d.name}`).join(", "), cta: "Show QR code", total: () => cartSum() + DATA.trayCharge, totalLabel: "Charged to " + DATA.guest.room, fields: [{ k: "w", label: "Deliver", opts: [`As soon as ready, about ${wait} min`, "In one hour", "In two hours"] }, { k: "p", label: "Place", opts: ["Inside the suite", "On the veranda", "Leave at the door"] }, { k: "note", label: "Allergies, notes", type: "text", v: "", ph: "Press Enter to type" }],
    send: v => { const total = cartSum() + DATA.trayCharge, no = "365-" + String(Date.now()).slice(-5), id = "o" + Date.now();
      S.reqs.unshift({ id, title: `Room service ${no}`, detail: `${L.map(d => `${S.cart[d.id]} × ${d.name}`).join(", ")}. ${money(total)}`, at: Date.now(), kind: "order", cart: { ...S.cart }, wa: orderText(no, L, S.cart, v, total) }); S.reqs = S.reqs.slice(0, 40); S.cart = {}; save(); setTimeout(() => showQr(id)); } }); layers.at(-1).redraw = true; },
  qrnext() { layers.at(-1).step(1); }, qrprev() { layers.at(-1).step(-1); },
  psrc(s) { S.pv.src = s === "my" ? s : +s; S.pv.i = 0; redraw(); }, pday(d) { S.pv.day = d === "all" ? d : +d; S.pv.i = 0; redraw(); }, pslide(i) { slide(+i); }, pshow() { slideshow(); },
  planat(d, id) { S.pv = { src: 0, day: +d, i: 0 }; S.pv.i = Math.max(0, planItems().findIndex(x => x.id === id)); go("plan"); },
  plen(d) { const n = stayDays().length + +d; if (n < 1 || n > DATA.stay.maxDays) return toast(n < 1 ? "A stay is at least one day." : `Plans can be up to ${DATA.stay.maxDays} days. Reception can help with longer stays.`, true);
    const lost = S.plan.filter(x => x.d >= n).length; if (lost) return toast(`Remove the ${lost} activit${lost > 1 ? "ies" : "y"} on ${dayName(n)} from My plan first.`, true); S.stay = { start: S.stay.start, days: n }; if (S.pv.day !== "all" && S.pv.day >= n) S.pv.day = n - 1; save(); redraw(); },
  pick(d) { picker(typeof d === "string" ? (d === "all" ? undefined : +d) : S.pv.day === "all" ? undefined : S.pv.day); }, ptype(x) { layers.at(-1).set(x); }, pchoose(id) { actForm(id, null, layers.at(-1).d); },
  pitem(i) { const x = planItems()[+i]; if (!x) return; S.pv.src === "my" ? actForm(x.id, x) : actForm(x.id, null, x.d, x.t); },
  premove(i) { const x = planItems()[+i]; S.plan = S.plan.filter(y => y !== x); S.pv.i = 0; save(); redraw(); paintMenu(); toast(`${act(x.id).name} removed`); },
  pdel() { const w = F.was; S.plan = S.plan.filter(y => y !== w); S.pv.i = 0; save(); while (layers.length) close(false); render(); toast(`${act(w.id).name} removed`); },
  puse(what, ok) { const day = what === "day", src = suggested(S.pv.src).filter(x => !day || x.d === S.pv.day), L = src.filter(x => !isGone(x)), had = S.plan.filter(x => !day || x.d === S.pv.day); if (!L.length) return toast("Those times have passed today. Try tomorrow.", true);
    if (had.length && ok !== "yes") return open(() => `<div class="panel"><h2>Replace what you have?</h2><p>My plan already has ${had.length} activit${had.length > 1 ? "ies" : "y"} ${day ? "on this day" : "in it"}. Using this suggestion replaces ${had.length > 1 ? "them" : "it"}.</p><div class="acts">${B("btn", "back", "Keep mine", "data-first")}${B("btn p", `puse|${what}|yes`, "Replace")}</div></div>`);
    S.plan = [...S.plan.filter(x => !had.includes(x)), ...L].sort(byTime); save(); while (layers.length) close(false); S.pv = { src: "my", day: S.pv.day, i: 0 }; render(); toast(src.length > L.length ? "Added to My plan, without the times that have passed today" : "Added to My plan. Change anything you like."); },
  psend() { const P = planFull(), L = P.filter(x => !isGone(x)); if (!L.length) return toast("Add an activity first.", true); const text = planText(L, `*My stay at ${DATA.brand.property}*`, `\n\nGuide total ${money(guide(L))}`);
    const pg = DATA.phonePage; qrPanel({ title: "Take your plan with you", parts: pg ? [{ link: pg + "#" + planCode(L), text: text.join("\n") }] : text.map(x => ({ text: x, link: "https://wa.me/?text=" + encodeURIComponent(x) })),
      steps: pg ? ["Point your phone camera at the code.", "Tap the link that appears.", "Your plan opens with pictures and times."] : ["Point your phone camera at the code.", "WhatsApp opens. Choose your own name to keep it.", "Or choose a friend to share it."], acts: B("btn p", "back", "Done", "data-first"), foot: "This is your own copy. It does not go to reception." }); },
  pquote() { const L = planFull().filter(x => !isGone(x)); if (!L.length) return toast("Add an activity that is still to come first.", true);
    const old = S.reqs.find(q => q.kind === "quote" && !q.off); if (old && !old.sent && old.snap === snap()) return showQr(old.id);
    form({ title: "Publish for a quote", text: `${L.length} activit${L.length > 1 ? "ies" : "y"}. Reception will check availability and reply with a quotation. This does not book anything yet.`, cta: "Show QR code", total: () => guide(L), totalLabel: "Guide total", fields: [{ k: "r", label: "Reply by", opts: ["WhatsApp", "Call my room", "I will visit reception"] }, { k: "note", label: "Notes for reception", type: "text", v: "", ph: "Diet, ages, requests. Press Enter to type" }],
      send: v => { const no = "365-" + String(Date.now()).slice(-5), id = "q" + Date.now(); S.reqs = S.reqs.filter(q => q.kind !== "quote" || q.sent || q.off);
        S.reqs.unshift({ id, title: `Itinerary quote ${no}`, detail: `${L.length} activities from ${dayLong(L[0].d)} to ${dayLong(L.at(-1).d)}. Guide total ${money(guide(L))}`, at: Date.now(), kind: "quote", snap: snap(), wa: planText(L, `*365 TV itinerary ${no}, quotation please*`, `\n\n*Guide total ${money(guide(L))}*\nReply by: ${v.r}${v.note ? `\nNotes: ${v.note}` : ""}`) });
        S.reqs = S.reqs.slice(0, 40); save(); setTimeout(() => { render(); showQr(id); }); } }); },
  wasent(id) { S.reqs.find(x => x.id === id).sent = true; save(); close(); if (layers.length || S.route[0] === "plan") redraw(); paintMenu(); toast("Thank you. Look out for a reply on WhatsApp."); },
  waedit(id) { const r = S.reqs.find(x => x.id === id); if (r.kind === "quote") { S.reqs = S.reqs.filter(x => x !== r); save(); S.pv.src = "my"; return go("plan"); } for (const k in r.cart) S.cart[k] = (S.cart[k] || 0) + r.cart[k]; S.reqs = S.reqs.filter(x => x !== r); save(); go("service"); },
  showqr(id) { close(false); showQr(id); },
  menu(x) {
    if (x === "open") { setMenu("rail"); setTimeout(() => { if (narrow()) $(".on", menu)?.focus({ preventScroll: true }); else focus($(".on", menu)); }, 30); }
    else if (x === "fold") { pinned = false; setMenu("folded"); menuOpen(); setTimeout(() => focus(icon, false), 60); }
    else if (x === "drawer") { const o = root.classList.contains("mdrawer"); pinned = !o; auto = !o; menuOpen(); }
    else if (x === "light") { const l = root.classList.toggle("lightmenu"); try { localStorage.setItem("365tv-menulight", l ? "1" : ""); } catch { /* storage unavailable */ } paintMenu(); }
    else if (x === "end") open(() => `<div class="panel"><h2>End your stay on this TV?</h2><p>This clears your order, itinerary, My List, requests and viewing history, ready for the next guest. It does not check you out at reception.</p><div class="acts">${B("btn", "back", "Not yet", "data-first")}${B("btn p", "endstay", "Clear this TV")}</div></div>`);
  },
  endstay() { S.cart = {}; S.reqs = []; S.list = []; S.pos = {}; S.plan = []; S.stay = null; S.pv = { src: 0, day: 0, i: 0 }; save(); go("welcome"); S.back = []; hints(); },

  ask(id) { const r = DATA.reception.find(x => x.id === id); if (!r.form) { const dup = S.reqs.find(q => q.title === r.name && !q.off && Date.now() - q.at < 60000); if (dup) return toast(`${r.name} is already on its way to reception.`); return request(r.name, r.text, r.reply); }
    if (id === "wake") return form({ title: "Wake-up call", text: "We will ring the room phone, then knock if you would like.", cta: "Set wake-up call", fields: [{ k: "day", label: "Day", opts: days(0, 7), v: 1 }, { k: "t", label: "Time", type: "num", min: 0, max: 95, v: 24, fmt: n => `${pad(Math.floor(n / 4))}:${pad(n % 4 * 15)}` }, { k: "e", label: "Also", opts: ["Just the call", "Knock on the door", "Bring fresh coffee"] }], send: v => { const t = `${pad(Math.floor(v.t / 4))}:${pad(v.t % 4 * 15)}`; if (isPast(v.day, t)) return "That time has passed. Choose a later one."; request("Wake-up call", `${v.day} at ${t}. ${v.e}.`, `Wake-up call set for ${v.day.toLowerCase() === "tomorrow" ? "tomorrow" : v.day} at ${t}.`); } });
    form({ title: "Message or callback", text: "Pick a message or write your own.", cta: "Send to reception", fields: [{ k: "m", label: "Message", opts: DATA.quickMessages }, { k: "own", label: "Your own words", type: "text", v: "", ph: "Press Enter to type" }, { k: "c", label: "Reply by", opts: ["Call my room", "Message on this TV", "No reply needed"] }], send: v => request("Message to reception", `${v.own || v.m}. ${v.c}.`, "Message sent. Reception will be in touch.") }); },
  tour(i) { const t = DATA.tours[i]; form({ title: t.name, text: `${t.text} ${t.hours}, ${money(t.price)} per person.`, image: t.image, cta: "Request booking", total: v => v.n * t.price, fields: [{ k: "day", label: "Day", opts: days(1, 7) }, { k: "s", label: "Start", opts: t.slots }, { k: "n", label: "Guests", type: "num", min: 1, max: t.max, v: Math.min(2, t.max) }], send: v => request(t.name, `${v.day} at ${v.s}, ${v.n} guest${v.n > 1 ? "s" : ""}, ${money(v.n * t.price)}`, "Tour requested. Your guide will confirm.") }); },
  rec(i) { const c = DATA.concierge[i]; form({ title: c.name, text: `${c.text} ${c.when}.`, image: c.image, cta: "Ask the concierge", fields: [{ k: "day", label: "Day", opts: days(0, 7) }, { k: "n", label: "Guests", type: "num", min: 1, max: 6, v: 2 }], send: v => request(c.ask, `${v.day}, ${v.n} guest${v.n > 1 ? "s" : ""}`, "The concierge has your request.") }); },
  fair(k) { S.fl.ap = k; S.fl.p = 0; paintBoard(); }, fdir(k) { S.fl.dir = k; S.fl.p = 0; paintBoard(); },
  fpage(n) { S.fl.p = Math.min(fpages() - 1, Math.max(0, S.fl.p + +n)); paintBoard(); const a = document.activeElement; if (a.disabled || !a.matches("[data-f]")) focus($(".frows .fr:not(:disabled)", app)); },
  flt(i) { const f = board[S.fl.p * ROWS + +i]; if (!f) return; const X = DATA.flights, out = f.dir === "D", ap = X.airports[f.ap], by = f.at - (f.dom ? X.beforeDomestic : X.beforeInternational) * 6e4, gone = by < Date.now(), home = f.ap === X.home;
    const pick = out ? Math.floor((by - X.driveMinutes * 6e4) / 18e5) * 18e5 : Math.ceil(f.at / 18e5) * 18e5; S.tf = home && { flight: f.no, out, at: pick };
    open(() => `<div class="panel fpanel"><p class="fno">${esc(f.no)}, ${esc(f.airline)}</p><h2>${esc(out ? ap.short : f.city)} to ${esc(out ? f.city : ap.short)}</h2><div class="fbig">${flaps(f.time, 5)}<span>${out ? "Leaves" : "Lands"} ${f.day ? "tomorrow" : "today"}<b>${esc(f.live ? f.remark : "Scheduled time")}</b></span></div>
      ${out ? `<p>Be at ${esc(ap.name)} by <b>${zt(by)}</b>${gone ? ". That time has passed, so call reception or your airline now." : `. This is a guide for ${f.dom ? "domestic" : "international"} flights.`}</p>` : `<p>Lands at ${esc(ap.name)}.</p>`}<p>${f.live ? "" : "This is the timetable, not live information. "}Check with ${esc(f.airline)} before you travel.</p>
      <div class="acts">${home && !(out && pick < Date.now()) ? B("btn p", "ftransfer", ic("car") + "Book a transfer") : ""}${B("btn", "back", "Close")}</div></div>`); },
  ftransfer() { close(false); go("transfers"); },
  special() { form({ title: "Special request", text: "If it can be done, we will find a way.", cta: "Send to concierge", fields: [{ k: "r", label: "Request", opts: DATA.specialRequests }, { k: "d", label: "Details", type: "text", v: "", ph: "Press Enter to type" }, { k: "day", label: "Day", opts: days(0, 7) }], send: v => request("Special request", `${v.r}, ${v.day}${v.d ? `. ${v.d}` : ""}`, "The concierge has your request.") }); },
  car(i) { const c = DATA.cars[i]; form({ title: c.name, text: `${c.seats} seats, ${c.bags} bags, ${c.gear.toLowerCase()}, ${c.fuel.toLowerCase()}. ${money(c.price)} a day.`, cta: "Request reservation", total: v => v.n * c.price, fields: [{ k: "day", label: "From", opts: days(1, 14) }, { k: "n", label: "Days", type: "num", min: 1, max: 14, v: 2 }, { k: "e", label: "Extras", opts: ["None", "Child seat", "Cool box", "Child seat and cool box"] }], send: v => request("Car hire", `${c.name}, from ${v.day}, ${v.n} day${v.n > 1 ? "s" : ""}, extras: ${v.e.toLowerCase()}, ${money(v.n * c.price)}`, "Reservation requested. Please have your licence ready.") }); },
  fstep(i, el, ev) { const f = F.fields[i]; if (f.type === "text") return keyboard(f.label, f.v, x => { f.v = x; redrawForm(); }); bump(+i, side(ev)); },
  fsend() { const f = F, err = f.send(values(f)); if (typeof err === "string") return toast(err, true); if (!f.inline) close(); },
  osk(k) { layers.at(-1).put(k); },

  requests() { open(() => `<div class="dr">${B("round close", "back", ic("x"), 'aria-label="Close"')}<h2>My Requests</h2><p>${S.reqs.length ? "Select a request to open, send or cancel it." : "Nothing yet. Orders and bookings you send will appear here."}</p>${S.reqs.map((r, i) => { const s = status(r); return B("row", `req|${r.id}`, `<h3>${esc(r.title)}<span class="st ${s[1]}">${s[0]}</span></h3><p>${esc(r.detail)}</p><p style="color:var(--faint)">${ago(r.at)}</p>`, i ? "" : "data-first"); }).join("")}<p class="sample">Room service orders and itineraries go to the lodge by WhatsApp when you scan the code. Other requests are a demo and stay on this TV.</p></div>`, { end: refreshNav }); },
  req(id) { const r = S.reqs.find(x => x.id === id); open(() => `<div class="panel"><h2>${esc(r.title)}</h2><p>${esc(r.detail)}</p><div class="acts">${r.wa && !r.off ? B("btn p", `showqr|${id}`, "Show QR code") : ""}${r.off || r.sent ? "" : B("btn" + (r.wa ? "" : " p"), `cancel|${id}`, "Cancel this request")}${B("btn", "back", "Keep and go back", "data-first")}${B("btn", `forget|${id}`, "Remove from list")}</div></div>`); },
  cancel(id) { S.reqs.find(x => x.id === id).off = true; save(); close(false); redraw(); toast("Request cancelled"); }, forget(id) { const r = S.reqs.find(x => x.id === id); S.reqs = S.reqs.filter(x => x !== r); save(); close(false); redraw(); },

  unit() { S.f = !S.f; $("[data-u]").textContent = `Show ${S.f ? "°C" : "°F"}`; paint(); }, live() { S.live = !S.live; redraw(); paint(); }, refresh() { sim(); paint(); toast("Readings refreshed"); },
  kpi(k) { const K = kpis[k]; open(() => { const h = K.day(); return `<div class="panel glass" style="width:120rem">${water()}<h2>${K.name}</h2><p>${K.about}</p><div class="kpi" style="height:auto;padding:0;background:none"><div class="big">${K.big()}</div></div>${spark(h, K.c)}<div class="axis"><span>24 hours ago</span><span>Low ${K.unit(Math.min(...h))}, high ${K.unit(Math.max(...h))}</span><span>Now</span></div><div class="facts">${K.facts().map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join("")}</div><div class="acts">${B("btn", "back", "Close", "data-first")}</div></div>`; }); }
};
const side = ev => { const u = ev?.target?.closest?.("u"); return u ? +u.dataset.d : 1; };

/* =====================================================================
   HOTEL HEALTH: a small consistent model of the property
   ===================================================================== */
const Q = DATA.telemetry, rnd = (a, b) => a + Math.random() * (b - a), hr = () => now().getHours() + now().getMinutes() / 60;
const sunAt = h => Math.max(0, Math.sin((h - 5.5) / 13 * Math.PI)) * (h > 5.5 && h < 18.5 ? 1 : 0);
const loadAt = h => Q.power.load * (.78 + .22 * Math.exp(-((h - 7.5) ** 2) / 4) + .42 * Math.exp(-((h - 19.5) ** 2) / 8));
const tempAt = h => Q.weather.temp - 4.5 + 4.5 * Math.cos((h - 14) / 12 * Math.PI);
const tel = { down: Q.internet.down, up: Q.internet.up, ping: Q.internet.latency, load: loadAt(hr()), solar: 0, bat: 0, grid: 0, soc: Q.battery.soc, water: Q.water.level, used: Q.water.used, pool: Q.pool.temp, weather: Q.weather.temp, hum: Q.weather.humidity, wind: Q.weather.wind, hist: [], at: now() };
function sim() {
  const near = (v, to, j) => v + (to - v) * .25 + rnd(-j, j);
  tel.down = near(tel.down, Q.internet.down, 11); tel.up = near(tel.up, Q.internet.up, 5); tel.ping = Math.max(8, near(tel.ping, Q.internet.latency, 2));
  tel.load = near(tel.load, loadAt(hr()), 1.4); const sun = Q.power.solarPeak * sunAt(hr()) * rnd(.93, 1);
  tel.solar = Math.min(sun, tel.load); const rest = tel.load - tel.solar; tel.bat = tel.soc > 35 ? rest * .75 : 0; tel.grid = rest - tel.bat;
  tel.spare = Math.max(0, sun - tel.load); tel.soc = Math.min(98, Math.max(30, tel.soc + (tel.spare - tel.bat) * 3 / 3600 / Q.battery.capacity * 100));
  tel.used += rnd(0, 3); tel.water = Math.max(20, tel.water - rnd(0, .004)); tel.pool = near(tel.pool, Q.pool.temp, .05); tel.hum = near(tel.hum, Q.weather.humidity, .6); tel.wind = Math.max(0, near(tel.wind, Q.weather.wind, .8));
  tel.hist.push(tel.down); if (tel.hist.length > 40) tel.hist.shift(); tel.at = now();
}
for (let i = 0; i < 40; i++) sim();
const spark = (h, c) => { const lo = Math.min(...h), hi = Math.max(...h), y = v => 38 - (v - lo) / (hi - lo || 1) * 34, d = h.map((v, i) => `${i ? "L" : "M"}${(i / (h.length - 1) * 100).toFixed(2)} ${y(v).toFixed(2)}`).join(""); return `<svg class="spark" viewBox="0 0 100 40" preserveAspectRatio="none" style="--c:${c}" aria-hidden="true"><path class="a" d="${d}L100 40L0 40Z"/><path d="${d}"/></svg>`; };
const day = f => Array.from({ length: 49 }, (_, i) => f((hr() - 24 + i / 2 + 24) % 24, i));
const runtime = () => { const h = Q.battery.capacity * tel.soc / 100 / tel.load; return `${Math.floor(h)} h ${pad(Math.floor(h % 1 * 60))} min`; };
const lit = n => Math.round(n).toLocaleString("en") + " L";
const C = { sun: "#f2c230", bat: "#7fc58a", grid: "#9b8f86", net: "#6fb1e8", water: "#4fb3cf", pool: "#3fc4b0", warm: "#ff9d5c" };
const mt = (v, c) => `<div class="meter g" style="--c:${c}"><i style="width:${v}%"></i></div>`;
const kpis = {
  net: { name: "Internet", icon: "wifi", c: C.net, ok: () => tel.down > 60 ? "Wi-Fi good" : "Slow", about: "Fibre with satellite backup. Every room shares the same line fairly.", big: () => `${Math.round(tel.down)}<small>Mbps down</small>`, body: () => `<div class="g">${spark(tel.hist, C.net)}</div>`, foot: () => [["Upload", Math.round(tel.up) + " Mbps"], ["Latency", Math.round(tel.ping) + " ms"]], unit: v => Math.round(v) + " Mbps", day: () => day((h, i) => i === 48 ? tel.down : Q.internet.down - 45 * Math.exp(-((h - 20) ** 2) / 6) + 9 * Math.sin(i * 1.7)), facts: () => [["Upload", Math.round(tel.up) + " Mbps"], ["Devices online", Q.internet.devices], ["Uptime this month", Q.internet.uptime]] },
  power: { name: "Power use", icon: "bolt", c: C.sun, ok: () => tel.solar / tel.load > .5 ? "Mostly solar" : tel.grid / tel.load < .5 ? "Mostly clean" : "On grid", about: "What the whole lodge is drawing right now, and where it comes from.", big: () => `${tel.load.toFixed(1)}<small>kW load</small>`, body: () => { const p = [["Solar", tel.solar, C.sun], ["Battery", tel.bat, C.bat], ["Grid", tel.grid, C.grid]]; return `<div class="g"><div class="mix">${p.filter(x => x[1] > .05).map(x => `<i style="width:${x[1] / tel.load * 100}%;background:${x[2]}"></i>`).join("")}</div><div class="leg">${p.map(x => `<span><i style="background:${x[2]}"></i>${x[0]} ${Math.round(x[1] / tel.load * 100)}%</span>`).join("")}</div></div>`; }, foot: () => [["Solar now", (tel.solar + tel.spare).toFixed(1) + " kW"], ["From grid", tel.grid.toFixed(1) + " kW"]], unit: v => v.toFixed(0) + " kW", day: () => day((h, i) => i === 48 ? tel.load : loadAt(h) + Math.sin(i * 2.1)), facts: () => [["Solar generation", (tel.solar + tel.spare).toFixed(1) + " kW"], ["Charging batteries", tel.spare.toFixed(1) + " kW"], ["From the grid", tel.grid.toFixed(1) + " kW"]] },
  battery: { name: "Backup power", icon: "battery", c: C.bat, ok: () => tel.spare > .5 ? "Charging" : "Ready", about: "If the grid goes down, the batteries take over before the lights can flicker.", big: () => `${Math.round(tel.soc)}<small>% charged</small>`, body: () => mt(tel.soc, C.bat), foot: () => [["Would run", runtime()], ["Generator", Q.battery.generator]], unit: v => Math.round(v) + "%", day: () => day((h, i) => i === 48 ? tel.soc : Math.min(98, tel.soc - 8 + 14 * Math.sin((h - 11) / 12 * Math.PI))), facts: () => [["Runtime at this load", runtime()], ["Generator", `${Q.battery.generator}, fuel ${Q.battery.fuel}%`], ["Last check", Q.battery.tested]] },
  water: { name: "Water tanks", icon: "drop", c: C.water, ok: () => tel.water > 40 ? "Good reserve" : "Low", about: "Borehole and rainwater, collected and filtered on site.", big: () => `${Math.round(tel.water)}<small>% full</small>`, body: () => mt(tel.water, C.water), foot: () => [["Used today", lit(tel.used)], ["Filtration", Q.water.filtration]], unit: v => Math.round(v) + "%", day: () => day((h, i) => tel.water + 7 * (48 - i) / 48 - 3 * Math.exp(-((h - 7) ** 2) / 5)), facts: () => [["In reserve", lit(tel.water / 100 * Q.water.capacity)], ["Used today", lit(tel.used)], ["Source", Q.water.source]] },
  pool: { name: "Pool", icon: "pool", c: C.pool, ok: () => "Open", about: "Warmed by the sun and filtered day and night. Towels are at the pool bar.", big: () => `${S.f ? (tel.pool * 9 / 5 + 32).toFixed(1) : tel.pool.toFixed(1)}<small>${S.f ? "°F" : "°C"}</small>`, body: () => mt(Math.min(100, tel.pool / Q.pool.target * 100), C.pool), foot: () => [["Target", T(Q.pool.target)], ["Heating", "Solar"]], unit: T, day: () => day(h => tel.pool - 1 + 1.6 * Math.sin((h - 9) / 12 * Math.PI)), facts: () => [["Heating", Q.pool.heating], ["Filter", Q.pool.filter], ["pH", Q.pool.ph]] },
  sky: { name: "Weather", icon: "partly", c: C.warm, ok: () => Q.weather.condition, about: "From the weather station on the lodge roof.", big: () => `${T(tel.weather).slice(0, -2)}<small>${S.f ? "°F" : "°C"}, humidity ${Math.round(tel.hum)}%, wind ${Math.round(tel.wind)} km/h</small>`, body: () => `<div class="out g">${Q.weather.outlook.map(([i, a, b], n) => { const d = now(); d.setDate(d.getDate() + n + 1); return `<div><small>${d.toLocaleDateString("en-GB", { weekday: "long" })}</small>${ic(i)}${T(a).slice(0, -1)} <span style="color:var(--dim)">${T(b).slice(0, -1)}</span></div>`; }).join("")}</div>`, foot: () => [], unit: T, day: () => day((h, i) => i === 48 ? tel.weather : tempAt(h)), facts: () => Q.weather.outlook.map(([, a, b, t], n) => { const d = now(); d.setDate(d.getDate() + n + 1); return [d.toLocaleDateString("en-GB", { weekday: "long" }), `${t}, ${T(a)}`]; }) }
};
function paint() {
  $$("[data-temp]").forEach(e => e.textContent = T(tel.weather));
  if (S.route[0] !== "health") return;
  $$("[data-kpi]", app).forEach(e => { const K = kpis[e.dataset.kpi], f = K.foot(); $(".in", e).innerHTML = `<header>${ic(K.icon)}${K.name}<span class="ok">${K.ok()}</span></header><div class="big">${K.big()}</div>${K.body()}${f.length ? `<div class="n">${f.map(([a, b]) => `<span>${a} <b>${b}</b></span>`).join("")}</div>` : ""}`; });
  const clean = Math.round((tel.solar + tel.bat) / tel.load * 100);
  $("[data-sum]", app).textContent = `All systems are running normally. ${clean}% of our power is coming from the sun and batteries. Updated ${clock(tel.at)}:${pad(tel.at.getSeconds())}.`;
}
const r0 = render; render = function () { r0(); if (S.route[0] === "health") paint(); if (S.route[0] === "flights") paintBoard(); if (S.route[0] === "transfers") transferForm(); else if (F?.inline) F = null; };
setInterval(() => { if (S.live && !document.hidden) { sim(); paint(); } }, 3000);
setInterval(() => $$("[data-clock]").forEach(e => { const c = clock(); if (e.textContent !== c) e.textContent = c; }), 1000);

const fit = () => document.body.classList.toggle("narrow", innerWidth / innerHeight < 1.15);
addEventListener("resize", fit); fit(); render(); setInterval(() => { if (!inMenuNow() || root.classList.contains("mdrawer")) paintMenu(); }, 5000);
}
