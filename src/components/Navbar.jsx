import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export default function Navbar({ activeSection, scrollProgress }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <div
          className="scroll-progress__bar"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress))}%` }}
        />
      </div>

      <header className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a href="#home" className="brand-mark" aria-label="Arjun Portfolio Home">
            ARJUN<span className="brand-mark__dot">.</span>
          </a>

          <nav aria-label="Primary Navigation">
            <ul className="nav-links">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="nav-actions">
            <a
              href={PROFILE.resumePdfUrl}
              download={PROFILE.resumeFilename}
              className="btn btn--navy btn--sm btn--resume-desktop"
            >
              <Download size={16} aria-hidden="true" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              className="nav-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <div
          id="mobile-navigation"
          className={`mobile-menu ${mobileOpen ? 'mobile-menu--open' : ''}`}
          aria-hidden={!mobileOpen}
        >
          <ul className="mobile-menu__list">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`mobile-menu__link ${isActive ? 'mobile-menu__link--active' : ''}`}
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={handleLinkClick}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
          <a
            href={PROFILE.resumePdfUrl}
            download={PROFILE.resumeFilename}
            className="btn btn--primary"
            style={{ width: '100%' }}
            tabIndex={mobileOpen ? 0 : -1}
            onClick={handleLinkClick}
          >
            <Download size={17} aria-hidden="true" />
            <span>Download Resume (PDF)</span>
          </a>
        </div>
      </header>
    </>
  );
}
