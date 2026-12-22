import { useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { SiteFooter, SiteNav } from "./chrome";
import { projectsData } from "./data/projects";
import { buildSolutionJsonLd } from "./data/seo";
import { getSolutionBySlug, SOLUTIONS, TARGET_REGIONS } from "./data/solutions";
import NotFoundPage from "./NotFoundPage";
import Seo from "./Seo";
import { SITE_URL, waLink } from "./site";

export default function SolutionPage() {
  const { slug } = useParams();
  const solution = getSolutionBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const jsonLd = useMemo(
    () => (solution ? buildSolutionJsonLd(solution) : null),
    [solution]
  );

  if (!solution) {
    return <NotFoundPage />;
  }

  const relatedProjects = solution.projectIds
    .map((id) => projectsData.find((p) => p.id === id))
    .filter(Boolean);

  const otherSolutions = SOLUTIONS.filter((s) => s.slug !== solution.slug);
  const waPrefill = `${waLink}?text=${encodeURIComponent(
    `Hi aisolhub, I need help with ${solution.shortTitle}.`
  )}`;

  return (
    <div className="sol-page">
      <Seo
        title={solution.title}
        description={solution.description}
        keywords={solution.keywords.join(", ")}
        canonical={`${SITE_URL}${solution.path}`}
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
            <span>{solution.shortTitle}</span>
          </nav>
          <p className="sol-kicker">{solution.kicker}</p>
          <h1>{solution.h1}</h1>
          <p className="sol-lead">{solution.lead}</p>
          <div className="sol-hero-actions">
            <a
              className="hvr-3 sol-btn-primary"
              href={waPrefill}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book Free 20 Minute Audit on WhatsApp
            </a>
            <Link className="hvr-4 sol-btn-ghost" to="/work">
              View {projectsData.length} Client Builds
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
        <section className="sol-section" aria-labelledby="sol-what-h">
          <div className="sol-sec-head">
            <p className="sol-sec-kicker">What we build &amp; fix</p>
            <h2 id="sol-what-h">{solution.shortTitle} deliverables</h2>
          </div>
          <div className="sol-grid">
            {solution.deliverables.map((item) => (
              <article key={item.title} className="sol-card">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="sol-section sol-split" aria-labelledby="sol-problems-h">
          <div className="sol-panel">
            <p className="sol-sec-kicker">Common bottlenecks we solve</p>
            <h2 id="sol-problems-h">When teams reach out to us</h2>
            <ul className="sol-list">
              {solution.problems.map((prob) => (
                <li key={prob}>{prob}</li>
              ))}
            </ul>
          </div>
          <div className="sol-panel sol-panel-dark">
            <p className="sol-sec-kicker">Global delivery</p>
            <h2>Built for US, UK, EU, AU, Saudi and UAE teams</h2>
            <p className="sol-panel-copy">
              We work directly over WhatsApp, Slack and quick screen share calls with founders, agencies and ops managers across six core markets with fixed scope, clear documentation and full source ownership.
            </p>
            <ul className="sol-geo-list">
              {TARGET_REGIONS.map((r) => (
                <li key={r.code}>
                  <Link to={r.path}>
                    <strong>{r.name}</strong>
                    <span>{r.hubs}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {relatedProjects.length > 0 && (
          <section className="sol-section" aria-labelledby="sol-proof-h">
            <div className="sol-sec-head">
              <p className="sol-sec-kicker">Client proof</p>
              <h2 id="sol-proof-h">Selected builds &amp; fixes</h2>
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

        <section className="sol-section" aria-labelledby="sol-faq-h">
          <div className="sol-sec-head">
            <p className="sol-sec-kicker">Questions</p>
            <h2 id="sol-faq-h">{solution.shortTitle} FAQ</h2>
          </div>
          <div className="sol-faq-list">
            {solution.faqs.map((item) => (
              <details key={item.q} className="sol-faq-item" open>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="sol-section" aria-labelledby="sol-more-h">
          <div className="sol-sec-head">
            <p className="sol-sec-kicker">More specialties</p>
            <h2 id="sol-more-h">Explore other AI &amp; engineering services</h2>
          </div>
          <div className="sol-more-grid">
            {otherSolutions.map((other) => (
              <Link key={other.slug} to={other.path} className="sol-more-card">
                <span className="sol-more-kicker">{other.kicker}</span>
                <strong>{other.shortTitle}</strong>
                <span>Learn more →</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="sol-cta-box">
          <div>
            <h2>Need help with {solution.shortTitle.toLowerCase()}?</h2>
            <p>
              Message us on WhatsApp with what you want built or fixed. We reply fast and send a clear fixed quote after a 20-minute audit.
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
