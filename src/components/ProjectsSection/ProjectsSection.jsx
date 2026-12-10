import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ProjectsSection.css';
import { PROJECTS_DATA } from './projectsData';
import vrDevMono from '../../assets/vr_dev_mono.jpg';

gsap.registerPlugin(ScrollTrigger);

const RING_SLOTS = 8;
const STEP_ANGLE = 360 / RING_SLOTS; // 45deg around full 360° circle

function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalProject, setModalProject] = useState(null);
  const sectionRef = useRef(null);
  const ringRef = useRef(null);

  const count = PROJECTS_DATA.length;
  const activeProject = PROJECTS_DATA[activeIndex] || PROJECTS_DATA[0];
  const circularItems = Array.from({ length: RING_SLOTS }, (_, slotIdx) => ({
    slotIdx,
    project: PROJECTS_DATA[slotIdx % count],
  }));

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && modalProject) {
        setModalProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalProject]);

  useEffect(() => {
    const section = sectionRef.current;
    const ringEl = ringRef.current;
    if (!section || !ringEl) return;

    const maxRot = (count - 1) * STEP_ANGLE;
    let rafId = 0;

    const updateRingOnScroll = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const scrollable = section.offsetHeight - window.innerHeight;
      const progress =
        scrollable > 0
          ? Math.min(1, Math.max(0, -rect.top / scrollable))
          : 0;

      ringEl.style.transform = `rotateY(${(-progress * maxRot).toFixed(2)}deg)`;

      const idx = Math.min(
        count - 1,
        Math.max(0, Math.round(progress * (count - 1)))
      );
      setActiveIndex((prev) => (prev !== idx ? idx : prev));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateRingOnScroll);
      }
    };

    updateRingOnScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('touchmove', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    const ctx = gsap.context(() => {
      gsap.from('.pj5-header-anim', {
        y: 24,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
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
  }, [count]);

  return (
    <section id="projects" ref={sectionRef} className="pj5-section">
      <div className="pj5-sticky-stage">
        {/* Background Concentric Rings & Volumetric Silver Glow */}
        <div className="pj5-bg-layer" aria-hidden="true">
          <div className="pj5-glow-center" />
          <div className="pj5-bg-rings">
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="pj5-container">
        {/* Top Centered Display Typography matching Reference */}
        <header className="pj5-header">
          <span className="pj5-kicker pj5-header-anim">MY</span>
          <h2 className="pj5-title pj5-header-anim">PROJECTS</h2>
          <span className="pj5-speak pj5-header-anim">SPEAK</span>
          <div className="pj5-sub-row pj5-header-anim">
            <span className="pj5-sub-line" />
            <span className="pj5-sub-text">before I do</span>
            <span className="pj5-sub-line" />
          </div>
        </header>

        {/* 3D Cylindrical Screen Carousel + VR Developer Foreground */}
        <div className="pj5-stage">
          <div className="pj5-3d-viewport">
            <div ref={ringRef} className="pj5-3d-ring">
              {circularItems.map(({ slotIdx, project }) => {
                const angle = slotIdx * STEP_ANGLE;
                const isActive = slotIdx === activeIndex;
                return (
                  <button
                    key={`${slotIdx}-${project.id}`}
                    type="button"
                    className={`pj5-screen-card ${isActive ? 'is-active' : ''}`}
                    style={{
                      transform: `rotateY(${angle}deg) translateZ(var(--pj5-ring-z, 430px))`,
                    }}
                    onClick={() => setModalProject(project)}
                  >
                    <div className="pj5-screen-chrome">
                      <span className="pj5-chrome-dots">
                        <i />
                        <i />
                        <i />
                      </span>
                      <span className="pj5-chrome-num">{project.number}</span>
                    </div>

                    <div className="pj5-screen-media">
                      <img src={project.thumbnail} alt={project.name} />
                    </div>

                    <div className="pj5-screen-info">
                      <strong>{project.name}</strong>
                      <small>{project.category}</small>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Foreground Monochrome VR Developer */}
          <div className="pj5-vr-wrap" aria-hidden="true">
            <img src={vrDevMono} alt="" className="pj5-vr-img" />
          </div>
        </div>

        {/* Bottom HUD Bar: Active Project + Progress + Details / GitHub */}
        <div className="pj5-hud">
          <div className="pj5-hud-progress">
            {PROJECTS_DATA.map((p, idx) => (
              <span
                key={p.id}
                className={`pj5-hud-dot ${idx === activeIndex ? 'is-active' : ''}`}
              />
            ))}
          </div>

          <div className="pj5-hud-meta">
            <strong>
              {activeProject.number}. {activeProject.name}
            </strong>
            <span>&mdash; {activeProject.category}</span>
          </div>

          <div className="pj5-hud-actions">
            <button
              type="button"
              className="pj5-hud-btn"
              onClick={() => setModalProject(activeProject)}
            >
              View Details &rarr;
            </button>
            <a
              href={activeProject.github}
              target="_blank"
              rel="noreferrer"
              className="pj5-hud-btn pj5-hud-btn--ghost"
            >
              GitHub &rarr;
            </a>
          </div>
        </div>
      </div>
      </div>

      {/* Full Project Details Modal */}
      {modalProject && (
        <div
          className="proj-modal-backdrop"
          onClick={() => setModalProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={modalProject.name}
        >
          <div className="proj-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="proj-modal-close"
              onClick={() => setModalProject(null)}
              aria-label="Close project details"
            >
              &times;
            </button>

            <div className="pj2-focus-media" style={{ marginBottom: '1rem' }}>
              <img src={modalProject.thumbnail} alt={modalProject.name} />
            </div>

            <span className="proj-modal-tag">
              {modalProject.number}. // {modalProject.category}
            </span>
            <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.45rem' }}>
              {modalProject.name}
            </h3>
            <p className="pj2-focus-summary">{modalProject.summary}</p>

            <div className="proj-modal-metrics">
              {modalProject.metrics.map((m) => (
                <div key={m.label} className="proj-modal-metric">
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>

            {modalProject.frontendStack || modalProject.backendStack ? (
              <div className="proj-modal-stack-groups">
                {modalProject.frontendStack && (
                  <div className="proj-modal-stack-group">
                    <small className="proj-modal-stack-label">Frontend</small>
                    <div className="proj-modal-stack">
                      {modalProject.frontendStack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>
                )}
                {modalProject.backendStack && (
                  <div className="proj-modal-stack-group">
                    <small className="proj-modal-stack-label">
                      Backend &amp; Security
                    </small>
                    <div className="proj-modal-stack">
                      {modalProject.backendStack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="proj-modal-stack">
                {modalProject.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            )}

            <a
              href={modalProject.github}
              target="_blank"
              rel="noreferrer"
              className="proj-modal-github"
            >
              View Repository on GitHub &rarr;
            </a>
          </div>
        </div>
      )}
    </section>
  );
}

export default ProjectsSection;
