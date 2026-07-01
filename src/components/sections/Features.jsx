import React from 'react';

export default function Features() {
  return (
    <section className="section features" id="features">
      <div className="section-head reveal">
        <div className="eyebrow">Beyond Browsing</div>
        <h2>Built for how families actually get to know someone.</h2>
        <p>Matching is only the start. These are the moments that build real confidence in a match.</p>
      </div>
      <div className="feature-grid reveal">
        <div className="feature">
          <img src="/feature1.png" alt="Family looking at an iPad" className="feature-box-img" />
          <span className="tag">Verified Families</span>
          <h3>Trust starts at home</h3>
          <p>Connect with fully verified families. Every profile passes through rigorous background checks before you even say hello.</p>
        </div>
        <div className="feature">
          <img src="/feature2.png" alt="Woman on video call" className="feature-box-img" />
          <span className="tag">Private Calling</span>
          <h3>Talk securely, anywhere</h3>
          <p>Voice and video calls happen directly within DUMDUMDUM, keeping your personal contact details completely private.</p>
        </div>
        <div className="feature">
          <img src="/feature3.png" alt="Happy newlywed couple" className="feature-box-img" />
          <span className="tag">Lifelong Matches</span>
          <h3>Celebrate your forever</h3>
          <p>Join thousands of couples who found their perfect match. Our dedicated relationship managers ensure you meet people with shared values.</p>
        </div>
      </div>
    </section>
  );
}
