import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Eye, Gamepad2, Github, Play } from 'lucide-react';
import { GAMES } from '../../data/portfolioData';
import { VIEWPORT_CONFIG, cardItem, fadeUp, staggerContainer } from '../../utils/animations';
import GameModal from './GameModal';
import MoryaVisual from './MoryaVisual';
import './GamesShowcase.css';

function GameCover({ game }) {
  const [failed, setFailed] = useState(false);

  if (game.coverType === 'morya-emblem') {
    return <MoryaVisual variant="card" />;
  }

  if (failed || !game.coverImage) {
    return (
      <div className="media-fallback">
        <Gamepad2 size={38} />
        <span>{game.title}</span>
      </div>
    );
  }

  return (
    <img
      src={game.coverImage}
      alt={game.title}
      className="game-card__image"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}

export default function GamesShowcase({ onPlaceholderAction }) {
  const [selectedGame, setSelectedGame] = useState(null);
  const openerRef = useRef(null);

  const openGameModal = (game, triggerEl) => {
    openerRef.current = triggerEl || document.activeElement;
    setSelectedGame(game);
  };

  const closeGameModal = () => {
    setSelectedGame(null);
    window.requestAnimationFrame(() => {
      openerRef.current?.focus?.();
    });
  };

  const renderAction = (game, kind) => {
    const isPlay = kind === 'play';
    const url = isPlay ? game.playUrl : game.githubUrl;
    const label = isPlay ? 'Play Game' : 'GitHub';
    const pendingLabel = isPlay ? 'Play Game (Pending)' : 'GitHub (Pending)';
    const Icon = isPlay ? Play : Github;

    if (url) {
      return (
        <a
          href={url}
          className={`btn btn--sm ${isPlay ? 'btn--primary' : 'btn--secondary'}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          <Icon size={14} aria-hidden="true" />
          <span>{label}</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      );
    }

    return (
      <button
        type="button"
        className="btn btn--sm btn--disabled"
        aria-disabled="true"
        onClick={(e) => {
          e.stopPropagation();
          onPlaceholderAction(
            isPlay ? 'Playable Game Link' : 'Game Repository Link',
            game.title
          );
        }}
      >
        <Icon size={14} aria-hidden="true" />
        <span>{pendingLabel}</span>
      </button>
    );
  };

  return (
    <section id="games" className="section section--alt games-section" aria-labelledby="games-heading">
      <div className="container">
        <motion.div
          className="games-section__header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          <div className="games-section__heading-group">
            <span className="section-kicker">02 · Featured Game Showcase</span>
            <h2 id="games-heading" className="section-title">
              Games <span className="gradient-text">Showcase</span>
            </h2>
            <p className="section-subtitle">
              Flagship web game spotlight built with React, Vite, procedural Web Audio API
              soundscapes, and responsive arcade mechanics.
            </p>
          </div>
        </motion.div>

        <motion.div
          className="games-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
        >
          {GAMES.map((game) => (
            <motion.article
              key={game.id}
              className="game-card game-card--featured"
              variants={cardItem}
              onClick={(e) => openGameModal(game, e.currentTarget)}
            >
              <div className="game-card__media">
                <GameCover game={game} />
                <div className="game-card__scrim" aria-hidden="true" />
                <div className="game-card__sheen" aria-hidden="true" />
                <div className="game-card__glow-ring" aria-hidden="true" />

                <div className="game-card__media-overlay">
                  <span className="game-card__category-tag">{game.category}</span>
                  <button
                    type="button"
                    className="game-card__quick-preview"
                    aria-label={`Open detail modal for ${game.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      openGameModal(game, e.currentTarget);
                    }}
                  >
                    <Eye size={14} aria-hidden="true" />
                    <span>Explore Stages</span>
                  </button>
                </div>

                <div className="game-card__media-footer">
                  <span className="game-card__placeholder-note">{game.statusLabel}</span>
                  <span className="game-card__media-count">{game.team}</span>
                </div>
              </div>

              <div className="game-card__body">
                <div className="game-card__meta">
                  <span>{game.genre}</span>
                </div>

                <h3 className="game-card__title">{game.title}</h3>
                <p className="game-card__desc">{game.shortDescription}</p>

                <div className="game-card__tech-row" aria-label="Technologies">
                  {game.technologies.map((tech) => (
                    <span key={tech} className="tech-badge tech-badge--violet">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="game-card__contribution">
                  <span className="game-card__sublabel">Credit & Contribution</span>
                  <p>{game.contribution}</p>
                </div>

                <ul className="game-card__features">
                  {game.features.slice(0, 4).map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <div className="game-card__actions">
                  {renderAction(game, 'play')}
                  {renderAction(game, 'github')}

                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      openGameModal(game, e.currentTarget);
                    }}
                  >
                    <span>View Full Details</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>

      <GameModal
        game={selectedGame}
        onClose={closeGameModal}
        onPlaceholderAction={onPlaceholderAction}
      />
    </section>
  );
}
