import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import './Showcase.css';

// Realistic highlights/milestones data for the Leapfrog Student Partnership Program
const showcaseData = [
  { id: 1, title: 'LSPP Cohort Kickoff', creator: 'Leapfrog HQ, Kathmandu', effects: ['BOOTCAMP', 'MEETUP'], award: 'KICKOFF', color: '#00ac5c' },
  { id: 2, title: 'Design Thinking Masterclass', creator: 'Facilitated by Product Architects', effects: ['UI/UX', 'PROTOTYPE'], award: 'WORKSHOP', color: '#5b5bf0' },
  { id: 3, title: 'KSS at Pulchowk Campus', creator: 'Organized by Student Partners', effects: ['REACT', 'GSAP'], award: 'COMMUNITY', color: '#00c9a7' },
  { id: 4, title: 'LSPP Hackfest 2025', creator: '24-Hour Project Sprint', effects: ['WEB', 'MOBILE', 'AI'], award: 'HACKATHON', color: '#ff6b9d' },
  { id: 5, title: 'Git & Agile Workflows', creator: 'Training Session with Senior Leads', effects: ['GITHUB', 'SCRUM'], award: 'TRAINING', color: '#4a9eff' },
  { id: 6, title: 'Graduation Day Celebration', creator: 'Leapfrog HQ', effects: ['GRADUATION', 'SWAG'], award: 'CELEBRATION', color: '#f5c542' },
  { id: 7, title: 'AI & LLM Integration Seminar', creator: 'Guest Lecture by AI Engineers', effects: ['AI/ML', 'API'], award: 'SEMINAR', color: '#8b5cf6' },
  { id: 8, title: 'KSS at Kathmandu University', creator: 'Organized by Student Partners', effects: ['DOCKER', 'NODEJS'], award: 'COMMUNITY', color: '#ec4899' },
];

export default function Showcase() {
  const headerRef = useRef<HTMLDivElement>(null);

  // Animate header and card grid elements on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.showcase-page-title', {
        y: 80,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: 0.3,
      });

      gsap.from('.showcase-page-count', {
        scale: 0,
        opacity: 0,
        duration: 0.6,
        ease: 'back.out(1.7)',
        delay: 0.7,
      });

      gsap.from('.showcase-page-subtitle', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        delay: 0.6,
      });

      gsap.from('.showcase-card', {
        y: 60,
        opacity: 0,
        stagger: 0.06,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.showcase-grid',
          start: 'top 85%',
          once: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="page-wrapper showcase-page">
      {/* Header */}
      <section className="showcase-page-header" ref={headerRef}>
        <div className="container">
          <div className="showcase-title-row">
            <h1 className="showcase-page-title">Highlights</h1>
            <span className="showcase-page-count">{showcaseData.length}</span>
          </div>
          <p className="showcase-page-subtitle">
            A visual overview of workshops, hackathons, community sessions, and nostalgic moments from the Student Partnership Program.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="showcase-grid-section">
        <div className="container-wide">
          <div className="showcase-grid">
            {showcaseData.map((site) => (
              <div key={site.id} className="showcase-card">
                <div
                  className="showcase-card-preview"
                  style={{ background: `linear-gradient(135deg, ${site.color}15, ${site.color}35)` }}
                >
                  <div className="showcase-card-visual">
                    <div className="showcase-card-browser">
                      <div className="showcase-browser-dots">
                        <span /><span /><span />
                      </div>
                      <div className="showcase-browser-content" style={{ borderColor: `${site.color}40`, minHeight: '120px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>
                          {site.award === 'KICKOFF' && '🚀'}
                          {site.award === 'WORKSHOP' && '💡'}
                          {site.award === 'COMMUNITY' && '🎓'}
                          {site.award === 'HACKATHON' && '🏆'}
                          {site.award === 'TRAINING' && '⚙️'}
                          {site.award === 'CELEBRATION' && '🎉'}
                          {site.award === 'SEMINAR' && '🧠'}
                        </div>
                        <span style={{ fontSize: '0.65rem', fontWeight: '700', letterSpacing: '0.05em', color: 'rgba(255,255,255,0.6)' }}>
                          {site.award} SESSION
                        </span>
                      </div>
                    </div>
                  </div>

                  {site.award && (
                    <div className="showcase-award-badge" style={{ color: site.color }}>
                      <span className="showcase-award-star">✦</span>
                      {site.award}
                    </div>
                  )}
                </div>

                <div className="showcase-card-info" style={{ display: 'block', padding: '14px 4px 8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <div className="showcase-card-text">
                      <h3 style={{ fontSize: '0.9rem', fontWeight: '700', color: '#ffffff' }}>{site.title}</h3>
                      <span className="showcase-card-creator" style={{ color: 'var(--color-text-secondary)' }}>{site.creator}</span>
                    </div>
                  </div>
                  <div className="showcase-card-effects" style={{ flexWrap: 'wrap', gap: '6px' }}>
                    {site.effects.map((eff) => (
                      <span key={eff} className="showcase-effect-tag" style={{ border: 'none', background: 'rgba(255,255,255,0.06)', fontSize: '0.55rem', fontWeight: '700' }}>
                        {eff}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Licensing Banner Link */}
      <section className="showcase-trial section">
        <div className="container">
          <div className="showcase-trial-card" style={{ background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)' }}>
            <div>
              <h3 className="showcase-trial-heading">
                Want to learn more about the program structure?
              </h3>
              <p className="showcase-trial-note">Explore program requirements and selection phases.</p>
            </div>
            <Link to="/get-started" className="btn btn-primary">Learn details</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
