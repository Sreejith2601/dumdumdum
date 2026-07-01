import React from 'react';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="eyebrow">Begin Your Beautiful Journey</div>
        <h1 className="hero-title">Find your soulmate.<br/><span className="script-highlight">Let the celebrations begin.</span></h1>
        <p className="lede">
          DUMDUMDUM brings the joyous rhythm of traditional matchmaking into the modern world. Discover verified profiles, meaningful connections, and a platform where trust always comes first.
        </p>
        <div className="cta-row">
          <a href="#waitlist" className="btn-primary">REQUEST A CALL</a>
          <a href="#trust" className="btn-secondary">See how it works</a>
        </div>
        
        <div className="stat-bar">
          <div className="stat"><div className="num">20+</div><div className="label">Years Trusted</div></div>
          <div className="stat"><div className="num">100%</div><div className="label">Manually Screened</div></div>
          <div className="stat"><div className="num">12L+</div><div className="label">Verified Profiles</div></div>
        </div>
      </div>
      
      <div className="hero-image-wrapper">
        <img src="/hero-image.png" alt="A beautiful wedding moment" className="hero-img" />
      </div>
    </section>
  );
}
