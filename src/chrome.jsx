import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { getHomeCopy } from "./data/homeI18n";
import { LOCALE_PAGES, SUPPORTED_LOCALES } from "./data/locales";
import { SOLUTIONS, TARGET_REGIONS } from "./data/solutions";
import { s } from "./styleInline";
import { waLink, CV_URL } from "./site";

function LocaleFlag({ code }) {
  switch (code) {
    case "ar":
      return (
        <svg className="lang-flag" viewBox="0 0 24 16" width="18" height="12" aria-hidden="true">
          <rect width="24" height="16" fill="#006C35" />
          <path d="M5.5 6.4h13M7 8.4h10M6.5 11.4h11" stroke="#fff" strokeWidth="1.35" strokeLinecap="round" />
          <path d="M15.8 11.4l2.2-1.1" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case "es":
      return (
        <svg className="lang-flag" viewBox="0 0 24 16" width="18" height="12" aria-hidden="true">
          <rect width="24" height="16" fill="#AA151B" />
          <rect y="4" width="24" height="8" fill="#F1BF00" />
          <rect x="6" y="6" width="3" height="4" rx="0.6" fill="#AA151B" />
        </svg>
      );
    case "fr":
      return (
        <svg className="lang-flag" viewBox="0 0 24 16" width="18" height="12" aria-hidden="true">
          <rect width="8" height="16" fill="#0055A4" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#EF4135" />
        </svg>
      );
    case "de":
      return (
        <svg className="lang-flag" viewBox="0 0 24 16" width="18" height="12" aria-hidden="true">
          <rect width="24" height="5.34" fill="#111111" />
          <rect y="5.33" width="24" height="5.34" fill="#DD0000" />
          <rect y="10.66" width="24" height="5.34" fill="#FFCE00" />
        </svg>
      );
    case "sv":
      return (
        <svg className="lang-flag" viewBox="0 0 24 16" width="18" height="12" aria-hidden="true">
          <rect width="24" height="16" fill="#006AA7" />
          <rect x="7" width="3.2" height="16" fill="#FECC00" />
          <rect y="6.4" width="24" height="3.2" fill="#FECC00" />
        </svg>
      );
    default:
      return (
        <svg className="lang-flag" viewBox="0 0 24 16" width="18" height="12" aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <path d="M0 1.2h24M0 3.7h24M0 6.2h24M0 8.7h24M0 11.2h24M0 13.7h24" stroke="#B22234" strokeWidth="1.35" />
          <rect width="10.5" height="8.6" fill="#3C3B6E" />
          <g fill="#FFFFFF">
            <circle cx="2.2" cy="2" r="0.65" /><circle cx="5.2" cy="2" r="0.65" /><circle cx="8.2" cy="2" r="0.65" />
            <circle cx="3.7" cy="4.3" r="0.65" /><circle cx="6.7" cy="4.3" r="0.65" />
            <circle cx="2.2" cy="6.6" r="0.65" /><circle cx="5.2" cy="6.6" r="0.65" /><circle cx="8.2" cy="6.6" r="0.65" />
          </g>
        </svg>
      );
  }
}

function LanguageDropdown({ activeLocale = "en", className = "" }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const current = SUPPORTED_LOCALES.find((l) => l.code === activeLocale) || SUPPORTED_LOCALES[0];

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className={`lang-dd ${className}`}>
      <button
        type="button"
        className="lang-dd-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Choose language (${current.nativeName})`}
        onClick={() => setOpen((v) => !v)}
      >
        <LocaleFlag code={current.code} />
        <span className="lang-dd-code">{current.label}</span>
        <svg className={`lang-dd-chev${open ? " is-open" : ""}`} viewBox="0 0 12 12" width="11" height="11" aria-hidden="true">
          <path d="M2.5 4.25L6 7.75l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <ul
        className={`lang-dd-menu${open ? " is-open" : ""}`}
        role="listbox"
        aria-label="Languages"
        aria-hidden={!open}
      >
        {SUPPORTED_LOCALES.map((loc) => {
          const active = loc.code === current.code;
          return (
            <li key={loc.code} role="option" aria-selected={active}>
              <Link
                to={loc.path}
                hrefLang={loc.code}
                tabIndex={open ? 0 : -1}
                className={`lang-dd-item${active ? " is-active" : ""}`}
                onClick={() => setOpen(false)}
              >
                <LocaleFlag code={loc.code} />
                <span className="lang-dd-name">{loc.nativeName}</span>
                <span className="lang-dd-short">{loc.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function BrandMark({ size = 34 }) {
  return (
    <svg className="brand-mark" viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <g fill="#7ea7d8" transform="translate(24 24) rotate(-34)">
        <rect x="-7.2" y="-13.6" width="26.4" height="9.4" rx="4.7" />
        <rect x="-19.2" y="4.2" width="26.4" height="9.4" rx="4.7" />
      </g>
    </svg>
  );
}

// Google-safe browser language suggestion banner (never forces redirects on Googlebot)
export function LanguageBanner() {
  const [suggested, setSuggested] = useState(null);

  useEffect(() => {
    try {
      if (localStorage.getItem("aisolhub_lang_dismissed") === "1") return;
      const langs = navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language || ""];
      for (const raw of langs) {
        const prefix = String(raw).toLowerCase().split("-")[0];
        if (prefix === "en") return;
        if (LOCALE_PAGES[prefix]) {
          setSuggested(LOCALE_PAGES[prefix]);
          return;
        }
      }
    } catch {
      // Ignore storage/navigator restrictions
    }
  }, []);

  if (!suggested) return null;

  const dismiss = () => {
    try {
      localStorage.setItem("aisolhub_lang_dismissed", "1");
    } catch {
      // Ignore
    }
    setSuggested(null);
  };

  return (
    <div className="lang-banner" dir={suggested.dir} role="region" aria-label="Language suggestion">
      <div className="lang-banner-inner">
        <span>{suggested.bannerPrompt}</span>
        <div className="lang-banner-actions">
          <Link to={suggested.path} className="lang-banner-btn">
            <LocaleFlag code={suggested.code} />
            <span>{suggested.bannerCta}</span>
          </Link>
          <button
            type="button"
            className="lang-banner-close"
            onClick={dismiss}
            aria-label="Stay on English version"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}

export function SiteNav({ variant = "home", activeLocale = "en" }) {
  const home = variant === "home";
  const services = variant === "services";
  const work = variant === "work";
  const link = (hash) => (home ? hash : `/${hash}`);
  const nav = getHomeCopy(activeLocale).nav;

  return (
    <nav data-screen-label="Nav" dir="ltr" style={s("position: relative; z-index: 20; max-width: 1200px; margin: 0 auto; padding: 22px 32px; display: flex; align-items: center; justify-content: space-between; gap: 24px;")}>
      <a className="brand-logo" href={home ? "#home" : "/"} aria-label="AI Solution Hub (aisolhub)">
        <BrandMark />
        <span className="brand-word">aisolhub</span>
        <span className="sr-only">, AI Solution Hub</span>
      </a>
      <div data-m-nav="1" style={s("display: flex; gap: 24px; align-items: center; font-size: 15px;")}>
        <Link className="hvr-1" to="/services" style={s(services ? "color: #f5f6f7;" : "color: #b6bac1;")}>{nav.services}</Link>
        <a className="hvr-1" href={link("#process")} style={s("color: #b6bac1;")}>{nav.process}</a>
        <Link className="hvr-1" to="/work" style={s(work ? "color: #f5f6f7;" : "color: #b6bac1;")}>{nav.work}</Link>
        <a className="hvr-1" href={link("#faq")} style={s("color: #b6bac1;")}>{nav.faq}</a>
        <LanguageDropdown activeLocale={activeLocale} className="lang-dd-desktop" />
        <a className="hvr-2" href={waLink} target="_blank" rel="noopener noreferrer" style={s("color: #ffffff; background: #2e5e9e; padding: 10px 20px; border-radius: 8px; font-weight: 600;")}>{nav.wa}</a>
      </div>
      <div className="nav-mobile-right">
        <LanguageDropdown activeLocale={activeLocale} className="lang-dd-mobile" />
      </div>
    </nav>
  );
}

export function MobileDock() {
  const { pathname, hash } = useLocation();
  const localeMatch = SUPPORTED_LOCALES.find((l) => l.path !== "/" && pathname === l.path);
  const activeLocale = localeMatch ? localeMatch.code : "en";
  const homePath = localeMatch ? localeMatch.path : "/";
  const isHomePath = pathname === "/" || Boolean(localeMatch);
  const isServices = pathname === "/services" || pathname.startsWith("/services/");
  const isWork = pathname === "/work";
  const isContact = hash === "#contact";
  const isHome = isHomePath && !isContact;
  const nav = getHomeCopy(activeLocale).nav;

  const onHomeClick = (e) => {
    if (isHomePath) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", homePath);
    }
  };

  const onContactClick = (e) => {
    if (isHomePath) {
      const el = document.getElementById("contact");
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth" });
        window.history.replaceState(null, "", `${homePath}#contact`);
      }
    }
  };

  const dock = (
    <>
      <a
        className="mobile-wa-fab"
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" aria-hidden="true">
          <path
            d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.28-1.38a9.87 9.87 0 0 0 4.76 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01z"
            fill="#ffffff"
          />
          <path
            d="M16.63 14.43c-.22-.11-1.3-.64-1.5-.71-.2-.08-.35-.11-.5.11-.15.22-.57.71-.7.86-.13.15-.26.16-.48.05-.22-.11-.93-.34-1.77-1.09-.65-.58-1.09-1.3-1.22-1.52-.13-.22-.01-.34.1-.45.1-.1.22-.26.33-.39.11-.13.15-.22.22-.37.07-.15.04-.28-.02-.39-.06-.11-.5-1.2-.68-1.65-.18-.43-.36-.37-.5-.38h-.43c-.15 0-.39.06-.59.28-.2.22-.77.75-.77 1.82s.79 2.11.9 2.26c.11.15 1.55 2.37 3.76 3.32 1.4.6 1.95.65 2.65.55.4-.06 1.3-.53 1.48-1.04.18-.51.18-.95.13-1.04-.05-.1-.2-.15-.42-.26z"
            fill="#25D366"
          />
        </svg>
      </a>

      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        <Link to={homePath} onClick={onHomeClick} className={`mbn-item${isHome ? " is-active" : ""}`}>
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3.5 10.5 12 3.5l8.5 7" />
            <path d="M6 9.5V20h12V9.5" />
          </svg>
          <span>{nav.home}</span>
        </Link>
        <Link to="/services" className={`mbn-item${isServices ? " is-active" : ""}`}>
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="3" width="7" height="7" rx="1.5" />
            <rect x="14" y="3" width="7" height="7" rx="1.5" />
            <rect x="3" y="14" width="7" height="7" rx="1.5" />
            <rect x="14" y="14" width="7" height="7" rx="1.5" />
          </svg>
          <span>{nav.services}</span>
        </Link>
        <Link to="/work" className={`mbn-item${isWork ? " is-active" : ""}`}>
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2.5" y="6.5" width="19" height="13" rx="2.5" />
            <path d="M8.5 6.5V5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5" />
            <path d="M2.5 11.5h19" />
          </svg>
          <span>{nav.work}</span>
        </Link>
        <Link
          to={isHomePath ? `${homePath}#contact` : "/#contact"}
          onClick={onContactClick}
          className={`mbn-item${isContact ? " is-active" : ""}`}
        >
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2.5" />
            <path d="m4 7 8 6 8-6" />
          </svg>
          <span>{nav.contact}</span>
        </Link>
      </nav>
    </>
  );

  return typeof document !== "undefined" ? createPortal(dock, document.body) : dock;
}

export function SiteFooter({ localeCode = "en" }) {
  const copy = getHomeCopy(localeCode);
  const foot = copy.footer;
  const nav = copy.nav;
  return (
    <footer className="site-foot" dir="ltr">
      <div className="site-foot-grid">
        <div className="site-foot-brand">
          <a className="brand-logo brand-logo-sm" href="/" aria-label="AI Solution Hub (aisolhub) home">
            <BrandMark size={28} />
            <span className="brand-word">aisolhub</span>
            <span className="sr-only">, AI Solution Hub</span>
          </a>
          <p className="site-foot-desc">{foot.desc}</p>
          <div className="site-foot-social">
            <a className="footer-icon" href="https://www.linkedin.com/in/aisolhub" target="_blank" rel="me noopener noreferrer" aria-label="aisolhub on LinkedIn">
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22 0H2C.9 0 0 .9 0 2v20c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2V2c0-1.1-.9-2-2-2z" /></svg>
            </a>
            <a className="footer-icon footer-cv" href={CV_URL} target="_blank" rel="noopener noreferrer" aria-label="Download CV">
              CV
            </a>
            <a className="footer-wa hvr-7" href={waLink} target="_blank" rel="noopener noreferrer">
              {foot.wa}
            </a>
          </div>
          <nav className="site-foot-langs" aria-label="Languages">
            {SUPPORTED_LOCALES.map((loc) => (
              <Link
                key={loc.code}
                to={loc.path}
                hrefLang={loc.code}
                className={loc.code === localeCode ? "is-on" : undefined}
              >
                <LocaleFlag code={loc.code} />
                <span>{loc.nativeName}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="site-foot-cols">
          <div className="site-foot-col">
            <span className="site-foot-heading">{foot.studio}</span>
            <nav className="site-foot-list" aria-label="Footer navigation">
              <Link to="/">{nav.home}</Link>
              <Link to="/services">{nav.services}</Link>
              <Link to="/work">{nav.work}</Link>
              <a href="/#faq">{nav.faq}</a>
              <a href="/#contact">{nav.contact}</a>
            </nav>
          </div>

          <div className="site-foot-col">
            <span className="site-foot-heading">{foot.solutions}</span>
            <nav className="site-foot-list" aria-label="AI and engineering services">
              {SOLUTIONS.slice(0, 5).map((sol) => (
                <Link key={sol.slug} to={sol.path}>
                  {sol.shortTitle}
                </Link>
              ))}
              <Link to="/services">{foot.viewAll}</Link>
            </nav>
          </div>

          <div className="site-foot-col">
            <span className="site-foot-heading">{foot.regions}</span>
            <nav className="site-foot-list" aria-label="Countries we serve">
              {TARGET_REGIONS.map((region) => (
                <Link key={region.code} to={region.path}>
                  {region.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>

      <div className="site-foot-bottom">
        <div className="site-foot-copy">{foot.copy}</div>
        <p className="site-foot-regions">
          US · UK · Spain · France · Germany · Sweden · Australia · Saudi Arabia · UAE
        </p>
      </div>
    </footer>
  );
}
