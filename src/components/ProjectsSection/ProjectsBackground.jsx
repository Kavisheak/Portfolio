import React from 'react';

function ProjectsBackground({ planetRef, rockRef }) {
  return (
    <div className="proj-bg-layer" aria-hidden="true">
      {/* Fine background grid lines */}
      <div className="proj-bg-grid" />

      {/* Distant stars & subtle floating dust particles */}
      <div className="proj-stars" />
      <div className="proj-particles">
        <span className="p-dot p-dot--1" />
        <span className="p-dot p-dot--2" />
        <span className="p-dot p-dot--3" />
        <span className="p-dot p-dot--4" />
        <span className="p-dot p-dot--5" />
      </div>

      {/* Massive grayscale planetary surface in upper-right */}
      <div ref={planetRef} className="proj-planet-wrap">
        <div className="proj-planet">
          <div className="proj-planet-craters" />
          <div className="proj-planet-rim" />
        </div>
      </div>

      {/* Dark atmospheric clouds & low-contrast volumetric lighting */}
      <div className="proj-volumetric-light" />
      <div className="proj-fog-layer" />

      {/* Rugged dark rocky platform stretching across the bottom */}
      <div ref={rockRef} className="proj-rocky-platform">
        <svg
          className="proj-rock-svg"
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="rockTopGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b1c1f" />
              <stop offset="35%" stopColor="#0f1012" />
              <stop offset="100%" stopColor="#050505" />
            </linearGradient>
            <linearGradient id="rockEdgeHighlight" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(191,195,200,0.04)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.28)" />
              <stop offset="100%" stopColor="rgba(191,195,200,0.04)" />
            </linearGradient>
          </defs>
          <path
            d="M0,145 L95,120 L185,134 L270,104 L365,122 L465,92 L580,108 L685,84 L790,98 L895,78 L1010,102 L1120,88 L1240,115 L1350,96 L1440,124 L1440,240 L0,240 Z"
            fill="url(#rockTopGrad)"
          />
          <path
            d="M0,145 L95,120 L185,134 L270,104 L365,122 L465,92 L580,108 L685,84 L790,98 L895,78 L1010,102 L1120,88 L1240,115 L1350,96 L1440,124"
            fill="none"
            stroke="url(#rockEdgeHighlight)"
            strokeWidth="1.5"
          />
          <path
            d="M110,185 L290,150 L440,175 L630,142 L820,166 L1040,138 L1260,170 L1440,155 L1440,240 L0,240 Z"
            fill="#09090b"
            opacity="0.9"
          />
        </svg>
        <div className="proj-laptop-ground-shadow" />
      </div>
    </div>
  );
}

export default ProjectsBackground;
