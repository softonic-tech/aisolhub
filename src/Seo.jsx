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

function setHreflang(href) {
  const langs = ["en", "x-default"];
  langs.forEach((lang) => {
    let el = document.head.querySelector(`link[rel='alternate'][hreflang='${lang}']`);
    if (!href) {
      el?.remove();
      return;
    }
    if (!el) {
      el = document.createElement("link");
      el.rel = "alternate";
      el.hreflang = lang;
      document.head.appendChild(el);
    }
    el.href = href;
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
  jsonLd,
}) {
  useEffect(() => {
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "keywords", keywords || null);
    upsertMeta("name", "robots", robots);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:image", OG_IMAGE);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", OG_IMAGE);
    if (canonical) {
      setCanonical(canonical);
      setHreflang(canonical);
      upsertMeta("property", "og:url", canonical);
    } else {
      setCanonical(null);
      setHreflang(null);
      upsertMeta("property", "og:url", `${SITE_URL}/`);
    }
    setJsonLd(jsonLd || null);
  }, [title, description, keywords, canonical, robots, jsonLd]);

  return null;
}
