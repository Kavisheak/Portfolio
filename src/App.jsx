import React, { useEffect, useState } from 'react';
import './App.css';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection/ProjectsSection';
import ContactSection from './components/ContactSection/ContactSection';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.42;
      let current = 'home';

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom > 80) {
          current = link.id;
        }
      }

      setActiveSection((prev) => (prev !== current ? current : prev));
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  const handleNavClick = (id) => {
    setMenuOpen(false);
    if (document.getElementById(id)) {
      setActiveSection(id);
    }
  };

  return (
    <div className="site-shell">
      {/* Top Minimal Navigation */}
      <header className="ed-navbar">
        <a href="#home" className="ed-brand" onClick={() => handleNavClick('home')}>
          <span className="ed-brand-mark">K.</span>
          <span className="ed-brand-name">Kavisheak</span>
        </a>

        <nav className="ed-nav-links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`ed-nav-link ${activeSection === link.id ? 'is-active' : ''}`}
              onClick={() => handleNavClick(link.id)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="ed-nav-right">
          <a href="#contact" className="ed-talk-btn">
            Let&apos;s Talk
          </a>

          <button
            type="button"
            className={`ed-hamburger ${menuOpen ? 'is-open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <nav className={`ed-mobile-drawer ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        {NAV_LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={activeSection === link.id ? 'is-active' : ''}
            onClick={() => handleNavClick(link.id)}
          >
            {link.label}
          </a>
        ))}
        <a href="#contact" className="ed-talk-btn" onClick={() => handleNavClick('contact')}>
          Let&apos;s Talk
        </a>
      </nav>

      {/* Hero Section */}
      <Hero />

      {/* Interactive Hacker-Unmask About Section */}
      <AboutSection />

      {/* Monochrome Skills Section */}
      <SkillsSection />

      {/* Cinematic 3-Zone Projects Showcase */}
      <ProjectsSection />

      {/* Contact Section */}
      <ContactSection />
    </div>
  );
}

export default App;
