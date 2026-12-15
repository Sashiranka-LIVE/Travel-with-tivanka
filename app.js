/* Travel With Tivanka — app. Data: data.js · Wording: i18n/*.js */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $("#main"), nav = $("#nav"), menuBtn = $(".menu");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const pad2 = n => String(n).padStart(2, "0");
const sleep = ms => new Promise(r => setTimeout(r, ms));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const strip = s => String(s).replace(/<[^>]+>/g, "");
let uid = 0;

/* ================= language ================= */
const ASSET_V = "20261215a"; /* bump when files change so phones load the new version */
const LANGS = {
  en: { label: "EN", name: "English", html: "en", dir: "ltr" },
  he: { label: "עב", name: "עברית", html: "he", dir: "rtl" },
  zh: { label: "中文", name: "简体中文", html: "zh-CN", dir: "ltr" },
  ja: { label: "日本語", name: "日本語", html: "ja", dir: "ltr" }
};
const FONT_CSS = {
  he: "https://fonts.googleapis.com/css2?family=Heebo:wght@400;500;700;800&display=swap",
  zh: "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700;900&display=swap",
  ja: "https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;900&display=swap"
};
let lang = "en";
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (_) { /* private mode */ } }
};
function detectLang() {
  const q = new URLSearchParams(location.search).get("lang");
  if (q && LANGS[q]) return q;
  const saved = store.get("twt-lang");
  if (saved && LANGS[saved]) return saved;
  for (const l of navigator.languages || [navigator.language || "en"]) {
    const c = String(l).toLowerCase();
    if (c.startsWith("he") || c.startsWith("iw")) return "he";
    if (c.startsWith("zh")) return "zh";
    if (c.startsWith("ja")) return "ja";
    if (c.startsWith("en")) return "en";
  }
  return "en";
}
function loadLang(l) {
  if (window.I18N && I18N[l]) return Promise.resolve();
  return new Promise((res, rej) => {
    const s = document.createElement("script");
    s.src = `i18n/${l}.js?v=${ASSET_V}`; s.onload = res; s.onerror = rej;
    document.head.append(s);
  });
}
function loadFont(l) {
  if (!FONT_CSS[l] || $(`link[data-font="${l}"]`)) return;
  const k = document.createElement("link");
  k.rel = "stylesheet"; k.href = FONT_CSS[l]; k.dataset.font = l;
  document.head.append(k);
}
const dig = (o, path) => path.split(".").reduce((v, k) => (v == null ? v : v[k]), o);
function t(key, vars) {
  let v = dig(I18N[lang], key);
  if (v == null) v = dig(I18N.en, key);
  if (v == null) return key;
  if (typeof v === "string" && vars) v = v.replace(/\{(\w+)\}/g, (m, k) => (vars[k] ?? m));
  return v;
}
const isRTL = () => LANGS[lang].dir === "rtl";
const locale = () => LANGS[lang].html;
async function setLang(l, chosen) {
  try { await loadLang(l); } catch (_) { l = "en"; }
  lang = l;
  loadFont(l);
  document.documentElement.lang = LANGS[l].html;
  document.documentElement.dir = LANGS[l].dir;
  if (chosen) store.set("twt-lang", l);
  shellText();
  render();
}
function shellText() {
  $$("[data-i18n]").forEach(e => (e.textContent = t(e.dataset.i18n)));
  $$("[data-i18n-aria]").forEach(e => e.setAttribute("aria-label", t(e.dataset.i18nAria)));
  $('meta[name="description"]').content = t("meta.description");
  $$(".lang").forEach(g => {
    $(".lang-btn b", g).textContent = LANGS[lang].label;
    $$(".lang-menu button", g).forEach(b => b.setAttribute("aria-current", b.dataset.lang === lang ? "true" : "false"));
  });
  menuBtn.setAttribute("aria-label", nav.classList.contains("open") ? t("nav.menuClose") : t("nav.menuOpen"));
}
$$(".lang").forEach(group => {
  group.innerHTML = `<button type="button" class="lang-btn" aria-expanded="false" aria-haspopup="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z"/></svg><b>EN</b><svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
    <div class="lang-menu" hidden>${Object.entries(LANGS).map(([k, L]) =>
      `<button type="button" data-lang="${k}" lang="${L.html}"><span>${L.label}</span>${L.name}</button>`).join("")}</div>`;
  const btn = $(".lang-btn", group), menu = $(".lang-menu", group);
  const open = v => { menu.hidden = !v; btn.setAttribute("aria-expanded", v); };
  btn.onclick = e => { e.stopPropagation(); open(menu.hidden); };
  menu.onclick = e => {
    const b = e.target.closest("button[data-lang]");
    open(false);
    if (b && b.dataset.lang !== lang) setLang(b.dataset.lang, true);
  };
  document.addEventListener("click", e => { if (!group.contains(e.target)) open(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) { open(false); btn.focus(); } });
});

/* ================= helpers ================= */
$("#year").textContent = new Date().getFullYear();
document.addEventListener("error", e => {
  const img = e.target;
  if (img.tagName !== "IMG" && img.tagName !== "image") return;
  const fb = img.dataset && img.dataset.fb;
  if (fb && !(img.getAttribute("src") || "").endsWith(fb)) img.setAttribute("src", fb);
  else img.classList.add("broken");
}, true);
function img(file, { w = 960, fb = "", alt = "", cls = "", eager = false } = {}) {
  return `<img src="${commons(file, w)}"${fb ? ` data-fb="${fb}"` : ""} alt="${esc(alt)}"${eager ? "" : ' loading="lazy"'} decoding="async"${cls ? ` class="${cls}"` : ""}>`;
}
const waLink = text => `https://wa.me/${agencyWhatsApp}?text=${encodeURIComponent(text)}`;
const catName = id => t(`cats.${id}.name`);
const itemName = (cid, iid) => t(`cats.${cid}.items.${iid}.name`);
const dateFmt = d => new Intl.DateTimeFormat(locale(), { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Colombo" }).format(d);
const numFmt = n => new Intl.NumberFormat(locale()).format(n);

const ico = {
  chevL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>',
  chevR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.9l10.5-6.5a1 1 0 0 0 0-1.8L9.5 4.6A1 1 0 0 0 8 5.5Z"/></svg>',
  mark: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17.2a.6.6 0 0 1-1 .45L12 17.4l-6 4.25a.6.6 0 0 1-1-.45V4a1 1 0 0 1 1-1Z"/></svg>',
  arrow: '<svg class="flip-rtl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.7a9 9 0 0 1-13.1 8.1L3 21l1.3-4.6A9 9 0 1 1 21 11.7Z"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  cake: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21h16M5 21v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7M5 16c2 1.5 4 1.5 7 0s5-1.5 7 0M12 12V8M12 5.5c.8-.8.8-1.7 0-2.5-.8.8-.8 1.7 0 2.5Z"/></svg>',
  rings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="9" cy="14" r="5.5"/><circle cx="15" cy="14" r="5.5"/><path d="M7.5 5.5 9 3h6l1.5 2.5L12 8Z" stroke-linejoin="round"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z"/></svg>',
  plane: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 15.5 21 8.5l-2.2-1.6L12 9.3 6.8 5.2 5 6l3.4 4.6-3.6 1.4-1.9-1.3L1.8 11.5Z"/><path d="M3 20h18"/></svg>'
};

const catIcons = {
  history: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M24 4v4M20 12a4 4 0 0 1 8 0v4h-8z"/><path d="M8 20h32M10 20v-3h28v3M6 44h36M8 44V24h32v20"/><path d="M14 44V32a3 3 0 0 1 6 0v12M28 44V32a3 3 0 0 1 6 0v12M8 24h32M22 30h4"/><path d="M12 20l2-4M36 20l-2-4"/></svg>',
  culture: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M24 3v7M21 10h6l1 5h-8zM12 30c0-8.5 5.4-14 12-14s12 5.5 12 14z"/><path d="M8 30h32v4H8zM5 38h38v6H5zM10 34v4M38 34v4"/></svg>',
  nature: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3 40 18 16l8 12 5-7 14 19z"/><path d="m14 22 4 3 3-3M30 25l2 2 2-2"/><circle cx="36" cy="10" r="3"/></svg>',
  adventure: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 18c4 0 4-3 8-3s4 3 8 3 4-3 8-3 4 3 8 3 4-3 8-3M4 28c4 0 4-3 8-3s4 3 8 3 4-3 8-3 4 3 8 3 4-3 8-3M4 38c4 0 4-3 8-3s4 3 8 3 4-3 8-3 4 3 8 3 4-3 8-3"/></svg>',
  wildlife: '<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden="true"><ellipse cx="13" cy="20" rx="4.2" ry="5.4"/><ellipse cx="21" cy="12" rx="4.2" ry="5.6"/><ellipse cx="31" cy="12" rx="4.2" ry="5.6"/><ellipse cx="38" cy="21" rx="4.2" ry="5.4"/><path d="M25 22c5 0 13 9 13 15 0 4-3 6-6 6-3 0-4.5-2-7-2s-4 2-7 2c-3 0-6-2-6-6 0-6 8-15 13-15Z"/></svg>',
  beach: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M23 18c-1 9-1 17 1 26M23 18c-4-6-11-7-17-4 6 0 10 2 12 6M23 18c3-6 10-8 17-6-6 1-10 3-12 7M23 18c-6-2-12 1-14 7 4-3 8-4 11-3M23 18c6-1 11 3 12 9-3-3-7-5-10-5"/><path d="M4 44c6-3 12-3 20 0s14 3 20 0"/></svg>'
};

/* ================= menu ================= */
function menuState(open) {
  nav.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? t("nav.menuClose") : t("nav.menuOpen"));
}
menuBtn.onclick = () => menuState(!nav.classList.contains("open"));
nav.onclick = e => { if (e.target.closest("a")) menuState(false); };

/* timers/listeners that belong to the current page */
let cleanups = [];
const onCleanup = fn => cleanups.push(fn);
function runCleanups() { cleanups.forEach(fn => { try { fn(); } catch (_) { /* ignore */ } }); cleanups = []; }

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    if ($(".lightbox.open")) closeLightbox();
    else if (nav.classList.contains("open")) { menuState(false); menuBtn.focus(); }
  }
});

