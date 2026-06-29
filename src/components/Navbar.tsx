import { useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import './Navbar.css';

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    gsap.fromTo(
      nav,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.2 }
    );
  }, []);

  return (
    <nav className="navbar" ref={navRef}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          LSPP
        </Link>

        <div className="navbar-links-wrapper">
          <div className="navbar-links">
            <Link
              to="/get-started"
              className={`navbar-link ${location.pathname === '/get-started' ? 'active' : ''}`}
            >
              <span className="navbar-link-text" data-text="APPLY">APPLY</span>
            </Link>
            <Link
              to="/faq"
              className={`navbar-link ${location.pathname === '/faq' ? 'active' : ''}`}
            >
              <span className="navbar-link-text" data-text="FAQ">FAQ</span>
            </Link>
            <Link
              to="/showcase"
              className={`navbar-link ${location.pathname === '/showcase' ? 'active' : ''}`}
            >
              <span className="navbar-link-text" data-text="HIGHLIGHTS">HIGHLIGHTS</span>
            </Link>
          </div>
        </div>

        <div className="navbar-actions">
          <Link to="/get-started" className="navbar-join-btn">
            APPLY
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M13 7l5 5-5 5M6 7l5 5-5 5" />
            </svg>
          </Link>
        </div>
      </div>
    </nav>
  );
}

