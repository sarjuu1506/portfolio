import { useEffect, useState } from 'react';
import About from './components/About';
import Contact from './components/Contact';
import EducationAchievements from './components/EducationAchievements';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import ProjectPreviewModal from './components/ProjectPreviewModal';
import Projects from './components/Projects';
import Skills from './components/Skills';
import { NAV_LINKS } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [previewProject, setPreviewProject] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(progress);
      setShowBackToTop(scrollTop > 420);

      // Update active nav item based on current viewport position
      const sectionIds = NAV_LINKS.map((item) => item.id);
      const offset = window.innerHeight * 0.32;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = previewProject ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [previewProject]);

  return (
    <>
      <div className="page-bg-lines" aria-hidden="true">
        <svg
          className="page-bg-lines__wide"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M-40 210 C 320 150, 680 320, 1180 180 L 1480 95"
            stroke="#2457E8"
            strokeWidth="1.75"
            opacity="0.22"
          />
          <path
            d="M-40 620 C 360 720, 820 480, 1220 640 L 1480 560"
            stroke="#FF7657"
            strokeWidth="1.75"
            opacity="0.26"
          />
          <path
            d="M180 -20 C 420 260, 740 540, 1480 790"
            stroke="#2457E8"
            strokeWidth="1.25"
            strokeDasharray="8 8"
            opacity="0.18"
          />
        </svg>

        <svg
          className="page-bg-lines__right"
          viewBox="0 0 320 900"
          fill="none"
          preserveAspectRatio="xMaxYMid slice"
        >
          <path
            d="M276 -20 V260 C276 290 258 310 236 330 L170 392 C152 410 144 432 144 460 V920"
            stroke="#2457E8"
            strokeWidth="2.2"
            opacity="0.34"
          />
          <path
            d="M294 -20 V310 C294 342 276 364 252 386 L192 444 C174 462 166 484 166 512 V920"
            stroke="#FF7657"
            strokeWidth="2.2"
            opacity="0.4"
          />
          <path
            d="M310 -20 V920"
            stroke="#2457E8"
            strokeWidth="1.5"
            opacity="0.24"
          />
          <line x1="210" y1="115" x2="318" y2="12" stroke="#FF7657" strokeWidth="2" opacity="0.35" />
          <line x1="220" y1="780" x2="318" y2="682" stroke="#2457E8" strokeWidth="2" opacity="0.32" />
          <circle cx="276" cy="260" r="4" fill="#2457E8" opacity="0.45" />
          <circle cx="294" cy="310" r="4" fill="#FF7657" opacity="0.5" />
        </svg>
      </div>

      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar activeSection={activeSection} scrollProgress={scrollProgress} />

      <main id="main-content" className="site-main">
        <Hero />
        <About />
        <Skills />
        <Projects onPreviewProject={setPreviewProject} />
        <EducationAchievements />
        <Contact />
      </main>

      <Footer showBackToTop={showBackToTop} />

      <ProjectPreviewModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </>
  );
}
