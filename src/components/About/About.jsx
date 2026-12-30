import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { VIEWPORT_CONFIG, cardItem, fadeUp, staggerContainer } from '../../utils/animations';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <div className="about__grid">
          <motion.div
            className="about__narrative"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <span className="section-kicker">01 · About Me</span>
            <h2 id="about-heading" className="section-title">
              Engineering interactive worlds and intelligent software
            </h2>
            <div className="about__paragraphs">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index} className="about__text">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="about__details"
            variants={fadeUp}
            custom={0.12}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
          >
            <div className="about__edu-card">
              <div className="about__edu-icon" aria-hidden="true">
                <GraduationCap size={22} />
              </div>
              <div className="about__edu-body">
                <span className="about__edu-label">Education</span>
                <h3 className="about__edu-degree">{PROFILE.education.degree}</h3>
                <p className="about__edu-school">{PROFILE.education.university}</p>
                <p className="meta-line tabular-nums">
                  <span>Expected Graduation {PROFILE.education.expectedGraduation}</span>
                </p>
              </div>
            </div>

            <motion.div
              className="about__pillars"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
            >
              {PROFILE.pillars.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  className="about__pillar"
                  variants={cardItem}
                >
                  <span className="about__pillar-index tabular-nums">0{index + 1}</span>
                  <div>
                    <h3 className="about__pillar-title">{pillar.title}</h3>
                    <p className="about__pillar-detail">{pillar.detail}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
