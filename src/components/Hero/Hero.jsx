import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowDownRight,
  Gamepad2,
  Github,
  Layers,
  Linkedin,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { EASE_OUT_EXPO } from '../../utils/animations';
import './Hero.css';

export default function Hero({ onSocialPlaceholder }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="hero" aria-label="Introduction">
      {/* Subtle Gaming-Inspired Atmospheric Background */}
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__horizon-glow" />
        <div className="hero__perspective-grid" />
        <div className="hero__vignette" />
      </div>

      <div className="container hero__grid">
        {/* Left Column: Cinematic Typography & Actions */}
        <div className="hero__content">
          <motion.p
            className="hero__eyebrow"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          >
            {PROFILE.education.university} · Class of {PROFILE.education.expectedGraduation}
          </motion.p>

          <motion.h1
            className="hero__title"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: EASE_OUT_EXPO }}
          >
            {PROFILE.greeting}{' '}
            <span className="gradient-text hero__name-glow">{PROFILE.name}</span>
          </motion.h1>

          <motion.p
            className="hero__subtitle"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT_EXPO }}
          >
            {PROFILE.subtitle}
          </motion.p>

          <motion.div
            className="hero__focus-row"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.56, delay: 0.2, ease: EASE_OUT_EXPO }}
          >
            <span className="hero__focus-label">Focus</span>
            <span className="meta-sep" aria-hidden="true">/</span>
            <span className="hero__focus-animated" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.span
                  key={PROFILE.rotatingRoles[roleIndex]}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
                >
                  {PROFILE.rotatingRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.div>

          <motion.p
            className="hero__summary"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26, ease: EASE_OUT_EXPO }}
          >
            {PROFILE.heroSummary}
          </motion.p>

          <motion.div
            className="hero__cta-row"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: EASE_OUT_EXPO }}
          >
            <button
              type="button"
              className="btn btn--primary hero__cta-primary"
              onClick={() => scrollToSection('games')}
            >
              <Gamepad2 size={18} aria-hidden="true" />
              <span>Explore Games</span>
            </button>

            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => scrollToSection('projects')}
            >
              <Layers size={18} aria-hidden="true" />
              <span>View Projects</span>
              <ArrowDownRight size={16} aria-hidden="true" />
            </button>

            {PROFILE.social.github && (
              <a
                href={PROFILE.social.github}
                className="btn btn--ghost"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={17} aria-hidden="true" />
                <span>GitHub Profile</span>
              </a>
            )}
          </motion.div>

          <motion.div
            className="hero__socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {PROFILE.social.linkedin ? (
              <a
                href={PROFILE.social.linkedin}
                className="hero__social-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={17} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            ) : (
              <button
                type="button"
                className="hero__social-link"
                onClick={() => onSocialPlaceholder('LinkedIn')}
              >
                <Linkedin size={17} aria-hidden="true" />
                <span>LinkedIn</span>
              </button>
            )}

            <span className="meta-sep" aria-hidden="true">·</span>

            <a
              href={`mailto:${PROFILE.social.email}`}
              className="hero__social-link"
            >
              <span>{PROFILE.social.email}</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column: Cinematic Gaming Visual Frame */}
        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.82, delay: 0.16, ease: EASE_OUT_EXPO }}
        >
          <div className="hero__frame">
            <div className="hero__frame-glow" aria-hidden="true" />
            <div className="hero__frame-sheen" aria-hidden="true" />

            {/* Subtle Corner Framing Brackets */}
            <span className="hero__corner hero__corner--tl" aria-hidden="true" />
            <span className="hero__corner hero__corner--tr" aria-hidden="true" />
            <span className="hero__corner hero__corner--bl" aria-hidden="true" />
            <span className="hero__corner hero__corner--br" aria-hidden="true" />

            {!imgError ? (
              <img
                src={PROFILE.heroImage}
                alt="Futuristic obsidian sci-fi cityscape with cyan and violet atmospheric lighting"
                className="hero__image"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="media-fallback">
                <Gamepad2 size={42} />
                <span>Interactive Worlds & AI Systems</span>
              </div>
            )}

            <div className="hero__image-scrim" aria-hidden="true" />
            <div className="hero__frame-caption">
              <span className="hero__frame-title">Interactive Craft</span>
              <span className="meta-line">
                <span>Games</span>
                <span className="meta-sep" aria-hidden="true">·</span>
                <span>Generative AI</span>
                <span className="meta-sep" aria-hidden="true">·</span>
                <span>Full Stack</span>
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Subtle Scroll Cue */}
      <motion.button
        type="button"
        className="hero__scroll-cue"
        aria-label="Scroll to About section"
        onClick={() => scrollToSection('about')}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.55, ease: EASE_OUT_EXPO }}
      >
        <span>Scroll</span>
        <ArrowDown size={14} aria-hidden="true" />
      </motion.button>
    </section>
  );
}