/* ================= "Memorable days" arch frame (front-most layer of the hero) ================= */
function memoHTML(variant) {
  const id = `mb${++uid}`;
  const slides = memorableSlides.map(s => gallery.find(g => g.id === s)).filter(Boolean);
  const badge = `${strip(t("nav.memorable"))} ✦ ${strip(t("nav.memorable"))} ✦ `;
  const text = variant === "hero"
    ? `<span class="memo-text"><strong>${t("island.title")}</strong><small>${t("island.sub")}</small><em>${t("island.cta")} ${ico.arrow}</em></span>` : "";
  return `
  <a class="memo memo-${variant}" href="#memorable" aria-label="${esc(t("island.label"))}">
    <span class="memo-art">
      <span class="memo-ring" aria-hidden="true"></span>
      <span class="memo-frame">
        ${slides.map((s, i) => `<img class="mslide${i === 0 ? " on" : ""}" src="${variant === "hero" ? (s.thumb || s.src) : s.src}" alt="" style="object-position:${s.pos || "50% 50%"}" ${i ? 'loading="lazy"' : ""} decoding="async">`).join("")}
        <span class="memo-glare" aria-hidden="true"></span>
        <span class="memo-bars" aria-hidden="true">${slides.map((_, i) => `<i${i === 0 ? ' class="on"' : ""}></i>`).join("")}</span>
      </span>
      <span class="memo-badge" aria-hidden="true">
        <svg viewBox="0 0 100 100"><defs><path id="${id}" d="M50 50m-37 0a37 37 0 1 1 74 0a37 37 0 1 1-74 0"/></defs>
          <text direction="ltr"><textPath href="#${id}" startOffset="0" textLength="230" lengthAdjust="spacing">${esc(badge)}</textPath></text></svg>
        <span class="memo-heart">${ico.heart}</span>
      </span>
    </span>${text}
  </a>`;
}
function initMemos() {
  $$("[data-slides]").forEach(m => {
    const slides = $$(".ms-slide", m), bars = $$(".ms-bars i", m);
    if (slides.length < 2 || reduced.matches) return;
    let i = 0;
    const timer = setInterval(() => {
      if (document.hidden) return;
      slides[i].classList.remove("on"); bars[i].classList.remove("on"); bars[i].classList.add("done");
      i = (i + 1) % slides.length;
      if (i === 0) bars.forEach(b => b.classList.remove("done"));
      slides[i].classList.add("on"); bars[i].classList.add("on");
    }, 4200);
    onCleanup(() => clearInterval(timer));
  });
}

/* scroll-in reveal + header glass + floating WhatsApp */
let revealObs = null;
function initReveal() {
  revealObs?.disconnect();
  if (reduced.matches || !("IntersectionObserver" in window)) return;
  const els = $$(".section .heading, .section .kicker, .card, .item, .occ, .steps li, .tile, .countdown, .spot, .mem-teaser > *, .thumb, .cta > *, .cta-band, .lead.big, .contact-card, .brand-story > *", main)
    .filter(el => !el.closest(".hero"));
  revealObs = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("in"); revealObs.unobserve(en.target); }
  }), { rootMargin: "0px 0px -8% 0px", threshold: .08 });
  els.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.setProperty("--d", `${(i % 4) * 70}ms`);
    revealObs.observe(el);
  });
}
function onScroll() {
  const y = window.scrollY;
  document.body.classList.toggle("scrolled", y > 40);
  document.body.classList.toggle("show-fab", !document.body.classList.contains("home") || y > window.innerHeight * .6);
}
window.addEventListener("scroll", onScroll, { passive: true });

/* ================= HOME ================= */
function catCards(list = categories) {
  return `<div class="grid cat-grid">${list.map(c => `
    <a class="card" href="#explore/${c.id}">
      ${img(c.file, { fb: c.fb, alt: "" })}
      <div><small>${t(`cats.${c.id}.eyebrow`)}</small><h3>${catName(c.id)}</h3>
      <span class="card-count">${t("common.items", { n: numFmt(c.items.length + (c.spot ? 2 : 0)) })}</span></div>
    </a>`).join("")}</div>`;
}

function home() {
  const c = categories[0];
  const memPics = ["proposal-beach", "anniversary-smile", "birthday-van"].map(id => gallery.find(g => g.id === id));
  return `
  <section class="hero" aria-label="${esc(t("hero.label"))}">
    <div class="hero-bg"><img class="bg" src="${commons(c.file, 1280)}" data-fb="${c.fb || ""}" alt="" fetchpriority="high" style="object-position:${c.pos || "50% 50%"}"></div>
    <div class="grow-layer" aria-hidden="true"></div>
    <div class="shade"></div>
    <div class="timer" aria-hidden="true"><i></i></div>

    <div class="hero-head">
      <h1 class="hero-brand"><span class="sr-only">Travel With Tivanka — ${t("island.l1")} ${t("island.l2")}</span><span class="hero-logo" aria-hidden="true"></span></h1>
      <a class="btn-pill" href="#explore">${t("island.cta")}<svg class="flip-rtl" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg></a>
      <p class="head-sub">${t("island.sub")}</p>
      <a class="btn-pop" href="#memorable"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z"/></svg>${t("memorable.cta")}</a>
    </div>

    <div class="hero-info">
      <a class="info-explore" data-discover href="#explore/${c.id}"><span data-discover-text>${t("hero.discover", { name: catName(c.id) })}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></a>
    </div>

    <div class="hero-arrows">
      <button type="button" class="arrow" data-prev aria-label="${esc(t("hero.prev"))}">${ico.chevL}</button>
      <button type="button" class="arrow" data-next aria-label="${esc(t("hero.next"))}">${ico.chevR}</button>
    </div>

    <div class="rail" aria-label="${esc(t("hero.rail"))}">
      ${categories.map((x, i) => `
        <button type="button" class="rcard" data-i="${i}" aria-label="${esc(t("hero.discover", { name: catName(x.id) }))}">
          <span class="rc-in">
            <span class="rc-photo"><img src="${commons(x.file, 960)}" data-fb="${x.fb || ""}" alt="" decoding="async" style="object-position:${x.pos || "50% 50%"}"></span>
            <span class="rc-body"><span class="rc-top"><span class="rc-ico">${catIcons[x.id]}</span><small>${t(`cats.${x.id}.eyebrow`)}</small></span><strong>${catName(x.id)}</strong></span>
          </span>
        </button>`).join("")}
    </div>

    <div class="hero-foot">
      <span class="line" aria-hidden="true"><i></i></span>
      <div class="count-pill">
        <button type="button" class="play-btn" data-playback aria-label="${esc(t("hero.pause"))}">${ico.pause}</button>
        <span class="count" aria-label="${esc(t("hero.counter"))}"><span>01</span></span><span class="count-total">/ ${pad2(categories.length)}</span>
      </div>
    </div>
    <p class="sr-only" aria-live="polite" data-live></p>
  </section>

  <section class="section">
    <div class="heading"><h2 class="title">${t("home.catTitle")}</h2><a class="textlink" href="#explore">${t("common.allCategories")}</a></div>
    ${catCards()}
  </section>

  <section class="strip"><div class="section mem-teaser">
    <div>
      <h2 class="title">${t("home.memTitle")}</h2>
      <p class="lead">${t("home.memText")}</p>
      <a class="btn" href="#memorable">${t("home.memCta")}</a>
    </div>
    <a class="collage" href="#memorable" aria-label="${esc(t("nav.memorable"))}">
      ${memPics.map((g, i) => `<img class="c${i}" src="${g.thumb}" alt="${esc(t("gallery.captions." + g.id))}" loading="lazy" style="object-position:${g.pos}">`).join("")}
    </a>
  </div></section>

  <section class="section">
    <div class="heading"><h2 class="title">${t("home.galTitle")}</h2><a class="textlink" href="#gallery">${t("home.galCta")}</a></div>
    <div class="thumb-row">${gallery.slice(0, 6).map(g => `<a href="#gallery" class="thumb"><img src="${g.thumb || g.src}" alt="${esc(caption(g))}" loading="lazy" style="object-position:${g.pos || "50% 50%"}"></a>`).join("")}</div>
  </section>

  <section class="section cta">
    <h2>${t("home.ctaTitle")}</h2>
    <p>${t("home.ctaText")}</p>
    <div class="row">
      <a class="btn" href="${waLink(t("wa.general"))}" target="_blank" rel="noopener">${ico.wa}${t("common.chatWhatsapp")}</a>
      <a class="btn ghost" href="#plan">${t("home.ctaBrief")}</a>
    </div>
  </section>`;
}

