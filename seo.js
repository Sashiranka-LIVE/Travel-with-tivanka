#!/usr/bin/env node
/* Builds the SEO files from the site's own content:
     robots.txt, sitemap.xml, 404.html and a real, crawlable page per category.
   Run after changing data.js or i18n/en.js:   node seo.js
   The category pages carry the same text the app shows, and the app takes over
   as soon as its JavaScript runs, so a visitor sees the normal site. */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = __dirname, SITE = "https://travelwithtivanka.com";

/* ---- load the site's own data ---- */
const sandbox = { window: {} };
sandbox.globalThis = sandbox;
const load = (f, tail) => {
  const vm = require("vm");
  vm.createContext(sandbox);
  const src = fs.readFileSync(path.join(ROOT, f), "utf8").replace(/^window\.I18N = /m, "var I18N = window.I18N = ");
  vm.runInContext(src + (tail ? "\n" + tail : ""), sandbox);
};
load("data.js", "globalThis.__data = { categories, agencyWhatsApp, facebookPage };");
load("i18n/en.js");
const { categories, agencyWhatsApp, facebookPage } = sandbox.__data;
const EN = sandbox.window.I18N.en;
const EMAIL = "tivankat@gmail.com", PHONE = "+94774470090";
const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const strip = s => String(s == null ? "" : s).replace(/<[^>]+>/g, "");
const today = new Date().toISOString().slice(0, 10);

/* a short, honest search title + description for each category */
const SEO = {
  history: { title: "Sri Lanka History Tours — Sigiriya, Anuradhapura & Galle Fort", kw: "Sigiriya, Anuradhapura, Polonnaruwa, Dambulla, Kandy, Galle Fort" },
  culture: { title: "Sri Lanka Festivals & Culture Tours — Kandy Perahera, Vesak, Avurudu", kw: "Kandy Esala Perahera, Vesak, Poson, Sinhala & Tamil New Year, Deepavali" },
  nature: { title: "Sri Lanka Nature Tours — Ella, Tea Country, Sinharaja & Waterfalls", kw: "Ella, Nuwara Eliya tea country, Sinharaja, Knuckles, Adam's Peak, Diyaluma Falls" },
  adventure: { title: "Sri Lanka Adventure Tours — Rafting, Ella Rock Climb & Zip Line", kw: "Kitulgala white-water rafting, Ella Rock climbing, abseiling, zip line, jet ski" },
  wildlife: { title: "Sri Lanka Safari & Whale Watching — Yala, Minneriya & Mirissa", kw: "Yala leopard safari, Minneriya elephant gathering, whale watching, Horton Plains" },
  beach: { title: "Sri Lanka Beach Holidays — Snorkelling, Mirissa & South Coast", kw: "Mirissa, Bentota, Pigeon Island snorkelling, beach parties, south coast" }
};

/* ---- the page shell, taken from index.html so the generated pages match the site ---- */
const shell = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const UP = "../../";
/* every relative link in the shell has to climb back to the site root */
function reroot(html) {
  return html.replace(/\b(href|src)="(?!https?:|\/\/|\/|#|data:|mailto:|tel:)([^"]+)"/g, (_, a, u) => `${a}="${UP}${u}"`);
}

function head(opts) {
  const url = `${SITE}/${opts.slug}`;
  return `<!--SEO-->
<title>${esc(opts.title)}</title>
<meta name="description" content="${esc(opts.desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<meta name="author" content="Travel With Tivanka">
<meta name="geo.region" content="LK">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Travel With Tivanka">
<meta property="og:title" content="${esc(opts.title)}">
<meta property="og:description" content="${esc(opts.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(opts.title)}">
<meta name="twitter:description" content="${esc(opts.desc)}">
<meta name="twitter:image" content="${SITE}/og-image.jpg">
<script type="application/ld+json">${JSON.stringify(opts.ld)}</script>
<!--/SEO-->`;
}

/* builds one page: the site shell, this page's own head, real content in <main>,
   and the app takes over as soon as its JavaScript runs */
function buildPage({ dir, slug, hash, title, desc, ld, body }) {
  let html = reroot(shell);
  html = html.replace(/<!--SEO-->[\s\S]*?<!--\/SEO-->/, head({ slug, title, desc, ld }));
  html = html.replace('<main id="main" tabindex="-1"></main>', `<main id="main" tabindex="-1">${body}</main>`);
  /* without JavaScript the intro overlay would cover the text, so hide it */
  html = html.replace("</head>", "<noscript><style>#loader,.fab-wa,.bot-launch{display:none!important}</style></noscript>\n</head>");
  html = html.replace(`<script src="${UP}data.js`, `<script>
  if (!location.hash) { try { history.replaceState(null, "", "${hash}"); } catch (e) { location.hash = "${hash}"; } }
  document.addEventListener("DOMContentLoaded", function () { try { history.replaceState(null, "", "${UP}" + location.hash); } catch (e) {} });
</script>
<script src="${UP}data.js`);
  fs.mkdirSync(path.join(ROOT, dir), { recursive: true });
  fs.writeFileSync(path.join(ROOT, dir, "index.html"), html);
  return `${SITE}/${slug}`;
}

