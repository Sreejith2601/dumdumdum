import React from 'react';

export default function Membership() {
  return (
    <section className="section" id="plans" style={{ background: 'var(--ivory-deep)' }}>
      <div className="section-head reveal">
        <div className="eyebrow">Membership</div>
        <h2>Start free. Upgrade when you're ready to move faster.</h2>
      </div>
      <div className="plans reveal">
        <div className="plan">
          <h3>Free</h3>
          <div className="price">Always free to join</div>
          <ul>
            <li>Browse verified profiles</li>
            <li>Shortlist & send interest</li>
            <li>Message matches who reply first</li>
            <li>One video profile</li>
          </ul>
        </div>
        <div className="plan featured">
          <h3>Premium</h3>
          <div className="price">For a faster, guided search</div>
          <ul>
            <li>Everything in Free</li>
            <li>Unlimited messaging & calling</li>
            <li>Priority placement in search</li>
            <li>Dedicated relationship manager</li>
            <li>Handpicked profile shortlists</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
