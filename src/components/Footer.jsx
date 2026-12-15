import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ showBackToTop }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="footer">
        <div className="container footer__inner">
          <div>
            <p className="footer__tagline">{PROFILE.closingStatement}</p>
            <p className="footer__meta">
              © {CURRENT_YEAR} {PROFILE.name} · {PROFILE.location}
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="footer__links">
            {NAV_LINKS.map((link) => (
              <a key={link.id} href={`#${link.id}`}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </footer>

      <button
        type="button"
        className={`back-to-top ${showBackToTop ? 'back-to-top--visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
    </>
  );
}
