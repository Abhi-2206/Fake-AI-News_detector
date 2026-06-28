import React from 'react';

export default function Ticker() {
  const breakingNews = [
    "🤖 Breakthrough AI model successfully decodes marine mammal communication patterns in the wild.",
    "🚀 Deep-space telescope detects highly structured radio bursts from a nearby solar system.",
    "🌍 Global climate commission pledges emergency budget to fully restore critical wetlands by 2035.",
    "🧬 Biotech engineers synthesize eco-friendly enzyme that dissolves microplastics within hours.",
    "🏛️ World health conference announces successful trial of universal multi-strain flu vaccine.",
    "💻 Global cybersecurity network thwarts major ransomware breach targeting municipal grids."
  ];

  // Double the array to make the ticker animation seamless
  const doubledNews = [...breakingNews, ...breakingNews];

  return (
    <div className="ticker-container">
      <div className="ticker-label">
        <span>⚡ Breaking</span>
      </div>
      <div className="ticker-wrapper">
        <div className="ticker-track">
          {doubledNews.map((news, index) => (
            <div key={index} className="ticker-item">
              <span className="ticker-bullet"></span>
              {news}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
