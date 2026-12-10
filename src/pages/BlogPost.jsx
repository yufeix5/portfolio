import { Link, useParams } from "react-router-dom";
import { blogs } from "../data/blogs";
import { projects } from "../data/projects";

function ArticleBlock({ block }) {
  if (typeof block === "string") {
    return <p>{block}</p>;
  }

  switch (block.type) {
    case "lead":
      return <p className="article-lead">{block.text}</p>;
    case "h2":
      return <h2>{block.text}</h2>;
    case "quote":
      return (
        <blockquote>
          <p>{block.text}</p>
        </blockquote>
      );
    case "callout":
      return (
        <aside className="article-callout">
          <span className="eyebrow">{block.title}</span>
          <p>{block.text}</p>
        </aside>
      );
    case "list":
      return (
        <ul className="article-list">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "image":
      return (
        <figure className="article-figure">
          <img src={block.src} alt={block.alt} loading="lazy" />
          {block.caption && <figcaption>{block.caption}</figcaption>}
        </figure>
      );
    default:
      return block.text ? <p>{block.text}</p> : null;
  }
}

export default function BlogPost() {
  const { slug } = useParams();
  const post = blogs.find((item) => item.slug === slug);

  if (!post) {
    return (
      <div className="container page-hero">
        <p className="page-lead">Post not found.</p>
        <Link className="section-link" to="/blog">
          Back to writing <i className="bi bi-arrow-right" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  const relatedProject = projects.find(
    (project) => project.slug === post.relatedProject
  );

  return (
    <article className="article-page">
      <header className="article-header">
        <Link className="back-link" to="/blog">
          <i className="bi bi-arrow-left" aria-hidden="true" />
          All writing
        </Link>

        <div className="article-tags">
          {post.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <h1>{post.title}</h1>
        <p className="article-deck">{post.excerpt}</p>

        <div className="article-byline">
          <span>By Yufei Xia</span>
          <span>{post.date}</span>
          <span>{post.readingTime || "Essay"}</span>
        </div>
      </header>

      {post.cover && (
        <figure className="article-cover">
          <img src={post.cover} alt="" />
        </figure>
      )}

      <div className="article-content">
        {post.content.map((block, index) => (
          <ArticleBlock block={block} key={index} />
        ))}
      </div>

      {relatedProject && (
        <aside className="related-project">
          <div>
            <p className="eyebrow">Related project</p>
            <h2>{relatedProject.title}</h2>
            <p>{relatedProject.description}</p>
          </div>
          <Link className="btn-brand" to={`/works/${relatedProject.slug}`}>
            View project
            <i className="bi bi-arrow-up-right" aria-hidden="true" />
          </Link>
        </aside>
      )}
    </article>
  );
}
