import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, ExternalLink, Github } from 'lucide-react';
import { ADDITIONAL_PROJECTS, PROJECTS } from '../../data/portfolioData';
import { VIEWPORT_CONFIG, cardItem, fadeUp, staggerContainer } from '../../utils/animations';
import TradingVisual from './TradingVisual';
import ProjectAbstractVisual from './ProjectAbstractVisual';
import './SoftwareProjects.css';

function ProjectVisual({ project }) {
  const [failed, setFailed] = useState(false);

  if (project.coverType === 'svg-trading') {
    return <TradingVisual />;
  }

  if (project.coverType === 'svg-study') {
    return <ProjectAbstractVisual variant="study" />;
  }

  if (project.coverType === 'svg-voice') {
    return <ProjectAbstractVisual variant="voice" />;
  }

  if (failed || !project.coverImage) {
    return (
      <div className="media-fallback">
        <Code2 size={34} />
        <span>{project.title}</span>
      </div>
    );
  }

  return (
    <img
      src={project.coverImage}
      alt={project.title}
      className="project-card__image"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}

function ProjectCard({ project, index, onPlaceholderAction }) {
  const sourceLabel = project.sourceLabel || 'GitHub';
  const demoLabel = project.demoLabel || 'Live Demo';

  return (
    <motion.article
      className={`project-card project-card--${project.accent}`}
      variants={cardItem}
    >
      <div className="project-card__media">
        <ProjectVisual project={project} />
        <div className="project-card__scrim" aria-hidden="true" />
        <div className="project-card__sheen" aria-hidden="true" />
        <span className="project-card__index tabular-nums" aria-hidden="true">
          0{index + 1}
        </span>
      </div>

      <div className="project-card__body">
        <span className="project-card__category">{project.category}</span>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.description}</p>

        <ul className="project-card__highlights">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="project-card__badges" aria-label={`${project.title} technologies`}>
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className={`tech-badge ${
                project.accent === 'violet' ? 'tech-badge--violet' : 'tech-badge--cyan'
              }`}
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="project-card__actions">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              className="btn btn--sm btn--secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              {sourceLabel === 'Hugging Face' ? (
                <Code2 size={14} aria-hidden="true" />
              ) : (
                <Github size={14} aria-hidden="true" />
              )}
              <span>{sourceLabel}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              className="btn btn--sm btn--disabled"
              aria-disabled="true"
              onClick={() => onPlaceholderAction('Repository Link', project.title)}
            >
              <Github size={14} aria-hidden="true" />
              <span>{sourceLabel} (Pending)</span>
            </button>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              className="btn btn--sm btn--primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={14} aria-hidden="true" />
              <span>{demoLabel}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function SoftwareProjects({ onPlaceholderAction }) {
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const moreAiProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <motion.div
          className="section-header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          <span className="section-kicker">03 · Software & AI Engineering</span>
          <h2 id="projects-heading" className="section-title">
            Software & AI <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Verified full-stack platforms, multi-agent systems, and applied AI tools sourced
            directly from GitHub and Hugging Face.
          </p>
        </motion.div>

        {/* Featured 3-Column Row: NexusAI, Meridian Health HMS, AI Trading Agent */}
        <motion.div
          className="projects-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onPlaceholderAction={onPlaceholderAction}
            />
          ))}
        </motion.div>

        {/* Additional AI Projects Row: Study Assistant & Voice AI Assistant */}
        {moreAiProjects.length > 0 && (
          <motion.div
            className="projects-grid projects-grid--two"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            {moreAiProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={featuredProjects.length + index}
                onPlaceholderAction={onPlaceholderAction}
              />
            ))}
          </motion.div>
        )}

        {/* Smaller Additional Projects Subsection: Time Adaptive Web */}
        {ADDITIONAL_PROJECTS.length > 0 && (
          <motion.div
            className="additional-projects"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <div className="additional-projects__header">
              <span className="section-kicker">Additional Projects</span>
              <h3 className="additional-projects__heading">Experiments & Smaller Builds</h3>
            </div>

            <div className="additional-projects__grid">
              {ADDITIONAL_PROJECTS.map((item) => (
                <article key={item.id} className="additional-card">
                  <div className="additional-card__body">
                    <span className="additional-card__category">{item.category}</span>
                    <h4 className="additional-card__title">{item.title}</h4>
                    <p className="additional-card__desc">{item.description}</p>
                    <div className="additional-card__badges">
                      {item.techStack.map((tech) => (
                        <span key={tech} className="tech-badge tech-badge--cyan">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="additional-card__actions">
                    {item.githubUrl && (
                      <a
                        href={item.githubUrl}
                        className="btn btn--sm btn--secondary"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github size={14} aria-hidden="true" />
                        <span>GitHub</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                    {item.liveUrl && (
                      <a
                        href={item.liveUrl}
                        className="btn btn--sm btn--primary"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink size={14} aria-hidden="true" />
                        <span>Live Demo</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
