import React from 'react';

function ProjectNavigation({ onPrev, onNext }) {
  return (
    <div className="pj2-top-nav">
      <button
        type="button"
        className="pj2-nav-circle"
        onClick={onPrev}
        aria-label="Previous project"
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <button
        type="button"
        className="pj2-nav-circle"
        onClick={onNext}
        aria-label="Next project"
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
    </div>
  );
}

export default ProjectNavigation;
