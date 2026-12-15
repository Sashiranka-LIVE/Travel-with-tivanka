#!/usr/bin/env node
/* Builds the SEO files from the site's own content:
     robots.txt, sitemap.xml, the crawlable home page (index.html) and a real page per
     category and for Memorable Days — in English, Hebrew, Chinese and Japanese:
       /            /tours/<id>/            /memorable-days/
       /he/  /zh/  /ja/   + the same pages under each of them
   Run after changing data.js, i18n/*.js or index.html:   node seo.js
   Every page carries the same text the app shows, and the app takes over as soon as
   its JavaScript runs, so a visitor sees the normal site. Safe to run again and again. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = __dirname, SITE = "https://travelwithtivanka.com";

/* ---- load the site's own data ---- */
const sandbox = { window: {} };
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
const load = (f, tail) => {
  const src = fs.readFileSync(path.join(ROOT, f), "utf8").replace(/^window\.I18N = /m, "var I18N = window.I18N = ");
  vm.runInContext(src + (tail ? "\n" + tail : ""), sandbox);
};
load("data.js", "globalThis.__data = { categories, agencyWhatsApp, facebookPage };");
const LANGS = ["en", "he", "zh", "ja"];
LANGS.forEach(l => load(`i18n/${l}.js`));
const { categories, agencyWhatsApp } = sandbox.__data;
const I18N = sandbox.window.I18N;
const EMAIL = "tivankat@gmail.com", PHONE = "+94774470090";
const OG_LOCALE = { en: "en_US", he: "he_IL", zh: "zh_CN", ja: "ja_JP" };
const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const strip = s => String(s == null ? "" : s).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const cut = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…");
const today = new Date().toISOString().slice(0, 10);
const pre = l => (l === "en" ? "" : l + "/");

/* English search titles for each category (the other languages use their own wording) */
const SEO = {
  history: "Sri Lanka History Tours — Sigiriya, Anuradhapura & Galle Fort",
  culture: "Sri Lanka Festivals & Culture Tours — Kandy Perahera, Vesak, Avurudu",
  nature: "Sri Lanka Nature Tours — Ella, Tea Country, Sinharaja & Waterfalls",
  adventure: "Sri Lanka Adventure Tours — Rafting, Ella Rock Climb & Zip Line",
  wildlife: "Sri Lanka Safari & Whale Watching — Yala, Minneriya & Mirissa",
  beach: "Sri Lanka Beach Holidays — Snorkelling, Mirissa & South Coast"
};

/* ---- the page shell: index.html, with everything this script adds taken back out ---- */
let shell = fs.readFileSync(path.join(ROOT, "index.html"), "utf8")
  .replace(/<main id="main" tabindex="-1">[\s\S]*?<\/main>/, '<main id="main" tabindex="-1"></main>')
  .replace(/<html lang="[^"]*" dir="[^"]*">/, '<html lang="en" dir="ltr">')
  .replace(/[ \t]*<(script|noscript) data-seo[^>]*>[\s\S]*?<\/\1>\n?/g, "");
const homeLd = (shell.match(/<!--SEO-->[\s\S]*?<script type="application\/ld\+json">([\s\S]*?)<\/script>[\s\S]*?<!--\/SEO-->/) || [])[1];
if (!homeLd) throw new Error("index.html: the site's structured data was not found inside <!--SEO--> … <!--/SEO-->");
const enScript = (shell.match(/<script src="i18n\/en\.js[^"]*"><\/script>/) || [])[0];
if (!enScript) throw new Error("index.html: <script src=\"i18n/en.js…\"> not found");

/* every relative link in the shell has to climb back to the site root */
function reroot(html, up) {
  if (!up) return html;
  return html.replace(/\b(href|src)="(?!https?:|\/\/|\/|#|data:|mailto:|tel:)([^"]+)"/g, (_, a, u) => `${a}="${up}${u}"`);
}

function head({ lang, page, title, desc, ld, type }) {
  const url = `${SITE}/${pre(lang)}${page}`;
  const alts = LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${SITE}/${pre(l)}${page}">`).join("\n") +
    `\n<link rel="alternate" hreflang="x-default" href="${SITE}/${page}">`;
  return `<!--SEO-->
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<meta name="author" content="Travel With Tivanka">
<meta name="geo.region" content="LK">
<meta name="geo.placename" content="Sri Lanka">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Travel With Tivanka">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Travel With Tivanka — the blue train crossing Nine Arches Bridge in Ella, Sri Lanka">
<meta property="og:locale" content="${OG_LOCALE[lang]}">
${LANGS.filter(l => l !== lang).map(l => `<meta property="og:locale:alternate" content="${OG_LOCALE[l]}">`).join("\n")}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${SITE}/og-image.jpg">
${alts}
<script type="application/ld+json">${typeof ld === "string" ? ld : JSON.stringify(ld)}</script>
<!--/SEO-->`;
}

/* builds one page: the site shell, this page's own head, real content in <main>,
   and the app takes over as soon as its JavaScript runs */
