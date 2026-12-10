export default function Footer() {
  return (
    <footer className="site-footer mt-auto">
      <div className="container">
        <div className="footer-cta">
          <div>
            <p className="footer-eyebrow">Have a spatial problem?</p>
            <h2>Let&apos;s make it legible.</h2>
          </div>
          <a className="footer-email" href="mailto:yxia56@wisc.edu">
            yxia56@wisc.edu
            <i className="bi bi-arrow-up-right" aria-hidden="true" />
          </a>
        </div>

        <div className="footer-bottom">
          <div>
            <span>© {new Date().getFullYear()} Yufei Xia</span>
            <span className="footer-dot" aria-hidden="true" />
            <span>Madison, WI</span>
          </div>

          <div className="footer-links">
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
            <a href="mailto:yxia56@wisc.edu">Email</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
