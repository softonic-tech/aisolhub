import { useEffect } from "react";
import { Link } from "react-router-dom";
import { SiteFooter, SiteNav } from "./chrome";
import { servicesJsonLd } from "./data/seo";
import { SOLUTIONS, TARGET_REGIONS } from "./data/solutions";
import { projectsData } from "./data/projects";
import Seo from "./Seo";
import { HOME_KEYWORDS, SERVICES_DESC, SERVICES_TITLE, SITE_URL, waLink } from "./site";

export default function ServicesPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="sol-page">
      <Seo
        title={SERVICES_TITLE}
        description={SERVICES_DESC}
        keywords={HOME_KEYWORDS}
        canonical={`${SITE_URL}/services`}
        jsonLd={servicesJsonLd}
      />

      <header className="sol-top">
        <SiteNav variant="services" />
        <div className="sol-hero">
          <nav className="sol-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Services</span>
          </nav>
          <p className="sol-kicker">AI Solution Hub Services</p>
          <h1>AI services, custom AI software and rapid technical fixes.</h1>
          <p className="sol-lead">
            Choose a dedicated engineering hub below for AI agents, WhatsApp chatbots, AI voice receptionists, custom AI websites and apps, GoHighLevel and CRM fixes, hosting server repair or research peptide ecommerce builds.
          </p>
          <div className="sol-hero-actions">
            <a
              className="hvr-3 sol-btn-primary"
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book Free 20 Minute Audit on WhatsApp
            </a>
            <Link className="hvr-4 sol-btn-ghost" to="/work">
              See {projectsData.length} Client Builds
            </Link>
          </div>
          <div className="sol-region-bar" aria-label="Countries served">
            <span className="sol-region-label">Serving:</span>
            {TARGET_REGIONS.map((r) => (
              <Link key={r.code} to={r.path} className="sol-region-pill">
                {r.name}
              </Link>
            ))}
          </div>
        </div>
      </header>

      <main id="main" className="sol-main">
        <section className="sol-section" aria-labelledby="all-svc-h">
          <div className="sol-sec-head">
            <p className="sol-sec-kicker">All specialties</p>
            <h2 id="all-svc-h">Dedicated service hubs</h2>
          </div>
          <div className="spec-grid">
            {SOLUTIONS.map((sol) => (
              <Link key={sol.slug} to={sol.path} className="spec-card">
                <span className="spec-kicker">{sol.kicker}</span>
                <h3>{sol.shortTitle}</h3>
                <p>{sol.description}</p>
                <span className="spec-link">Open service page →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="sol-section" aria-labelledby="svc-regions-h">
          <div className="spec-regions">
            <div className="spec-regions-head">
              <span>Global delivery</span>
              <strong id="svc-regions-h">Remote engineering across 6 core markets</strong>
            </div>
            <div className="spec-regions-grid">
              {TARGET_REGIONS.map((region) => (
                <Link key={region.code} to={region.path} className="spec-region-item">
                  <strong>{region.name}</strong>
                  <span>{region.hubs}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="sol-cta-box">
          <div>
            <h2>Not sure which service fits your stack?</h2>
            <p>
              Send us a quick message on WhatsApp describing what you want built or fixed. We’ll map it out on a free 20-minute call and give you a fixed quote.
            </p>
          </div>
          <a
            className="hvr-3 sol-btn-primary"
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp →
          </a>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
