import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import './GetStarted.css';

const testimonials = [
  { name: 'Kiran Thapa', role: 'LSP 2023 / Pulchowk Campus', text: 'Being an LSP gave me absolute clarity on how professional development cycles work. It gave me the skills to land internship and grow.' },
  { name: 'Riya Shrestha', role: 'LSP 2024 / Kathmandu University', text: 'The community was the best part. I networked with tech enthusiasts from all over Nepal, sharing resources and collaborating on challenges.' },
  { name: 'Anup Adhikari', role: 'LSP 2025 / NCIT', text: 'Hosting knowledge sharing sessions (KSS) helped me conquer my public speaking fears. I recommend LSPP to every IT student in Nepal!' },
];

export default function GetStarted() {
  const [showProcess, setShowProcess] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.pricing-page-title', {
        y: 80,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: 0.3,
      });
      gsap.from('.pricing-page-subtitle', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        delay: 0.5,
      });
      gsap.from('.pricing-toggle-wrap', {
        y: 20,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.out',
        delay: 0.7,
      });
      gsap.from('.pricing-card', {
        y: 50,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        delay: 0.9,
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    gsap.fromTo('.pricing-amount',
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }
    );
  }, [showProcess]);

  return (
    <div className="page-wrapper getstarted-page">
      {/* Header */}
      <section className="pricing-page-header">
        <div className="container">
          <h1 className="pricing-page-title">Join the Student<br />Partnership Program</h1>
          <div className="pricing-page-subtitle">
            <span className="pricing-stat">Applications Close: Feb 27, 2026</span>
            <span className="pricing-stat-separator">·</span>
            <span className="pricing-stat">Duration: 6 Months</span>
          </div>
        </div>
      </section>

      {/* Toggle between Requirements & Process */}
      <section className="pricing-toggle-section">
        <div className="container">
          <div className="pricing-toggle-wrap">
            <button
              className="pricing-toggle-btn"
              onClick={() => setShowProcess(!showProcess)}
            >
              <span className="pricing-toggle-label">View details</span>
              <span className={`pricing-toggle-switch ${showProcess ? 'annual' : ''}`}>
                <span className="pricing-toggle-knob" />
              </span>
            </button>
            <span className="pricing-toggle-current">
              {showProcess ? 'Selection Process' : 'Requirements'}
            </span>
          </div>
        </div>
      </section>

      {/* Information Card */}
      <section className="pricing-card-section">
        <div className="container">
          <div className="pricing-card">
            <div className="pricing-card-top">
              <div className="pricing-amount-row">
                <span className="pricing-amount" style={{ fontSize: 'var(--text-4xl)' }}>
                  {showProcess ? '3 Steps' : '20 LSPs'}
                </span>
                <div className="pricing-period">
                  <span>{showProcess ? 'to join the program' : 'selected in Nepal'}</span>
                  <span className="pricing-billing">
                    {showProcess ? 'Application -> Interview -> Onboarding' : 'April to September Batch'}
                  </span>
                </div>
              </div>

              <a
                href="mailto:studentpartner@lftechnology.com?subject=LSPP%202026%20Application%20Inquiry"
                className="btn btn-primary btn-lg pricing-subscribe-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                Apply Now
                <span className="btn-icon">→</span>
              </a>
            </div>

            <div className="pricing-features">
              <h3 className="pricing-features-title">{showProcess ? 'Selection Stages' : 'Eligibility & Requirements'}</h3>
              <ul className="pricing-features-list">
                {showProcess ? (
                  <>
                    <li className="pricing-feature-item">
                      <span className="pricing-feature-check">1.</span>
                      <strong>Online Form:</strong> Submit details about your tech background and motivation.
                    </li>
                    <li className="pricing-feature-item">
                      <span className="pricing-feature-check">2.</span>
                      <strong>Interview:</strong> A brief 15-minute virtual meeting with the Leapfrog team.
                    </li>
                    <li className="pricing-feature-item">
                      <span className="pricing-feature-check">3.</span>
                      <strong>Announcement:</strong> Selected student partners will be officially announced in March.
                    </li>
                  </>
                ) : (
                  <>
                    <li className="pricing-feature-item">
                      <span className="pricing-feature-check">✓</span>
                      Undergraduate student enrolled in a college in Nepal.
                    </li>
                    <li className="pricing-feature-item">
                      <span className="pricing-feature-check">✓</span>
                      Enthusiastic about technology, programming, or digital designs.
                    </li>
                    <li className="pricing-feature-item">
                      <span className="pricing-feature-check">✓</span>
                      Able to commit to 2 sessions per month (1 on-site, 1 virtual).
                    </li>
                    <li className="pricing-feature-item">
                      <span className="pricing-feature-check">✓</span>
                      Willing to host tech events or KSS workshops in your local community.
                    </li>
                  </>
                )}
              </ul>
            </div>

            <p className="pricing-tax-note">
              Selected candidates will receive notifications and schedules via email. Travel allowances or remote arrangements will be provided for sessions as required.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Link & Reviews */}
      <section className="pricing-reviews section">
        <div className="container">
          <div className="pricing-faq-link">
            <Link to="/faq" className="btn btn-outline">Read our LSPP FAQ</Link>
          </div>

          <div className="pricing-testimonials">
            {testimonials.map((t, i) => (
              <div key={i} className="pricing-testimonial-card">
                <p className="pricing-testimonial-text">"{t.text}"</p>
                <div className="pricing-testimonial-author">
                  <div className="pricing-testimonial-avatar" style={{ background: '#00ac5c', color: '#ffffff' }}>
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="pricing-testimonial-name">{t.name}</div>
                    <div className="pricing-testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
