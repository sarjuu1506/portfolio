import { Award, GraduationCap, Languages } from 'lucide-react';
import { ACHIEVEMENT, EDUCATION } from '../data/portfolioData';

export default function EducationAchievements() {
  return (
    <section id="education" className="section section--bordered">
      <div className="container">
        <div className="reveal" style={{ marginBottom: '2.5rem' }}>
          <div className="section-kicker">
            <span className="section-kicker__num">04</span>
            <span>Achievements &amp; Education</span>
          </div>
          <h2 className="section-title">Academic foundation &amp; milestone recognition.</h2>
        </div>

        <div className="credentials-grid">
          <article className="achievement-panel reveal">
            <div>
              <div className="achievement-panel__tag">
                <Award size={15} aria-hidden="true" />
                <span>{ACHIEVEMENT.badge}</span>
              </div>
              <h3 className="achievement-panel__title" style={{ marginTop: '1.25rem' }}>
                {ACHIEVEMENT.title}
              </h3>
              <p className="achievement-panel__text">{ACHIEVEMENT.description}</p>
            </div>

            <div className="achievement-panel__footer">
              <span>{ACHIEVEMENT.footerLeft}</span>
              <span>{ACHIEVEMENT.footerRight}</span>
            </div>
          </article>

          <article className="education-panel reveal reveal-delay-1">
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  marginBottom: '1.35rem',
                }}
              >
                <GraduationCap size={20} color="#2457E8" aria-hidden="true" />
                <span>Education Timeline</span>
              </div>

              <div className="timeline-item">
                <span className="timeline-item__dot" aria-hidden="true" />
                <span className="timeline-item__years">{EDUCATION.period}</span>
                <h3 className="timeline-item__degree">{EDUCATION.degree}</h3>
                <p className="timeline-item__school">{EDUCATION.institution}</p>
              </div>
            </div>

            <div className="languages-block">
              <h3 className="languages-block__heading">
                <Languages size={18} color="#2457E8" aria-hidden="true" />
                <span>Languages</span>
              </h3>
              <div className="languages-grid">
                {EDUCATION.languages.map((lang) => (
                  <div key={lang.name} className="language-pill">
                    <span className="language-pill__name">{lang.name}</span>
                    <span className="language-pill__level">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
