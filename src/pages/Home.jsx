import { Link } from "react-router-dom";
import headshot from "../assets/img/headshot.jpg";
import FeaturedWorks from "../components/FeaturedWorks";
import FeaturedBlogs from "../components/FeaturedBlogs";
import { projects } from "../data/projects";

const capabilities = [
  {
    number: "01",
    title: "Spatial analysis",
    text: "PostGIS pipelines, network distances, transit models, and defensible scoring designed around real decisions."
  },
  {
    number: "02",
    title: "Web cartography",
    text: "Interactive maps with clear hierarchy, restrained color, and interfaces that explain rather than overwhelm."
  },
  {
    number: "03",
    title: "Decision support",
    text: "Tools that expose assumptions, uncertainty, and trade-offs so people can bring their own judgment."
  }
];

export default function Home() {
  const leadProject = projects.find(
    (project) => project.slug === "nyc-rental-context-explorer"
  );

  return (
    <>
      <header className="home-hero">
        <div className="container position-relative">
          <div className="row g-5 align-items-center">
            <div className="col-12 col-lg-5 hero-copy">
              <p className="eyebrow hero-eyebrow">
                <span className="status-dot" aria-hidden="true" />
                Cartography, GIS &amp; data engineering
              </p>

              <h1 className="hero-title">
                Maps that make complex decisions <em>legible.</em>
              </h1>

              <p className="hero-lead">
                I&apos;m Yufei Xia, a Cartography &amp; GIS graduate student at
                UW–Madison. I build spatial data products that turn layered
                evidence into clear, human-scale choices.
              </p>

              <div className="hero-actions">
                <Link className="btn-brand" to="/works">
                  Explore selected work
                  <i className="bi bi-arrow-down-right" aria-hidden="true" />
                </Link>
                <Link className="btn-ghost" to="/resume">
                  About me
                </Link>
              </div>

              <div className="hero-meta">
                <div>
                  <strong>UW–Madison</strong>
                  <span>MS Cartography &amp; GIS</span>
                </div>
                <div>
                  <strong>GIS + code</strong>
                  <span>Analysis to interface</span>
                </div>
                <div className="hero-headshot-meta">
                  <img src={headshot} alt="Yufei Xia" />
                  <span>Madison, Wisconsin</span>
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-7">
              <Link
                className="hero-project-link"
                to={`/works/${leadProject.slug}`}
                aria-label="View NYC Rental Context Explorer project"
              >
                <div className="browser-frame">
                  <div className="browser-bar" aria-hidden="true">
                    <span className="browser-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="browser-address">
                      nyc-rental-context-explorer
                    </span>
                    <span className="browser-tag">GIS practicum</span>
                  </div>
                  <div className="browser-media">
                    <img
                      src={leadProject.cover}
                      alt="NYC Rental Context Explorer interface"
                    />
                  </div>
                </div>

                <div className="hero-project-caption">
                  <div>
                    <p className="eyebrow">Featured project · 2026</p>
                    <h2>NYC Rental Context Explorer</h2>
                    <p>
                      Plain-language rental search with explainable scoring,
                      real walking distances, and neighborhood evidence.
                    </p>
                  </div>
                  <span className="round-arrow" aria-hidden="true">
                    <i className="bi bi-arrow-up-right" />
                  </span>
                </div>

                <div className="floating-proof">
                  <strong>3,631</strong>
                  <span>buildings scored</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section className="capability-section">
        <div className="container">
          <div className="section-heading section-heading--split">
            <div>
              <p className="eyebrow">How I work</p>
              <h2>Analysis is only useful when someone can act on it.</h2>
            </div>
            <p className="section-intro">
              I work across the full path from data engineering to cartographic
              design—keeping the analytical logic visible at every step.
            </p>
          </div>

          <div className="capability-grid">
            {capabilities.map((item) => (
              <article className="capability-card" key={item.number}>
                <span className="capability-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FeaturedWorks limit={3} />
      <FeaturedBlogs limit={2} />
    </>
  );
}
