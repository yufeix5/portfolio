import { Link } from "react-router-dom";
import { blogs } from "../data/blogs";

export default function Blog() {
  return (
    <>
      <header className="page-hero">
        <div className="container">
          <div className="row align-items-end g-4">
            <div className="col-12 col-lg-8">
              <p className="eyebrow">Field notes</p>
              <h1 className="page-title">
                Writing about <em>making maps.</em>
              </h1>
              <p className="page-lead">
                Notes on spatial systems, cartographic judgment, data
                engineering, and the choices behind an interface.
              </p>
            </div>
            <div className="col-12 col-lg-4">
              <div className="page-stat">
                <strong>{String(blogs.length).padStart(2, "0")}</strong>
                <span>essays on GIS practice, design, and decision support</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="writing-index">
        <div className="container">
          <div className="writing-list">
            {blogs.map((post, index) => (
              <Link
                className={`writing-list-card ${
                  index === 0 ? "writing-list-card--featured" : ""
                }`}
                to={`/blog/${post.slug}`}
                key={post.slug}
              >
                {post.cover ? (
                  <div className="writing-list-card__media">
                    <img
                      src={post.cover}
                      alt=""
                      loading={index === 0 ? "eager" : "lazy"}
                    />
                  </div>
                ) : (
                  <div className="writing-list-card__texture" aria-hidden="true">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span>FIELD NOTE</span>
                  </div>
                )}

                <div className="writing-list-card__body">
                  <div className="writing-card__meta">
                    <span>{post.date}</span>
                    <span>{post.readingTime || "Essay"}</span>
                  </div>
                  <div className="article-tags">
                    {post.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <h2>{post.title}</h2>
                  <p>{post.excerpt}</p>
                  <span className="writing-card__cta">
                    Read the story
                    <i className="bi bi-arrow-right" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
