import React from 'react';

function CircularPlatform() {
  return (
    <>
      {/* Subtle orbital rings & floating particles behind showcase */}
      <div className="pj2-orbital-env" aria-hidden="true">
        <div className="pj2-orbital-ring pj2-orbital-ring--1" />
        <div className="pj2-orbital-ring pj2-orbital-ring--2" />
        <span className="pj2-dot pj2-dot--1" />
        <span className="pj2-dot pj2-dot--2" />
        <span className="pj2-dot pj2-dot--3" />
        <span className="pj2-dot pj2-dot--4" />
      </div>

      {/* Concentric Circular Metallic Platform */}
      <div className="pj2-pedestal" aria-hidden="true">
        <div className="pj2-pedestal-beam" />
        <div className="pj2-pedestal-top" />
        <div className="pj2-pedestal-ring" />
        <div className="pj2-pedestal-base" />
        <div className="pj2-pedestal-shadow" />
      </div>
    </>
  );
}

export default CircularPlatform;
