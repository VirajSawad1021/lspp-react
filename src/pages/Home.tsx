import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

// Program pillars / Highlights that display in horizontal scroll
const programPillars = [
  { id: '001', title: 'Industry Mentorship', category: 'Learn', color: '#00ac5c', description: 'One-on-one guidance from senior engineers, designers, and managers at Leapfrog.', imageUrl: 'https://studentpartner.lftechnology.com/assets/images/highlights/2025_1.webp' },
  { id: '002', title: 'Knowledge Sharing (KSS)', category: 'Lead', color: '#4a9eff', description: 'Facilitate tech talks, workshops, and build presentation skills to empower peers.', imageUrl: 'https://studentpartner.lftechnology.com/assets/images/highlights/2025_3.webp' },
  { id: '003', title: 'Professional Growth', category: 'Grow', color: '#ff6b9d', description: 'Bridge the academic gap, experience real work-life, and grow your network.', imageUrl: 'https://studentpartner.lftechnology.com/assets/images/highlights/2025_5.webp' },
  { id: '004', title: 'Exquisite Rewards', category: 'Perks', color: '#5b5bf0', description: 'Get customized goodies, recommendation letters, certificates, and learning courses.', imageUrl: 'https://studentpartner.lftechnology.com/assets/images/highlights/2025_6.webp' },
  { id: '005', title: 'Real-world Projects', category: 'Impact', color: '#f5c542', description: 'Collaborate with fellow partners to build tech solutions for real-life problems.', imageUrl: 'https://studentpartner.lftechnology.com/assets/images/highlights/2025_4.webp' },
];

// Former Student Partner Testimonials from Nepal
const testimonials = [
  { name: 'Aashish Shrestha', role: 'LSP 2024 / Software Engineer', text: 'LSPP was the turning point in my academic life. The mentorship from senior engineers helped me bridge the gap between classroom theory and industry realities.' },
  { name: 'Pooja Karki', role: 'LSP 2024 / Tech Community Lead', text: 'Hosting KSS sessions in my college gave me the confidence to speak publicly and lead teams. The customized goodies and the recommendation letter were a fantastic bonus!' },
  { name: 'Bikash Adhikari', role: 'LSP 2025 / Frontend Developer', text: 'The exposure to modern tools like React, Docker, and agile development methodologies during the workshops was invaluable. It helped me land my first tech internship.' },
  { name: 'Sneha Thapa', role: 'LSP 2025 / UI/UX Design Intern', text: 'Being part of a community of 20 passionate tech students from different colleges in Nepal was highly motivating. We collaborated, built cool projects, and learned together.' },
  { name: 'Rohan Chaudhary', role: 'LSP 2025 / Full Stack Engineer', text: 'The bi-weekly meetups at the Leapfrog office were always packed with insights. We learned about product management, clean code practices, and system design.' },
  { name: 'Nisha Bhattarai', role: 'LSP 2025 / QA Engineer', text: 'LSPP doesn\'t just teach tech skills — it helps you grow as a person. The workshops on public speaking, resume building, and mock interviews were incredibly helpful.' },
];

// LSPP Benefits (5 Perks aligned with official site)
const benefits = [
  {
    title: 'Mentorship from Experts',
    description: 'Learn directly from Leapfroggers through customized sessions, code reviews, and project evaluations.',
    imageUrl: 'https://studentpartner.lftechnology.com/assets/images/highlights/2025_1.webp'
  },
  {
    title: 'Professional Networking',
    description: 'Build relations with industry leaders, participate in exclusive meetups, and join local tech events.',
    imageUrl: 'https://studentpartner.lftechnology.com/assets/images/highlights/2025_5.webp'
  },
  {
    title: 'Access to Curated Courses',
    description: 'Receive learning credits, licenses to premium courses, and tech resources to level up.',
    imageUrl: 'https://studentpartner.lftechnology.com/assets/images/highlights/2025_3.webp'
  },
  {
    title: 'Customized Goodies & SWAGs',
    description: 'Get exclusive partner goodies, notebooks, badges, and recognition letters upon graduation.',
    imageUrl: 'https://studentpartner.lftechnology.com/assets/images/highlights/2025_6.webp'
  },
  {
    title: 'Career Pathways',
    description: 'Graduating partners get priority recommendation for internships, associate roles, and fellowships at Leapfrog.',
    imageUrl: 'https://studentpartner.lftechnology.com/assets/images/highlights/2025_2.webp'
  }
];

