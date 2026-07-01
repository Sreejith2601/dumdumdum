import React from 'react';

export default function Steps() {
  return (
    <section className="section">
      <div className="section-head reveal">
        <div className="eyebrow">How It Works</div>
        <h2>Three steps, at your own pace.</h2>
      </div>
      <div className="steps-container reveal">
        <svg className="winding-path-svg" viewBox="0 0 1000 200" preserveAspectRatio="none">
          <path 
            d="M -50,140 C 250,140 350,60 500,60 C 650,60 750,140 1050,140" 
            fill="none" 
            stroke="var(--gold)" 
            strokeWidth="2" 
            strokeDasharray="8 8" 
          />
        </svg>
        <div className="steps">
          <div className="step">
            <div className="step-num">1</div>
            <h3>Share your preferences</h3>
            <p>Tell us what matters — community, values, lifestyle, and the things that aren't negotiable.</p>
          </div>
          <div className="step">
            <div className="step-num">2</div>
            <h3>Browse verified profiles</h3>
            <p>Every match you see has already passed our screening — no guessing which profiles are real.</p>
          </div>
          <div className="step">
            <div className="step-num">3</div>
            <h3>Connect, on your terms</h3>
            <p>Send an interest, talk privately, and bring families in only when you're both ready.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