const urls = [];
function buildPage({ lang, page, hash, title, desc, ld, body, type = "article" }) {
  const dir = pre(lang) + page;
  const up = "../".repeat(dir.split("/").filter(Boolean).length);
  const query = lang === "en" ? "" : `?lang=${lang}`;
  let html = reroot(shell, up);
  html = html.replace('<html lang="en" dir="ltr">', `<html lang="${lang}" dir="${lang === "he" ? "rtl" : "ltr"}">`);
  html = html.replace(/<!--SEO-->[\s\S]*?<!--\/SEO-->/, () => head({ lang, page, title, desc, ld, type }));
  html = html.replace('<main id="main" tabindex="-1"></main>', () => `<main id="main" tabindex="-1">${body}</main>`);
  /* without JavaScript the intro overlay would cover the text, so hide it */
  let headAdd = `<noscript data-seo><style>#loader,.fab-wa,.bot-launch{display:none!important}</style></noscript>\n`;
  /* inner pages hand over to the app at the site root, in this page's language and section */
  if (up) headAdd += `<script data-seo>(function () { var h = location.hash || "${hash}"; try { history.replaceState(null, "", "${up}${query}" + h); } catch (e) { if (!location.hash && h) location.hash = h; } })();</script>\n`;
  html = html.replace("</head>", () => headAdd + "</head>");
  /* this page's wording is on the page from the start (the app would otherwise fetch it) */
  if (lang !== "en") {
    const rerootedEn = reroot(enScript, up);
    html = html.replace(rerootedEn, () => rerootedEn + `\n<script data-seo src="${up}i18n/${lang}.js${(enScript.match(/\?v=[^"]+/) || [""])[0]}"></script>`);
  }
  if (dir) fs.mkdirSync(path.join(ROOT, dir), { recursive: true });
  fs.writeFileSync(path.join(ROOT, dir, "index.html"), html);
  urls.push(page);
}

