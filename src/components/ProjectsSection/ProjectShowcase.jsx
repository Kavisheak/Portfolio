import React from 'react';
import CircularPlatform from './CircularPlatform';
import FloatingProjectCard from './FloatingProjectCard';
import handReachMono from '../../assets/hand_reach_mono.jpg';

function ProjectShowcase({
  projects,
  activeIndex,
  handRef,
  onCardClick,
  onOpenDetails,
  tilt,
  onMouseMove,
  onMouseLeave,
}) {
  const count = projects.length;

  const getSlotClass = (idx) => {
    const diff = (idx - activeIndex + count) % count;
    if (diff === 0) return 'is-slot-center';
    if (diff === 1) return 'is-slot-right-bottom';
    if (diff === 2) return 'is-slot-right-top';
    return 'is-slot-left';
  };

  return (
    <div
      className="pj2-stage"
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        '--pj2-tilt-x': `${tilt.x}deg`,
        '--pj2-tilt-y': `${tilt.y}deg`,
      }}
    >
      <CircularPlatform />

      {/* 3D Floating Glass Project Cards */}
      <div className="pj2-carousel" role="list" aria-label="Projects Showcase">
        {projects.map((project, idx) => (
          <FloatingProjectCard
            key={project.id}
            project={project}
            slotClass={getSlotClass(idx)}
            isCenter={idx === activeIndex}
            onSelect={() => onCardClick(idx)}
            onOpenDetails={() => onOpenDetails(idx)}
          />
        ))}
      </div>

      {/* Reaching Monochrome 3D Hand (layered behind main center panel) */}
      <div className="pj2-hand-wrap" aria-hidden="true">
        <div ref={handRef} className="pj2-hand-mover">
          <img src={handReachMono} alt="" className="pj2-hand-img" />
        </div>
      </div>
    </div>
  );
}

export default ProjectShowcase;
