import React from 'react';
import easccaBanner from '../../assets/eascca_banner.jpg';

/**
 * Renders the active project's realistic dark dashboard UI inside the 3D laptop screen.
 */
export function ProjectScreen({ project }) {
  if (project.screenMode === 'eascca') {
    return (
      <div className="proj-screen-ui proj-screen-eascca">
        <div className="proj-screen-topbar">
          <span className="proj-screen-brand">EASCCA CONFERENCE</span>
          <span className="proj-screen-pill">360° VENUE ENGINE</span>
        </div>
        <div className="proj-screen-eascca-body">
          <img
            src={easccaBanner}
            alt="EASCCA Conference Center Preview"
            className="proj-screen-cover-img"
          />
        </div>
      </div>
    );
  }

  if (project.screenMode === 'intern-spark') {
    return (
      <div className="proj-screen-ui">
        <div className="proj-screen-sidebar">
          <div className="proj-screen-logo">INTERN SPARK</div>
          <span className="is-active">Discover</span>
          <span>Saved Roles</span>
          <span>Applications</span>
          <span>Resume AI</span>
        </div>
        <div className="proj-screen-main">
          <div className="proj-screen-header">
            <div>
              <strong>Intern Spark · Finder</strong>
              <small>Live Tech Internships &amp; Skill Match</small>
            </div>
            <span className="proj-screen-status">320+ ROLES</span>
          </div>
          <div className="proj-screen-kpis">
            <div className="proj-kpi-box">
              <small>Open Roles</small>
              <strong>320+</strong>
            </div>
            <div className="proj-kpi-box">
              <small>Companies</small>
              <strong>85+</strong>
            </div>
            <div className="proj-kpi-box">
              <small>Profile Match</small>
              <strong>94%</strong>
            </div>
          </div>
          <div className="proj-screen-table">
            <div className="proj-table-row proj-table-head">
              <span>Role</span>
              <span>Company</span>
              <span>Mode</span>
              <span>Match</span>
            </div>
            <div className="proj-table-row">
              <span>SWE Intern</span>
              <span>WSO2</span>
              <span>Hybrid</span>
              <span>96%</span>
            </div>
            <div className="proj-table-row">
              <span>Frontend Dev</span>
              <span>99x</span>
              <span>Remote</span>
              <span>93%</span>
            </div>
            <div className="proj-table-row">
              <span>Cyber Intern</span>
              <span>Sysco LABS</span>
              <span>Onsite</span>
              <span>91%</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.screenMode === 'bike-parts') {
    return (
      <div className="proj-screen-ui">
        <div className="proj-screen-sidebar">
          <div className="proj-screen-logo">BIKE POS</div>
          <span className="is-active">Inventory</span>
          <span>Suppliers</span>
          <span>Billing</span>
          <span>Reports</span>
        </div>
        <div className="proj-screen-main">
          <div className="proj-screen-header">
            <div>
              <strong>Bike Parts Inventory</strong>
              <small>4,280 Active SKUs · Barcode Sync</small>
            </div>
            <span className="proj-screen-status">ONLINE</span>
          </div>
          <div className="proj-screen-kpis">
            <div className="proj-kpi-box">
              <small>Total SKUs</small>
              <strong>4,280</strong>
            </div>
            <div className="proj-kpi-box">
              <small>Suppliers</small>
              <strong>36</strong>
            </div>
            <div className="proj-kpi-box">
              <small>Restock Due</small>
              <strong>9</strong>
            </div>
          </div>
          <div className="proj-screen-table">
            <div className="proj-table-row proj-table-head">
              <span>Part Code</span>
              <span>Item</span>
              <span>Stock</span>
              <span>Price</span>
            </div>
            <div className="proj-table-row">
              <span>BP-402</span>
              <span>Brake Pad Set</span>
              <span>84</span>
              <span>LKR 3,200</span>
            </div>
            <div className="proj-table-row">
              <span>CH-118</span>
              <span>Drive Chain 428H</span>
              <span>41</span>
              <span>LKR 5,850</span>
            </div>
            <div className="proj-table-row">
              <span>FL-092</span>
              <span>Oil Filter Pro</span>
              <span>126</span>
              <span>LKR 1,450</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default: 01 NSM Motorcycle Spare-Parts POS Dashboard
  return (
    <div className="proj-screen-ui">
      <div className="proj-screen-sidebar">
        <div className="proj-screen-logo">NSM POS</div>
        <span className="is-active">Overview</span>
        <span>POS Billing</span>
        <span>Inventory</span>
        <span>Suppliers</span>
        <span>Analytics</span>
      </div>

      <div className="proj-screen-main">
        <div className="proj-screen-header">
          <div>
            <strong>NSM Motorcycle Spare Parts</strong>
            <small>Sales Overview &amp; Live Inventory</small>
          </div>
          <span className="proj-screen-status">LIVE SYNC</span>
        </div>

        <div className="proj-screen-kpis">
          <div className="proj-kpi-box">
            <small>Today Revenue</small>
            <strong>LKR 184.5k</strong>
          </div>
          <div className="proj-kpi-box">
            <small>Invoices</small>
            <strong>142</strong>
          </div>
          <div className="proj-kpi-box">
            <small>Stock Health</small>
            <strong>94.2%</strong>
          </div>
        </div>

        <div className="proj-screen-chart-card">
          <div className="proj-chart-head">
            <span>Weekly Revenue Trend</span>
            <small>+18.4%</small>
          </div>
          <svg viewBox="0 0 280 76" className="proj-chart-svg" preserveAspectRatio="none">
            <defs>
              <linearGradient id="nsmChartFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(101, 214, 173, 0.35)" />
                <stop offset="100%" stopColor="rgba(101, 214, 173, 0)" />
              </linearGradient>
            </defs>
            <path
              d="M0,62 C35,58 55,40 88,44 C122,48 148,22 182,26 C216,30 245,10 280,14 L280,76 L0,76 Z"
              fill="url(#nsmChartFill)"
            />
            <path
              d="M0,62 C35,58 55,40 88,44 C122,48 148,22 182,26 C216,30 245,10 280,14"
              fill="none"
              stroke="#65D6AD"
              strokeWidth="2"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function CentralProjectShowcase({ activeProject, direction = 1, laptopRef, ringsRef }) {
  return (
    <div className="proj-center-col">
      {/* Orbital Rings surrounding the laptop */}
      <div ref={ringsRef} className="proj-orbital-system" aria-hidden="true">
        <div className="proj-orbit proj-orbit--1">
          <span className="proj-orbit-glint" />
        </div>
        <div className="proj-orbit proj-orbit--2" />
        <div className="proj-orbit proj-orbit--3" />
      </div>

      {/* Floating Tech Elements */}
      <div className="proj-float-panel proj-float-code" aria-hidden="true">
        <span>&lt;/&gt;</span>
      </div>

      <div className="proj-float-panel proj-float-chart" aria-hidden="true">
        <div className="proj-mini-bars">
          <span style={{ height: '42%' }} />
          <span style={{ height: '72%' }} />
          <span style={{ height: '55%' }} />
          <span style={{ height: '90%' }} />
        </div>
        <small>99.8% API</small>
      </div>

      <div className="proj-float-panel proj-float-meta" aria-hidden="true">
        <small>{activeProject.number} // ACTIVE</small>
        <strong>{activeProject.stack[0]}</strong>
      </div>

      {/* Floating 3D Metallic Silver Laptop (stays stationary; only screen transitions) */}
      <div ref={laptopRef} className="proj-laptop-stage">
        <div className="proj-laptop-3d">
          <div className="proj-laptop-lid">
            <div className="proj-laptop-bezel">
              <div className="proj-laptop-cam" aria-hidden="true" />
              <div
                key={activeProject.id}
                className={`proj-laptop-screen ${
                  direction >= 0 ? 'proj-screen-enter-next' : 'proj-screen-enter-prev'
                }`}
              >
                <ProjectScreen project={activeProject} />
                <div className="proj-laptop-glare" aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="proj-laptop-deck-wrap" aria-hidden="true">
            <div className="proj-laptop-deck">
              <div className="proj-laptop-keyboard">
                <div className="proj-kb-row proj-kb-row--fn">
                  {Array.from({ length: 14 }).map((_, i) => (
                    <span key={i} className="proj-kb-key" />
                  ))}
                </div>
                <div className="proj-kb-row">
                  {Array.from({ length: 14 }).map((_, i) => (
                    <span key={i} className="proj-kb-key" />
                  ))}
                </div>
                <div className="proj-kb-row">
                  {Array.from({ length: 13 }).map((_, i) => (
                    <span key={i} className="proj-kb-key" />
                  ))}
                </div>
                <div className="proj-kb-row">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <span key={i} className="proj-kb-key" />
                  ))}
                </div>
                <div className="proj-kb-row proj-kb-row--bottom">
                  <span className="proj-kb-key" />
                  <span className="proj-kb-key" />
                  <span className="proj-kb-key proj-kb-key--space" />
                  <span className="proj-kb-key" />
                  <span className="proj-kb-key" />
                </div>
              </div>
              <div className="proj-laptop-trackpad" />
            </div>

            <div className="proj-laptop-base">
              <div className="proj-laptop-notch" />
              <div className="proj-laptop-ports">
                <span />
                <span />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CentralProjectShowcase;
