import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { VIEWPORT_CONFIG, cardItem, fadeUp, staggerContainer } from '../../utils/animations';
import './Contact.css';

export default function Contact({ onSocialPlaceholder, onNotify }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.social.email);
      setCopied(true);
      onNotify(`Email copied: ${PROFILE.social.email}`);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify(`Email address: ${PROFILE.social.email}`);
    }
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <motion.div
          className="section-header section-header--center"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          <span className="section-kicker">07 · Contact</span>
          <h2 id="contact-heading" className="section-title">
            Let&apos;s build something <span className="gradient-text">memorable</span>
          </h2>
          <p className="section-subtitle">
            Open to collaborating on game development projects, AI engineering experiments,
            hackathons, and full-stack web applications.
          </p>
        </motion.div>

        <motion.div
          className="contact-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          {/* Email Card */}
          <motion.div className="contact-card contact-card--cyan" variants={cardItem}>
            <div className="contact-card__icon" aria-hidden="true">
              <Mail size={22} />
            </div>
            <h3 className="contact-card__title">Email</h3>
            <p className="contact-card__value">{PROFILE.social.email}</p>
            <div className="contact-card__actions">
              <a
                href={`mailto:${PROFILE.social.email}`}
                className="btn btn--primary btn--sm"
              >
                <span>Send Email</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={handleCopyEmail}
              >
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </motion.div>

          {/* GitHub Card */}
          <motion.div className="contact-card contact-card--violet" variants={cardItem}>
            <div className="contact-card__icon" aria-hidden="true">
              <Github size={22} />
            </div>
            <h3 className="contact-card__title">GitHub</h3>
            <p className="contact-card__value">
              {PROFILE.social.github || 'Configurable link in portfolioData.js'}
            </p>
            <div className="contact-card__actions">
              {PROFILE.social.github ? (
                <a
                  href={PROFILE.social.github}
                  className="btn btn--sm btn--secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Visit GitHub</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  className="btn btn--sm btn--disabled"
                  aria-disabled="true"
                  onClick={() => onSocialPlaceholder('GitHub')}
                >
                  <span>Add GitHub URL</span>
                </button>
              )}
            </div>
          </motion.div>

          {/* LinkedIn Card */}
          <motion.div className="contact-card contact-card--cyan" variants={cardItem}>
            <div className="contact-card__icon" aria-hidden="true">
              <Linkedin size={22} />
            </div>
            <h3 className="contact-card__title">LinkedIn</h3>
            <p className="contact-card__value">
              {PROFILE.social.linkedin || 'Configurable link in portfolioData.js'}
            </p>
            <div className="contact-card__actions">
              {PROFILE.social.linkedin ? (
                <a
                  href={PROFILE.social.linkedin}
                  className="btn btn--sm btn--secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Visit LinkedIn</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  className="btn btn--sm btn--disabled"
                  aria-disabled="true"
                  onClick={() => onSocialPlaceholder('LinkedIn')}
                >
                  <span>Add LinkedIn URL</span>
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
