import { BrainCircuit, Code2, PenTool } from 'lucide-react';
import { ABOUT_CONTENT, EDUCATION, PROFILE } from '../data/portfolioData';

const PILLAR_ICONS = {
  '01': Code2,
  '02': PenTool,
  '03': BrainCircuit,
};

export default function About() {
  return (
    <section id="about" className="section section--bordered">
      <div className="container">
        <div className="about-grid">
          <div className="reveal">
            <div className="section-kicker">
              <span className="section-kicker__num">01</span>
              <span>About Me</span>
            </div>
            <h2 className="section-title">{ABOUT_CONTENT.heading}</h2>
          </div>

          <div className="about-copy reveal reveal-delay-1">
            {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="about-meta-grid">
              <div>
                <span className="about-meta-item__label">Location</span>
                <span className="about-meta-item__value">{PROFILE.location}</span>
              </div>
              <div>
                <span className="about-meta-item__label">Academic Track</span>
                <span className="about-meta-item__value">BE AI &amp; ML ({EDUCATION.period})</span>
              </div>
              <div>
                <span className="about-meta-item__label">Current Goal</span>
                <span className="about-meta-item__value">Frontend / React / UI/UX Intern</span>
              </div>
            </div>
          </div>
        </div>

        <div className="about-cards">
          {ABOUT_CONTENT.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.num] || Code2;
            const accentClass =
              pillar.accent === 'coral'
                ? 'editorial-card--coral'
                : pillar.accent === 'navy'
                  ? 'editorial-card--navy'
                  : '';

            return (
              <article
                key={pillar.num}
                className={`editorial-card ${accentClass} reveal reveal-delay-${idx + 1}`}
              >
                <div className="editorial-card__top">
                  <span className="editorial-card__num">{pillar.num}</span>
                  <div className="editorial-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                </div>
                <h3 className="editorial-card__title">
                  {pillar.num} – {pillar.title}
                </h3>
                <p className="editorial-card__text">{pillar.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
