import "./Navbar.css";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
  }, [isOpen]);

  const isActive = (path) => location.pathname === path ? "active" : "";

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""} ${isOpen ? "menu-open" : ""}`}>
      <div className="navbar-inner">
        <div className="nav-left">
          <Link to="/" onClick={() => setIsOpen(false)} className="logo-wrap">
           <a href=""> <div className="logo-icon">L</div>
            <span className="logo-text">Lohith</span></a>
          </Link>
        </div>

        <div className="nav-center-desktop">
          <div className="nav-center-pill">
            <Link to="/about" className={`nav-pill ${isActive("/about")}`}>About</Link>
            <Link to="/skills" className={`nav-pill ${isActive("/skills")}`}>Skills</Link>
            <Link to="/contact" className={`nav-pill ${isActive("/contact")}`}>Contact</Link>
          </div>
        </div>

        <div className="nav-right">
          <div className="social-icons-desktop">
            <a className="nav-icon" href="https://github.com/lohithvu" target="_blank" rel="noreferrer"><i className="ri-github-line"></i></a>
            <a className="nav-icon" href="mailto:lohivu999@gmail.com"><i className="ri-mail-line"></i></a>
          </div>
          <button
            className={`hamburger ${isOpen ? "active" : ""}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            <span></span>
            <span></span>
          </button>

        </div>
      </div>

      {/* 📱 3D ANIMATED PREMIUM OVERLAY */}
      <div className={`nav-menu-overlay ${isOpen ? "is-open" : ""}`}>
        <div className="menu-inner">
          <div className="menu-header-mobile">
            <p className="menu-sub">↪ NAVIGATE</p>

            {/* CLOSE BUTTON */}
            <button
              className="menu-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
            >
              <span></span>
              <span></span>
            </button>
          </div>


          <div className="nav-links-mobile">
            {[
              { path: "/about", label: "About" },
              { path: "/skills", label: "Skills" },
              { path: "/contact", label: "Contact" }
            ].map((link, index) => (
              <Link
                key={link.path}
                to={link.path}
                className={`mob-link ${isActive(link.path)}`}
                onClick={() => setIsOpen(false)}
                style={{ "--i": index }}
              >
                <span className="link-text-wrapper">
                  <span className="text">{link.label}</span>
                  <span className="link-hover-bg">{link.label}</span>
                </span>

                <span className="link-dot"></span>
              </Link>
            ))}
          </div>

          <div className="menu-footer-mobile">
            <div className="footer-section">
              <span className="footer-head">SOCIALS</span>
              <div className="footer-flex">
                <a href="https://github.com/lohithvu">Github</a>
              </div>
            </div>
            <div className="footer-section">
              <span className="footer-head">EST. 2026</span>
              <a href="mailto:lohivu999@gmail.com" className="footer-email">lohivu999@gmail.com</a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}