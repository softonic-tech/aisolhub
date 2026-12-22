import { useEffect } from "react";
import { INDEX_ROBOTS } from "./data/seo";
import { OG_IMAGE, SITE_URL } from "./site";

function upsertMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!content) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href) {
  let el = document.head.querySelector("link[rel='canonical']");
  if (!href) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("link");
    el.rel = "canonical";
    document.head.appendChild(el);
  }
  el.href = href;
}

function setHreflangLinks(href, customLinks) {
  document.head
    .querySelectorAll("link[rel='alternate'][hreflang]")
    .forEach((el) => el.remove());

  const items =
    customLinks && customLinks.length > 0
      ? customLinks
      : href
      ? [
          { lang: "en", href },
          { lang: "x-default", href },
        ]
      : [];

  items.forEach(({ lang, href: linkHref }) => {
    const el = document.createElement("link");
    el.rel = "alternate";
    el.hreflang = lang;
    el.href = linkHref;
    document.head.appendChild(el);
  });
}

function setJsonLd(data) {
  let el = document.getElementById("site-jsonld");
  if (!data) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.createElement("script");
    el.type = "application/ld+json";
    el.id = "site-jsonld";
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

export default function Seo({
  title,
  description,
  keywords,
  canonical,
  robots = INDEX_ROBOTS,
  lang = "en",
  dir = "ltr",
  ogLocale = "en_US",
  hreflangLinks,
  jsonLd,
}) {
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "keywords", keywords || null);
    upsertMeta("name", "robots", robots);
    upsertMeta("property", "og:locale", ogLocale);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:image", OG_IMAGE);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", OG_IMAGE);
    if (canonical) {
      setCanonical(canonical);
      setHreflangLinks(canonical, hreflangLinks);
      upsertMeta("property", "og:url", canonical);
    } else {
      setCanonical(null);
      setHreflangLinks(null, null);
      upsertMeta("property", "og:url", `${SITE_URL}/`);
    }
    setJsonLd(jsonLd || null);
  }, [title, description, keywords, canonical, robots, lang, dir, ogLocale, hreflangLinks, jsonLd]);

  return null;
}
