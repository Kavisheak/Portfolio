import React from 'react';
import heroPortrait from '../../assets/kavisheak_hero_portrait.png';

function ProfilePortrait({ portraitLayerRef }) {
  return (
    <div ref={portraitLayerRef} className="ed-hero-visual">
      <span className="ed-bg-k" aria-hidden="true">
        K
      </span>
      <div className="ed-silver-aura" aria-hidden="true" />
      <div className="ed-circle-outline" aria-hidden="true" />
      <div className="ed-circle-inner" aria-hidden="true" />
      <div className="ed-circle-outer-3" aria-hidden="true" />
      <div className="ed-spotlight" aria-hidden="true" />
      <div className="ed-smoke ed-smoke--left" aria-hidden="true" />
      <div className="ed-smoke ed-smoke--right" aria-hidden="true" />

      <div className="ed-portrait-float">
        <img
          src={heroPortrait}
          alt="Kavisheak — Software Engineer"
          className="ed-portrait ed-open-portrait"
        />
      </div>

      <div className="ed-portrait-fade" aria-hidden="true" />
    </div>
  );
}

export default ProfilePortrait;
