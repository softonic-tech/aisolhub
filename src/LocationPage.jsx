import { useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { SiteFooter, SiteNav } from "./chrome";
import { getLocationBySlug, LOCATIONS } from "./data/locations";
import { projectsData } from "./data/projects";
import { buildLocationJsonLd } from "./data/seo";
import { SOLUTIONS } from "./data/solutions";
import NotFoundPage from "./NotFoundPage";
import Seo from "./Seo";
import { SITE_URL, waLink } from "./site";

export default function LocationPage() {
  const { slug } = useParams();
  const location = getLocationBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const jsonLd = useMemo(
    () => (location ? buildLocationJsonLd(location) : null),
    [location]
  );

  if (!location) {
    return <NotFoundPage />;
  }

  const relatedProjects = location.projectIds
    .map((id) => projectsData.find((p) => p.id === id))
    .filter(Boolean);

  const otherLocations = LOCATIONS.filter((l) => l.slug !== location.slug);
  const waPrefill = `${waLink}?text=${encodeURIComponent(
    `Hi aisolhub, I am reaching out from ${location.country} and need help with AI services or fixes.`
  )}`;

  return (
    <div className="sol-page">
      <Seo
        title={location.title}
        description={location.description}
        keywords={location.keywords.join(", ")}
        canonical={`${SITE_URL}${location.path}`}
        jsonLd={jsonLd}
      />

      <header className="sol-top">
        <SiteNav variant="services" />
        <div className="sol-hero">
          <nav className="sol-crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/services">Services</Link>
            <span aria-hidden="true">/</span>
            <span>{location.shortName}</span>
          </nav>
          <p className="sol-kicker">{location.kicker}</p>
          <h1>{location.h1}</h1>
          <p className="sol-lead">{location.lead}</p>
          <div className="sol-hero-actions">
            <a
              className="hvr-3 sol-btn-primary"
              href={waPrefill}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book Free 20 Minute Audit on WhatsApp
            </a>
            <Link className="hvr-4 sol-btn-ghost" to="/services">
              Explore All Services
            </Link>
          </div>
          <div className="sol-region-bar" aria-label={`Key hubs in ${location.country}`}>
            <span className="sol-region-label">Key hubs:</span>
            {location.cities.map((city) => (
              <span key={city} className="sol-region-pill">
                {city}
              </span>
            ))}
          </div>
        </div>
      </header>

      <main id="main" className="sol-main">
        <section className="sol-section" aria-labelledby="loc-hi-h">
          <div className="sol-sec-head">
            <p className="sol-sec-kicker">Regional focus</p>
            <h2 id="loc-hi-h">How we help teams in {location.country}</h2>
          </div>
          <div className="sol-grid">
            {location.highlights.map((item) => (
              <article key={item.title} className="sol-card">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="sol-section" aria-labelledby="loc-svc-h">
          <div className="sol-sec-head">
            <p className="sol-sec-kicker">Available services</p>
            <h2 id="loc-svc-h">AI services and technical fixes in {location.country}</h2>
          </div>
          <div className="sol-more-grid">
            {SOLUTIONS.map((sol) => (
              <Link key={sol.slug} to={sol.path} className="sol-more-card">
                <span className="sol-more-kicker">{sol.kicker}</span>
                <strong>{sol.shortTitle}</strong>
                <span>Explore service →</span>
              </Link>
            ))}
          </div>
        </section>

        {relatedProjects.length > 0 && (
          <section className="sol-section" aria-labelledby="loc-proof-h">
            <div className="sol-sec-head">
              <p className="sol-sec-kicker">Client proof</p>
              <h2 id="loc-proof-h">Shipped builds and automations</h2>
            </div>
            <div className="sol-proof-grid">
              {relatedProjects.map((p) => (
                <article key={p.id} className="sol-proof-card">
                  <span className="sol-proof-cat">{p.sector}</span>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <div className="sol-proof-foot">
                    <span>{p.summary}</span>
                    {p.liveUrl ? (
                      <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                        Live site ↗
                      </a>
                    ) : (
                      <Link to="/work">See work →</Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="sol-section" aria-labelledby="loc-faq-h">
          <div className="sol-sec-head">
            <p className="sol-sec-kicker">Questions</p>
            <h2 id="loc-faq-h">Common questions from {location.country} clients</h2>
          </div>
          <div className="sol-faq-list">
            {location.faqs.map((item) => (
              <details key={item.q} className="sol-faq-item" open>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="sol-section" aria-labelledby="loc-other-h">
          <div className="sol-sec-head">
            <p className="sol-sec-kicker">Other regions we serve</p>
            <h2 id="loc-other-h">Explore our other regional hubs</h2>
          </div>
          <div className="sol-region-links">
            {otherLocations.map((loc) => (
              <Link key={loc.slug} to={loc.path} className="sol-more-card">
                <span className="sol-more-kicker">Regional hub</span>
                <strong>{loc.shortName}</strong>
                <span>View {loc.shortName} services →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="sol-cta-box">
          <div>
            <h2>Need AI services or urgent fixes in {location.country}?</h2>
            <p>
              Message us on WhatsApp with what you want built or fixed. We reply fast and send a clear fixed quote after a free 20 minute audit.
            </p>
          </div>
          <a
            className="hvr-3 sol-btn-primary"
            href={waPrefill}
            target="_blank"
            rel="noopener noreferrer"
          >
            Start Free Audit on WhatsApp
          </a>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