// Contributing section areas (Aligned with official site)
const contributionAreas = [
  {
    title: 'Learn, lead, grow with us',
    items: [
      'Build tech communities by bringing your peers together',
      'Host regular workshops and events focused on accelerating skill building',
      'Learn and develop design, technology, and business skills from industry professionals'
    ],
    color: '#00ac5c'
  },
  {
    title: 'Make a difference',
    items: [
      'Close the gap between industry and academia by taking charge of your learning',
      'Take new learnings to build solutions for real life problems',
      'Strengthen your own skill set while building future leaders'
    ],
    color: '#4a9eff'
  }
];

// Resources section
const resources = [
  {
    title: 'Event & Insights videos',
    linkText: 'Watch on YouTube',
    url: 'https://youtu.be/elhkiHawulM?si=a7UIiH4ick0U50GU',
    imageUrl: 'https://studentpartner.lftechnology.com/assets/images/resources/insights.png',
    colorClass: 'content-blue'
  },
  {
    title: 'Workshops',
    linkText: 'Checkout recordings',
    url: 'https://drive.google.com/drive/folders/1OvHXsS515EsPmQRSQZiGW4GfKnzMljej?usp=sharing',
    imageUrl: 'https://studentpartner.lftechnology.com/assets/images/resources/Workshopp.png',
    colorClass: 'content-green'
  },
  {
    title: 'Projects by Partners',
    linkText: 'Checkout latest projects',
    url: 'https://www.lftechnology.com/blogs/lspp-2025-projects-building-tomorrow-tech-leaders-today',
    imageUrl: 'https://studentpartner.lftechnology.com/assets/images/resources/project-by-partners.png',
    colorClass: 'content-yellow'
  }
];

interface Student {
  id: number;
  name: string;
  college: string;
  bio: string;
  linkedin: string;
  photoUrl: string;
}

interface Batch {
  year: string;
  students: Student[];
}

