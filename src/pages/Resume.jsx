import headshot from "../assets/img/headshot.jpg";

export default function Resume() {
  const skills = [
    "ArcGIS",
    "QGIS",
    "Mapbox GL JS",
    "Leaflet",
    "PostGIS",
    "Python",
    "SQL",
    "TypeScript",
    "React",
    "Svelte",
    "Docker"
  ];

  return (
    <div className="about-page">
      <header className="page-hero about-hero">
        <div className="container">
          <div className="row g-5 align-items-end">
            <div className="col-12 col-lg-7">
              <p className="eyebrow">About &amp; contact</p>
              <h1 className="page-title">
                I map the systems behind everyday <em>decisions.</em>
              </h1>
              <p className="page-lead">
                Cartography &amp; GIS graduate student at UW–Madison, working at
                the intersection of spatial analysis, data engineering, and
                interface design.
              </p>
              <div className="hero-actions">
                <a
                  className="btn-brand"
                  href={`${import.meta.env.BASE_URL}file/Yufei_Xia.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View resume (PDF)
                  <i className="bi bi-arrow-up-right" aria-hidden="true" />
                </a>
                <a className="btn-ghost" href="mailto:yxia56@wisc.edu">
                  yxia56@wisc.edu
                </a>
              </div>
            </div>

            <div className="col-12 col-lg-5">
              <div className="bio-card">
                <img src={headshot} alt="Yufei Xia" />
                <div className="bio-card__caption">
                  <div>
                    <strong>Yufei Xia</strong>
                    <span>Madison, Wisconsin</span>
                  </div>
                  <span className="status-pill">
                    <i aria-hidden="true" /> Open to opportunities
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="about-content">
        <div className="container">
          <div className="row g-5">
            <div className="col-12 col-lg-7">
              <section className="about-section">
                <p className="eyebrow">Bio</p>
                <h2>From messy spatial data to useful interfaces.</h2>
                <div className="project-prose">
                  <p>
                    I&apos;m a Cartography &amp; GIS graduate student at the
                    University of Wisconsin–Madison. My work moves between
                    spatial databases, reproducible pipelines, cartographic
                    design, and interactive web mapping.
                  </p>
                  <p>
                    I care about tools that make analytical decisions easier to
                    inspect: maps that reveal assumptions, interfaces that show
                    uncertainty, and systems that support judgment rather than
                    replace it.
                  </p>
                </div>
              </section>

              <section className="about-section">
                <p className="eyebrow">Education</p>
                <div className="timeline">
                  <article className="timeline-item">
                    <div className="timeline-date">2025–2026</div>
                    <div>
                      <h3>University of Wisconsin–Madison</h3>
                      <p>M.S. in Cartography &amp; GIS</p>
                    </div>
                  </article>
                  <article className="timeline-item">
                    <div className="timeline-date">2019–2023</div>
                    <div>
                      <h3>University of Washington</h3>
                      <p>B.A. in Geography: Data Science</p>
                    </div>
                  </article>
                </div>
              </section>

              <section className="about-section">
                <p className="eyebrow">Experience</p>
                <div className="timeline">
                  <article className="timeline-item">
                    <div className="timeline-date">Jul 2026–Present</div>
                    <div>
                      <h3>TPM Intern · Lightwheel</h3>
                      <p className="timeline-location">
                        Shanghai, China · Embodied AI data &amp; evaluation
                        platform
                      </p>
                      <ul className="timeline-highlights">
                        <li>
                          Align algorithm and engineering teams on module
                          interfaces, input/output definitions, API
                          specifications, and quality requirements; coordinate
                          integration, validation, and production launch.
                        </li>
                        <li>
                          Investigate data production and delivery issues,
                          identify root causes, define remediation plans, and
                          drive cross-functional owners to closure.
                        </li>
                        <li>
                          Track project milestones, risks, and requirement
                          changes, escalating blockers and facilitating timely
                          decisions.
                        </li>
                        <li>
                          Translate business needs into toolchain upgrades while
                          maintaining data definitions, version control, and
                          data governance standards.
                        </li>
                      </ul>
                    </div>
                  </article>
                  <article className="timeline-item">
                    <div className="timeline-date">Summer 2025</div>
                    <div>
                      <h3>Data Engineering Intern · United Nations</h3>
                      <p>
                        Built reproducible analytical and geospatial pipelines,
                        with a focus on validation, institutional memory, and
                        decision-ready data products.
                      </p>
                    </div>
                  </article>
                  <article className="timeline-item">
                    <div className="timeline-date">2022–2023</div>
                    <div>
                      <h3>Front-end Developer · Humanistic GIS Lab</h3>
                      <p>
                        Contributed to a nationwide LGBTQ+ spaces database and
                        VGI platform spanning five decades of historical data.
                      </p>
                    </div>
                  </article>
                </div>
              </section>
            </div>

            <div className="col-12 col-lg-5">
              <aside className="about-sidebar">
                <section className="sidebar-panel">
                  <p className="eyebrow">Toolkit</p>
                  <div className="stack-list">
                    {skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </section>

                <section className="sidebar-panel">
                  <p className="eyebrow">Focus areas</p>
                  <ul className="focus-list">
                    <li>Decision-support cartography</li>
                    <li>Spatial data engineering</li>
                    <li>Web mapping interfaces</li>
                    <li>Transit &amp; accessibility analysis</li>
                    <li>Uncertainty communication</li>
                  </ul>
                </section>

                <section className="sidebar-panel contact-panel">
                  <p className="eyebrow">Contact</p>
                  <h3>Let&apos;s work on something spatial.</h3>
                  <a href="mailto:yxia56@wisc.edu">
                    yxia56@wisc.edu
                    <i className="bi bi-arrow-up-right" aria-hidden="true" />
                  </a>
                  <div className="contact-links">
                    <a
                      href="https://github.com/yufeix5"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                    <a
                      href="https://www.linkedin.com/in/yufei-xia-115b6a197"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
                    </a>
                  </div>
                </section>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