function initHero() {
  const hero = $(".hero"), bg = $(".bg", hero), growLayer = $(".grow-layer", hero);
  const copy = $(".hero-info", hero), actions = $(".info-explore", hero);
  const rail = $(".rail", hero), cardEls = $$(".rcard", hero);
  const timerBar = $(".timer i", hero), lineFill = $(".line i", hero), count = $(".count span", hero);
  const playBtn = $("[data-playback]", hero), live = $("[data-live]", hero);
  const n = categories.length, DURATION = 3000, EASE = "cubic-bezier(.65,0,.25,1)";
  let cur = 0, busy = false, playing = !reduced.matches, hovering = false, clock = null, dead = false;

  categories.forEach(c => { const i = new Image(); i.src = commons(c.file, 1280); });

  const layout = idx => cardEls.forEach((c, i) => { const o = (i - idx + n) % n; c.hidden = o === 0; c.style.order = o; c.classList.remove("lead"); });
  layout(0);
  lineFill.style.width = `${100 / n}%`;

  function startClock() {
    clock?.cancel();
    timerBar.style.transform = "scaleX(0)";
    if (!playing || reduced.matches || dead) return;
    clock = timerBar.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: DURATION, easing: "linear", fill: "forwards" });
    clock.onfinish = () => go((cur + 1) % n, 1);
    if (hovering || document.hidden) clock.pause();
  }

  async function go(target, dir = 1) {
    if (busy || dead || target === cur) return;
    busy = true;
    const c = categories[target];
    clock?.cancel();
    timerBar.style.transform = "scaleX(0)";
    const animate = !reduced.matches;
    const flipX = isRTL() ? -1 : 1;

    const heroR = hero.getBoundingClientRect();
    const tCard = cardEls[target];
    const firstSlot = cardEls.find(el => !el.hidden && el.style.order === "1");
    const shown = r => r && r.width > 0 && r.right > heroR.left + 20 && r.left < heroR.right - 20;
    let originEl = $(".rc-photo", tCard), origin = tCard.hidden ? null : originEl.getBoundingClientRect();
    if (!shown(origin)) origin = firstSlot ? $(".rc-photo", firstSlot).getBoundingClientRect() : null;
    const before = new Map(cardEls.map(el => [el, el.hidden ? null : el.getBoundingClientRect()]));
    const EASE_GROW = "cubic-bezier(.7,0,.3,1)";
    if (animate && origin) {
      /* 1. the card's text fades as its photo starts to grow */
      $(".rc-body", tCard).animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: "forwards" });
    }
    cardEls.forEach(el => { el.style.transform = ""; el.style.transition = ""; });
    layout(target);
    if (animate) {
      /* 2. the rest of the rail slides along one place */
      const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
      cardEls.forEach(el => {
        if (el.hidden) return;
        $(".rc-body", el).getAnimations().forEach(x => x.cancel());
        const from = before.get(el), to = el.getBoundingClientRect(), step = to.width + gap;
        if (!from || Math.abs(from.left - to.left) > step * 1.6) {
          el.animate([{ transform: `translateX(${dir * flipX * step}px)`, opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 800, delay: 150, easing: EASE_GROW, fill: "backwards" });
          return;
        }
        const dx = from.left - to.left;
        if (Math.abs(dx) > 1) el.animate([{ transform: `translateX(${dx}px)` }, { transform: "none" }], { duration: 850, easing: EASE_GROW });
      });
    }

    if (animate && origin) {
      /* 3. the card photo zooms out of its card and fills the screen. On the way it
         takes on the background's blur, grade and zoom, so the hand-over is seamless. */
      const nextSrc = commons(c.file, 1280);
      const pre = new Image(); pre.src = nextSrc;
      const ready = pre.decode().catch(() => {});
      const radius = getComputedStyle(originEl).borderTopLeftRadius || "20px";
      const cs = getComputedStyle(bg);
      const endFilter = cs.filter && cs.filter !== "none" ? cs.filter : "blur(0px)";
      const li = endFilter.lastIndexOf("brightness(");
      let startFilter = endFilter.replace(/blur\([^)]*\)/g, "blur(0px)");
      if (li > -1) { const j = startFilter.lastIndexOf("brightness("), k = startFilter.indexOf(")", j); startFilter = startFilter.slice(0, j) + "brightness(1)" + startFilter.slice(k + 1); }
      const mm = cs.transform.match(/matrix\(([^,]+)/), zoom = mm ? parseFloat(mm[1]) || 1 : 1;
      const g = document.createElement("div");
      g.className = "grow";
      g.innerHTML = `<img alt="" src="${nextSrc}" style="object-position:${c.pos || "50% 50%"}">`;
      growLayer.append(g);
      const gi = g.firstElementChild;
      const D = 950;
      g.animate([
        { left: `${origin.left - heroR.left}px`, top: `${origin.top - heroR.top}px`, width: `${origin.width}px`, height: `${origin.height}px`, borderRadius: radius, filter: startFilter, boxShadow: "0 24px 60px rgba(0,0,0,.5)" },
        { left: "0px", top: "0px", width: `${heroR.width}px`, height: `${heroR.height}px`, borderRadius: "0px", filter: endFilter, boxShadow: "0 0 0 rgba(0,0,0,0)" }], { duration: D, easing: EASE_GROW, fill: "forwards" });
      gi.animate([{ transform: "scale(1)" }, { transform: `scale(${(zoom * 1.07).toFixed(3)})`, offset: .72 }, { transform: `scale(${zoom})` }], { duration: D + 350, easing: "cubic-bezier(.33,0,.2,1)", fill: "forwards" });
      bg.animate([{ filter: endFilter }, { filter: endFilter.replace(/brightness\(([^)]*)\)(?!.*brightness)/, "brightness(.2)") }], { duration: 700, easing: "ease-in", fill: "forwards" });
      const out = copy.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: "ease-in", fill: "forwards" });
      await out.finished;
      setText(c);
      out.cancel();
      actions.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 500, delay: 450, easing: "cubic-bezier(.22,.61,.36,1)", fill: "backwards" });
      await sleep(D + 350 - 300);
      await ready;
      bg.src = nextSrc;
      bg.style.objectPosition = c.pos || "50% 50%";
      try { await bg.decode(); } catch (_) { /* fallback handles it */ }
      bg.getAnimations().forEach(x => x.cancel());
      await g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: "ease-out", fill: "forwards" }).finished.catch(() => {});
      g.remove();
    } else {
      setText(c);
      bg.src = commons(c.file, 1280);
    }
    cur = target;
    count.textContent = pad2(cur + 1);
    lineFill.style.width = `${(cur + 1) / n * 100}%`;
    live.textContent = `${catName(c.id)} — ${strip(t(`cats.${c.id}.eyebrow`))}`;
    busy = false;
    startClock();
  }

  function setText(c) {
    const disc = $("[data-discover]", hero);
    disc.href = `#explore/${c.id}`;
    $("[data-discover-text]", disc).textContent = t("hero.discover", { name: catName(c.id) });
    bg.dataset.fb = c.fb || "";
    bg.style.objectPosition = c.pos || "50% 50%";
  }

  let dragMoved = false;
  cardEls.forEach(el => (el.onclick = async () => {
    if (dragMoved) return;
    const i = Number(el.dataset.i);
    go(i, 1);
  }));

  /* touch: drag the cards with a finger, release to slide */
  let sx = 0, sy = 0, axis = null, pid = null;
  const visible = () => cardEls.filter(el => !el.hidden);
  hero.addEventListener("pointerdown", e => {
    if (e.pointerType === "mouse" || busy || e.target.closest(".hero-head,.hero-info,.hero-foot,.hero-arrows")) return;
    pid = e.pointerId; sx = e.clientX; sy = e.clientY; axis = null; dragMoved = false;
  });
  hero.addEventListener("pointermove", e => {
    if (e.pointerId !== pid) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!axis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (axis === "x") clock?.pause();
    }
    if (axis !== "x") return;
    dragMoved = true;
    visible().forEach((el, k) => {
      el.style.transition = "none";
      el.style.transform = `translateX(${dx * (k === 0 ? 1 : .92)}px) scale(${k === 0 ? 1 - Math.min(Math.abs(dx), 160) / 1600 : 1})`;
    });
  });
  const endDrag = e => {
    if (e.pointerId !== pid) return;
    pid = null;
    if (axis !== "x") return;
    const dx = e.clientX - sx, fwd = isRTL() ? dx > 0 : dx < 0;
    if (Math.abs(dx) > 50 && e.type === "pointerup") go(fwd ? (cur + 1) % n : (cur - 1 + n) % n, fwd ? 1 : -1);
    else {
      visible().forEach(el => { el.style.transition = "transform .45s cubic-bezier(.34,1.4,.5,1)"; el.style.transform = ""; });
      if (!hovering) clock?.play();
    }
    setTimeout(() => (dragMoved = false), 60);
  };
  hero.addEventListener("pointerup", endDrag);
  hero.addEventListener("pointercancel", endDrag);
  $("[data-next]", hero).onclick = () => go((cur + 1) % n, 1);
  $("[data-prev]", hero).onclick = () => go((cur - 1 + n) % n, -1);
  playBtn.onclick = () => {
    playing = !playing;
    playBtn.innerHTML = playing ? ico.pause : ico.play;
    playBtn.setAttribute("aria-label", playing ? t("hero.pause") : t("hero.play"));
    startClock();
  };
  for (const zone of [rail, $(".hero-foot", hero), $(".hero-arrows", hero)]) {
    zone.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") { hovering = true; clock?.pause(); } });
    zone.addEventListener("pointerleave", () => { hovering = false; if (!busy) clock?.play(); });
  }
  const onVis = () => { if (document.hidden) clock?.pause(); else if (!hovering) clock?.play(); };
  const onKey = e => {
    if (e.target.closest("input,select,textarea") || nav.classList.contains("open")) return;
    const fwd = isRTL() ? "ArrowLeft" : "ArrowRight", back = isRTL() ? "ArrowRight" : "ArrowLeft";
    if (e.key === fwd) go((cur + 1) % n, 1);
    if (e.key === back) go((cur - 1 + n) % n, -1);
  };
  document.addEventListener("visibilitychange", onVis);
  document.addEventListener("keydown", onKey);
  startClock();
  onCleanup(() => {
    dead = true; clock?.cancel();
    document.removeEventListener("visibilitychange", onVis);
    document.removeEventListener("keydown", onKey);
  });
}