/* ---- category pages ---- */
const urls = [];
for (const c of categories) {
  const k = EN.cats[c.id], s = SEO[c.id];
  if (!k || !s) continue;
  const items = Object.entries(k.items || {});
  const body = `<article class="prerender">
  <p class="pr-kicker">${esc(k.eyebrow)}</p>
  <h1>${esc(k.name)} in Sri Lanka</h1>
  <p class="pr-lede">${esc(strip(k.summary))}</p>
  <p>${esc(strip(k.intro))}</p>
  <h2>What you can see and do</h2>
  ${items.map(([id, it]) => `<section>
    <h3>${esc(it.name)}</h3>
    ${it.region ? `<p class="pr-region">${esc(it.region)}</p>` : ""}
    <p>${esc(strip(it.desc))}</p>
    ${it.highlights ? `<ul>${it.highlights.map(h => `<li>${esc(strip(h))}</li>`).join("")}</ul>` : ""}
    ${it.facts ? `<dl>${it.facts.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl>` : ""}
    ${it.note ? `<p class="pr-note">${esc(strip(it.note))}</p>` : ""}
  </section>`).join("")}
  <p class="pr-cta"><a href="${UP}#explore/${c.id}">See ${esc(k.name.toLowerCase())} on the map and photos</a> ·
     <a href="https://wa.me/${agencyWhatsApp}">Ask Tivanka on WhatsApp</a></p>
</article>`;
  const desc = `${strip(k.summary)} Private ${k.name.toLowerCase()} tours in Sri Lanka with Tivanka, a local guide.`.slice(0, 157);
  urls.push(buildPage({
    dir: path.join("tours", c.id), slug: `tours/${c.id}/`, hash: `#explore/${c.id}`,
    title: `${c.seoTitle || s.title} | Travel With Tivanka`, desc,
    ld: {
      "@context": "https://schema.org", "@type": "TouristAttraction", name: `${k.name} in Sri Lanka`,
      description: strip(k.summary), url: `${SITE}/tours/${c.id}/`, image: `${SITE}/og-image.jpg`,
      touristType: "Leisure travellers", isAccessibleForFree: false,
      containedInPlace: { "@type": "Country", name: "Sri Lanka" },
      provider: { "@type": "TravelAgency", name: "Travel With Tivanka", url: SITE + "/", telephone: PHONE, email: EMAIL }
    },
    body
  }));
}

/* ---- memorable days ---- */
{
  const m = EN.memorable;
  const list = o => Object.values(o || {}).map(v => `<li><strong>${esc(strip(v.name))}</strong>${v.text ? ` — ${esc(strip(v.text))}` : ""}</li>`).join("");
  const occ = list(m.occasions), steps = list(m.steps);
  const body = `<article class="prerender">
  <p class="pr-kicker">${esc(strip(m.kicker))}</p>
  <h1>Surprise celebrations in Sri Lanka</h1>
  <p class="pr-lede">${esc(strip(m.intro))}</p>
  ${occ ? `<h2>${esc(strip(m.occKicker || "Occasions"))}</h2><ul>${occ}</ul>` : ""}
  ${steps ? `<h2>${esc(strip(m.stepsKicker || "How it works"))}</h2><ol>${steps}</ol>` : ""}
  <p class="pr-cta"><a href="${UP}#memorable">See the photos</a> ·
     <a href="https://wa.me/${agencyWhatsApp}">Plan a celebration on WhatsApp</a></p>
</article>`;
  urls.push(buildPage({
    dir: "memorable-days", slug: "memorable-days/", hash: "#memorable",
    title: "Surprise Birthday, Honeymoon & Anniversary Celebrations in Sri Lanka | Travel With Tivanka",
    desc: "Surprise birthdays, anniversaries, honeymoons and proposals arranged across Sri Lanka — decorated rooms, cakes, private dinners and airport welcomes.",
    ld: {
      "@context": "https://schema.org", "@type": "Service", serviceType: "Surprise celebration planning",
      name: "Memorable Days — surprise celebrations in Sri Lanka", url: `${SITE}/memorable-days/`,
      areaServed: { "@type": "Country", name: "Sri Lanka" },
      provider: { "@type": "TravelAgency", name: "Travel With Tivanka", url: SITE + "/", telephone: PHONE, email: EMAIL }
    },
    body
  }));
}

/* ---- sitemap.xml ---- */
const langs = [["en", ""], ["he", "?lang=he"], ["zh", "?lang=zh"], ["ja", "?lang=ja"]];
const alt = langs.map(([l, q]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}/${q}"/>`).join("\n") +
  `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/"/>`;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${langs.map(([, q]) => `  <url>
    <loc>${SITE}/${q ? q.replace("?", "?") : ""}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
${alt}
  </url>`).join("\n")}
${urls.map(u => `  <url>
    <loc>${u}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`).join("\n")}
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

console.log("SEO files written:");
console.log(" sitemap.xml  (" + (langs.length + urls.length) + " urls)");
console.log(" robots.txt");
urls.forEach(u => console.log(" " + u.replace(SITE, "")));
