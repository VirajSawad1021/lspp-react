import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Footer.css';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const items = el.querySelectorAll('.footer-reveal');
    gsap.set(items, { y: 30, opacity: 0 });

    gsap.to(items, {
      y: 0,
      opacity: 1,
      stagger: 0.08,
      duration: 0.6,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        once: true,
      },
    });
  }, []);

  return (
    <footer className="footer" ref={footerRef}>
      <div className="footer-inner container-wide">
        <div className="footer-grid">
          {/* Newsletter */}
          <div className="footer-col footer-newsletter footer-reveal">
            <h3 className="footer-heading">Join our newsletter</h3>
            <form className="footer-form" onSubmit={(e) => e.preventDefault()}>
              <div className="footer-input-wrapper">
                <input
                  type="email"
                  placeholder="YOUR EMAIL"
                  className="footer-input"
                  aria-label="Email address"
                />
                <button type="submit" className="footer-submit-btn">
                  SUBSCRIBE
                  <span className="footer-submit-icon">→</span>
                </button>
              </div>
            </form>
            <p className="footer-disclaimer">
              Sign up to stay updated with the latest insights, news, and workshop schedules from Leapfrog Student Partners.
            </p>
          </div>

          {/* Social */}
          <div className="footer-col footer-reveal">
            <h4 className="footer-col-title">Social</h4>
            <ul className="footer-list">
              <li><a href="https://linkedin.com/company/leapfrog-technology-inc-" target="_blank" rel="noopener noreferrer" className="footer-link">LINKEDIN</a></li>
              <li><a href="https://facebook.com/lftechnology" target="_blank" rel="noopener noreferrer" className="footer-link">FACEBOOK</a></li>
              <li><a href="https://instagram.com/leapfrog.technology" target="_blank" rel="noopener noreferrer" className="footer-link">INSTAGRAM</a></li>
              <li><a href="https://youtube.com/@LeapfrogTechnology" target="_blank" rel="noopener noreferrer" className="footer-link">YOUTUBE</a></li>
            </ul>
          </div>

          <div className="footer-col footer-reveal">
            <h4 className="footer-col-title">Pages</h4>
            <ul className="footer-list">
              <li><a href="/#partners" className="footer-link">PARTNERS</a></li>
              <li><Link to="/get-started" className="footer-link">APPLY</Link></li>
              <li><Link to="/faq" className="footer-link">FAQ</Link></li>
              <li><Link to="/showcase" className="footer-link">HIGHLIGHTS</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col footer-reveal">
            <h4 className="footer-col-title">Contact</h4>
            <ul className="footer-list">
              <li><a href="mailto:studentpartner@lftechnology.com" className="footer-link">REACH US</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom footer-reveal">
          <span className="footer-copyright">© 2026 Leapfrog Technology Inc. All rights reserved.</span>
          <div className="footer-bottom-links">
            <a href="https://www.lftechnology.com/privacy-policy" target="_blank" rel="noopener noreferrer" className="footer-link-sm">PRIVACY POLICY</a>
            <a href="https://www.lftechnology.com/data-policy" target="_blank" rel="noopener noreferrer" className="footer-link-sm">DATA SUBJECT POLICY</a>
          </div>
          <a href="https://www.lftechnology.com/" className="footer-manoir" target="_blank" rel="noopener noreferrer">
            <span className="footer-manoir-dot">▲</span> Leapfrog
          </a>
        </div>
      </div>
    </footer>
  );
}

