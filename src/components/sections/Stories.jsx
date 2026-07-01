import React, { useState } from 'react';

const storiesData = [
  {
    id: 1,
    names: "Priya & Sameer",
    date: "Married · September 2025",
    quote: "His video introduction told me more in sixty seconds than a dozen profiles ever had. Seeing his family on the verified call made us feel instantly at ease.",
    image: "/story1.png"
  },
  {
    id: 2,
    names: "Ananya & Rohit",
    date: "Married · March 2026",
    quote: "We spoke for weeks over video before either family met — by the time we did, it felt like a formality.",
    image: "/story2.png"
  },
  {
    id: 3,
    names: "Meera & Karan",
    date: "Married · January 2026",
    quote: "Knowing his profile was actually verified changed how I approached the whole conversation. We clicked instantly.",
    image: "/story3.png"
  }
];

export default function Stories() {
  const [activeStory, setActiveStory] = useState(0);

  return (
    <section className="section" id="stories">
      <div className="section-head reveal">
        <div className="eyebrow">Real Outcomes</div>
        <h2>Matched with trust. Married with confidence.</h2>
      </div>

      <div className="spotlight-container reveal">
        <div className="spotlight-image">
          <img src={storiesData[activeStory].image} alt={storiesData[activeStory].names} />
        </div>
        <div className="spotlight-content">
          <div className="quote-icon">“</div>
          <p className="spotlight-quote">{storiesData[activeStory].quote}</p>
          <div className="spotlight-author">
            <h3 className="names">{storiesData[activeStory].names}</h3>
            <span className="date">{storiesData[activeStory].date}</span>
          </div>

          <div className="spotlight-thumbnails">
            {storiesData.map((story, idx) => (
              <button 
                key={story.id} 
                className={`thumbnail-btn ${activeStory === idx ? 'active' : ''}`}
                onClick={() => setActiveStory(idx)}
              >
                <img src={story.image} alt={story.names} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
