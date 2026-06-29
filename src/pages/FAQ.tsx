import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import './FAQ.css';

type FAQCategory = 'overview' | 'program' | 'selection';

interface FAQItem {
  question: string;
  answer: string;
  category: FAQCategory;
}

// Scraped and customized FAQ details for Leapfrog LSPP
const faqData: FAQItem[] = [
  {
    category: 'overview',
    question: 'Why Leapfrog Student Partnership Program?',
    answer: 'Over the years, Leapfrog has onboarded thousands of Nepalese students into fellowship programs and hired them as developers and engineers. We created LSPP to close the gap between classroom academics and actual software industry workflows by offering real work-life experiences.'
  },
  {
    category: 'overview',
    question: 'Who can participate in LSPP?',
    answer: 'Any undergraduate student currently enrolled in Nepal who is pursuing a degree in IT, computer science, computer engineering, or a related field and wants to grow their tech community.'
  },
  {
    category: 'overview',
    question: 'What is the cost of joining this program?',
    answer: 'There is absolutely no cost. The program is fully funded by Leapfrog Technology as a community-empowerment initiative.'
  },
  {
    category: 'overview',
    question: 'What is the total duration of the program?',
    answer: 'The Leapfrog Student Partnership Program (LSPP) runs for six months, starting from April and ending in September.'
  },
  {
    category: 'program',
    question: 'How much time do I have to commit?',
    answer: 'The program requires a commitment of two sessions per month, each about 2 to 3 hours long. This includes one on-site monthly meetup at Leapfrog office and one virtual session. You are also expected to organize at least one Knowledge Sharing Session (KSS) at your college or community.'
  },
  {
    category: 'program',
    question: 'Is the program open to students from outside the Kathmandu Valley?',
    answer: 'Yes! The program is open to undergraduate students from all provinces of Nepal. However, out-of-valley participants will need to travel to Kathmandu for the monthly on-site meetups and graduation ceremony.'
  },
  {
    category: 'program',
    question: 'What happens at the end of the program?',
    answer: 'The program concludes with a Graduation Day ceremony at the Leapfrog office, where you will receive a certificate of completion, an official experience letter, and exclusive Leapfrog SWAG goodies to celebrate your achievements.'
  },
  {
    category: 'program',
    question: 'Is there any financial compensation?',
    answer: 'No, this is a volunteer student partnership program. Instead of monetary compensation, you receive high-value professional exposure, hands-on workshops, personal development coaching, and priority consideration for Leapfrog internships.'
  },
  {
    category: 'selection',
    question: 'What are the key dates for the 2026 application?',
    answer: 'Applications for the 2026 batch are currently open! The deadline to submit your online application form is February 27, 2026.'
  },
  {
    category: 'selection',
    question: 'How does the selection process work?',
    answer: 'The process has two main phases. In Phase 1, you submit your application form online for reviews. In Phase 2, shortlisted candidates attend a brief remote interview. Finally, 20 selected partners will be onboarded.'
  },
  {
    category: 'selection',
    question: 'What qualities do you look for in a successful applicant?',
    answer: 'We seek students who are genuinely passionate about technology, demonstrate strong leadership potentials, and have a deep commitment to learning, collaboration, and helping their peers grow.'
  },
  {
    category: 'selection',
    question: 'What core traits does the program value?',
    answer: 'We highly value candidates who embrace openness, show active community engagement, are solution-oriented, collaborate well in teams, and have a persistent pursuit of excellence.'
  },
];

const tabLabels: Record<FAQCategory, string> = {
  overview: 'Overview',
  program: 'Program Details',
  selection: 'Selection Process',
};

export default function FAQ() {
  const [activeTab, setActiveTab] = useState<FAQCategory>('overview');
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  const filtered = faqData.filter(f => f.category === activeTab);

  // Animate FAQ header sections on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.faq-page-title', {
        y: 80,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: 0.3,
      });
      gsap.from('.faq-page-subtitle', {
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        delay: 0.6,
      });
      gsap.from('.faq-tab-btn', {
        y: 20,
        opacity: 0,
        stagger: 0.08,
        duration: 0.4,
        ease: 'power3.out',
        delay: 0.8,
      });
    });
    return () => ctx.revert();
  }, []);

  // Reset accordion items and animate on tab switch
  useEffect(() => {
    setOpenIndex(null);
    const items = document.querySelectorAll('.faq-accordion-item');
    gsap.fromTo(items,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.06, duration: 0.4, ease: 'power3.out' }
    );
  }, [activeTab]);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="page-wrapper faq-page">
      {/* Header */}
      <section className="faq-page-header" ref={headerRef}>
        <div className="container">
          <h1 className="faq-page-title">Everything you need to know</h1>
          <p className="faq-page-subtitle">
            Find answers to common questions about application deadlines, eligibility criteria, meetups, and selection phases.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <section className="faq-tabs">
        <div className="container">
          <div className="faq-tab-row">
            {(Object.entries(tabLabels) as [FAQCategory, string][]).map(([key, label]) => (
              <button
                key={key}
                className={`faq-tab-btn ${activeTab === key ? 'active' : ''}`}
                onClick={() => setActiveTab(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Accordion */}
      <section className="faq-content">
        <div className="container">
          <div className="faq-accordion">
            {filtered.map((item, i) => (
              <div
                key={`${activeTab}-${i}`}
                className={`faq-accordion-item ${openIndex === i ? 'open' : ''}`}
              >
                <button className="faq-accordion-trigger" onClick={() => toggleItem(i)}>
                  <span className="faq-accordion-question">{item.question}</span>
                  <span className="faq-accordion-icon">{openIndex === i ? '−' : '+'}</span>
                </button>
                <div className="faq-accordion-content" style={{ maxHeight: openIndex === i ? '300px' : '0' }}>
                  <p className="faq-accordion-answer">{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Licensing Banner */}
      <section className="faq-banner section">
        <div className="container">
          <div className="faq-banner-card">
            <div className="faq-banner-content">
              <span className="label">Careers</span>
              <h3 className="faq-banner-heading">Looking for full-time career options at Leapfrog?</h3>
            </div>
            <a href="https://www.lftechnology.com/careers" target="_blank" rel="noopener noreferrer" className="btn btn-outline">Careers page</a>
          </div>
        </div>
      </section>

      {/* Free Trial Banner */}
      <section className="faq-trial">
        <div className="container">
          <div className="faq-trial-card">
            <div>
              <h3 className="faq-trial-heading">
                Ready to take the first step towards community leadership?
              </h3>
              <p className="faq-trial-note">(Applications close on February 27, 2026)</p>
            </div>
            <Link to="/get-started" className="btn btn-primary">Apply Now</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
