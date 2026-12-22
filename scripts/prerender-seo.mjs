import fs from "node:fs";
import path from "node:path";
import { LOCALE_PAGES, SUPPORTED_LOCALES } from "../src/data/locales.js";
import { LOCATIONS } from "../src/data/locations.js";
import {
  buildLocaleJsonLd,
  buildLocationJsonLd,
  buildSolutionJsonLd,
  HOME_HREFLANG_LINKS,
  homeJsonLd,
  servicesJsonLd,
  workJsonLd,
} from "../src/data/seo.js";
import { SOLUTIONS } from "../src/data/solutions.js";
import {
  HOME_DESC,
  HOME_KEYWORDS,
  HOME_TITLE,
  SERVICES_DESC,
  SERVICES_TITLE,
  SITE_URL,
  WORK_DESC,
  WORK_TITLE,
} from "../src/site.js";

const DIST_DIR = path.resolve(process.env.PRERENDER_DIST_DIR || "dist");

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function replaceTag(html, regex, replacement) {
  if (!regex.test(html)) {
    throw new Error(`Pattern not found in template HTML: ${regex}`);
  }
  return html.replace(regex, replacement);
}

function buildHreflangBlock(links) {
  return links
    .map(
      ({ lang, href }) =>
        `    <link rel="alternate" hreflang="${lang}" href="${href}" />`
    )
    .join("\n");
}

function renderRouteHtml(template, route) {
  const titleEsc = escapeHtml(route.title);
  const descEsc = escapeHtml(route.description);
  const kwEsc = escapeHtml(route.keywords || HOME_KEYWORDS);
  const canonical = `${SITE_URL}${route.path}`;
  const jsonLd = JSON.stringify(route.jsonLd);
  const lang = route.lang || "en";
  const dir = route.dir || "ltr";
  const ogLocale = route.ogLocale || "en_US";
  const hreflangs = route.hreflangLinks || [
    { lang: "en", href: canonical },
    { lang: "x-default", href: canonical },
  ];

  let out = template;
  out = replaceTag(
    out,
    /<html[^>]*>/,
    dir === "rtl" ? `<html lang="${lang}" dir="rtl">` : `<html lang="${lang}">`
  );
  out = replaceTag(out, /<title>[\s\S]*?<\/title>/, `<title>${titleEsc}</title>`);
  out = replaceTag(
    out,
    /<meta name="description" content="[^"]*"\s*\/>/,
    `<meta name="description" content="${descEsc}" />`
  );
  out = replaceTag(
    out,
    /<meta name="keywords" content="[^"]*"\s*\/>/,
    `<meta name="keywords" content="${kwEsc}" />`
  );
  out = replaceTag(
    out,
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonical}" />`
  );
  // Replace all existing hreflang alternate tags cleanly
  out = out.replace(/[ \t]*<link rel="alternate" hreflang="[^"]*" href="[^"]*"\s*\/>\n?/g, "");
  out = replaceTag(
    out,
    /(<link rel="canonical" href="[^"]*"\s*\/>)/,
    `$1\n${buildHreflangBlock(hreflangs)}`
  );
  out = replaceTag(
    out,
    /<meta property="og:locale" content="[^"]*"\s*\/>/,
    `<meta property="og:locale" content="${ogLocale}" />`
  );
  out = replaceTag(
    out,
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${titleEsc}" />`
  );
  out = replaceTag(
    out,
    /<meta property="og:description" content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${descEsc}" />`
  );
  out = replaceTag(
    out,
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonical}" />`
  );
  out = replaceTag(
    out,
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${titleEsc}" />`
  );
  out = replaceTag(
    out,
    /<meta name="twitter:description" content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${descEsc}" />`
  );
  out = replaceTag(
    out,
    /<script type="application\/ld\+json" id="site-jsonld">[\s\S]*?<\/script>/,
    () => `<script type="application/ld+json" id="site-jsonld">${jsonLd}</script>`
  );
  if (route.noscriptHtml) {
    out = replaceTag(
      out,
      /<noscript>[\s\S]*?<\/noscript>/,
      () => `<noscript>${route.noscriptHtml}</noscript>`
    );
  }
  return out;
}

