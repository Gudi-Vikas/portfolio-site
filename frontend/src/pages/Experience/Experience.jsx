import React from 'react';
import './Experience.css';
import { portfolioData } from '../../data/portfolioData';

const Experience = () => {
  const { experience } = portfolioData;

  return (
    <main className="experience-page">
      <section className="experience-card">
        <p className="experience-eyebrow">Experience</p>
        <h1>{experience.title}</h1>
        <div className="experience-meta">
          <span>{experience.organization}</span>
          <span>{experience.period}</span>
        </div>
        <p className="experience-summary">{experience.summary}</p>
        <h2>What I contribute</h2>
        <ul className="experience-highlights">
          {experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
        <section className="experience-strengths" aria-labelledby="what-i-bring">
          <p className="experience-eyebrow">What I bring</p>
          <h2 id="what-i-bring">Why work with me</h2>
          <div className="experience-strength-grid">
            {experience.strengths.map((strength) => (
              <article key={strength.title}>
                <h3>{strength.title}</h3>
                <p>{strength.detail}</p>
              </article>
            ))}
          </div>
        </section>
        <a className="experience-link" href="https://algoarena.uucsc.in" target="_blank" rel="noopener noreferrer">
          Explore Algo Arena <span aria-hidden="true">↗</span>
        </a>
      </section>
    </main>
  );
};

export default Experience;
