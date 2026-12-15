import { useState } from 'react';
import {
  Accessibility,
  Blocks,
  Braces,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  LayoutGrid,
  MessageSquareText,
  MonitorSmartphone,
  Package,
  Palette,
  Route,
  ScanSearch,
  Sparkles,
  TerminalSquare,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { FigmaIcon, GithubIcon } from './BrandIcons';

const CATEGORY_ICONS = {
  frontend: LayoutGrid,
  uiux: FigmaIcon,
  aiml: Cpu,
  tools: Wrench,
};

const SKILL_ICON_MAP = {
  React: Blocks,
  HTML5: FileCode2,
  CSS3: Palette,
  'JavaScript ES6+': Braces,
  'Responsive Design': MonitorSmartphone,
  'Flexbox and Grid': LayoutGrid,
  'React Router': Route,
  Figma: FigmaIcon,
  Wireframing: Layers,
  Prototyping: Sparkles,
  'Visual Design': Palette,
  'Design Systems': Blocks,
  'User Journey Mapping': Route,
  Accessibility: Accessibility,
  Python: TerminalSquare,
  NLP: MessageSquareText,
  'Sentiment Analysis': ScanSearch,
  'Data Preprocessing': Database,
  'Scikit-learn': Cpu,
  TensorFlow: Cpu,
  'VS Code': FileCode2,
  Git: GitBranch,
  GitHub: GithubIcon,
  Vite: Sparkles,
  npm: Package,
  'Chrome DevTools': ScanSearch,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="section section--bordered">
      <div className="container">
        <div className="skills-header-row">
          <div className="reveal">
            <div className="section-kicker">
              <span className="section-kicker__num">02</span>
              <span>Technical Skills</span>
            </div>
            <h2 className="section-title">Crafted tools across code, design &amp; intelligence.</h2>
          </div>

          <div className="skills-tabs reveal reveal-delay-1" role="tablist" aria-label="Skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              className={`skill-tab ${selectedCategory === 'all' ? 'skill-tab--active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              All Categories
            </button>
            {SKILL_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category.id}
                className={`skill-tab ${selectedCategory === category.id ? 'skill-tab--active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`skills-grid ${visibleCategories.length === 1 ? 'skills-grid--single' : ''}`}
          role="tabpanel"
        >
          {visibleCategories.map((category) => {
            const CatIcon = CATEGORY_ICONS[category.id] || Blocks;
            const badgeClass =
              category.accent === 'coral'
                ? 'skill-category-card__badge--coral'
                : category.accent === 'navy'
                  ? 'skill-category-card__badge--navy'
                  : '';

            return (
              <article key={category.id} className="skill-category-card">
                <div className="skill-category-card__head">
                  <div className="skill-category-card__title-wrap">
                    <div className={`skill-category-card__badge ${badgeClass}`} aria-hidden="true">
                      <CatIcon size={20} />
                    </div>
                    <h3 className="skill-category-card__title">{category.label}</h3>
                  </div>
                  <span className="skill-category-card__count">
                    {category.items.length} skills
                  </span>
                </div>

                <div className="skill-chips">
                  {category.items.map((skill) => {
                    const SkillIcon = SKILL_ICON_MAP[skill] || Sparkles;
                    return (
                      <span key={skill} className="skill-chip">
                        <SkillIcon size={15} aria-hidden="true" />
                        <span>{skill}</span>
                      </span>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
