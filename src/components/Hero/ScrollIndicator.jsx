import React from 'react';

function ScrollIndicator() {
  return (
    <div className="ed-scroll-indicator" aria-hidden="true">
      <div className="ed-mouse">
        <span className="ed-mouse-wheel" />
      </div>
      <span className="ed-scroll-label">SCROLL TO EXPLORE</span>
    </div>
  );
}

export default ScrollIndicator;
