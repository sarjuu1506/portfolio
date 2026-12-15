import { ArrowDownRight, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PROFILE } from '../data/portfolioData';

export default function Hero() {

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero__grid">
          <div className="hero__content">
            <div className="hero__eyebrow">
              <span className="hero__eyebrow-dot" aria-hidden="true" />
              <span className="hero__eyebrow-text">
                HELLO, I&apos;M <span className="hero__eyebrow-name">ARJUN</span>
              </span>
            </div>

            <h1 className="hero__title">
              <span className="hero__title-line">
                Designing <span className="hero__highlight-cobalt">Interfaces.</span>
              </span>
              <span className="hero__title-line">
                Building <span className="hero__highlight-coral">Experiences.</span>
              </span>
              <span className="hero__title-line">
                Creating <span className="hero__highlight-cobalt">Impact.</span>
              </span>
            </h1>

            <p className="hero__role">{PROFILE.role}</p>

            <p className="hero__description">{PROFILE.heroDescription}</p>

            <p className="hero__intro-quote">&ldquo;{PROFILE.tagline}&rdquo;</p>

            <div className="hero__cta-row">
              <a href="#projects" className="btn btn--primary">
                <span>Explore My Work</span>
                <ArrowDownRight size={18} aria-hidden="true" />
              </a>
              <a
                href={PROFILE.resumePdfUrl}
                download={PROFILE.resumeFilename}
                className="btn btn--outline"
              >
                <Download size={17} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="hero__social-row">
              <span className="hero__social-label">Connect:</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="Arjun GitHub Profile"
              >
                <GithubIcon size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="Arjun LinkedIn Profile"
              >
                <LinkedinIcon size={16} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="hero__visual">
            <div className="portrait-stage">
              <svg
                className="hero__accent-lines"
                viewBox="0 0 540 600"
                fill="none"
                aria-hidden="true"
              >
              {/* Cobalt blue architectural flow lines (top-right & right side) */}
              <path
                d="M270 28 H495 C512 28 524 40 524 57 V245"
                stroke="#2457E8"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M295 44 H479 C496 44 508 56 508 73 V225"
                stroke="#2457E8"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.72"
              />
              <path
                d="M320 60 H463 C480 60 492 72 492 89 V205"
                stroke="#2457E8"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.45"
              />

              {/* Right-side vertical parallel blue & orange lines */}
              <line x1="524" y1="285" x2="524" y2="490" stroke="#2457E8" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="508" y1="265" x2="508" y2="515" stroke="#FF7657" strokeWidth="2.5" strokeLinecap="round" />

              {/* Coral orange editorial flow lines (bottom-right & right side) */}
              <path
                d="M524 395 V538 C524 556 510 570 492 570 H210"
                stroke="#FF7657"
                strokeWidth="2.75"
                strokeLinecap="round"
              />
              <path
                d="M506 375 V522 C506 540 492 554 474 554 H245"
                stroke="#FF7657"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.78"
              />
              <path
                d="M488 355 V506 C488 524 474 538 456 538 H280"
                stroke="#2457E8"
                strokeWidth="1.75"
                strokeLinecap="round"
                opacity="0.65"
              />

              {/* Diagonal editorial accent strokes on right edge */}
              <line x1="468" y1="95" x2="532" y2="31" stroke="#FF7657" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="480" y1="112" x2="532" y2="60" stroke="#2457E8" strokeWidth="2" strokeLinecap="round" />
              <line x1="454" y1="572" x2="528" y2="498" stroke="#2457E8" strokeWidth="2.25" strokeLinecap="round" />

              {/* Minimal intersection nodes */}
              <circle cx="524" cy="245" r="4.5" fill="#2457E8" />
              <circle cx="508" cy="265" r="4.5" fill="#FF7657" />
              <circle cx="210" cy="570" r="4.5" fill="#FF7657" />
            </svg>

            <div className="portrait-frame">
              <div className="portrait-frame__header">
                <span className="portrait-frame__status">
                  <span className="portrait-frame__status-dot" aria-hidden="true" />
                  Open to Internships
                </span>
                <span>Hosur, IN</span>
              </div>

                <div className="portrait-canvas">
                  <img
                    src={PROFILE.portraitUrl}
                    alt="Arjun — Frontend Developer and UI/UX Designer"
                    className="portrait-canvas__img"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <a href="#about" className="scroll-indicator" aria-label="Scroll to About section">
          <span className="scroll-indicator__line" aria-hidden="true" />
          <span>Scroll to explore</span>
        </a>
      </div>
    </section>
  );
}
