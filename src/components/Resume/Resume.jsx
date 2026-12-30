import { motion } from 'framer-motion';
import { FileDown, FileText } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { VIEWPORT_CONFIG, fadeUp } from '../../utils/animations';
import './Resume.css';

export default function Resume({ onResumeClick }) {
  return (
    <section id="resume" className="section section--alt" aria-labelledby="resume-heading">
      <div className="container">
        <motion.div
          className="resume-banner"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          <div className="resume-banner__glow" aria-hidden="true" />

          <div className="resume-banner__content">
            <div className="resume-banner__icon" aria-hidden="true">
              <FileText size={26} />
            </div>
            <div className="resume-banner__copy">
              <span className="section-kicker">06 · Curriculum Vitae</span>
              <h2 id="resume-heading" className="resume-banner__title">
                Download My Resume
              </h2>
              <p className="resume-banner__text">
                Review my education, technical skills, hackathon milestones, and project
                background in a downloadable PDF format.
              </p>
              {!PROFILE.resume.isConfigured && (
                <p className="resume-banner__hint">
                  Configurable path: <code>{PROFILE.resume.filePath}</code>
                </p>
              )}
            </div>
          </div>

          <div className="resume-banner__action">
            <button
              type="button"
              className="btn btn--primary resume-banner__btn"
              onClick={onResumeClick}
            >
              <FileDown size={18} aria-hidden="true" />
              <span>Download Resume PDF</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
