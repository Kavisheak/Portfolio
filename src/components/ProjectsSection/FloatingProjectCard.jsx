import React from 'react';

const PROJECT_ICONS = {
  eascca: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18" />
      <path d="M5 21V7l7-4 7 4v14" />
      <path d="M9 21v-6h6v6" />
      <path d="M9 10h.01" />
      <path d="M15 10h.01" />
    </svg>
  ),
  'nexus-pos': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  ),
  'drone-dem': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2v4" />
      <path d="M4.93 4.93 7.76 7.76" />
      <path d="M19.07 4.93 16.24 7.76" />
      <circle cx="12" cy="12" r="4" />
      <path d="M4.93 19.07 7.76 16.24" />
      <path d="M19.07 19.07 16.24 16.24" />
    </svg>
  ),
  'intern-spark': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  ),
};

function FloatingProjectCard({
  project,
  slotClass,
  isCenter,
  onSelect,
  onOpenDetails,
}) {
  return (
    <div
      role="listitem"
      className={`pj2-card ${slotClass}`}
      onClick={onSelect}
    >
      <div className="pj2-card-top-glow" aria-hidden="true" />

      <div className="pj2-card-header">
        <div className="pj2-card-icon" aria-hidden="true">
          {PROJECT_ICONS[project.id] || PROJECT_ICONS.eascca}
        </div>
        <div className="pj2-card-titles">
          <h3>{project.name}</h3>
          <p>{project.category}</p>
        </div>
        <button
          type="button"
          className="pj2-card-arrow"
          aria-label={`Open ${project.name}`}
          onClick={(e) => {
            e.stopPropagation();
            onOpenDetails();
          }}
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>

      <div className="pj2-card-media">
        <img src={project.thumbnail} alt={project.name} />
        <div className="pj2-card-media-fade" />
      </div>

      {isCenter && <div className="pj2-finger-contact" aria-hidden="true" />}
    </div>
  );
}

export default FloatingProjectCard;
