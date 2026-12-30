import { motion } from 'framer-motion';
import { Award, Trophy, Zap } from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/portfolioData';
import { VIEWPORT_CONFIG, cardItem, fadeUp, staggerContainer } from '../../utils/animations';
import './Achievements.css';

const BADGE_ICONS = {
  trophy: Trophy,
  zap: Zap,
  award: Award,
};

export default function Achievements() {
  return (
    <section id="achievements" className="section" aria-labelledby="achievements-heading">
      <div className="container">
        <motion.div
          className="section-header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          <span className="section-kicker">05 · Recognition</span>
          <h2 id="achievements-heading" className="section-title">
            Achievements & <span className="gradient-text">Milestones</span>
          </h2>
          <p className="section-subtitle">
            Key hackathon participation, shortlisting milestones, and recognition earned along my
            engineering journey.
          </p>
        </motion.div>

        <motion.div
          className="achievements-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          {ACHIEVEMENTS.map((item) => {
            const Icon = BADGE_ICONS[item.badgeType] || Award;
            return (
              <motion.article
                key={item.id}
                className={`achievement-card achievement-card--${item.accent}`}
                variants={cardItem}
              >
                <div className="achievement-card__header">
                  <div className="achievement-card__emblem" aria-hidden="true">
                    <Icon size={24} />
                  </div>
                  <span className="achievement-card__year tabular-nums">{item.year}</span>
                </div>
                <h3 className="achievement-card__title">{item.title}</h3>
                <p className="achievement-card__subtitle">{item.subtitle}</p>
                <p className="achievement-card__desc">{item.description}</p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
