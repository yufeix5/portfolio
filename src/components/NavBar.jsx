import { NavLink } from "react-router-dom";

export default function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-minimal sticky-top">
      <div className="container">
        <NavLink className="navbar-brand portfolio-brand" to="/">
          <span className="brand-mark" aria-hidden="true">
            <span>Y</span>
            <span>X</span>
          </span>
          <span className="brand-copy">
            <span className="brand-title">Yufei Xia</span>
            <span className="brand-subtitle">Cartography · GIS · Data</span>
          </span>
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
          aria-controls="nav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div id="nav" className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" end>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/works">
                Work
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/blog">
                Writing
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/resume">
                About
              </NavLink>
            </li>
            <li className="nav-item nav-resume-item">
              <a
                className="nav-link nav-resume"
                href={`${import.meta.env.BASE_URL}file/Yufei_Xia.pdf`}
                download
              >
                Resume <i className="bi bi-arrow-down-right" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
