import React from 'react';

function TechnologyBar({ onOpenMore }) {
  return (
    <div className="pj2-tech-dock">
      <span className="pj2-tech-label">Technologies Used:</span>
      <div className="pj2-tech-icons">
        <span className="pj2-tech-item" title="React">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <circle cx="12" cy="12" r="2.2" fill="currentColor" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" />
            <ellipse
              cx="12"
              cy="12"
              rx="10"
              ry="4.2"
              transform="rotate(60 12 12)"
            />
            <ellipse
              cx="12"
              cy="12"
              rx="10"
              ry="4.2"
              transform="rotate(120 12 12)"
            />
          </svg>
        </span>
        <span className="pj2-tech-sep" />
        <span className="pj2-tech-item" title="Next.js">
          <span className="pj2-tech-n">N</span>
        </span>
        <span className="pj2-tech-sep" />
        <span className="pj2-tech-item" title="Node.js">
          <span className="pj2-tech-hex">JS</span>
        </span>
        <span className="pj2-tech-sep" />
        <span className="pj2-tech-item" title="PostgreSQL / MongoDB">
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <ellipse cx="12" cy="5" rx="8" ry="3" />
            <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
            <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
          </svg>
        </span>
        <span className="pj2-tech-sep" />
        <span className="pj2-tech-item" title="Tailwind CSS">
          <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12z" />
          </svg>
        </span>
      </div>
      <span className="pj2-tech-sep" />
      <button type="button" className="pj2-tech-more" onClick={onOpenMore}>
        + More
      </button>
    </div>
  );
}

export default TechnologyBar;
