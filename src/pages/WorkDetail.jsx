import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";

export default function WorkDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <div className="container page-hero">
        <p className="page-lead">Project not found.</p>
        <Link className="section-link" to="/works">
          Back to work <i className="bi bi-arrow-right" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  const hasLinks = Array.isArray(project.links) && project.links.length > 0;
  const hasImages = Array.isArray(project.images) && project.images.length > 0;
  const hasTools = Array.isArray(project.tools) && project.tools.length > 0;
  const hasFacts = Array.isArray(project.facts) && project.facts.length > 0;
  const isStatic = project.type === "Static Cartography";

  const paragraphs = String(project.writeup || "")
    .trim()
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <article className="work-detail">
      <header className="detail-hero">
        <div className="container">
          <Link className="back-link" to="/works">
            <i className="bi bi-arrow-left" aria-hidden="true" />
            All work
          </Link>

          <div className="detail-heading-grid">
            <div>
              <p className="eyebrow">
                {project.type} · {project.year}
              </p>
              <h1>{project.title}</h1>
              <p className="detail-lead">{project.description}</p>
            </div>

            <div className="detail-actions">
              {project.blogSlug && (
                <Link
                  className="btn-brand"
                  to={`/blog/${project.blogSlug}`}
                >
                  Read the build story
                  <i className="bi bi-arrow-right" aria-hidden="true" />
                </Link>
              )}
              {hasLinks &&
                project.links.map((link) => (
                  <a
                    className="btn-ghost"
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={link.label}
                  >
                    {link.label}
                    <i className="bi bi-arrow-up-right" aria-hidden="true" />
                  </a>
                ))}
            </div>
          </div>

          {project.cover && (
            <figure className="detail-cover">
              <img
                src={project.cover}
                alt={`${project.title} cover`}
                style={{ objectPosition: project.coverPosition || "center" }}
              />
            </figure>
          )}

          {hasFacts && (
            <div className="fact-grid">
              {project.facts.map((fact) => (
                <div className="fact" key={fact.label}>
                  <strong>{fact.value}</strong>
                  <span>{fact.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="container detail-content-grid">
        <aside className="detail-sidebar">
          <div className="sidebar-block">
            <span className="eyebrow">Role</span>
            <p>{project.role || "—"}</p>
          </div>
          <div className="sidebar-block">
            <span className="eyebrow">Context</span>
            <p>{project.lab || `${project.type} · ${project.year}`}</p>
          </div>
          {hasTools && (
            <div className="sidebar-block">
              <span className="eyebrow">Methods &amp; tools</span>
              <div className="stack-list">
                {project.tools.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
            </div>
          )}
        </aside>

        <div className="detail-main">
          <section>
            <p className="eyebrow">Project overview</p>
            <div className="project-prose">
              {paragraphs.length ? (
                paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))
              ) : (
                <p>Project details coming soon.</p>
              )}
            </div>
          </section>

          {hasImages && (
            <section className="gallery-section">
              <div className="gallery-heading">
                <div>
                  <p className="eyebrow">
                    {isStatic ? "The map" : "Interface & details"}
                  </p>
                  <h2>{isStatic ? "Cartographic output" : "Selected screens"}</h2>
                </div>
                {project.images.length > 1 && (
                  <span className="gallery-count">
                    {String(project.images.length).padStart(2, "0")} views
                  </span>
                )}
              </div>

              <div className="project-gallery">
                {project.images.map((src, index) => {
                  const layout = project.imageLayouts?.[index] || "standard";
                  const caption = project.imageCaptions?.[index];
                  return (
                    <figure
                      className={`gallery-item gallery-item--${layout}`}
                      key={src}
                    >
                      <a href={src} target="_blank" rel="noopener noreferrer">
                        <img
                          src={src}
                          alt={`${project.title} view ${index + 1}`}
                          loading={index === 0 ? "eager" : "lazy"}
                        />
                      </a>
                      {caption && <figcaption>{caption}</figcaption>}
                    </figure>
                  );
                })}
              </div>
            </section>
          )}

          <div className="detail-footer-cta">
            <div>
              <p className="eyebrow">Keep exploring</p>
              <h2>See more spatial work.</h2>
            </div>
            <Link className="btn-brand" to="/works">
              Back to portfolio
              <i className="bi bi-arrow-right" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
