import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './SkillsSection.css';

gsap.registerPlugin(ScrollTrigger);

const SKILL_CARDS = [
  {
    id: 'programming',
    title: 'Programming',
    percent: 90,
    detail: 'Java · Python · PHP · Bash',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    ),
  },
  {
    id: 'web-mobile',
    title: 'Web & Mobile',
    percent: 88,
    detail: 'React · React Native · Expo',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" width="20" height="20">
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    id: 'databases',
    title: 'Databases',
    percent: 85,
    detail: 'DBMS · SQL · Data Design',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20">
        <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
        <path d="M4.5 5.5v13c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-13" />
        <path d="M4.5 12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8" />
      </svg>
    ),
  },
  {
    id: 'cyber-security',
    title: 'Cyber Security',
    percent: 87,
    detail: 'CTF · Security Practices',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20">
        <path d="M12 2L4 5.5v6c0 5.25 3.4 9.75 8 11 4.6-1.25 8-5.75 8-11v-6L12 2Z" />
        <rect x="9.5" y="11" width="5" height="4" rx="1" />
        <path d="M10.5 11V9.5a1.5 1.5 0 0 1 3 0V11" />
      </svg>
    ),
  },
  {
    id: 'vision',
    title: 'Computer Vision',
    percent: 86,
    detail: 'OpenCV · 3D Photogrammetry',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20">
        <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    id: 'data-analysis',
    title: 'Data & AI',
    percent: 80,
    detail: 'ML Concepts · Image Processing',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20">
        <path d="M4 20h16" />
        <rect x="6" y="12" width="3" height="6" rx="0.8" />
        <rect x="11" y="7" width="3" height="11" rx="0.8" />
        <rect x="16" y="4" width="3" height="14" rx="0.8" />
      </svg>
    ),
  },
  {
    id: 'soft-skills',
    title: 'Soft Skills',
    percent: 92,
    detail: 'Project Leadership · Teamwork',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: 'tools-others',
    title: 'Tools & Linux',
    percent: 85,
    detail: 'VS Code · Node.js · Linux',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
      </svg>
    ),
  },
];

const TOOL_LOGOS = [
  {
    name: 'React',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: 'Node.js',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" width="28" height="28">
        <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2" />
        <text x="12" y="15" textAnchor="middle" fill="currentColor" stroke="none" fontSize="8" fontWeight="700">JS</text>
      </svg>
    ),
  },
  {
    name: 'Python',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" width="28" height="28">
        <path d="M12 3c-3 0-3.5 1.3-3.5 2.8V8h7v1H6.8C4.8 9 3.5 10.4 3.5 12.5S4.8 16 6.8 16H8v-2.2c0-1.6 1.3-2.8 3-2.8h4.5c1.4 0 2.5-1.1 2.5-2.5V5.8C18 4.3 15.5 3 12 3Z" />
        <path d="M12 21c3 0 3.5-1.3 3.5-2.8V16h-7v-1h8.7c2 0 3.3-1.4 3.3-3.5S19.2 8 17.2 8H16v2.2c0 1.6-1.3 2.8-3 2.8H8.5C7.1 13 6 14.1 6 15.5v2.7C6 19.7 8.5 21 12 21Z" />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="26" height="26">
        <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.36 1.12 2.94.86.09-.67.35-1.12.64-1.38-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
      </svg>
    ),
  },
  {
    name: 'VS Code',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" width="26" height="26">
        <path d="M16.5 3L21 5.2v13.6L16.5 21l-9-7.2L4 16.5 2.5 15l5.2-3L2.5 9 4 7.5l3.5 2.7L16.5 3Z" />
      </svg>
    ),
  },
  {
    name: 'Linux',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" width="26" height="26">
        <path d="M12 3c2.5 0 3.8 1.8 3.8 4.4 0 1.3.7 2.5 1.7 4 1.3 1.9 1.5 4.2.5 6-.8 1.4-2.5 2.1-6 2.1s-5.2-.7-6-2.1c-1-1.8-.8-4.1.5-6 1-1.5 1.7-2.7 1.7-4C8.2 4.8 9.5 3 12 3Z" />
        <circle cx="10.4" cy="6.8" r="0.7" fill="currentColor" />
        <circle cx="13.6" cy="6.8" r="0.7" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'OpenCV',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" width="26" height="26">
        <circle cx="12" cy="7" r="3.2" />
        <circle cx="7" cy="16" r="3.2" />
        <circle cx="17" cy="16" r="3.2" />
      </svg>
    ),
  },
];

