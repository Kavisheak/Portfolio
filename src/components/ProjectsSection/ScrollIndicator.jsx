import React from 'react';

function ScrollIndicator() {
  return (
    <div className="proj-scroll-indicator" aria-hidden="true">
      <span className="proj-scroll-text">Scroll to explore</span>
      <div className="proj-scroll-mouse">
        <span className="proj-scroll-wheel" />
      </div>
      <span className="proj-scroll-line" />
    </div>
  );
}

export default ScrollIndicator;
