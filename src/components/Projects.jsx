import { ArrowUpRight, ExternalLink, FolderGit2, Play } from 'lucide-react';
import { ADDITIONAL_REPOSITORIES, FEATURED_PROJECTS, PROFILE } from '../data/portfolioData';
import { GithubIcon } from './BrandIcons';

function ProjectVisualPreview({ project }) {
  if (project.screenshot) {
    return (
      <img
        src={project.screenshot}
        alt={`${project.title} interface screenshot`}
        className="project-showcase__img"
        loading="lazy"
      />
    );
  }

  if (project.mockupType === 'voice') {
    const waveHeights = [22, 40, 62, 48, 78, 56, 36, 70, 84, 52, 66, 38, 74, 46, 58, 30];
    return (
      <div className="ui-mockup" aria-label="Voice Cloning Detection interface preview">
        <div className="ui-mockup__chrome">
          <div className="ui-mockup__dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="ui-mockup__url">voice-cloning-detection · fastapi</span>
        </div>

        <div className="mockup-pipeline">
          <div className="mockup-pipeline__row">
            <strong>Audio Input &amp; Waveform</strong>
            <span className="mockup-stat__pill mockup-stat__pill--pos">Wav2Vec2 / HuBERT</span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '4px',
              height: '66px',
              padding: '0.5rem 0.65rem',
              background: '#F5F3ED',
              borderRadius: '8px',
              border: '1px solid rgba(16,24,40,0.12)',
            }}
            aria-hidden="true"
          >
            {waveHeights.map((h, i) => (
              <span
                key={i}
                style={{
                  width: '100%',
                  height: `${h}%`,
                  borderRadius: '999px',
                  background: i >= 10 && i <= 13 ? '#FF7657' : '#2457E8',
                }}
              />
            ))}
          </div>
          <div className="mockup-pipeline__row" style={{ flexWrap: 'wrap' }}>
            <span className="mockup-pipeline__step">File Upload</span>
            <span className="mockup-pipeline__step">Live Microphone</span>
            <span className="mockup-pipeline__step">Segment Analysis</span>
          </div>
        </div>

        <div className="mockup-feed">
          <div className="mockup-feed__item">
            <span>Segment 01–02 · Speech Classification</span>
            <span className="mockup-stat__pill mockup-stat__pill--pos">Human</span>
          </div>
          <div className="mockup-feed__item">
            <span>ONNX Emotion &amp; Prosody Features</span>
            <span className="mockup-stat__pill mockup-stat__pill--neg">Segment Check</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.mockupType === 'sentiment') {
    return (
      <div className="ui-mockup" aria-label="AI Brand Sentiment Monitor interface preview">
        <div className="ui-mockup__chrome">
          <div className="ui-mockup__dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="ui-mockup__url">sentiment-pipeline · ui-preview</span>
        </div>

        <div className="mockup-sentiment-bars">
          <div className="mockup-stat">
            <span className="mockup-stat__label">Class 01</span>
            <span className="mockup-stat__pill mockup-stat__pill--pos">Positive</span>
          </div>
          <div className="mockup-stat">
            <span className="mockup-stat__label">Class 02</span>
            <span className="mockup-stat__pill mockup-stat__pill--neu">Neutral</span>
          </div>
          <div className="mockup-stat">
            <span className="mockup-stat__label">Class 03</span>
            <span className="mockup-stat__pill mockup-stat__pill--neg">Negative</span>
          </div>
        </div>

        <div className="mockup-pipeline">
          <div className="mockup-pipeline__row">
            <strong>NLP Pipeline</strong>
            <span>3-Class Output</span>
          </div>
          <div className="mockup-pipeline__row" style={{ flexWrap: 'wrap' }}>
            <span className="mockup-pipeline__step">Tokenization</span>
            <span aria-hidden="true">→</span>
            <span className="mockup-pipeline__step">Noise Removal</span>
            <span aria-hidden="true">→</span>
            <span className="mockup-pipeline__step">Classification</span>
          </div>
        </div>

        <div className="mockup-feed">
          <div className="mockup-feed__item">
            <span>&ldquo;Clean onboarding and responsive layout.&rdquo;</span>
            <span className="mockup-stat__pill mockup-stat__pill--pos">Positive</span>
          </div>
          <div className="mockup-feed__item">
            <span>&ldquo;Delivery arrived as scheduled.&rdquo;</span>
            <span className="mockup-stat__pill mockup-stat__pill--neu">Neutral</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.mockupType === 'waste') {
    return (
      <div className="ui-mockup" aria-label="Municipal Waste Management System interface preview">
        <div className="ui-mockup__chrome">
          <div className="ui-mockup__dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="ui-mockup__url">municipal-routes · operator-view</span>
        </div>

        <div className="mockup-waste-grid">
          <div className="mockup-map-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.76rem', marginBottom: '0.45rem' }}>
              <strong>Pickup Route Overview</strong>
              <span style={{ color: '#2457E8', fontWeight: 700 }}>Grid Layout</span>
            </div>
            <svg viewBox="0 0 240 120" className="mockup-route-svg" aria-hidden="true">
              <path
                d="M20 96 C 65 96, 60 36, 118 36 S 175 84, 220 26"
                fill="none"
                stroke="#2457E8"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="6 5"
              />
              <circle cx="20" cy="96" r="6" fill="#FF7657" stroke="#101828" strokeWidth="2" />
              <circle cx="118" cy="36" r="6" fill="#2457E8" stroke="#101828" strokeWidth="2" />
              <circle cx="220" cy="26" r="6" fill="#101828" />
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', marginTop: '0.45rem', color: '#344054' }}>
              <span>Zone A → Hub</span>
              <span>WCAG High Contrast</span>
            </div>
          </div>

          <div className="mockup-schedule-list">
            <div className="mockup-schedule-item">
              <strong>Morning Collection</strong>
              <div style={{ color: '#344054' }}>Sector 01 · Scheduled</div>
            </div>
            <div className="mockup-schedule-item mockup-schedule-item--coral">
              <strong>Recyclables Pickup</strong>
              <div style={{ color: '#344054' }}>Sector 02 · Route Active</div>
            </div>
            <div className="mockup-schedule-item">
              <strong>Evening Dispatch</strong>
              <div style={{ color: '#344054' }}>Sector 03 · Planned</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="ui-mockup" aria-label="Frontend Development Practice interface preview">
      <div className="ui-mockup__chrome">
        <div className="ui-mockup__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="ui-mockup__url">react-ui-system · components</span>
      </div>

      <div className="mockup-components">
        <div className="mockup-comp-box">
          <span className="mockup-comp-label">Reusable Props UI</span>
          <strong style={{ fontSize: '0.88rem' }}>Button &amp; Card System</strong>
          <div className="mockup-btn-row">
            <span className="mockup-mini-btn mockup-mini-btn--fill">Primary</span>
            <span className="mockup-mini-btn mockup-mini-btn--coral">Accent</span>
            <span className="mockup-mini-btn">Outline</span>
          </div>
          <div style={{ fontSize: '0.74rem', color: '#344054', marginTop: 'auto' }}>
            Navbar · Card · Button
          </div>
        </div>

        <div className="mockup-comp-box">
          <span className="mockup-comp-label">Controlled Form</span>
          <div className="mockup-input-sim">email@domain.com</div>
          <div className="mockup-input-sim">State: Validated Input</div>
          <div style={{ fontSize: '0.74rem', color: '#2457E8', fontWeight: 600, marginTop: 'auto' }}>
            React Router SPA Navigation
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects({ onPreviewProject }) {
  return (
    <section id="projects" className="section section--bordered">
      <div className="container">
        <div className="projects-header">
          <div className="reveal">
            <div className="section-kicker">
              <span className="section-kicker__num">03</span>
              <span>Featured Projects</span>
            </div>
            <h2 className="section-title">Selected work built for clarity, logic &amp; users.</h2>
          </div>

          <a
            href={PROFILE.githubRepos}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline reveal reveal-delay-1"
          >
            <GithubIcon size={17} />
            <span>View GitHub Profile</span>
          </a>
        </div>

        <div className="projects-stack">
          {FEATURED_PROJECTS.map((project) => {
            const themeClass =
              project.theme === 'navy'
                ? 'project-showcase--navy'
                : project.theme === 'cobalt'
                  ? 'project-showcase--cobalt'
                  : 'project-showcase--light';
            const reversedClass = project.reversed ? 'project-showcase--reversed' : '';
            const isDarkBlock = project.theme === 'navy' || project.theme === 'cobalt';

            return (
              <article
                key={project.id}
                className={`project-showcase ${themeClass} ${reversedClass} reveal`}
              >
                <div className="project-showcase__content">
                  <div className="project-showcase__meta">
                    <span className="project-showcase__index">Project {project.number}</span>
                    <span className="project-showcase__subtitle">{project.category}</span>
                  </div>

                  <h3 className="project-showcase__title">{project.title}</h3>
                  <p className="project-showcase__description">{project.description}</p>

                  <div className="project-showcase__tech" aria-label="Technologies used">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ul className="project-showcase__highlights">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="project-showcase__actions">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`btn ${isDarkBlock ? 'btn--white' : 'btn--primary'}`}
                      >
                        <ExternalLink size={16} aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        className={`btn ${isDarkBlock ? 'btn--white' : 'btn--primary'}`}
                        onClick={() => onPreviewProject(project)}
                      >
                        <Play size={16} aria-hidden="true" />
                        <span>Live Demo</span>
                      </button>
                    )}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn ${isDarkBlock ? 'btn--outline-light' : 'btn--outline'}`}
                    >
                      <GithubIcon size={16} />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>

                <div className="project-showcase__media">
                  <ProjectVisualPreview project={project} />
                </div>
              </article>
            );
          })}
        </div>

        {/* Flexible Additional GitHub Repositories Discovery System */}
        <div className="repo-discovery reveal">
          <div className="repo-discovery__header">
            <div>
              <h3 className="repo-discovery__title">Additional GitHub Repositories</h3>
              <p className="repo-discovery__sub">
                Direct repository links for ongoing code exploration on GitHub.
              </p>
            </div>
          </div>

          <div className="repo-grid">
            {ADDITIONAL_REPOSITORIES.map((repo) => (
              <article key={repo.id} className="repo-card">
                <div>
                  <div className="repo-card__top" style={{ marginBottom: '0.85rem' }}>
                    <FolderGit2 size={22} color="#2457E8" aria-hidden="true" />
                    <span className="repo-card__badge">{repo.badge}</span>
                  </div>
                  {repo.screenshot && (
                    <img
                      src={repo.screenshot}
                      alt={`${repo.name} screenshot`}
                      style={{
                        borderRadius: '10px',
                        marginBottom: '0.85rem',
                        border: '1px solid rgba(16,24,40,0.12)',
                      }}
                      loading="lazy"
                    />
                  )}
                  <h4 className="repo-card__name">{repo.name}</h4>
                  <p className="repo-card__note">{repo.description}</p>
                </div>

                <a
                  href={repo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="repo-card__link"
                >
                  <span>Open Repository</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>
            ))}

            <article className="repo-card repo-card--dark">
              <div>
                <div className="repo-card__top" style={{ marginBottom: '0.85rem' }}>
                  <GithubIcon size={22} color="#FF7657" />
                  <span className="repo-card__badge">Full Catalog</span>
                </div>
                <h4 className="repo-card__name">All Public Repositories</h4>
                <p className="repo-card__note">
                  Browse Arjun&apos;s GitHub profile for the latest repositories, experiments, and code commits.
                </p>
              </div>

              <a
                href={PROFILE.githubRepos}
                target="_blank"
                rel="noopener noreferrer"
                className="repo-card__link"
              >
                <span>github.com/sarjuu1506</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
