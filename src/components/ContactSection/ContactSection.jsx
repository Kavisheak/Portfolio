import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ContactSection.css';

gsap.registerPlugin(ScrollTrigger);

const PARTICLES = [
  { id: 1, left: '12%', top: '18%', size: 3, duration: '14s', delay: '0s' },
  { id: 2, left: '24%', top: '72%', size: 2, duration: '18s', delay: '-4s' },
  { id: 3, left: '38%', top: '34%', size: 2.5, duration: '16s', delay: '-2s' },
  { id: 4, left: '49%', top: '82%', size: 3, duration: '20s', delay: '-7s' },
  { id: 5, left: '57%', top: '22%', size: 2, duration: '15s', delay: '-5s' },
  { id: 6, left: '68%', top: '66%', size: 2.5, duration: '19s', delay: '-9s' },
  { id: 7, left: '82%', top: '28%', size: 3, duration: '17s', delay: '-3s' },
  { id: 8, left: '91%', top: '74%', size: 2, duration: '21s', delay: '-6s' },
  { id: 9, left: '16%', top: '48%', size: 2, duration: '17s', delay: '-8s' },
  { id: 10, left: '74%', top: '44%', size: 2.5, duration: '15s', delay: '-1s' },
];

const ContactSection = () => {
  const sectionRef = useRef(null);
  const envelopeRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitState, setSubmitState] = useState('idle'); // 'idle' | 'sending' | 'sent'

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.ct-header-anim', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('.ct-left-anim', {
        x: -28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          once: true,
        },
      });

      // Envelope smoothly appears on entering Contact section
      gsap.fromTo(
        envelopeRef.current,
        { y: 44, opacity: 0, scale: 0.86, rotateX: 16, rotateY: -18 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          rotateX: 0,
          rotateY: 0,
          duration: 1.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            once: true,
          },
        }
      );

      gsap.from('.ct-form-card', {
        x: 28,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          once: true,
        },
      });

      // Scene 05 scroll-driven entrance swipe-up + depth dolly on 3D envelope stage
      gsap.fromTo(
        '.ct-container',
        { y: 80, opacity: 0.15, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 95%',
            end: 'top 30%',
            scrub: 0.85,
            refreshPriority: 0,
          },
        }
      );

      gsap.fromTo(
        '.ct-stage',
        { scale: 0.94, y: 18 },
        {
          scale: 1.04,
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
            refreshPriority: 0,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitState !== 'idle') return;

    setSubmitState('sending');

    setTimeout(() => {
      setSubmitState('sent');
    }, 950);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setSubmitState('idle');
  };

  return (
    <section id="contact" ref={sectionRef} className="ct-section">
      {/* Background atmospheric elements */}
      <div className="ct-bg-layer" aria-hidden="true">
        <div className="ct-radial-glow" />
        <div className="ct-dots ct-dots-tr" />
        <div className="ct-dots ct-dots-bl" />
        <div className="ct-wave ct-wave-tl" />
        <div className="ct-wave ct-wave-br" />
        <div className="ct-particles">
          {PARTICLES.map((p) => (
            <span
              key={p.id}
              className="ct-particle"
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                animationDuration: p.duration,
                animationDelay: p.delay,
              }}
            />
          ))}
        </div>
      </div>

      <div className="ct-container">
        {/* Top Centered Header */}
        <header className="ct-header">
          <div className="ct-pill ct-header-anim">
            <span className="ct-pill-dot" />
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="ct-title ct-header-anim">
            Contact <span className="ct-title-silver">Me</span>
          </h2>
          <p className="ct-subtitle ct-header-anim">
            Let&apos;s turn your ideas into reality. Feel free to reach out!
          </p>
          <div className="ct-header-line ct-header-anim" />
        </header>

        {/* Three-Column Main Grid */}
        <div className="ct-grid">
          {/* LEFT COLUMN: Availability & Contact Info */}
          <div className="ct-left">
            <div className="ct-status-pill ct-left-anim">
              <span className="ct-status-dot" />
              <span>Always Open</span>
            </div>

            <h3 className="ct-left-heading ct-left-anim">
              Have a Project
              <br />
              <span className="ct-left-heading-silver">in Mind?</span>
            </h3>

            <p className="ct-left-copy ct-left-anim">
              I&apos;m currently available for freelance work, collaborations,
              and exciting opportunities. Let&apos;s discuss how we can work
              together!
            </p>

            <div className="ct-info-list ct-left-anim">
              <a
                href="mailto:skavisheak.official@gmail.com"
                className="ct-info-pill"
              >
                <span className="ct-info-icon" aria-hidden="true">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <span className="ct-info-text">
                  <span className="ct-info-value">skavisheak.official@gmail.com</span>
                  <span className="ct-info-sub">Drop me a mail</span>
                </span>
                <span className="ct-info-arrow" aria-hidden="true">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </a>

              <a href="tel:+94774587739" className="ct-info-pill">
                <span className="ct-info-icon" aria-hidden="true">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span className="ct-info-text">
                  <span className="ct-info-value">+94 77 458 7739</span>
                  <span className="ct-info-sub">Call me anytime</span>
                </span>
                <span className="ct-info-arrow" aria-hidden="true">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </a>

              <div className="ct-info-pill">
                <span className="ct-info-icon" aria-hidden="true">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span className="ct-info-text">
                  <span className="ct-info-value">Badulla, Sri Lanka</span>
                  <span className="ct-info-sub">Visit if you&apos;re nearby</span>
                </span>
                <span className="ct-info-arrow" aria-hidden="true">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>

            <div className="ct-socials-wrap ct-left-anim">
              <div className="ct-socials-label">
                <span className="ct-socials-line ct-socials-line-left" />
                <span>Follow Me</span>
                <span className="ct-socials-line" />
              </div>
              <div className="ct-socials">
                <a
                  href="https://github.com/Kavisheak"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="ct-social-btn"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                  </svg>
                </a>

                <a
                  href="https://www.linkedin.com/in/shanmugaraja-kavisheak-b50a1535a/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="ct-social-btn"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                  </svg>
                </a>

                <a
                  href="mailto:skavisheak.official@gmail.com"
                  aria-label="Email"
                  className="ct-social-btn"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </a>

                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="X"
                  className="ct-social-btn"
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* CENTER COLUMN: 3D Floating Envelope & Orbiting Icons */}
          <div className="ct-center" aria-hidden="true">
            <div className="ct-stage">
              {/* Spotlight beam & orbital ring */}
              <div className="ct-stage-glow" />
              <div className="ct-orbit-plane">
                <div className="ct-orbit-ring" />
                <div className="ct-orbit-ring ct-orbit-ring-secondary" />
              </div>

              {/* Orbiting Icons */}
              <div className="ct-orbit-track ct-orbit-1">
                <div className="ct-orbit-badge">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m22 2-7 20-4-9-9-4Z" />
                    <path d="M22 2 11 13" />
                  </svg>
                </div>
              </div>

              <div className="ct-orbit-track ct-orbit-2">
                <div className="ct-orbit-badge">
                  <span className="ct-at-symbol">@</span>
                </div>
              </div>

              <div className="ct-orbit-track ct-orbit-3">
                <div className="ct-orbit-badge">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    <path d="M8 10h.01" />
                    <path d="M12 10h.01" />
                    <path d="M16 10h.01" />
                  </svg>
                </div>
              </div>

              {/* Floating 3D Envelope */}
              <div
                ref={envelopeRef}
                className={`ct-envelope-wrap ${
                  submitState === 'sending' ? 'is-launching' : ''
                }`}
              >
                <div className="ct-envelope-card">
                  <div className="ct-envelope-specular" />
                  <svg
                    className="ct-envelope-svg"
                    width="74"
                    height="56"
                    viewBox="0 0 74 56"
                    fill="none"
                  >
                    <rect
                      x="3"
                      y="3"
                      width="68"
                      height="50"
                      rx="9"
                      stroke="url(#envStroke)"
                      strokeWidth="2.8"
                    />
                    <path
                      d="M5 9L34.3 31.2C35.9 32.4 38.1 32.4 39.7 31.2L69 9"
                      stroke="url(#envStroke)"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M17 39L28 29M57 39L46 29"
                      stroke="url(#envStroke)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient
                        id="envStroke"
                        x1="3"
                        y1="3"
                        x2="71"
                        y2="53"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#FFFFFF" />
                        <stop offset="0.55" stopColor="#D4D8DD" />
                        <stop offset="1" stopColor="#8A8F98" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>

              {/* Metallic Pedestal */}
              <div className="ct-pedestal">
                <div className="ct-pedestal-top" />
                <div className="ct-pedestal-ring" />
                <div className="ct-pedestal-base" />
                <div className="ct-pedestal-shadow" />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Send a Message Form Card */}
          <div className="ct-right">
            <div
              className={`ct-form-card ${
                submitState === 'sent' ? 'is-sent' : ''
              }`}
            >
              <div className="ct-form-card-glow" aria-hidden="true" />

              {submitState === 'sent' ? (
                <div className="ct-sent-state">
                  <div className="ct-sent-icon-ring">
                    <svg
                      width="30"
                      height="30"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m22 2-7 20-4-9-9-4Z" />
                      <path d="M22 2 11 13" />
                    </svg>
                  </div>
                  <h3 className="ct-sent-title">Message Sent!</h3>
                  <p className="ct-sent-text">
                    Thanks for reaching out{formData.name ? `, ${formData.name}` : ''}.
                    Your message has been dispatched and I&apos;ll get back to
                    you shortly.
                  </p>
                  <button
                    type="button"
                    className="ct-reset-btn"
                    onClick={handleReset}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <div className="ct-form-header">
                    <div className="ct-form-title-row">
                      <span className="ct-form-title-icon" aria-hidden="true">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m22 2-7 20-4-9-9-4Z" />
                          <path d="M22 2 11 13" />
                        </svg>
                      </span>
                      <h3 className="ct-form-title">Send a Message</h3>
                    </div>
                    <p className="ct-form-subtitle">
                      I&apos;ll get back to you as soon as possible.
                    </p>
                    <div className="ct-form-divider" />
                  </div>

                  <form className="ct-form" onSubmit={handleSubmit}>
                    <div className="ct-input-row">
                      <label className="ct-field">
                        <span className="ct-field-icon" aria-hidden="true">
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                          </svg>
                        </span>
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={handleChange}
                          aria-label="Your Name"
                        />
                      </label>

                      <label className="ct-field">
                        <span className="ct-field-icon" aria-hidden="true">
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <rect x="2" y="4" width="20" height="16" rx="2" />
                            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                          </svg>
                        </span>
                        <input
                          type="email"
                          name="email"
                          required
                          placeholder="Your Email"
                          value={formData.email}
                          onChange={handleChange}
                          aria-label="Your Email"
                        />
                      </label>
                    </div>

                    <label className="ct-field">
                      <span className="ct-field-icon" aria-hidden="true">
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                          <path d="M8 10h.01" />
                          <path d="M12 10h.01" />
                          <path d="M16 10h.01" />
                        </svg>
                      </span>
                      <input
                        type="text"
                        name="subject"
                        required
                        placeholder="Subject"
                        value={formData.subject}
                        onChange={handleChange}
                        aria-label="Subject"
                      />
                    </label>

                    <label className="ct-field ct-field-textarea">
                      <span className="ct-field-icon" aria-hidden="true">
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                        </svg>
                      </span>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        placeholder="Your Message..."
                        value={formData.message}
                        onChange={handleChange}
                        aria-label="Your Message"
                      />
                    </label>

                    <button
                      type="submit"
                      disabled={submitState === 'sending'}
                      className={`ct-submit-btn ${
                        submitState === 'sending' ? 'is-sending' : ''
                      }`}
                    >
                      <span>
                        {submitState === 'sending'
                          ? 'Sending...'
                          : 'Send Message'}
                      </span>
                      <span className="ct-submit-plane" aria-hidden="true">
                        <svg
                          width="17"
                          height="17"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="m22 2-7 20-4-9-9-4Z" />
                          <path d="M22 2 11 13" />
                        </svg>
                      </span>
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Centered Divider */}
        <div className="ct-footer-divider">
          <span className="ct-footer-line" />
          <div className="ct-footer-pill">
            <span className="ct-footer-dot" />
            <span>Let&apos;s Connect</span>
          </div>
          <span className="ct-footer-line" />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