interface Mentor {
  id: number;
  name: string;
  designation: string;
  description: string;
  linkedinUrl: string;
  photoUrl: string;
}

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const effectsContainerRef = useRef<HTMLDivElement>(null);
  const effectsTrackRef = useRef<HTMLDivElement>(null);
  const faqPromoRef = useRef<HTMLDivElement>(null);
  const reviewsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const [directoryTab, setDirectoryTab] = useState<'students' | 'mentors'>('students');
  const [batches, setBatches] = useState<Batch[]>([]);
  const [activeBatchIndex, setActiveBatchIndex] = useState<number>(0);
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [directoryLoading, setDirectoryLoading] = useState(true);

  // Fetch Leapfrog Student Partners and Mentors from API
  useEffect(() => {
    const fetchDirectoryData = async () => {
      try {
        setDirectoryLoading(true);
        // Fetch students
        const studentsRes = await fetch('https://strapi.lftechnology.com/api/lspp-students?populate=students,students.photo');
        const studentsJson = await studentsRes.json();
        
        const mappedBatches: Batch[] = studentsJson.data.map((item: any) => ({
          year: item.attributes.year,
          students: item.attributes.students.map((student: any) => ({
            id: student.id,
            name: student.name,
            college: student.college,
            bio: student.bio || '',
            linkedin: student.linkedin || '#',
            photoUrl: student.photo?.data?.attributes?.url
              ? `https://strapi.lftechnology.com${student.photo.data.attributes.url}`
              : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300&h=300',
          })),
        })).sort((a: Batch, b: Batch) => Number(b.year) - Number(a.year));

        // Fetch mentors
        const mentorsRes = await fetch('https://strapi.lftechnology.com/api/mentors?populate=photo&sort=name:ASC');
        const mentorsJson = await mentorsRes.json();
        
        const mappedMentors: Mentor[] = mentorsJson.data.map((item: any) => ({
          id: item.id,
          name: item.attributes.name,
          designation: item.attributes.designation,
          description: item.attributes.description || '',
          linkedinUrl: item.attributes.linkedinUrl || '#',
          photoUrl: item.attributes.photo?.data?.attributes?.url
            ? `https://strapi.lftechnology.com${item.attributes.photo.data.attributes.url}`
            : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300&h=300',
        }));

        setBatches(mappedBatches);
        setMentors(mappedMentors);
        if (mappedBatches.length > 0) {
          setActiveBatchIndex(0);
        }
      } catch (error) {
        console.error('Error fetching LSPP directory:', error);
      } finally {
        setDirectoryLoading(false);
      }
    };

    fetchDirectoryData();
  }, []);

  // Support smooth scroll to hash element on load
  useEffect(() => {
    if (window.location.hash === '#partners') {
      const element = document.getElementById('partners');
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 500);
      }
    }
  }, []);

  // Card grid animation when loading finishes, or tab switches, or batch switches
  useEffect(() => {
    if (directoryLoading) return;
    const cards = document.querySelectorAll('.partner-card');
    if (cards.length > 0) {
      gsap.fromTo(cards,
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.03,
          duration: 0.5,
          ease: 'power3.out',
        }
      );
    }
  }, [directoryLoading, directoryTab, activeBatchIndex]);

  // Refresh ScrollTrigger when loading finishes or tab/batch switches to prevent misaligned scroll animations
  useEffect(() => {
    if (!directoryLoading) {
      const timer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [directoryLoading, directoryTab, activeBatchIndex]);

  // Hooking GSAP scroll trigger and reveal animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // ===== HERO ANIMATIONS =====
      const heroTl = gsap.timeline({ delay: 0.4 });
      heroTl
        .from('.hero-title-left', { x: -120, opacity: 0, duration: 1, ease: 'power3.out' })
        .from('.hero-title-right', { x: 120, opacity: 0, duration: 1, ease: 'power3.out' }, '<')
        .from('.hero-previews', { y: 60, opacity: 0, scale: 0.95, duration: 0.8, ease: 'power3.out' }, '-=0.5')
        .from('.hero-subtitle', { y: 30, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
        .from('.hero-cta', { y: 20, opacity: 0, duration: 0.5, ease: 'power3.out' }, '-=0.2');

      // ===== ABOUT ANIMATIONS =====
      if (aboutRef.current) {
        const aboutItems = aboutRef.current.querySelectorAll('.about-reveal');
        gsap.from(aboutItems, {
          y: 60,
          opacity: 0,
          stagger: 0.15,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: aboutRef.current,
            start: 'top 75%',
            once: true,
          },
        });
      }

      // ===== PERKS / BENEFITS SECTION =====
      if (featuresRef.current) {
        gsap.from('.features-heading', {
          y: 60,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: featuresRef.current,
            start: 'top 80%',
            once: true,
          },
        });

        gsap.from('.feature-card', {
          y: 80,
          opacity: 0,
          stagger: 0.1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.features-grid',
            start: 'top 80%',
            once: true,
          },
        });
      }

      // ===== HORIZONTAL SCROLL FOR PILLARS =====
      const effectsContainer = effectsContainerRef.current;
      const effectsTrack = effectsTrackRef.current;
      if (effectsContainer && effectsTrack) {
        const totalWidth = effectsTrack.scrollWidth - effectsContainer.offsetWidth;

        gsap.to(effectsTrack, {
          x: -totalWidth,
          ease: 'none',
          scrollTrigger: {
            trigger: effectsContainer,
            pin: true,
            scrub: 1,
            start: 'top top',
            end: () => `+=${totalWidth}`,
          },
        });

        // Title fade in
        gsap.from('.effects-section-label', {
          opacity: 0,
          y: 30,
          duration: 0.6,
          scrollTrigger: {
            trigger: effectsContainer,
            start: 'top 80%',
            once: true,
          },
        });
      }

      // ===== FAQ PROMO ANIMATION =====
      if (faqPromoRef.current) {
        gsap.from(faqPromoRef.current.querySelectorAll('.faq-promo-reveal'), {
          y: 50,
          opacity: 0,
          stagger: 0.12,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: faqPromoRef.current,
            start: 'top 80%',
            once: true,
          },
        });
      }

      // ===== STATS COUNTER ANIMATION =====
      const statsObj = { count1: 0, count2: 0, count3: 0, count4: 0 };
      gsap.to(statsObj, {
        count1: 60,
        count2: 120,
        count3: 15,
        count4: 2000,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.stats-section',
          start: 'top 80%',
          once: true,
        },
        onUpdate: () => {
          const el1 = document.getElementById('stat-counter-1');
          const el2 = document.getElementById('stat-counter-2');
          const el3 = document.getElementById('stat-counter-3');
          const el4 = document.getElementById('stat-counter-4');
          if (el1) el1.innerText = Math.floor(statsObj.count1).toString();
          if (el2) el2.innerText = Math.floor(statsObj.count2).toString();
          if (el3) el3.innerText = Math.floor(statsObj.count3).toString();
          if (el4) el4.innerText = Math.floor(statsObj.count4).toString();
        }
      });



      // ===== TESTIMONIAL CARDS =====
      if (reviewsRef.current) {
        gsap.from('.reviews-heading-wrap > *', {
          y: 50,
          opacity: 0,
          stagger: 0.1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: reviewsRef.current,
            start: 'top 80%',
            once: true,
          },
        });

        gsap.from('.testimonial-card', {
          y: 60,
          opacity: 0,
          stagger: 0.08,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.testimonials-grid',
            start: 'top 85%',
            once: true,
          },
        });
      }



      // ===== FINAL CALL TO ACTION PARALLAX =====
      if (ctaRef.current) {
        gsap.to('.cta-block', {
          y: (i) => (i % 2 === 0 ? -60 : 60),
          rotation: (i) => (i % 2 === 0 ? 3 : -3),
          ease: 'none',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        });

        gsap.from('.cta-text-main', {
          scale: 0.8,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 70%',
            once: true,
          },
        });

        gsap.from('.cta-bottom > *', {
          y: 40,
          opacity: 0,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cta-bottom',
            start: 'top 85%',
            once: true,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="page-wrapper home-page">
      {/* ==================== HERO ==================== */}
      <section className="hero" ref={heroRef}>
        <div className="hero-content container-wide">
          <div className="hero-title-row">
            <h1 className="hero-title-left">Learn, Lead</h1>
            <h1 className="hero-title-right">and Grow.</h1>
          </div>

          <div className="hero-previews">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="hero-preview-card" style={{ animationDelay: `${i * 0.2}s` }}>
                <div className="hero-preview-inner" style={{ background: ['#00ac5c', '#5b5bf0', '#00c9a7', '#ff6b9d'][i - 1] }}>
                  <div className="hero-preview-content">
                    <div className="hero-preview-label">Pillar #{String(i).padStart(3, '0')}</div>
                    <div className="hero-preview-visual">
                      {i === 1 && (
                        <div className="preview-stack">
                          {[0, 1, 2, 3].map(j => (
                            <div key={j} className="preview-stack-item" style={{ transform: `translateY(${j * -8}px) rotate(${j * 3}deg)`, opacity: 1 - j * 0.15 }} />
                          ))}
                        </div>
                      )}
                      {i === 2 && (
                        <div className="preview-circles">
                          {[0, 1, 2].map(j => (
                            <div key={j} className="preview-circle" style={{ width: 40 + j * 20, height: 40 + j * 20, opacity: 0.3 + j * 0.2 }} />
                          ))}
                        </div>
                      )}
                      {i === 3 && (
                        <div className="preview-grid-dots">
                          {Array.from({ length: 16 }).map((_, j) => (
                            <div key={j} className="preview-dot" style={{ animationDelay: `${j * 0.1}s` }} />
                          ))}
                        </div>
                      )}
                      {i === 4 && (
                        <div className="preview-waves">
                          {[0, 1, 2, 3].map(j => (
                            <div key={j} className="preview-wave" style={{ animationDelay: `${j * 0.3}s` }} />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="hero-subtitle">
            Grow your professional network, learn industry-demanded skills, and kickstart your tech career path.
          </p>
          <div className="hero-cta">
            <Link to="/get-started" className="btn btn-secondary btn-lg">
              Apply for 2026
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== WHAT IS LSPP ==================== */}
      <section className="about section" ref={aboutRef}>
        <div className="container">
          <span className="label about-reveal">Program Overview</span>
          <h2 className="about-headline about-reveal">
            Leapfrog Student Partnership Program is a future-oriented initiative designed to prepare IT graduates for real professional success.
          </h2>
          <p className="about-description about-reveal">
            As a Student Partner, you serve as an opinion leader in your college community. We invest in you to close the gap between academia and the industry by providing hands-on training, expert meetups, and real-world project experience.
          </p>
        </div>
      </section>

      {/* ==================== BENEFITS / PERKS ==================== */}
      <section className="features-section section" ref={featuresRef}>
        <div className="container-wide">
          <h2 className="features-heading" style={{ fontSize: 'var(--text-3xl)', fontWeight: '800', marginBottom: '60px', letterSpacing: '-0.03em', textAlign: 'center' }}>
            Key perks and benefits of<br />joining the LSPP family
          </h2>

          <div className="features-grid">
            {/* Perk 1 — Mentorship */}
            <div className="feature-card feature-card-tall">
              <div className="feature-card-inner" style={{ padding: 0, overflow: 'hidden', background: '#e0e7ff' }}>
                <img
                  src={benefits[0].imageUrl}
                  alt={benefits[0].title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  className="feature-inner-img"
                />
              </div>
              <div className="feature-card-label">
                <span>{benefits[0].title}</span>
              </div>
            </div>

            {/* Perk 2 — Networking */}
            <div className="feature-card">
              <div className="feature-card-inner" style={{ padding: 0, overflow: 'hidden', background: '#e0e7ff' }}>
                <img
                  src={benefits[1].imageUrl}
                  alt={benefits[1].title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  className="feature-inner-img"
                />
              </div>
              <div className="feature-card-label">
                <span>{benefits[1].title}</span>
              </div>
            </div>

            {/* Perk 3 — Access to curated courses */}
            <div className="feature-card">
              <div className="feature-card-inner" style={{ padding: 0, overflow: 'hidden', background: '#e0e7ff' }}>
                <img
                  src={benefits[2].imageUrl}
                  alt={benefits[2].title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  className="feature-inner-img"
                />
              </div>
              <div className="feature-card-label">
                <span>{benefits[2].title}</span>
              </div>
            </div>

            {/* Perk 4 — Customized Goodies & SWAGs */}
            <div className="feature-card feature-card-wide">
              <div className="feature-card-inner" style={{ padding: 0, overflow: 'hidden', background: '#e0e7ff' }}>
                <img
                  src={benefits[3].imageUrl}
                  alt={benefits[3].title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  className="feature-inner-img"
                />
              </div>
              <div className="feature-card-label">
                <span>{benefits[3].title}</span>
              </div>
            </div>

            {/* Perk 5 — Career pathways */}
            <div className="feature-card feature-card-wide">
              <div className="feature-card-inner" style={{ padding: 0, overflow: 'hidden', background: '#e0e7ff' }}>
                <img
                  src={benefits[4].imageUrl}
                  alt={benefits[4].title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                  className="feature-inner-img"
                />
              </div>
              <div className="feature-card-label">
                <span>{benefits[4].title}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== HOW YOU WILL BE CONTRIBUTING ==================== */}
      <section className="contributing-section section" style={{ background: 'var(--color-bg-elevated)', borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container">
          <h2 className="section-heading text-center" style={{ fontSize: 'var(--text-3xl)', fontWeight: '800', marginBottom: '50px', letterSpacing: '-0.03em' }}>
            How will you be contributing?
          </h2>
          <div className="contributing-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '30px' }}>
            {contributionAreas.map((area, idx) => (
              <div key={idx} className="contributing-card" style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-2xl)', padding: '40px', borderLeft: `6px solid ${area.color}` }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: '800', marginBottom: '24px', color: 'var(--color-text)' }}>{area.title}</h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {area.items.map((item, itemIdx) => (
                    <li key={itemIdx} style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', lineHeight: '1.6', position: 'relative', paddingLeft: '20px' }}>
                      <span style={{ position: 'absolute', left: 0, top: '8px', width: '6px', height: '6px', borderRadius: '50%', background: area.color }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PROGRAM PILLARS (Horizontal Scroll) ==================== */}
      <section className="effects-section" ref={effectsContainerRef}>
        <div className="effects-section-header">
          <span className="label effects-section-label">Building Future Leaders</span>
          <span className="effects-section-sublabel effects-section-label">5 Key Pillars of the Program</span>
        </div>

        <div className="effects-track" ref={effectsTrackRef}>
          {programPillars.map((pillar) => (
            <div key={pillar.id} className="effect-panel">
              <div className="effect-panel-inner" style={{ background: `linear-gradient(135deg, ${pillar.color}22, ${pillar.color}44)` }}>
                <div className="effect-panel-visual" style={{ borderColor: pillar.color }}>
                  {pillar.imageUrl ? (
                    <img
                      src={pillar.imageUrl}
                      alt={pillar.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <div className="effect-panel-animation" style={{ background: pillar.color }}>
                      <div className="effect-anim-element" />
                      <div className="effect-anim-element" />
                      <div className="effect-anim-element" />
                    </div>
                  )}
                </div>
                <div className="effect-panel-info">
                  <span className="effect-panel-number">Pillar #{pillar.id}</span>
                  <h3 className="effect-panel-title">{pillar.title}</h3>
                  <p className="effect-panel-cat" style={{ textTransform: 'none', color: 'var(--color-text-secondary)', fontSize: '0.8rem', lineHeight: '1.4', marginTop: '8px' }}>
                    {pillar.description}
                  </p>
                </div>
                <Link to="/get-started" className="effect-panel-link">
                  Apply today →
                </Link>
              </div>
              <div className="effect-onscreen-badge">
                <span>ON SCREEN</span>
                <span>{pillar.id}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== FAQ LINK ==================== */}
      <section className="faq-promo section" ref={faqPromoRef}>
        <div className="container">
          <h2 className="faq-promo-heading faq-promo-reveal">
            Got questions about the program?
          </h2>
          <div className="faq-promo-reveal">
            <Link to="/faq" className="btn btn-outline btn-lg">
              Read program FAQ
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== STATISTICS SECTION ==================== */}
      <section className="stats-section section" style={{ textAlign: 'center' }}>
        <div className="container-wide">
          <span className="label" style={{ marginBottom: '20px' }}>Building it, bit by bit</span>
          <h2 style={{ fontSize: 'var(--text-3xl)', fontWeight: '800', marginBottom: '60px', letterSpacing: '-0.03em' }}>Our program impact in numbers</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--color-accent)', marginBottom: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <span id="stat-counter-1">0</span>+
              </div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', fontWeight: '700' }}>Student Partners enrolled</p>
            </div>
            <div className="stat-card">
              <div style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--color-accent)', marginBottom: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <span id="stat-counter-2">0</span>+
              </div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', fontWeight: '700' }}>Sessions delivered</p>
            </div>
            <div className="stat-card">
              <div style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--color-accent)', marginBottom: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <span id="stat-counter-3">0</span>+
              </div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', fontWeight: '700' }}>Student Partners hired</p>
            </div>
            <div className="stat-card">
              <div style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--color-accent)', marginBottom: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <span id="stat-counter-4">0</span>+
              </div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', fontWeight: '700' }}>Students impacted</p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== MEET THE STUDENT PARTNERS & MENTORS DIRECTORY ==================== */}
      <section id="partners" className="partners-directory-section section" style={{ borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)' }}>
        <div className="container-wide">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <span className="label" style={{ marginBottom: '12px' }}>Directory</span>
              <h2 style={{ fontSize: 'var(--text-3xl)', fontWeight: '800', letterSpacing: '-0.03em', lineHeight: '1.1' }}>
                Meet the Student Partners & Mentors
              </h2>
            </div>
            
            {/* Tab Selector */}
            <div className="partners-type-selector">
              <button
                className={`partners-type-btn ${directoryTab === 'students' ? 'active' : ''}`}
                onClick={() => setDirectoryTab('students')}
              >
                Student Partners
              </button>
              <button
                className={`partners-type-btn ${directoryTab === 'mentors' ? 'active' : ''}`}
                onClick={() => setDirectoryTab('mentors')}
              >
                Mentors
              </button>
            </div>
          </div>

          {/* Batch filters (only for students) */}
          {directoryTab === 'students' && batches.length > 0 && (
            <div className="partners-batch-filters" style={{ marginBottom: '30px' }}>
              <div className="partners-batch-row">
                {batches.map((batch, idx) => (
                  <button
                    key={batch.year}
                    className={`partners-batch-btn ${activeBatchIndex === idx ? 'active' : ''}`}
                    onClick={() => setActiveBatchIndex(idx)}
                  >
                    Batch {batch.year}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Grid of partners */}
          {directoryLoading ? (
            <div className="partners-loading-grid">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="partner-card-skeleton">
                  <div className="partner-skeleton-photo" />
                  <div className="partner-skeleton-name" />
                  <div className="partner-skeleton-college" />
                </div>
              ))}
            </div>
          ) : (
            <div className="partners-grid">
              {directoryTab === 'students' ? (
                batches[activeBatchIndex]?.students.map((student) => (
                  <div key={student.id} className="partner-card">
                    <div className="partner-photo-wrap">
                      <img
                        src={student.photoUrl}
                        alt={student.name}
                        className="partner-photo"
                        loading="lazy"
                      />
                      <div className="partner-card-overlay">
                        <div className="partner-overlay-content">
                          <h3 className="partner-overlay-name">{student.name}</h3>
                          <span className="partner-overlay-sub">{student.college}</span>
                          <p className="partner-overlay-bio">{student.bio}</p>
                          {student.linkedin && student.linkedin !== '#' && (
                            <a
                              href={student.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="partner-linkedin-link"
                            >
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                              </svg>
                              LinkedIn Profile
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="partner-info">
                      <h3 className="partner-name">{student.name}</h3>
                      <span className="partner-college">{student.college}</span>
                    </div>
                  </div>
                ))
              ) : (
                mentors.map((mentor) => (
                  <div key={mentor.id} className="partner-card">
                    <div className="partner-photo-wrap">
                      <img
                        src={mentor.photoUrl}
                        alt={mentor.name}
                        className="partner-photo"
                        loading="lazy"
                      />
                      <div className="partner-card-overlay">
                        <div className="partner-overlay-content">
                          <h3 className="partner-overlay-name">{mentor.name}</h3>
                          <span className="partner-overlay-sub">{mentor.designation}</span>
                          <p className="partner-overlay-bio">{mentor.description}</p>
                          {mentor.linkedinUrl && mentor.linkedinUrl !== '#' && (
                            <a
                              href={mentor.linkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="partner-linkedin-link"
                            >
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                              </svg>
                              LinkedIn Profile
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="partner-info">
                      <h3 className="partner-name">{mentor.name}</h3>
                      <span className="partner-college">{mentor.designation}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </section>

      {/* ==================== TESTIMONIALS ==================== */}
      <section className="reviews-section section" ref={reviewsRef}>
        <div className="container-wide">
          <div className="reviews-heading-wrap">
            <span className="label">Alumni Stories</span>
            <h2 className="reviews-heading">
              Hear it from our former <span className="reviews-highlight">Student Partners</span>
            </h2>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card">
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar" style={{ background: '#00ac5c', color: '#ffffff' }}>
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>



      {/* ==================== RESOURCES SECTION ==================== */}
      <section className="resources-section section" style={{ borderTop: '1px solid var(--color-border)', background: 'var(--color-bg-elevated)' }}>
        <div className="container">
          <h2 className="section-heading text-center" style={{ fontSize: 'var(--text-3xl)', fontWeight: '800', marginBottom: '20px', letterSpacing: '-0.03em' }}>Resources</h2>
          <p className="section-subtitle text-center" style={{ color: 'var(--color-text-secondary)', marginBottom: '50px', fontSize: 'var(--text-sm)' }}>
            Take a 'byte' into what we cook - explore some great resources to get started.
          </p>
          <div className="resources-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {resources.map((res, idx) => (
              <a key={idx} href={res.url} target="_blank" rel="noopener noreferrer" className={`resource-card ${res.colorClass}`} style={{ display: 'block', textDecoration: 'none', background: 'var(--color-bg)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-2xl)', overflow: 'hidden', transition: 'all 0.3s ease' }}>
                <div style={{ aspectRatio: '16/10', overflow: 'hidden' }}>
                  <img src={res.imageUrl} alt={res.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} className="resource-img" />
                </div>
                <div style={{ padding: '24px' }}>
                  <h3 style={{ fontSize: '0.95rem', fontWeight: '800', marginBottom: '12px', color: 'var(--color-text)' }}>{res.title}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.72rem', fontWeight: '700', color: 'var(--color-accent)' }}>
                    <span>{res.linkText}</span>
                    <svg width="12" height="10" viewBox="0 0 10 8" fill="none" style={{ transition: 'transform 0.3s ease' }} className="resource-arrow">
                      <path d="M9.73188 4.35355C9.92714 4.15829 9.92714 3.84171 9.73188 3.64645L6.5499 0.464467C6.35464 0.269204 6.03805 0.269204 5.84279 0.464467C5.64753 0.659729 5.64753 0.976311 5.84279 1.17157L8.67122 4L5.84279 6.82843C5.64753 7.02369 5.64753 7.34027 5.84279 7.53553C6.03805 7.7308 6.35463 7.7308 6.5499 7.53553L9.73188 4.35355ZM-4.37114e-08 4.5L9.37832 4.5L9.37832 3.5L4.37114e-08 3.5L-4.37114e-08 4.5Z" fill="currentColor" />
                    </svg>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="final-cta" ref={ctaRef}>
        <div className="cta-bg">
          {Array.from({ length: 15 }).map((_, i) => (
            <div
              key={i}
              className="cta-block"
              style={{
                left: `${(i % 5) * 20 + Math.random() * 10}%`,
                top: `${Math.floor(i / 5) * 30 + Math.random() * 20}%`,
                width: `${100 + Math.random() * 120}px`,
                height: `${80 + Math.random() * 100}px`,
                animationDelay: `${i * 0.1}s`,
                background: i % 3 === 0 ? 'var(--color-accent)' : 'var(--color-purple)',
                opacity: 0.08,
              }}
            />
          ))}
        </div>

        <div className="cta-content container-wide">
          <h2 className="cta-text-main" style={{ color: '#ffffff' }}>
            Ready to take the leap?
          </h2>
        </div>

        <div className="cta-bottom container-wide">
          <p className="cta-subtitle">Leapfrog Student Partnership Program</p>
          <p className="cta-desc">
            Develop in-demand tech skills, grow your community, and pave your career path with Nepal's leading software company.
          </p>
          <div className="cta-buttons">
            <Link to="/get-started" className="btn btn-primary btn-lg">
              Apply for 2026
              <span className="btn-icon">→</span>
            </Link>
            <a href="#partners" className="btn btn-outline btn-lg">
              Explore Directory
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