function SkillsSection() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    const ctx = gsap.context(() => {
      // Skills -> Projects transition: Skills gently recesses as Projects swipes up
      gsap.to('.ed-skills-container', {
        scale: 0.94,
        y: -28,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'bottom 85%',
          end: 'bottom top',
          scrub: 0.75,
          refreshPriority: 2,
        },
      });
    }, el);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  const radius = 88;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = inView ? circumference * (1 - 0.9) : circumference;

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`ed-skills-section ${inView ? 'is-visible' : ''}`}
    >
      <div className="ed-skills-grain" aria-hidden="true" />
      <span className="ed-skills-watermark" aria-hidden="true">SKILLS</span>

      <div className="ed-skills-container">
        {/* Top Row: Intro + Circular 90% Gauge */}
        <div className="ed-skills-top">
          <div className="ed-skills-intro">
            <div className="ed-skills-badge">
              <span className="ed-skills-badge-dot" aria-hidden="true" />
              <span>MY SKILLS</span>
            </div>

            <h2 className="ed-skills-heading">
              <span className="ed-skills-heading-white">My</span>{' '}
              <span className="ed-skills-heading-silver">Skills</span>
            </h2>

            <p className="ed-skills-subtitle">Technologies &amp; Tools I Work With</p>

            <p className="ed-skills-desc">
              I have a strong foundation in modern technologies, and I&apos;m
              always eager to learn new tools and improve my skills for better
              solutions.
            </p>

            <div className="ed-skills-rule" aria-hidden="true">
              <span />
            </div>
          </div>

          <div className="ed-skills-gauge-wrap">
            <div className="ed-skills-gauge-halo" aria-hidden="true" />
            <svg className="ed-skills-gauge-svg" viewBox="0 0 210 210">
              <defs>
                <linearGradient id="skillGaugeGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="55%" stopColor="#BFC3C8" />
                  <stop offset="100%" stopColor="#737373" />
                </linearGradient>
              </defs>
              <circle
                cx="105"
                cy="105"
                r={radius}
                fill="none"
                stroke="rgba(191, 195, 200, 0.14)"
                strokeWidth="7"
              />
              <circle
                cx="105"
                cy="105"
                r={radius}
                fill="none"
                stroke="url(#skillGaugeGrad)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 105 105)"
                className="ed-skills-gauge-arc"
              />
            </svg>

            <div className="ed-skills-gauge-center">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="22" height="22" aria-hidden="true">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
                <line x1="14" y1="4" x2="10" y2="20" />
              </svg>
              <strong>90%</strong>
              <span>OVERALL<br />SKILL LEVEL</span>
            </div>
          </div>
        </div>

        {/* 8-Card Skill Grid (4 x 2) */}
        <div className="ed-skills-grid">
          {SKILL_CARDS.map((card, i) => (
            <div
              key={card.id}
              className="ed-skill-card"
              style={{ transitionDelay: `${i * 55}ms` }}
              title={card.detail}
            >
              <div className="ed-skill-icon-box">{card.icon}</div>

              <div className="ed-skill-info">
                <span className="ed-skill-name">{card.title}</span>
                <div className="ed-skill-bar-row">
                  <div className="ed-skill-bar-track">
                    <div
                      className="ed-skill-bar-fill"
                      style={{ width: inView ? `${card.percent}%` : '0%' }}
                    />
                  </div>
                  <span className="ed-skill-pct">{card.percent}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Tools & Technologies Strip */}
        <div className="ed-tools-footer">
          <div className="ed-tools-divider">
            <span />
            <small>TOOLS &amp; TECHNOLOGIES</small>
            <span />
          </div>

          <div className="ed-tools-logos">
            {TOOL_LOGOS.map((tool) => (
              <div key={tool.name} className="ed-tool-logo" title={tool.name} aria-label={tool.name}>
                {tool.svg}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
