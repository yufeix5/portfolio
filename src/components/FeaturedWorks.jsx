import { Link } from "react-router-dom";
import { projects } from "../data/projects";

export default function FeaturedWorks({ limit = 3 }) {
  const featured = projects.filter((project) => project.featured).slice(0, limit);

  return (
    <section className="content-section featured-works-section">
      <div className="container">
        <div className="section-heading section-heading--split">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2>Maps, interfaces, and spatial systems.</h2>
          </div>
          <Link className="section-link" to="/works">
            All projects <i className="bi bi-arrow-right" aria-hidden="true" />
          </Link>
        </div>

        <div className="featured-works-grid">
          {featured.map((project, index) => (
            <Link
              className={`project-card ${
                index === 0 ? "project-card--lead" : ""
              }`}
              to={`/works/${project.slug}`}
              key={project.slug}
            >
              <div className="project-card__media">
                <img
                  src={project.cover}
                  alt={project.title}
                  style={{
                    objectPosition: project.coverPosition || "center"
                  }}
                  loading={index === 0 ? "eager" : "lazy"}
                />
                <span className="project-card__type">{project.type}</span>
              </div>

              <div className="project-card__body">
                <div className="project-card__meta">
                  <span>{project.year}</span>
                  <span>{project.role}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <span className="project-card__cta">
                  View project
                  <i className="bi bi-arrow-up-right" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