const routes = [
  {
    path: "/",
    outFile: "index.html",
    title: HOME_TITLE,
    description: HOME_DESC,
    keywords: HOME_KEYWORDS,
    lang: "en",
    dir: "ltr",
    ogLocale: "en_US",
    hreflangLinks: HOME_HREFLANG_LINKS,
    jsonLd: homeJsonLd,
  },
  ...Object.values(LOCALE_PAGES).map((loc) => ({
    path: loc.path,
    outFile: `${loc.code}.html`,
    title: loc.title,
    description: loc.description,
    keywords: loc.keywords,
    lang: loc.code,
    dir: loc.dir,
    ogLocale: loc.ogLocale,
    hreflangLinks: HOME_HREFLANG_LINKS,
    jsonLd: buildLocaleJsonLd(loc),
    noscriptHtml: `<main dir="${loc.dir}" lang="${loc.code}" style="max-width:820px;margin:40px auto;padding:0 20px;font-family:sans-serif;line-height:1.6;"><h1>${escapeHtml(loc.h1)}</h1><p>${escapeHtml(loc.lead)}</p><ul>${loc.services.map((s) => `<li><a href="${s.href}"><strong>${escapeHtml(s.title)}</strong></a>: ${escapeHtml(s.detail)}</li>`).join("")}</ul><p>${SUPPORTED_LOCALES.map((l) => `<a href="${l.path}">${escapeHtml(l.nativeName)}</a>`).join(" | ")}</p></main>`,
  })),
  {
    path: "/services",
    outFile: "services.html",
    title: SERVICES_TITLE,
    description: SERVICES_DESC,
    keywords: HOME_KEYWORDS,
    jsonLd: servicesJsonLd,
    noscriptHtml: `<main style="max-width:820px;margin:40px auto;padding:0 20px;font-family:sans-serif;line-height:1.6;"><h1>AI Services, Custom AI Software and Technical Fixes at AI Solution Hub</h1><p>${escapeHtml(SERVICES_DESC)}</p><ul>${SOLUTIONS.map((s) => `<li><a href="${s.path}">${escapeHtml(s.shortTitle)}</a>: ${escapeHtml(s.description)}</li>`).join("")}</ul></main>`,
  },
  {
    path: "/work",
    outFile: "work.html",
    title: WORK_TITLE,
    description: WORK_DESC,
    keywords: HOME_KEYWORDS,
    jsonLd: workJsonLd,
    noscriptHtml: `<main style="max-width:820px;margin:40px auto;padding:0 20px;font-family:sans-serif;line-height:1.6;"><h1>Client Work at AI Solution Hub (aisolhub)</h1><p>${escapeHtml(WORK_DESC)}</p><p><a href="/">Home</a> | <a href="/services">Services</a></p></main>`,
  },
  ...SOLUTIONS.map((sol) => ({
    path: sol.path,
    outFile: `${sol.path.replace(/^\//, "")}.html`,
    title: sol.title,
    description: sol.description,
    keywords: sol.keywords.join(", "),
    jsonLd: buildSolutionJsonLd(sol),
    noscriptHtml: `<main style="max-width:820px;margin:40px auto;padding:0 20px;font-family:sans-serif;line-height:1.6;"><p><a href="/">Home</a> / <a href="/services">Services</a> / ${escapeHtml(sol.shortTitle)}</p><h1>${escapeHtml(sol.h1)}</h1><p>${escapeHtml(sol.lead)}</p><ul>${sol.deliverables.map((d) => `<li><strong>${escapeHtml(d.title)}:</strong> ${escapeHtml(d.detail)}</li>`).join("")}</ul></main>`,
  })),
  ...LOCATIONS.map((loc) => ({
    path: loc.path,
    outFile: `${loc.path.replace(/^\//, "")}.html`,
    title: loc.title,
    description: loc.description,
    keywords: loc.keywords.join(", "),
    jsonLd: buildLocationJsonLd(loc),
    noscriptHtml: `<main style="max-width:820px;margin:40px auto;padding:0 20px;font-family:sans-serif;line-height:1.6;"><p><a href="/">Home</a> / <a href="/services">Services</a> / ${escapeHtml(loc.shortName)}</p><h1>${escapeHtml(loc.h1)}</h1><p>${escapeHtml(loc.lead)}</p><ul>${loc.highlights.map((h) => `<li><strong>${escapeHtml(h.title)}:</strong> ${escapeHtml(h.detail)}</li>`).join("")}</ul></main>`,
  })),
];

const indexHtmlPath = path.join(DIST_DIR, "index.html");
if (!fs.existsSync(indexHtmlPath)) {
  throw new Error(`Missing ${indexHtmlPath}. Run vite build before prerender-seo.mjs.`);
}

const template = fs.readFileSync(indexHtmlPath, "utf8");

for (const route of routes) {
  const html = renderRouteHtml(template, route);
  const targetPath = path.join(DIST_DIR, route.outFile);
  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.writeFileSync(targetPath, html, "utf8");
  console.log(`prerender-seo: wrote ${route.outFile} (${SITE_URL}${route.path})`);
}