for (const lang of LANGS) {
  const T = I18N[lang];
  /* links in the page text are absolute: the app later moves the address to the site root */
  const abs = p => `${SITE}/${pre(lang)}${p}`;
  const srilanka = strip(T.common.srilanka);
  const wa = `https://wa.me/${agencyWhatsApp}`;

  /* ---- home ---- */
  {
    const h = T.home, m = T.memorable;
    const body = `<article class="prerender">
  <p class="pr-kicker">${esc(strip(T.island.l1))} · ${esc(strip(T.island.l2))}</p>
  <h1>${esc(strip(T.meta.title).replace(/\s*\|\s*Travel With Tivanka$/, ""))}</h1>
  <p class="pr-lede">${esc(strip(T.meta.description))}</p>
  <h2>${esc(strip(h.catTitle))}</h2>
  <ul>${categories.filter(c => T.cats[c.id]).map(c => `<li><a href="${abs(`tours/${c.id}/`)}"><strong>${esc(strip(T.cats[c.id].name))}</strong></a> — ${esc(strip(T.cats[c.id].summary))}</li>`).join("")}</ul>
  <h2>${esc(strip(h.memTitle))}</h2>
  <p>${esc(strip(h.memText))} <a href="${abs("memorable-days/")}">${esc(strip(m.title))}</a></p>
  <h2>${esc(strip(h.ctaTitle))}</h2>
  <p>${esc(strip(h.ctaText))}</p>
  <p class="pr-cta"><a href="${wa}">${esc(strip(T.common.chatWhatsapp))}</a> · <a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="tel:${PHONE}">${PHONE}</a></p>
</article>`;
    buildPage({
      lang, page: "", hash: "", type: "website",
      title: strip(T.meta.title), desc: cut(strip(T.meta.description), 160),
      ld: lang === "en" ? homeLd : homeLd.replace('"inLanguage":["en","he","zh","ja"]', `"inLanguage":"${lang}"`).replace(`"url":"${SITE}/"`, `"url":"${SITE}/${lang}/"`),
      body
    });
  }

  /* ---- category pages ---- */
  for (const c of categories) {
    const k = T.cats[c.id];
    if (!k || !SEO[c.id]) continue;
    const page = `tours/${c.id}/`, items = Object.values(k.items || {});
    const name = strip(k.name);
    const body = `<article class="prerender">
  <p class="pr-kicker">${esc(strip(k.eyebrow))}</p>
  <h1>${lang === "en" ? `${esc(name)} in Sri Lanka` : `${esc(name)} · ${esc(srilanka)}`}</h1>
  <p class="pr-lede">${esc(strip(k.summary))}</p>
  <p>${esc(strip(k.intro))}</p>
  <h2>${lang === "en" ? "What you can see and do" : esc(strip(T.common.highlights))}</h2>
  ${items.map(it => `<section>
    <h3>${esc(strip(it.name))}</h3>
    ${it.region ? `<p class="pr-region">${esc(strip(it.region))}</p>` : ""}
    <p>${esc(strip(it.desc))}</p>
    ${it.highlights ? `<ul>${it.highlights.map(x => `<li>${esc(strip(x))}</li>`).join("")}</ul>` : ""}
    ${it.facts ? `<dl>${it.facts.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl>` : ""}
    ${it.note ? `<p class="pr-note">${esc(strip(it.note))}</p>` : ""}
  </section>`).join("")}
  <h2>${esc(strip(T.common.allCategories))}</h2>
  <ul>${categories.filter(o => o.id !== c.id && T.cats[o.id]).map(o => `<li><a href="${abs(`tours/${o.id}/`)}">${esc(strip(T.cats[o.id].name))}</a></li>`).join("")}</ul>
  <p class="pr-cta"><a href="${abs("")}">${esc(srilanka)} · Travel With Tivanka</a> ·
     <a href="${wa}">${esc(strip(T.common.enquire))}</a></p>
</article>`;
    const title = lang === "en"
      ? `${c.seoTitle || SEO[c.id]} | Travel With Tivanka`
      : `${name} · ${srilanka} — ${items.slice(0, 2).map(it => strip(it.name)).join(", ")} | Travel With Tivanka`;
    const desc = lang === "en"
      ? cut(`${strip(k.summary)} Private ${name.toLowerCase()} tours in Sri Lanka with Tivanka, a local guide.`, 160)
      : cut(`${strip(k.summary)} ${strip(k.intro)}`, 160);
    buildPage({
      lang, page, hash: `#explore/${c.id}`, title, desc,
      ld: {
        "@context": "https://schema.org", "@type": "TouristAttraction", name: lang === "en" ? `${name} in Sri Lanka` : `${name} · ${srilanka}`,
        description: strip(k.summary), url: `${SITE}/${pre(lang)}${page}`, image: `${SITE}/og-image.jpg`, inLanguage: lang,
        touristType: "Leisure travellers", isAccessibleForFree: false,
        containedInPlace: { "@type": "Country", name: "Sri Lanka" },
        provider: { "@type": "TravelAgency", name: "Travel With Tivanka", url: SITE + "/", telephone: PHONE, email: EMAIL }
      },
      body
    });
  }

  /* ---- memorable days ---- */
  {
    const m = T.memorable;
    const list = o => Object.values(o || {}).map(v => `<li><strong>${esc(strip(v.name))}</strong>${v.text ? ` — ${esc(strip(v.text))}` : ""}</li>`).join("");
    const occ = list(m.occasions), steps = list(m.steps);
    const h1 = lang === "en" ? "Surprise celebrations in Sri Lanka" : `${strip(m.title)} · ${srilanka}`;
    const body = `<article class="prerender">
  <p class="pr-kicker">${esc(strip(m.kicker))}</p>
  <h1>${esc(h1)}</h1>
  <p class="pr-lede">${esc(strip(m.intro))}</p>
  ${occ ? `<h2>${esc(strip(m.occKicker))}</h2><ul>${occ}</ul>` : ""}
  ${steps ? `<h2>${esc(strip(m.stepsKicker))}</h2><ol>${steps}</ol>` : ""}
  <p class="pr-cta"><a href="${abs("")}">${esc(srilanka)} · Travel With Tivanka</a> ·
     <a href="${wa}">${esc(strip(m.cta || T.common.chatWhatsapp))}</a></p>
</article>`;
    buildPage({
      lang, page: "memorable-days/", hash: "#memorable",
      title: lang === "en"
        ? "Surprise Birthday, Honeymoon & Anniversary Celebrations in Sri Lanka | Travel With Tivanka"
        : `${strip(m.title)} · ${srilanka} | Travel With Tivanka`,
      desc: lang === "en"
        ? "Surprise birthdays, anniversaries, honeymoons and proposals arranged across Sri Lanka — decorated rooms, cakes, private dinners and airport welcomes."
        : cut(strip(m.intro), 160),
      ld: {
        "@context": "https://schema.org", "@type": "Service", serviceType: "Surprise celebration planning",
        name: h1, url: `${SITE}/${pre(lang)}memorable-days/`, inLanguage: lang,
        areaServed: { "@type": "Country", name: "Sri Lanka" },
        provider: { "@type": "TravelAgency", name: "Travel With Tivanka", url: SITE + "/", telephone: PHONE, email: EMAIL }
      },
      body
    });
  }
}

/* ---- sitemap.xml: every page, with its language versions ---- */
const pages = [...new Set(urls)];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${LANGS.flatMap(lang => pages.map(p => `  <url>
    <loc>${SITE}/${pre(lang)}${p}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p ? "monthly" : "weekly"}</changefreq>
    <priority>${p ? "0.8" : "1.0"}</priority>
${LANGS.map(l => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}/${pre(l)}${p}"/>`).join("\n")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/${p}"/>
  </url>`)).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap);

/* ---- robots.txt ---- */
fs.writeFileSync(path.join(ROOT, "robots.txt"), `# Travel With Tivanka
User-agent: *
Allow: /
Disallow: /gallery/thumbs/

Sitemap: ${SITE}/sitemap.xml
`);

console.log(`SEO files written: sitemap.xml (${LANGS.length * pages.length} urls), robots.txt`);
LANGS.forEach(l => console.log(` /${pre(l)}  ` + pages.filter(Boolean).map(p => "/" + pre(l) + p).join("  ")));
