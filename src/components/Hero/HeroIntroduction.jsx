import React from 'react';

const NAME_CHARS = 'KAVISHEAK'.split('');

function HeroIntroduction() {
  return (
    <div className="ed-hero-intro">
      <p className="ed-kicker ed-open-kicker">THE DEVELOPER PROFILE</p>

      <div className="ed-status ed-open-badge">
        <span className="ed-status-dot" aria-hidden="true" />
        <span>SOFTWARE ENGINEER</span>
      </div>

      <p className="ed-greeting ed-open-greeting">Hello, I&apos;m</p>

      <h1 className="ed-name" aria-label="KAVISHEAK">
        {NAME_CHARS.map((char, idx) => (
          <span key={idx} className="ed-name-char">
            {char}
          </span>
        ))}
        <span className="ed-name-sweep" aria-hidden="true" />
      </h1>

      <h2 className="ed-role ed-open-role">
        Software Engineer &amp; Creative Developer
      </h2>

      <p className="ed-desc ed-desc-desktop">
        <span className="ed-desc-line">
          Passionate about building innovative digital experiences through
        </span>
        <span className="ed-desc-line">
          technology, creativity, and problem-solving. Transforming ideas
        </span>
        <span className="ed-desc-line">into meaningful digital solutions.</span>
      </p>

      <p className="ed-desc ed-desc-mobile ed-desc-line">
        Building innovative digital experiences and meaningful software solutions.
      </p>

      <div className="ed-hero-actions ed-open-actions">
        <a href="#projects" className="ed-btn-primary">
          <span>Explore My Work</span>
          <span className="ed-btn-arrow" aria-hidden="true">
            &rarr;
          </span>
        </a>
        <a href="#about" className="ed-btn-secondary">
          About Me
        </a>
      </div>
    </div>
  );
}

export default HeroIntroduction;
