import React from 'react';

function GeometricBackground({ bgLayerRef }) {
  return (
    <>
      <div className="ed-hero-grid-bg" aria-hidden="true" />
      <div className="ed-hero-grain" aria-hidden="true" />
      <div className="ed-hero-light-sweep" aria-hidden="true" />

      <div ref={bgLayerRef} className="ed-hero-backdrop" aria-hidden="true">
        <span className="ed-faint-word">ENGINEER</span>
        <div className="ed-charcoal-slab ed-charcoal-slab--1" />
        <div className="ed-charcoal-slab ed-charcoal-slab--2" />
        <div className="ed-silver-line ed-silver-line--diag" />
      </div>
    </>
  );
}

export default GeometricBackground;
