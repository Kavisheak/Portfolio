import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './AboutSection.css';

gsap.registerPlugin(ScrollTrigger);

const TRAITS = [
  {
    id: 'problem-solver',
    line1: 'Problem',
    line2: 'Solver',
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    ),
  },
  {
    id: 'innovative-thinker',
    line1: 'Innovative',
    line2: 'Thinker',
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
        <path d="M9 18h6" />
        <path d="M10 22h4" />
      </svg>
    ),
  },
  {
    id: 'team-player',
    line1: 'Team',
    line2: 'Player',
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: 'always-learning',
    line1: 'Always',
    line2: 'Learning',
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
];

const JOURNEY_ITEMS = [
  {
    id: 'degree',
    title: '2023 – 2027',
    line1: 'BSc (Hons) in Computer Science',
    line2: 'Uva Wellassa University',
    icon: (
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
  {
    id: 'research',
    title: 'Projects & Research',
    line1: 'Software Development and',
    line2: 'Drone-Based DEM Analysis',
    icon: (
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    ),
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    line1: 'Competition Participation and',
    line2: 'Cyber Security Club Activities',
    icon: (
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

function AboutSection() {
  const sectionRef = useRef(null);
  const leftHalfRef = useRef(null);
  const rightHalfRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);
  const dividerRef = useRef(null);
  const bgRef = useRef(null);
  const mottoRef = useRef(null);
  const mobileSliceLeftRef = useRef(null);
  const mobileSliceRightRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let rafId = 0;

    const updateSplitOnScroll = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      const progress =
        scrollable > 0
          ? Math.min(1, Math.max(0, -rect.top / scrollable))
          : 0;

      const splitPct = progress * 105;
      const contentShift = progress * 55;
      const fadeOut = Math.max(0, 1 - progress * 1.35);
      const isMobile = window.innerWidth <= 860;

      if (leftHalfRef.current) {
        leftHalfRef.current.style.transform = `translate3d(${-splitPct}%, 0, 0)`;
      }
      if (rightHalfRef.current) {
        rightHalfRef.current.style.transform = `translate3d(${splitPct}%, 0, 0)`;
      }

      if (isMobile) {
        // Slice mobile texts & cards straight down the 50% center line with the curtains
        if (mobileSliceLeftRef.current) {
          mobileSliceLeftRef.current.style.transform = `translate3d(${-splitPct}%, 0, 0)`;
          mobileSliceLeftRef.current.style.opacity = String(fadeOut);
        }
        if (mobileSliceRightRef.current) {
          mobileSliceRightRef.current.style.transform = `translate3d(${splitPct}%, 0, 0)`;
          mobileSliceRightRef.current.style.opacity = String(fadeOut);
        }
      } else {
        if (leftColRef.current) {
          leftColRef.current.style.transform = `translate3d(${-contentShift}%, 0, 0)`;
          leftColRef.current.style.opacity = String(fadeOut);
        }
        if (rightColRef.current) {
          rightColRef.current.style.transform = `translate3d(${contentShift}%, 0, 0)`;
          rightColRef.current.style.opacity = String(fadeOut);
        }
        if (mottoRef.current) {
          mottoRef.current.style.transform = `translate3d(${contentShift}%, 0, 0)`;
          mottoRef.current.style.opacity = String(fadeOut);
        }
      }
      if (dividerRef.current) {
        dividerRef.current.style.opacity = String(Math.max(0, 1 - progress * 2.4));
      }
      if (bgRef.current) {
        bgRef.current.style.opacity = String(Math.max(0, 1 - progress * 2.0));
      }

      section.style.pointerEvents = progress > 0.55 ? 'none' : 'auto';
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateSplitOnScroll);
    };

    updateSplitOnScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('touchmove', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    const ctx = gsap.context(() => {
      gsap.from('.ab-left-anim', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.ab-journey-anim', {
        y: 38,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      });
    }, section);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('touchmove', onScroll);
      window.removeEventListener('resize', onScroll);
      ctx.revert();
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="ed-about-section">
      <div className="ab-sticky-stage">
        {/* Straight split backdrop halves that break open down the middle on scroll */}
        <div
          ref={leftHalfRef}
          className="ab-split-half ab-split-half--left"
          aria-hidden="true"
        />
        <div
          ref={rightHalfRef}
          className="ab-split-half ab-split-half--right"
          aria-hidden="true"
        />

        {/* Background sweeping silver shadow & glow curves */}
        <div ref={bgRef} className="ab-bg-layer" aria-hidden="true">
        <div className="ab-glow-center" />
        <div className="ab-shadow-arc ab-shadow-arc-tl" />
        <div className="ab-shadow-arc ab-shadow-arc-tr" />
        <div className="ab-shadow-arc ab-shadow-arc-br" />
        <svg
          className="ab-waves-svg"
          viewBox="0 0 1440 820"
          fill="none"
          preserveAspectRatio="none"
        >
          {/* Soft blurred silver shadow/glow trails behind curves */}
          <g filter="url(#abSoftGlow)" opacity="0.55">
            <path
              d="M-60 220 C120 80, 260 40, 390 -40"
              stroke="url(#abWaveStroke)"
              strokeWidth="12"
            />
            <path
              d="M1020 340 C1180 180, 1320 90, 1490 140"
              stroke="url(#abWaveStroke)"
              strokeWidth="14"
            />
            <path
              d="M-40 690 C220 620, 440 730, 680 840"
              stroke="url(#abWaveStroke)"
              strokeWidth="14"
            />
            <path
              d="M520 840 C780 650, 1140 580, 1490 660"
              stroke="url(#abWaveStroke)"
              strokeWidth="18"
            />
          </g>

          {/* Subtle crisp silver rim highlights */}
          <path
            d="M-60 220 C120 80, 260 40, 390 -40"
            stroke="url(#abWaveStroke)"
            strokeWidth="1.25"
            opacity="0.55"
          />
          <path
            d="M1140 -30 C1220 90, 1340 120, 1480 40"
            stroke="url(#abWaveStroke)"
            strokeWidth="1.1"
            opacity="0.4"
          />
          <path
            d="M1020 340 C1180 180, 1320 90, 1490 140"
            stroke="url(#abWaveStroke)"
            strokeWidth="1.3"
            opacity="0.52"
          />
          <path
            d="M-40 690 C220 620, 440 730, 680 840"
            stroke="url(#abWaveStroke)"
            strokeWidth="1.3"
            opacity="0.58"
          />
          <path
            d="M520 840 C780 650, 1140 580, 1490 660"
            stroke="url(#abWaveStroke)"
            strokeWidth="1.45"
            opacity="0.68"
          />
          <path
            d="M840 840 C1050 670, 1280 650, 1490 730"
            stroke="url(#abWaveStrokeSoft)"
            strokeWidth="1.15"
            opacity="0.42"
          />

          <defs>
            <filter
              id="abSoftGlow"
              x="-20%"
              y="-20%"
              width="140%"
              height="140%"
            >
              <feGaussianBlur stdDeviation="16" />
            </filter>
            <linearGradient
              id="abWaveStroke"
              x1="0"
              y1="0"
              x2="1440"
              y2="820"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="rgba(210,214,220,0.12)" />
              <stop offset="35%" stopColor="rgba(255,255,255,0.68)" />
              <stop offset="65%" stopColor="rgba(210,214,220,0.6)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.14)" />
            </linearGradient>
            <linearGradient
              id="abWaveStrokeSoft"
              x1="0"
              y1="820"
              x2="1440"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="rgba(191,195,200,0.1)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.45)" />
              <stop offset="100%" stopColor="rgba(191,195,200,0.1)" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Mobile-only 50/50 text-slicing curtain layers */}
      <div className="ab-m-slice-wrap">
        <div ref={mobileSliceLeftRef} className="ab-m-slice ab-m-slice--left">
          <div className="ab-left ab-left--mobile">
            <div className="ab-pill">
              <span className="ab-pill-dot" />
              <span>About Me</span>
            </div>
            <h2 className="ab-heading">
              Hi, I&rsquo;m
              <br />
              <span className="ab-heading-silver">Kavisheak</span>
            </h2>
            <p className="ab-role">Undergraduate in Computer Science</p>
            <div className="ab-role-line" />
            <p className="ab-bio">
              I&rsquo;m a Computer Science undergraduate at Uva Wellassa
              University, passionate about software development, problem-solving
              and exploring emerging technologies. I enjoy transforming ideas
              into practical digital solutions through creativity and continuous
              learning.
            </p>
            <div className="ab-traits">
              {TRAITS.map((trait) => (
                <div key={trait.id} className="ab-trait-card">
                  <span className="ab-trait-icon" aria-hidden="true">
                    {trait.icon}
                  </span>
                  <span className="ab-trait-label">
                    {trait.line1}
                    <br />
                    {trait.line2}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          ref={mobileSliceRightRef}
          className="ab-m-slice ab-m-slice--right"
          aria-hidden="true"
        >
          <div className="ab-left ab-left--mobile">
            <div className="ab-pill">
              <span className="ab-pill-dot" />
              <span>About Me</span>
            </div>
            <h2 className="ab-heading">
              Hi, I&rsquo;m
              <br />
              <span className="ab-heading-silver">Kavisheak</span>
            </h2>
            <p className="ab-role">Undergraduate in Computer Science</p>
            <div className="ab-role-line" />
            <p className="ab-bio">
              I&rsquo;m a Computer Science undergraduate at Uva Wellassa
              University, passionate about software development, problem-solving
              and exploring emerging technologies. I enjoy transforming ideas
              into practical digital solutions through creativity and continuous
              learning.
            </p>
            <div className="ab-traits">
              {TRAITS.map((trait) => (
                <div key={trait.id} className="ab-trait-card">
                  <span className="ab-trait-icon" aria-hidden="true">
                    {trait.icon}
                  </span>
                  <span className="ab-trait-label">
                    {trait.line1}
                    <br />
                    {trait.line2}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="ab-container">
        <div className="ab-layout">
          {/* LEFT COLUMN: About Me Intro & Traits */}
          <div ref={leftColRef} className="ab-left">
            <div className="ab-pill ab-left-anim ab-m-split-left">
              <span className="ab-pill-dot" />
              <span>About Me</span>
            </div>

            <h2 className="ab-heading ab-left-anim ab-m-split-right">
              Hi, I&rsquo;m
              <br />
              <span className="ab-heading-silver">Kavisheak</span>
            </h2>

            <p className="ab-role ab-left-anim ab-m-split-left">
              Undergraduate in Computer Science
            </p>
            <div className="ab-role-line ab-left-anim ab-m-split-left" />

            <p className="ab-bio ab-left-anim ab-m-split-right">
              I&rsquo;m a Computer Science undergraduate at Uva Wellassa
              University, passionate about software development, problem-solving
              and exploring emerging technologies. I enjoy transforming ideas
              into practical digital solutions through creativity and continuous
              learning.
            </p>

            <div className="ab-traits ab-left-anim">
              {TRAITS.map((trait, idx) => (
                <div
                  key={trait.id}
                  className={`ab-trait-card ${
                    idx % 2 === 0 ? 'ab-m-split-left' : 'ab-m-split-right'
                  }`}
                >
                  <span className="ab-trait-icon" aria-hidden="true">
                    {trait.icon}
                  </span>
                  <span className="ab-trait-label">
                    {trait.line1}
                    <br />
                    {trait.line2}
                  </span>
                </div>
              ))}
            </div>

            <a href="#projects" className="ab-explore-btn ab-left-anim">
              <span>Explore My Work</span>
              <span className="ab-explore-arrow" aria-hidden="true">
                &rarr;
              </span>
            </a>
          </div>

          {/* CENTER VERTICAL DIVIDER */}
          <div ref={dividerRef} className="ab-center-divider" aria-hidden="true">
            <span className="ab-divider-line" />
            <span className="ab-divider-node" />
          </div>

          {/* RIGHT COLUMN: My Journey Timeline */}
          <div ref={rightColRef} className="ab-right">
            <div className="ab-journey-header ab-journey-anim">
              <h3 className="ab-journey-title">My Journey</h3>
              <span className="ab-journey-line" />
            </div>

            <div className="ab-timeline">
              <span className="ab-timeline-rail" aria-hidden="true" />
              {JOURNEY_ITEMS.map((item) => (
                <div key={item.id} className="ab-timeline-item ab-journey-anim">
                  <div className="ab-timeline-icon" aria-hidden="true">
                    {item.icon}
                  </div>
                  <div className="ab-timeline-card">
                    <h4 className="ab-timeline-title">{item.title}</h4>
                    <p className="ab-timeline-text">
                      {item.line1}
                      <br />
                      {item.line2}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom-right Motto */}
        <div ref={mottoRef} className="ab-motto-wrap">
          <div className="ab-motto">
            <span>LEARN</span>
            <span className="ab-motto-dot">&bull;</span>
            <span>BUILD</span>
            <span className="ab-motto-dot">&bull;</span>
            <span>INNOVATE</span>
          </div>
          <div className="ab-motto-line" />
        </div>
      </div>
      </div>
    </section>
  );
}

export default AboutSection;