/* ================= EXPLORE + CATEGORY PAGES ================= */
const page = (kicker, title, body, cls = "") => `<section class="page ${cls}"><h1>${title}</h1>${body}</section>`;

function explore() {
  return page(t("explore.kicker"), t("explore.title"), `<p class="intro">${t("explore.intro")}</p>${catCards()}`);
}

function catNav(active) {
  return `<nav class="chips" aria-label="${esc(t("common.allCategories"))}">${categories.map(c =>
    `<a class="filter" href="#explore/${c.id}"${c.id === active ? ' aria-current="page"' : ""}>${catName(c.id)}</a>`).join("")}</nav>`;
}

function actions(name, cid, pick) {
  return `<div class="item-actions">
    <a class="btn" href="${waLink(t("wa.item", { item: strip(name), cat: catName(cid) }))}" target="_blank" rel="noopener">${ico.wa}${t("common.enquire")}</a>
    <a class="btn ghost" href="#plan/${pick}">${t("common.addTrip")}</a>
  </div>`;
}

/* festival dates */
function nextDate(it) {
  const now = Date.now();
  const list = (it.dates || []).map(d => new Date(`${d}T00:00:00+05:30`));
  if (it.yearly) {
    const y = new Date().getFullYear();
    [y, y + 1].forEach(yy => list.push(new Date(`${yy}-${it.yearly}T00:00:00+05:30`)));
  }
  return list.filter(d => d.getTime() + 864e5 > now).sort((a, b) => a - b)[0] || null;
}
function relDays(d) {
  const days = Math.ceil((d - Date.now()) / 864e5);
  if (days <= 0) return t("countdown.today");
  if (days === 1) return t("countdown.tomorrow");
  return t("countdown.inDays", { n: numFmt(days) });
}
function festDate(it) {
  const d = nextDate(it);
  return `<p class="fest-date">${ico.cal}<span>${d ? `${dateFmt(d)} · <b>${relDays(d)}</b>` : t("countdown.tba")}</span></p>`;
}

