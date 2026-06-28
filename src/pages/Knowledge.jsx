import React from 'react';

export default function About() {
  const steps = [
    {
      num: "01",
      title: "Syntactic & Lexical Analysis",
      desc: "Our algorithms evaluate punctuation profiles, sensationalist verbs, clickbait patterns, and linguistic bias markers that distinguish professional journalism from engineered disinformation."
    },
    {
      num: "02",
      title: "Factual Consensus Database Match",
      desc: "We perform near-instantaneous cross-referencing against structured claim registries and historical consensus records compiled by verified checking networks worldwide."
    },
    {
      num: "03",
      title: "Domain Authority & Metadata Audit",
      desc: "An inspection of domain registration histories, site ownership structures, physical address listings, and editorial standards to assign a base authority score."
    }
  ];

  const tips = [
    {
      icon: "🔍",
      title: "Verify the Primary Domain",
      desc: "Examine the URL carefully. Coordinated networks regularly copy the styling and layouts of credible publishers under slightly misspelled domains or minor suffix deviations."
    },
    {
      icon: "⚖️",
      title: "Audit the Citation Quality",
      desc: "Trace claims back to their origin. Authentic articles link to primary data files, court briefs, or official reports. Lack of direct links is a significant caution marker."
    },
    {
      icon: "📸",
      title: "Reverse Search Accompanying Images",
      desc: "Disinformation creators frequently match real, historical photographs with fabricated modern scenarios. A simple reverse image audit reveals historical context uploads."
    },
    {
      icon: "🔥",
      title: "Identify Emotional Triggers",
      desc: "Hoaxes are designed to invoke intense emotions (fury, shock, or immediate validation). If a headline commands you to act or share instantly, pause and verify first."
    }
  ];

  const directories = [
    { name: "Snopes", url: "https://www.snopes.com" },
    { name: "PolitiFact", url: "https://www.politifact.com" },
    { name: "FactCheck.org", url: "https://www.factcheck.org" },
    { name: "Reuters Fact Check", url: "https://www.reuters.com/fact-check/" }
  ];

  return (
    <div className="page-transition-wrap" style={{ display: 'flex', flexDirection: 'column' }}>
      <div className="content-body">
        {/* Double-bordered newspaper header banner */}
        <section className="about-hero">
          <h1 className="about-hero-title">Restoring Factual Integrity to the Digital Wire</h1>
          <p className="about-hero-desc">
            In an era of unchecked algorithmic distribution, identifying the boundary between raw information and coordinated rumor is a core civic necessity. VeriTrust provides statistical auditing interfaces and media literacy guides to support critical inquiry.
          </p>
        </section>

        <div className="about-grid">
          {/* Factual calculation methods */}
          <div className="about-card">
            <h2 className="about-card-title">Systemic Auditing Metrics</h2>
            <p className="page-subtitle" style={{ marginBottom: '1.5rem' }}>
              We calculate credibility indexes through three core pipeline metrics:
            </p>
            <ul className="about-steps">
              {steps.map((step, idx) => (
                <li key={idx} className="about-step-item">
                  <span className="step-num">{step.num}</span>
                  <div className="step-content">
                    <span className="step-title">{step.title}</span>
                    <span className="step-desc">{step.desc}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Media literacy timeline list */}
          <div className="about-card">
            <h2 className="about-card-title">Media Literacy Guide</h2>
            <p className="page-subtitle" style={{ marginBottom: '1.5rem' }}>
              Essential analytical practices to supplement automated checking systems:
            </p>
            <div className="tips-list">
              {tips.map((tip, idx) => (
                <div key={idx} className="tip-item">
                  <span className="tip-icon">{tip.icon}</span>
                  <div className="tip-text-content">
                    <strong>{tip.title}</strong>
                    <span>{tip.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* IFCN verified links directory */}
        <section style={{ borderTop: '1px solid var(--border-color)', paddingTop: '2.5rem', paddingBottom: '1.5rem' }}>
          <h2 className="section-heading" style={{ border: 'none', padding: '0', marginBottom: '1rem', justifyContent: 'center' }}>
            <span>Certified Fact-Checking Registries</span>
          </h2>
          <p className="page-subtitle" style={{ textAlign: 'center', margin: '0 auto 1.5rem auto', maxWidth: '780px' }}>
            For highly complex scientific declarations, geopolitical policy drafts, or viral medical statements, consult independent check registries certified by the International Fact-Checking Network (IFCN):
          </p>
          <div className="directory-grid">
            {directories.map((org, index) => (
              <a
                key={index}
                href={org.url}
                target="_blank"
                rel="noopener noreferrer"
                className="directory-badge"
              >
                <span>{org.name}</span>
                <svg viewBox="0 0 24 24">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
