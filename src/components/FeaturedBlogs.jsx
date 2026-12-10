import { Link } from "react-router-dom";
import { blogs } from "../data/blogs";

export default function FeaturedBlogs({ limit = 2 }) {
  const items = blogs.slice(0, limit);

  return (
    <section className="content-section writing-preview-section">
      <div className="container">
        <div className="section-heading section-heading--split">
          <div>
            <p className="eyebrow">Notes from the making</p>
            <h2>Writing about maps, systems, and decisions.</h2>
          </div>
          <Link className="section-link" to="/blog">
            All writing <i className="bi bi-arrow-right" aria-hidden="true" />
          </Link>
        </div>

        <div className="writing-preview-grid">
          {items.map((post, index) => (
            <Link
              className={`writing-card ${index === 0 ? "writing-card--lead" : ""} ${
                post.cover ? "" : "writing-card--text"
              }`}
              to={`/blog/${post.slug}`}
              key={post.slug}
            >
              {post.cover ? (
                <div className="writing-card__media">
                  <img src={post.cover} alt="" loading="lazy" />
                </div>
              ) : (
                <div className="writing-card__texture" aria-hidden="true">
                  <span>FIELD</span>
                  <span>NOTES</span>
                </div>
              )}

              <div className="writing-card__body">
                <div className="writing-card__meta">
                  <span>{post.tags?.[0]}</span>
                  <span>{post.readingTime || post.date}</span>
                </div>
                <h3>{post.title}</h3>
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
  );
}
