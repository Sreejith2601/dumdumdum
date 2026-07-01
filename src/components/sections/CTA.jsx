import React, { useState } from 'react';

export default function CTA() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="cta-section" id="waitlist">
      <div className="eyebrow">Join The Founding Cohort</div>
      <h2>Be among the first verified families on DUMDUMDUM.</h2>
      <p>We're onboarding ahead of public launch. Leave your email and we'll send the pitch deck and an early invitation.</p>
      <form className="form-row" onSubmit={handleSubmit}>
        <input type="email" placeholder="you@email.com" required />
        <button type="submit" className="btn-primary">
          {submitted ? 'Request received ✓' : 'Notify me'}
        </button>
      </form>
      <div className="form-note">NO SPAM. NO UNVERIFIED PROFILES. EVER.</div>
    </section>
  );
}
