import React from 'react';

function AchievementStatistics() {
  return (
    <div className="proj-stats-bar" aria-label="Achievement statistics">
      <div className="proj-stat-item">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          width="19"
          height="19"
          aria-hidden="true"
        >
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
          <line x1="14" y1="4" x2="10" y2="20" />
        </svg>
        <div>
          <strong>5+</strong>
          <span>Projects Completed</span>
        </div>
      </div>

      <span className="proj-stat-sep" aria-hidden="true" />

      <div className="proj-stat-item">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          width="19"
          height="19"
          aria-hidden="true"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
        <div>
          <strong>3+</strong>
          <span>Innovative Solutions</span>
        </div>
      </div>

      <span className="proj-stat-sep" aria-hidden="true" />

      <div className="proj-stat-item">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          width="19"
          height="19"
          aria-hidden="true"
        >
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
          <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        </svg>
        <div>
          <strong>Full-Stack</strong>
          <span>Developer</span>
        </div>
      </div>
    </div>
  );
}

export default AchievementStatistics;
