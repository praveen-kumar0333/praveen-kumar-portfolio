import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Braces,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  Layers,
  Palette,
  Server,
  Sparkles,
  Terminal,
  Workflow,
} from 'lucide-react';
import { SKILLS, SKILL_CATEGORIES } from '../../data/portfolioData';
import { VIEWPORT_CONFIG, cardItem, fadeUp, staggerContainer } from '../../utils/animations';
import './Skills.css';

const ICON_MAP = {
  Python: Terminal,
  'C++': Cpu,
  JavaScript: Braces,
  React: Layers,
  'Node.js': Server,
  'Express.js': Workflow,
  MongoDB: Database,
  HTML: FileCode2,
  CSS: Palette,
  'Generative AI': Sparkles,
  RAG: Globe,
  LangChain: Workflow,
  Git: GitBranch,
  GitHub: Github,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleSkills =
    activeCategory === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="section section--alt" aria-labelledby="skills-heading">
      <div className="container">
        <motion.div
          className="skills__header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          <div className="skills__heading-group">
            <span className="section-kicker">04 · Technical Arsenal</span>
            <h2 id="skills-heading" className="section-title">
              Skills & <span className="gradient-text">Technologies</span>
            </h2>
            <p className="section-subtitle">
              Core languages, full-stack frameworks, AI engineering tools, and version control
              workflows I work with regularly.
            </p>
          </div>

          <div className="skills__filter" role="tablist" aria-label="Filter skills by category">
            {SKILL_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  id={`skills-tab-${category.id}`}
                  aria-controls="skills-tabpanel"
                  aria-selected={isActive}
                  className={`skills__filter-btn ${isActive ? 'skills__filter-btn--active' : ''}`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          id="skills-tabpanel"
          role="tabpanel"
          aria-labelledby={`skills-tab-${activeCategory}`}
          className="skills__grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          key={activeCategory}
        >
          {visibleSkills.map((skill) => {
            const Icon = ICON_MAP[skill.name] || FileCode2;
            return (
              <motion.div
                key={skill.name}
                className={`skill-card skill-card--${skill.accent}`}
                variants={cardItem}
              >
                <div className="skill-card__top">
                  <div className="skill-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <span className="skill-card__group">{skill.groupLabel}</span>
                </div>
                <h3 className="skill-card__name">{skill.name}</h3>
                <p className="skill-card__note">{skill.note}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
