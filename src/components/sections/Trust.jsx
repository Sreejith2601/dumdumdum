import React from 'react';

export default function Trust() {
  return (
    <section className="section" id="trust">
      <div className="section-head reveal">
        <div className="eyebrow">The DUMDUMDUM Standard</div>
        <h2>Trust isn't a feature here. It's the foundation.</h2>
        <p>Every profile passes through checks most platforms treat as optional add-ons.</p>
      </div>
      <div className="pillars reveal">
        <div className="pillar">
          <svg className="icon" viewBox="0 0 42 42" fill="none">
            <rect x="7" y="9" width="28" height="24" rx="2" stroke="#C68A2C" strokeWidth="1.8"/>
            <path d="M13 17h16M13 23h10" stroke="#C68A2C" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
          <h3>100% manual screening</h3>
          <p>No profile goes live automatically. A real reviewer checks every submission before it's visible to anyone.</p>
        </div>
        <div className="pillar">
          <svg className="icon" viewBox="0 0 42 42" fill="none">
            <circle cx="21" cy="21" r="14" stroke="#9C3B3B" strokeWidth="1.8"/>
            <path d="M15 21l4 4 8-9" stroke="#9C3B3B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <h3>Verified in person, or on video</h3>
          <p>Select profiles carry a special verified badge, confirmed through a personal visit or a live video check — not just a checkbox.</p>
        </div>
        <div className="pillar">
          <svg className="icon" viewBox="0 0 42 42" fill="none">
            <path d="M21 8l11 5v8c0 8-5 13-11 15-6-2-11-7-11-15v-8l11-5z" stroke="#2F4B34" strokeWidth="1.8"/>
          </svg>
          <h3>You control who sees what</h3>
          <p>Blur your photo from the public, hide your contact details, and choose exactly who's allowed to reach out first.</p>
        </div>
      </div>
    </section>
  );
}
