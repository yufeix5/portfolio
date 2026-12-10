import { useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";

export default function Works() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...new Set(projects.map((project) => project.type))];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.type === filter);

  return (
    <>
      <header className="page-hero">
        <div className="container">
          <div className="row align-items-end g-4">
            <div className="col-12 col-lg-8">
              <p className="eyebrow">Portfolio · 2022–2026</p>
              <h1 className="page-title">
                Selected <em>work.</em>
              </h1>
              <p className="page-lead">
                Interactive tools, cartographic experiments, and spatial
                systems built to answer a question—not just display a layer.
              </p>
            </div>
            <div className="col-12 col-lg-4">
              <div className="page-stat">
                <strong>{String(projects.length).padStart(2, "0")}</strong>
                <span>projects across mapping, analysis, and interface design</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="works-index">
        <div className="container">
          <div className="filter-row" aria-label="Filter projects">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`filter-pill ${filter === category ? "active" : ""}`}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>

          <div className="works-grid">
            {filteredProjects.map((project, index) => (
              <Link
                to={`/works/${project.slug}`}
                className="works-grid-card"
                key={project.slug}
              >
                <div className="works-grid-card__media">
                  {project.cover ? (
                    <img
                      src={project.cover}
                      alt={project.title}
                      loading={index < 3 ? "eager" : "lazy"}
                      style={{
                        objectPosition: project.coverPosition || "center"
                      }}
                    />
                  ) : (
                    <div className="works-grid-card__placeholder">
                      {project.type}
                    </div>
                  )}
                  <span className="works-grid-card__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="works-grid-card__body">
                  <div className="project-card__meta">
                    <span>{project.type}</span>
                    <span>{project.year}</span>
                  </div>
                  <h2>{project.title}</h2>
                  <p>{project.description}</p>
                  <span className="project-card__cta">
                    View project
                    <i className="bi bi-arrow-up-right" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <p className="empty-state">No projects in this category yet.</p>
          )}
        </div>
      </section>
    </>
  );
}