function itemRow(c, it, i, kind = "row") {
  const k = `cats.${c.id}.items.${it.id}`, name = t(`${k}.name`);
  const note = dig(I18N[lang], `${k}.note`) || dig(I18N.en, `${k}.note`);
  const facts = dig(I18N[lang], `${k}.facts`) || dig(I18N.en, `${k}.facts`);
  const badge = dig(I18N[lang], `${k}.badge`) || dig(I18N.en, `${k}.badge`);
  return `
  <article class="item item-${kind}" id="${it.id}">
    <div class="item-media">${img(it.file, { fb: it.fb, alt: strip(name) })}</div>
    <div class="item-body">
      <span class="meta">${t(`${k}.region`)}${badge ? `<b class="badge-special">${badge}</b>` : ""}</span>
      <h2>${name}</h2>
      ${c.id === "culture" ? festDate(it) : ""}
      <p>${t(`${k}.desc`)}</p>
      ${facts ? `<dl class="facts">${facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>` : ""}
      <h3 class="mini">${c.id === "history" ? t("common.dontMiss") : t("common.highlights")}</h3>
      <ul class="ticks">${t(`${k}.highlights`).map(h => `<li>${h}</li>`).join("")}</ul>
      ${note ? `<p class="note">${note}</p>` : ""}
      ${actions(name, c.id, it.id)}
    </div>
  </article>`;
}

/* Poya calendar: the next twelve full moons, festivals marked, live countdown */
function upcomingPoyas() {
  const now = Date.now();
  return poyas.map(([d, name]) => ({ date: new Date(`${d}T00:00:00+05:30`), name }))
    .filter(p => p.date.getTime() + 864e5 > now).slice(0, 12);
}
const MOON_TEX = "Solarsystemscope_texture_2k_moon.jpg"; /* real lunar surface map, CC BY 4.0 */
const monthKey = d => new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", timeZone: "Asia/Colombo" }).format(d);
const moonSVG = '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17"/><circle class="crater" cx="14" cy="15" r="3.4"/><circle class="crater" cx="25" cy="24" r="4.4"/><circle class="crater" cx="23" cy="12" r="2"/><circle class="crater" cx="13" cy="26" r="1.7"/></svg>';
function countdownHTML(c) {
  const moons = upcomingPoyas();
  const fests = c.items.map(it => ({ it, d: nextDate(it) }));
  const first = fests.filter(f => f.d).sort((a, b) => a.d - b.d)[0];
  const n = Math.max(moons.length - 1, 1);
  const short = d => new Intl.DateTimeFormat(locale(), { day: "numeric", timeZone: "Asia/Colombo" }).format(d);
  const mon = d => new Intl.DateTimeFormat(locale(), { month: "short", timeZone: "Asia/Colombo" }).format(d);
  const cols = moons.map((p, i) => {
    const tags = fests.filter(f => (f.d && monthKey(f.d) === monthKey(p.date)) || (!f.d && f.it.id === "esala-perahera" && p.name === "Esala"));
    return `<li class="poya" style="--lift:${(Math.sin(Math.PI * i / n) * 100).toFixed(1)}">
      <button type="button" class="moon-btn" data-sel="poya:${i}" aria-pressed="false">
        <span class="moon"><span class="moon3d" style="animation-delay:-${(i * 2.3).toFixed(1)}s"></span></span>
        <span class="poya-mon">${mon(p.date)}</span>
        <span class="poya-name">${t("countdown.poyaName", { name: p.name })}</span>
        <span class="poya-day">${short(p.date)}</span>
      </button>
      ${tags.map(f => `<button type="button" class="fest-tag" data-sel="fest:${f.it.id}" aria-pressed="false">${itemName(c.id, f.it.id)}</button>`).join("")}
    </li>`;
  }).join("");
  const unit = (u, key) => `<div class="cd-unit"><b data-cd="${u}">00</b><span>${t("countdown." + key)}</span></div>`;
  return `
  <section class="poya-cal" style="--tex:url('${commons(MOON_TEX, 1024)}')" data-countdown data-first="${first ? "fest:" + first.it.id : "poya:0"}" aria-labelledby="poya-title">
    <h2 id="poya-title" class="title">${t("countdown.poyaTitle")}</h2>
    <p class="lead">${t("countdown.poyaIntro")}</p>
    <div class="poya-scroll"><ol class="poya-row">${cols}</ol></div>
    <div class="cd-bar">
      <h3 data-cd-title></h3>
      <div class="cd-clock" role="timer" aria-live="off">${unit("d", "days")}${unit("h", "hours")}${unit("m", "minutes")}${unit("s", "seconds")}</div>
      <p class="cd-date" data-cd-date></p>
    </div>
  </section>`;
}
function initCountdown() {
  const box = $("[data-countdown]");
  if (!box) return;
  const c = categories.find(x => x.id === "culture"), moons = upcomingPoyas();
  let sel = box.dataset.first;
  const units = { d: $('[data-cd="d"]', box), h: $('[data-cd="h"]', box), m: $('[data-cd="m"]', box), s: $('[data-cd="s"]', box) };
  const target = () => {
    const [kind, v] = sel.split(":");
    if (kind === "poya") { const p = moons[+v]; return { d: p.date, name: t("countdown.poyaName", { name: p.name }) }; }
    const it = c.items.find(x => x.id === v); return { d: nextDate(it), name: itemName("culture", v) };
  };
  function tick() {
    const { d } = target();
    const ms = d ? Math.max(0, d - Date.now()) : 0;
    const v = { d: Math.floor(ms / 864e5), h: Math.floor(ms / 36e5) % 24, m: Math.floor(ms / 6e4) % 60, s: Math.floor(ms / 1e3) % 60 };
    for (const k in units) units[k].textContent = k === "d" ? numFmt(v.d) : pad2(v[k]);
    $("[data-cd-date]", box).innerHTML = d ? `${dateFmt(d)}${ms === 0 ? ` · <b>${t("countdown.today")}</b>` : ""}` : t("countdown.tba");
  }
  function select(key, scroll) {
    sel = key;
    $$("[data-sel]", box).forEach(b => b.setAttribute("aria-pressed", b.dataset.sel === key));
    $("[data-cd-title]", box).textContent = t("countdown.to", { name: target().name });
    const btn = $(`[data-sel="${key}"]`, box), sc = $(".poya-scroll", box);
    if (scroll && btn && sc.scrollWidth > sc.clientWidth) {
      const li = btn.closest(".poya");
      sc.scrollLeft = li.offsetLeft - sc.clientWidth / 2 + li.offsetWidth / 2;
    }
    tick();
  }
  box.addEventListener("click", e => { const b = e.target.closest("[data-sel]"); if (b) select(b.dataset.sel, false); });
  select(sel, true);
  const timer = setInterval(tick, 1000);
  onCleanup(() => clearInterval(timer));
}

function spotHTML(c) {
  const card = key => {
    const k = `cats.adventure.spot.${key}`, name = t(`${k}.name`);
    return `
    <article class="spot-card" id="${key}">
      <div class="spot-media">${img(c.spot[key], { alt: strip(name) })}</div>
      <div class="spot-body">
        <h3>${name}</h3>
        <p>${t(`${k}.what`)}</p>
        <dl><dt>${t("common.where")}</dt><dd>${t(`${k}.where`)}</dd><dt>${t("common.season")}</dt><dd>${t(`${k}.season`)}</dd></dl>
        <ul class="ticks">${t(`${k}.highlights`).map(h => `<li>${h}</li>`).join("")}</ul>
        ${actions(name, "adventure", key)}
      </div>
    </article>`;
  };
  return `
  <section class="spot">
    <div class="spot-bg">${img(c.spot.file, { w: 1280, alt: "" })}</div>
    <div class="spot-inner">
      <h2 class="title">${t("cats.adventure.spot.title")}</h2>
      <p class="lead">${t("cats.adventure.spot.intro")}</p>
      <div class="spot-grid">${card("surfing")}${card("windsurfing")}</div>
    </div>
  </section>`;
}

function catPage(c) {
  const k = `cats.${c.id}`;
  let body = "";
  if (c.id === "culture") body += countdownHTML(c);
  if (c.moments) {
    const list = c.moments.map(id => gallery.find(g => g.id === id)).filter(Boolean);
    body += `<section class="moments"><h2 class="title">${t("home.galTitle")}</h2>
      <div class="masonry" data-gallery-list="ids:${c.moments.join(",")}">${list.map((g, i) => tile(g, i)).join("")}</div>
      <a class="textlink" href="#gallery">${t("home.galCta")}</a></section>`;
  }
  if (c.id === "adventure") body += spotHTML(c);
  if (c.id === "wildlife") {
    const land = c.items.filter(i => !i.sea), sea = c.items.filter(i => i.sea);
    body += land.map((it, i) => itemRow(c, it, i, i ? "row" : "feature")).join("");
    body += `<h2 class="subhead"><span>${t("cats.wildlife.sea")}</span></h2>`;
    body += sea.map((it, i) => itemRow(c, it, i + land.length)).join("");
  } else {
    body += c.items.map((it, i) => itemRow(c, it, i, it.special || !(i || c.spot) ? "feature" : "row")).join("");
  }
  const others = categories.filter(x => x.id !== c.id);
  return `
  <section class="cat-hero">
    ${img(c.file, { w: 1280, fb: c.fb, alt: "", cls: "cat-hero-img", eager: true })}
    <div class="cat-hero-copy">
      <a class="crumb" href="#explore">${ico.arrow}${t("common.allCategories")}</a>
      <h1>${catName(c.id)}</h1>
      <p class="cat-eyebrow">${t(`${k}.eyebrow`)}</p>
      <p>${t(`${k}.summary`)}</p>
    </div>
  </section>
  <div class="page-body">
    ${catNav(c.id)}
    <p class="lead big">${t(`${k}.intro`)}</p>
    ${body}
    <section class="more">
      <h2 class="sub-h">${t("common.allCategories")}</h2>
      ${catCards(others)}
    </section>
  </div>`;
}

/* ================= MEMORABLE DAYS ================= */
function memorable() {
  const occ = { birthday: ico.cake, anniversary: ico.heart, proposal: ico.rings, welcome: ico.plane };
  const pics = gallery.filter(g => g.cat === "celebrations");
  const slides = memorableSlides.map(s => gallery.find(g => g.id === s)).filter(Boolean);
  return `
  <section class="mem-stage" data-slides>
    ${slides.map((s, i) => `<img class="ms-slide${i === 0 ? " on" : ""}" src="${s.src}" alt="" style="object-position:${s.pos || "50% 50%"}"${i ? ' loading="lazy"' : ""} decoding="async">`).join("")}
    <div class="ms-shade"></div>
    <div class="ms-copy">
      <h1>${t("memorable.title")}</h1>
      <p class="intro">${t("memorable.intro")}</p>
      <div class="row">
        <a class="btn" href="${waLink(t("memorable.wa"))}" target="_blank" rel="noopener">${ico.wa}${t("memorable.cta")}</a>
        <a class="btn ghost" href="#plan/celebration">${t("nav.plan")}</a>
      </div>
    </div>
    <div class="ms-bars" aria-hidden="true">${slides.map((_, i) => `<i${i === 0 ? ' class="on"' : ""}></i>`).join("")}</div>
  </section>
  <section class="page mem mem-body">
    <h2 class="sub-h">${t("memorable.occKicker")}</h2>
    <div class="occ-grid">${Object.keys(occ).map(k => `
      <article class="occ"><span class="occ-ico">${occ[k]}</span><h2>${t(`memorable.occasions.${k}.name`)}</h2><p>${t(`memorable.occasions.${k}.text`)}</p></article>`).join("")}
    </div>

    <h2 class="sub-h">${t("memorable.stepsKicker")}</h2>
    <ol class="steps">${["1", "2", "3"].map(s => `
      <li><b>${numFmt(Number(s))}</b><div><h3>${t(`memorable.steps.${s}.name`)}</h3><p>${t(`memorable.steps.${s}.text`)}</p></div></li>`).join("")}
    </ol>

    <h2 class="sub-h">${t("memorable.photosKicker")}</h2>
    <div class="masonry" data-gallery-list="celebrations">${pics.map((g, i) => tile(g, i)).join("")}</div>

    <div class="cta-band">
      <h2>${t("home.memTitle")}</h2>
      <a class="btn" href="${waLink(t("memorable.wa"))}" target="_blank" rel="noopener">${ico.wa}${t("memorable.cta")}</a>
    </div>
  </section>`;
}

/* ================= GALLERY ================= */
const caption = g => (g.id ? dig(I18N[lang], `gallery.captions.${g.id}`) || dig(I18N.en, `gallery.captions.${g.id}`) : "") || g.caption || "";
const galleryCats = ["celebrations", "welcomes", "tours", "feedback", "videos"];
function tile(g, i) {
  const isVideo = g.type === "video";
  const thumb = isVideo ? (g.poster || "") : (g.thumb || g.src);
  return `<button type="button" class="tile${isVideo ? " is-video" : ""}" data-index="${i}" aria-label="${esc(caption(g) || t("gallery.open"))}">
    ${thumb ? `<img src="${thumb}" alt="" loading="lazy" style="object-position:${g.pos || "50% 50%"}">` : `<video src="${g.src}" muted preload="metadata" playsinline></video>`}
    ${isVideo ? `<span class="play" aria-hidden="true">${ico.play}</span>` : ""}
    ${caption(g) ? `<span class="tile-cap">${esc(caption(g))}</span>` : ""}
  </button>`;
}
function galleryPage(filter) {
  const present = galleryCats.filter(c => gallery.some(g => g.cat === c || (c === "videos" && g.type === "video")));
  const f = present.includes(filter) ? filter : "all";
  const list = galleryList(f);
  const chips = ["all", ...present].map(c =>
    `<a class="filter" href="#gallery${c === "all" ? "" : "/" + c}"${c === f ? ' aria-current="page"' : ""}>${t("gallery.filters." + c)}</a>`).join("");
  return page(t("gallery.kicker"), t("gallery.title"), `
    <p class="intro">${t("gallery.intro")}</p>
    <nav class="chips" aria-label="${esc(t("gallery.kicker"))}">${chips}</nav>
    ${list.length ? `<div class="masonry" data-gallery-list="${f}">${list.map((g, i) => tile(g, i)).join("")}</div>` : `<p class="empty">${t("gallery.empty")}</p>`}`, "gallery-page");
}
function galleryList(f) {
  if (f.startsWith("ids:")) return f.slice(4).split(",").map(id => gallery.find(g => g.id === id)).filter(Boolean);
  if (f === "all") return gallery;
  if (f === "videos") return gallery.filter(g => g.type === "video" || g.cat === "videos");
  return gallery.filter(g => g.cat === f);
}
function initGalleryTiles() {
  $$("[data-gallery-list]").forEach(box => {
    const list = galleryList(box.dataset.galleryList);
    box.onclick = e => {
      const b = e.target.closest(".tile");
      if (b) openLightbox(list, Number(b.dataset.index), b);
    };
  });
}

/* lightbox */
let lb = null, lbList = [], lbIndex = 0, lbOpener = null;
function ensureLightbox() {
  if (lb) return lb;
  lb = document.createElement("div");
  lb.className = "lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.innerHTML = `
    <button type="button" class="lb-close" data-lb="close"></button>
    <button type="button" class="lb-nav lb-prev" data-lb="prev"></button>
    <figure class="lb-figure"><div class="lb-media"></div><figcaption><span class="lb-cap"></span><span class="lb-count"></span></figcaption></figure>
    <button type="button" class="lb-nav lb-next" data-lb="next"></button>`;
  document.body.append(lb);
  lb.addEventListener("click", e => {
    const a = e.target.closest("[data-lb]");
    if (a) { const k = a.dataset.lb; if (k === "close") closeLightbox(); else showLb(lbIndex + (k === "next" ? 1 : -1)); }
    else if (e.target === lb) closeLightbox();
  });
  lb.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") showLb(lbIndex + (isRTL() ? -1 : 1));
    if (e.key === "ArrowLeft") showLb(lbIndex + (isRTL() ? 1 : -1));
    if (e.key === "Tab") { /* keep focus inside */
      const f = $$("button", lb); const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  let x0 = null;
  lb.addEventListener("pointerdown", e => (x0 = e.clientX));
  lb.addEventListener("pointerup", e => {
    if (x0 == null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) showLb(lbIndex + ((dx < 0) !== isRTL() ? 1 : -1));
  });
  return lb;
}
function openLightbox(list, i, opener) {
  ensureLightbox();
  lbList = list; lbOpener = opener;
  $("[data-lb=close]", lb).innerHTML = ico.close; $("[data-lb=close]", lb).setAttribute("aria-label", t("gallery.close"));
  $("[data-lb=prev]", lb).innerHTML = ico.chevL; $("[data-lb=prev]", lb).setAttribute("aria-label", t("gallery.prev"));
  $("[data-lb=next]", lb).innerHTML = ico.chevR; $("[data-lb=next]", lb).setAttribute("aria-label", t("gallery.next"));
  lb.hidden = false;
  requestAnimationFrame(() => lb.classList.add("open"));
  document.body.classList.add("menu-open");
  showLb(i);
  $("[data-lb=close]", lb).focus();
}
function showLb(i) {
  const n = lbList.length;
  lbIndex = (i + n) % n;
  const g = lbList[lbIndex], box = $(".lb-media", lb);
  box.innerHTML = g.type === "video"
    ? `<video src="${g.src}"${g.poster ? ` poster="${g.poster}"` : ""} controls playsinline autoplay></video>`
    : `<img src="${g.src}" alt="${esc(caption(g))}">`;
  $(".lb-cap", lb).textContent = caption(g);
  $(".lb-count", lb).textContent = t("gallery.of", { i: numFmt(lbIndex + 1), n: numFmt(n) });
  lb.setAttribute("aria-label", caption(g) || t("gallery.kicker"));
  $$(".lb-nav", lb).forEach(b => (b.hidden = n < 2));
}
function closeLightbox() {
  if (!lb) return;
  lb.classList.remove("open");
  $(".lb-media", lb).innerHTML = "";
  document.body.classList.remove("menu-open");
  setTimeout(() => (lb.hidden = true), 250);
  lbOpener?.focus();
}

/* ================= OTHER PAGES ================= */
function journeysPage() {
  return page(t("journeys.kicker"), t("journeys.title"), `<p class="intro">${t("journeys.intro")}</p>` +
    journeys.map((j, i) => {
      const k = `journeys.trips.${j.id}`;
      return `<article class="item${i % 2 ? " flip" : ""}">
        <div class="item-media">${img(j.file, { fb: j.fb, alt: strip(t(k + ".title")) })}</div>
        <div class="item-body"><span class="meta">${t(k + ".days")} · ${t("journeys.route")}</span><h2>${t(k + ".title")}</h2>
        <p><strong>${t(k + ".stops")}</strong></p><p>${t(k + ".text")}</p>
        <div class="item-actions"><a class="btn" href="#plan/${j.id}">${t("journeys.cta")}</a></div></div>
      </article>`;
    }).join(""));
}

function about() {
  return page(t("about.kicker"), t("about.title"), `
    <div class="brand-story">
      <figure class="brand-card"><img src="images/business-card.jpg?v=bw1" alt="Travel With Tivanka — travel agent and tour operator, Sri Lanka. Phone +94 77 447 0090" width="1844" height="853" loading="lazy"></figure>
      <div><p>${t("about.p1")}</p><p>${t("about.p2")}</p><a class="btn" href="#contact">${t("about.cta")}</a></div>
    </div>`);
}

function contact() {
  return page(t("contact.kicker"), t("contact.title"), `
    <p class="intro">${t("contact.intro")}</p>
    <div class="contact-grid">
      <article class="contact-card"><h2>${t("contact.whatsapp")}</h2><p dir="ltr">+94 77 447 0090</p><a class="btn" href="${waLink(t("wa.general"))}" target="_blank" rel="noopener">${ico.wa}${t("common.chatWhatsapp")}</a></article>
      <article class="contact-card"><h2>${t("contact.email")}</h2><p dir="ltr">tivankat@gmail.com</p><a class="btn" href="mailto:tivankat@gmail.com?subject=${encodeURIComponent(t("contact.emailSubject"))}">${t("contact.emailBtn")}</a></article>
      <article class="contact-card"><h2>${t("contact.facebook")}</h2><p>Travel With Tivanka</p><a class="btn" href="${facebookPage}" target="_blank" rel="noopener">${t("common.viewFacebook")}</a></article>
    </div>
    <a class="textlink" href="#plan">${t("contact.brief")}</a>`);
}

function planOptions() {
  const opt = (v, label) => ({ v, label: strip(label) });
  const groups = [
    { label: t("nav.journeys"), opts: journeys.map(j => opt(j.id, t(`journeys.trips.${j.id}.title`))) },
    ...categories.map(c => ({
      label: catName(c.id),
      opts: [opt(c.id, catName(c.id)),
        ...(c.spot ? ["surfing", "windsurfing"].map(s => opt(s, t(`cats.adventure.spot.${s}.name`))) : []),
        ...c.items.map(it => opt(it.id, itemName(c.id, it.id)))]
    }))
  ];
  return groups;
}
function plan(pick) {
  const groups = planOptions();
  const all = groups.flatMap(g => g.opts);
  const selected = all.find(o => o.v === pick) ? pick : pick === "celebration" ? "celebration" : "help";
  const o = (v, label) => `<option value="${esc(label)}"${v === selected ? " selected" : ""}>${esc(label)}</option>`;
  return page(t("plan.kicker"), t("plan.title"), `<div class="plan"><p class="intro">${t("plan.intro")}</p>
    <form><div class="fields">
      <label>${t("plan.name")}<input name="guest" required maxlength="80" autocomplete="given-name"></label>
      <label>${t("plan.month")}<input type="month" name="month"></label>
      <label>${t("plan.guests")}<input type="number" name="guests" value="2" min="1" max="100" required></label>
      <label>${t("plan.interest")}<select name="route">
        ${o("help", t("plan.help"))}${o("celebration", t("plan.celebration"))}
        ${groups.map(g => `<optgroup label="${esc(g.label)}">${g.opts.map(x => o(x.v, x.label)).join("")}</optgroup>`).join("")}
      </select></label>
    </div><button class="btn">${t("plan.submit")}</button></form>
    <div id="result" hidden aria-live="polite"><h2>${t("plan.result")}</h2><pre></pre>
      <div class="row"><a class="btn" download="Sri-Lanka-trip-brief.txt">${t("plan.save")}</a><a class="btn ghost" target="_blank" rel="noopener" id="share">${ico.wa}${t("plan.send")}</a></div></div></div>`);
}
function setupPlan() {
  const form = $("form", main), result = $("#result", main);
  if (!form) return;
  form.oninput = () => (result.hidden = true);
  form.onsubmit = e => {
    e.preventDefault();
    const f = new FormData(form);
    const brief = t("plan.brief", { name: f.get("guest").trim(), interest: f.get("route"), guests: f.get("guests"), month: f.get("month") || t("plan.flexible") });
    $("pre", result).textContent = brief;
    $("[download]", result).href = "data:text/plain;charset=utf-8," + encodeURIComponent(brief);
    $("#share", result).href = waLink(brief);
    result.hidden = false;
    result.scrollIntoView({ block: "nearest" });
  };
}

function creditFiles() {
  const files = new Map();
  const add = f => f && !/^images\//.test(f) && files.set(f, true);
  categories.forEach(c => { add(c.file); c.items.forEach(it => add(it.file)); if (c.spot) { add(c.spot.file); add(c.spot.surfing); add(c.spot.windsurfing); } });
  journeys.forEach(j => add(j.file));
  add(MOON_TEX);
  return [...files.keys()];
}
function credits() {
  const files = creditFiles();
  return page(t("credits.kicker"), t("credits.title"), `<p class="intro">${t("credits.intro")}</p>
    <ul class="photo-credits">${files.map(f => `
      <li data-file="${esc(f)}"><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f)}" target="_blank" rel="noopener">${esc(f.replace(/_/g, " ").replace(/\.\w+$/, ""))}</a>
      <span class="credit-meta">${t("credits.loading")}</span></li>`).join("")}</ul>`);
}
async function loadCredits() {
  const files = creditFiles();
  for (let i = 0; i < files.length; i += 45) {
    const chunk = files.slice(i, i + 45);
    const url = "https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=extmetadata&iiextmetadatafilter=Artist|LicenseShortName|LicenseUrl&titles=" +
      encodeURIComponent(chunk.map(f => "File:" + f.replace(/_/g, " ")).join("|"));
    try {
      const res = await fetch(url);
      const data = await res.json();
      for (const p of Object.values(data.query.pages)) {
        const m = p.imageinfo && p.imageinfo[0].extmetadata;
        const li = $$(".photo-credits li").find(l => l.dataset.file.replace(/_/g, " ") === p.title.replace(/^File:/, ""));
        if (!li) continue;
        const meta = $(".credit-meta", li);
        if (!m) { meta.textContent = ""; continue; }
        const author = strip(m.Artist ? m.Artist.value : "").trim();
        const lic = m.LicenseShortName ? m.LicenseShortName.value : "";
        meta.innerHTML = `${author ? esc(author) + " · " : ""}${m.LicenseUrl ? `<a href="${esc(m.LicenseUrl.value)}" target="_blank" rel="noopener">${esc(lic)}</a>` : esc(lic)}`;
      }
    } catch (_) {
      $$(".photo-credits .credit-meta").forEach(m => { if (m.textContent === t("credits.loading")) m.innerHTML = `<a href="${$("a", m.parentNode).href}" target="_blank" rel="noopener">${t("credits.view")}</a>`; });
    }
  }
}

/* ================= router ================= */
function render() {
  runCleanups();
  if (!window.I18N || !I18N[lang]) return;
  const [pg, arg] = location.hash.slice(1).split("/");
  const cat = pg === "explore" && categories.find(c => c.id === arg);
  const legacy = { destinations: "explore", place: "explore", experiences: "explore" };
  const view = legacy[pg] || pg || "home";
  let html, title, seoTitle = "", key = view;
  switch (view) {
    case "explore": html = cat ? catPage(cat) : explore(); title = cat ? catName(cat.id) : t("nav.explore"); seoTitle = cat && lang === "en" ? cat.seoTitle : ""; break;
    case "memorable": html = memorable(); title = t("nav.memorable"); break;
    case "gallery": html = galleryPage(arg); title = t("nav.gallery"); break;
    case "journeys": html = journeysPage(); title = t("nav.journeys"); break;
    case "about": html = about(); title = t("nav.about"); break;
    case "contact": html = contact(); title = t("nav.contact"); break;
    case "plan": html = plan(arg); title = t("nav.plan"); break;
    case "credits": html = credits(); title = t("footer.credits"); break;
    default: key = "home"; html = home(); title = t("common.srilanka");
  }
  menuState(false);
  document.body.classList.toggle("home", key === "home");
  document.body.classList.toggle("has-banner", key === "explore" && !!cat);
  main.innerHTML = html;
  document.title = seoTitle ? `${seoTitle} | Travel With Tivanka`
    : key === "home" ? t("meta.title") : `${strip(title)} · Travel With Tivanka`;
  seoMeta(key, cat, title);
  $$("a", nav).forEach(a => {
    if (a.hash === "#" + key) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  main.classList.remove("enter");
  if (key !== "home") { void main.offsetWidth; main.classList.add("enter"); }
  window.scrollTo(0, 0);
  const banner = $(".cat-hero-img", main);
  if (banner) { const ok = () => banner.classList.add("ready"); banner.complete && banner.naturalWidth ? ok() : (banner.onload = ok, banner.onerror = ok); }
  if (key === "home") { initHero(); initHeroLogo(); }
  initMemos();
  initCountdown();
  initGalleryTiles();
  if (key === "plan") setupPlan();
  if (key === "credits") loadCredits();
  onScroll();
}
$(".skip").onclick = e => { e.preventDefault(); main.focus(); };
window.addEventListener("hashchange", () => { closeLightbox(); render(); main.focus({ preventScroll: true }); });
setLang(detectLang(), false);


/* ---------- home: big animated brand logo ----------
   Built from the footer logo paths. The fairy's raised arm is cut out with a
   clip-path and swings around the shoulder; colourful stars pop out of her
   fingertips, follow the hand and drift over the name. */
const HL_ARM = "M50 29.6 L49.6 26.6 L51.2 24.4 L55.6 20.1 L58.6 16.4 L61.2 13 L63.2 11.4 L66 9.2 L69.5 7.6 L73.5 8.2 L74.6 10.6 L72.6 14.2 L68.6 17.6 L64.2 16.4 L62.2 17.6 L59.6 20.8 L57 23.4 L55.4 26.6 L53.2 29.8 Z";
const HL_PIVOT = [51.2, 27.6];     // shoulder
const HL_TIP = [70.6, 10.2];       // fingertips
const HL_COLORS = ["#FFD400", "#18C964", "#FF4D5E", "#FFFFFF", "#4FC3F7", "#FF9F1C", "#B98CFF"];
function starPath(r, pts = 5, inner = .45) {
  let d = "";
  for (let i = 0; i < pts * 2; i++) {
    const a = -Math.PI / 2 + i * Math.PI / pts, rr = i % 2 ? r * inner : r;
    d += (i ? "L" : "M") + (Math.cos(a) * rr).toFixed(2) + " " + (Math.sin(a) * rr).toFixed(2);
  }
  return d + "Z";
}
function initHeroLogo() {
  const host = $(".hero-logo"), src = $(".footer-brand .logo-svg");
  if (!host || !src) return;
  const NS = "http://www.w3.org/2000/svg";
  const paths = [...src.querySelectorAll(":scope > path")];
  const fairy = paths.find(p => p.getAttribute("transform"));
  const rest = paths.filter(p => p !== fairy).map(p => {
    const c = p.cloneNode(true);
    if ((c.getAttribute("fill") || "").startsWith("url(")) c.setAttribute("fill", "url(#hlG)");
    return c.outerHTML;
  }).join("");
  const fd = fairy.getAttribute("d");
  host.innerHTML = `<svg viewBox="-4 -14 292 128" overflow="visible">
    <defs>
      <linearGradient id="hlG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#f2f2f2"/><stop offset="1" stop-color="#b4b4b4"/></linearGradient>
      <clipPath id="hlBody" clipPathUnits="userSpaceOnUse"><path clip-rule="evenodd" d="M-20 -30H300V130H-20Z ${HL_ARM}"/></clipPath>
      <clipPath id="hlArmC" clipPathUnits="userSpaceOnUse"><path d="${HL_ARM}"/></clipPath>
      <path id="hlFairy" d="${fd}" transform="scale(0.06803)" fill="url(#hlG)" fill-rule="evenodd"/>
      <filter id="hlGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation=".7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <g class="hl-fairy">
      <g clip-path="url(#hlBody)"><use href="#hlFairy"/></g>
      <g class="hl-arm"><g clip-path="url(#hlArmC)"><use href="#hlFairy"/></g></g>
    </g>
    <g class="hl-text">${rest}</g>
    <g class="hl-stars" filter="url(#hlGlow)"></g>
  </svg>`;
  const svg = host.firstElementChild, arm = svg.querySelector(".hl-arm"), fairyG = svg.querySelector(".hl-fairy"), layer = svg.querySelector(".hl-stars");
  const stars = [];
  const add = (x, y, burst) => {
    const kind = Math.random(), r = burst ? 1.8 + Math.random() * 2.2 : 1.3 + Math.random() * 2.4;
    const el = document.createElementNS(NS, kind < .12 ? "circle" : "path");
    if (kind < .12) el.setAttribute("r", (r * .45).toFixed(2));
    else el.setAttribute("d", kind < .3 ? starPath(r, 4, .32) : starPath(r));
    el.setAttribute("fill", HL_COLORS[Math.random() * HL_COLORS.length | 0]);
    layer.appendChild(el);
    const ang = burst ? Math.random() * Math.PI * 2 : (-.42 + Math.random() * .62); // a stream to the right, over the name
    const sp = burst ? 14 + Math.random() * 18 : 34 + Math.random() * 46;
    stars.push({ el, x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - (burst ? 4 : 2), rot: Math.random() * 360, vr: (Math.random() - .5) * 220,
      age: 0, life: burst ? 1.2 + Math.random() * .8 : 2.2 + Math.random() * 1.8, tw: 6 + Math.random() * 9, ph: Math.random() * 6 });
  };
  if (reduced.matches) {          // still picture: a few stars by the hand
    for (let i = 0; i < 14; i++) { add(HL_TIP[0] + 6 + i * 13 + Math.random() * 6, HL_TIP[1] - 6 + Math.random() * 10); }
    stars.forEach(s => s.el.setAttribute("transform", `translate(${s.x} ${s.y}) rotate(${s.rot})`));
    return;
  }
  const PERIOD = 2.8, AMP = 9;   // seconds per swing, degrees
  let last = performance.now(), t0 = last, acc = 0, prevV = 0;
  const tick = now => {
    if (!svg.isConnected) return;
    requestAnimationFrame(tick);
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (document.hidden || dt <= 0) return;
    const t = (now - t0) / 1000;
    const a = -AMP * Math.sin(t * 2 * Math.PI / PERIOD);            // negative = hand up
    const v = Math.cos(t * 2 * Math.PI / PERIOD);
    arm.setAttribute("transform", `rotate(${a.toFixed(2)} ${HL_PIVOT[0]} ${HL_PIVOT[1]})`);
    fairyG.setAttribute("transform", `translate(0 ${(Math.sin(t * 2 * Math.PI / (PERIOD * 2)) * 1.4).toFixed(2)})`);
    // fingertip position after the swing (+ body float)
    const rad = a * Math.PI / 180, dx = HL_TIP[0] - HL_PIVOT[0], dy = HL_TIP[1] - HL_PIVOT[1];
    const fy = Math.sin(t * 2 * Math.PI / (PERIOD * 2)) * 1.4;
    const tx = HL_PIVOT[0] + dx * Math.cos(rad) - dy * Math.sin(rad), ty = HL_PIVOT[1] + dx * Math.sin(rad) + dy * Math.cos(rad) + fy;
    // a sprinkle that is busier while the hand moves, and a pop at the top of each swing
    const speed = Math.abs(v);
    acc += dt * (7 + speed * 16);
    while (acc >= 1) { acc -= 1; add(tx + (Math.random() - .5) * 2, ty + (Math.random() - .5) * 2, false); }
    if (prevV > 0 && v <= 0) for (let i = 0; i < 9; i++) add(tx, ty, true);
    prevV = v;
    for (let i = stars.length - 1; i >= 0; i--) {
      const s = stars[i]; s.age += dt;
      if (s.age >= s.life) { s.el.remove(); stars.splice(i, 1); continue; }
      s.vx *= 1 - dt * .55; s.vy = s.vy * (1 - dt * .7) + dt * 5;   // drag + gentle fall
      s.x += s.vx * dt; s.y += s.vy * dt; s.rot += s.vr * dt;
      const k = s.age / s.life;
      const pop = k < .12 ? (k / .12) * 1.35 : k < .22 ? 1.35 - (k - .12) / .1 * .35 : 1 - Math.max(0, (k - .7) / .3);
      const blink = .55 + .45 * Math.sin(s.ph + s.age * s.tw);
      s.el.setAttribute("transform", `translate(${s.x.toFixed(2)} ${s.y.toFixed(2)}) rotate(${s.rot.toFixed(1)}) scale(${Math.max(0, pop).toFixed(3)})`);
      s.el.setAttribute("opacity", (blink * (k > .75 ? (1 - k) / .25 : 1)).toFixed(2));
    }
  };
  requestAnimationFrame(tick);
}


/* ---------- header clock (home page): live Sri Lanka time ---------- */
(function clock() {
  const box = document.querySelector(".hdr-clock"); if (!box) return;
  const hm = box.querySelector(".ck-hm"), sec = box.querySelector(".ck-s"), ap = box.querySelector(".ck-ap"),
        where = box.querySelector(".ck-where"), date = box.querySelector(".ck-date");
  let lastLang = "";
  const tick = () => {
    const now = new Date(), l = document.documentElement.lang || "en";
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Colombo", hour: "numeric", minute: "2-digit", second: "2-digit", hour12: true }).formatToParts(now);
    const g = k => (parts.find(p => p.type === k) || {}).value || "";
    hm.textContent = `${g("hour")}:${g("minute")}`; sec.textContent = `:${g("second")}`; ap.textContent = g("dayPeriod");
    if (l !== lastLang || !now.getSeconds()) {
      lastLang = l;
      try { where.textContent = new Intl.DisplayNames([l], { type: "region" }).of("LK"); } catch (e) { where.textContent = "Sri Lanka"; }
      date.textContent = new Intl.DateTimeFormat(l, { timeZone: "Asia/Colombo", weekday: "short", day: "numeric", month: "short" }).format(now);
    }
    box.setAttribute("title", `${where.textContent} · ${hm.textContent}${sec.textContent} ${ap.textContent}`);
  };
  tick();
  setTimeout(() => { tick(); setInterval(tick, 1000); }, 1000 - (Date.now() % 1000));
})();


/* ---------- search engines & link previews ----------
   Keeps the description, canonical link and share tags in step with the route.
   Sections that also have a crawlable page of their own point at that page, so
   Google counts them as one. */
const SEO_PAGE = { memorable: "memorable-days/" };
function seoMeta(key, cat, title) {
  const SITE = "https://travelwithtivanka.com/";
  const set = (sel, attr, val) => { const el = document.head.querySelector(sel); if (el && val) el.setAttribute(attr, val); };
  let desc = t("meta.description"), page = "";
  if (key === "explore" && cat) {
    const k = `cats.${cat.id}`;
    desc = `${strip(t(`${k}.summary`))} ${strip(t(`${k}.intro`)).slice(0, 110)}`.trim().slice(0, 300);
    page = `tours/${cat.id}/`;
  } else if (SEO_PAGE[key]) {
    desc = strip(t("memorable.intro"));
    page = SEO_PAGE[key];
  } else if (key !== "home") {
    desc = `${strip(title)} — ${strip(t("meta.description"))}`.slice(0, 300);
  }
  const url = SITE + (lang !== "en" ? lang + "/" : "") + page; /* each language has its own pages */
  set('meta[name="description"]', "content", desc);
  set('link[rel="canonical"]', "href", url);
  set('meta[property="og:title"]', "content", document.title);
  set('meta[property="og:description"]', "content", desc);
  set('meta[property="og:url"]', "content", url);
  set('meta[name="twitter:title"]', "content", document.title);
  set('meta[name="twitter:description"]', "content", desc);
}
