import React from 'react';

export default function Header() {
  return (
    <header>
      <nav>
        <div className="brand">
          <img src="/logo.png" alt="DUMDUMDUM Logo" className="logo-img" />
          DUMDUMDUM
        </div>
        <div className="links">
          <a href="#trust">Trust</a>
          <a href="#features">Features</a>
          <a href="#plans">Membership</a>
          <a href="#stories">Stories</a>
        </div>
        <a href="#waitlist" className="cta-btn">REQUEST  A CALL</a>
      </nav>
    </header>
  );
}
