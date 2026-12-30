import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Film,
  Gamepad2,
  Github,
  Layers,
  Play,
  X,
} from 'lucide-react';
import { modalBackdrop, modalPanel } from '../../utils/animations';
import MoryaVisual from './MoryaVisual';
import './GameModal.css';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export default function GameModal({ game, onClose, onPlaceholderAction }) {
  const [mediaIndex, setMediaIndex] = useState(0);
  const [failedSrcs, setFailedSrcs] = useState({});
  const panelRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    setMediaIndex(0);
  }, [game]);

  useEffect(() => {
    if (!game) return;

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowRight') {
        setMediaIndex((prev) => (prev + 1) % game.gallery.length);
        return;
      }
      if (e.key === 'ArrowLeft') {
        setMediaIndex((prev) => (prev - 1 + game.gallery.length) % game.gallery.length);
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll(FOCUSABLE_SELECTOR);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [game, onClose]);

  const currentMedia = game ? game.gallery[mediaIndex] || game.gallery[0] : null;

  const renderModalAction = (kind) => {
    if (!game) return null;
    const isPlay = kind === 'play';
    const url = isPlay ? game.playUrl : game.githubUrl;
    const label = isPlay ? 'Play Live Game' : 'View on GitHub';
    const pendingLabel = isPlay ? 'Play Game (Link Pending)' : 'GitHub (Link Pending)';
    const Icon = isPlay ? Play : Github;

    if (url) {
      return (
        <a
          href={url}
          className={`btn ${isPlay ? 'btn--primary' : 'btn--secondary'}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon size={16} aria-hidden="true" />
          <span>{label}</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      );
    }

    return (
      <button
        type="button"
        className="btn btn--disabled"
        aria-disabled="true"
        onClick={() =>
          onPlaceholderAction(
            isPlay ? 'Playable Game Link' : 'Game Repository Link',
            game.title
          )
        }
      >
        <Icon size={16} aria-hidden="true" />
        <span>{pendingLabel}</span>
      </button>
    );
  };

  return (
    <AnimatePresence>
      {game && (
        <motion.div
          className="game-modal__backdrop"
          variants={modalBackdrop}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="game-modal-title"
          aria-describedby="game-modal-desc"
        >
          <motion.div
            ref={panelRef}
            className="game-modal__panel"
            variants={modalPanel}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="game-modal__topbar">
              <div className="game-modal__topbar-meta">
                <span className="game-modal__kicker">{game.statusLabel}</span>
                <h2 id="game-modal-title" className="game-modal__title">
                  {game.title}
                </h2>
                <p className="game-modal__genre">
                  {game.genre}
                  {game.team ? ` · ${game.team}` : ''}
                </p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                className="game-modal__close"
                aria-label="Close game detail modal"
                onClick={onClose}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {/* Verified Media / Overview Gallery Viewer */}
            <div className="game-modal__gallery">
              <div className="game-modal__stage">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentMedia?.id}
                    className="game-modal__stage-inner"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22 }}
                  >
                    {currentMedia?.type === 'morya-card' ? (
                      <MoryaVisual variant="card" />
                    ) : currentMedia?.type === 'morya-stages' ? (
                      <MoryaVisual variant="stages" />
                    ) : currentMedia?.type === 'video' ? (
                      currentMedia.src ? (
                        <video
                          src={currentMedia.src}
                          controls
                          className="game-modal__video"
                        />
                      ) : (
                        <div className="game-modal__video-placeholder">
                          <div className="game-modal__video-icon" aria-hidden="true">
                            <Film size={32} />
                          </div>
                          <p className="game-modal__video-title">{currentMedia.label}</p>
                          <p className="game-modal__video-sub">
                            The GitHub repository does not currently include screenshots or a
                            gameplay video. Use the live demo button below to play the game
                            directly, or add captured media in{' '}
                            <code>src/data/portfolioData.js</code>.
                          </p>
                        </div>
                      )
                    ) : currentMedia?.src && !failedSrcs[currentMedia.src] ? (
                      <img
                        src={currentMedia.src}
                        alt={`${game.title} — ${currentMedia.label}`}
                        className="game-modal__image"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedSrcs((prev) => ({ ...prev, [currentMedia.src]: true }))
                        }
                      />
                    ) : (
                      <div className="media-fallback">
                        <Gamepad2 size={38} />
                        <span>{currentMedia?.label || game.title}</span>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="game-modal__stage-caption" aria-live="polite">
                  <span>{currentMedia?.label}</span>
                  <span className="tabular-nums">
                    {mediaIndex + 1} / {game.gallery.length}
                  </span>
                </div>

                {game.gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="game-modal__nav game-modal__nav--prev"
                      aria-label="Previous preview panel"
                      onClick={() =>
                        setMediaIndex(
                          (prev) => (prev - 1 + game.gallery.length) % game.gallery.length
                        )
                      }
                    >
                      <ChevronLeft size={20} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="game-modal__nav game-modal__nav--next"
                      aria-label="Next preview panel"
                      onClick={() => setMediaIndex((prev) => (prev + 1) % game.gallery.length)}
                    >
                      <ChevronRight size={20} aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnail Strip */}
              <div className="game-modal__thumbs" role="tablist" aria-label="Game media gallery">
                {game.gallery.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === mediaIndex}
                    aria-label={`View ${item.label}`}
                    className={`game-modal__thumb ${
                      idx === mediaIndex ? 'game-modal__thumb--active' : ''
                    }`}
                    onClick={() => setMediaIndex(idx)}
                  >
                    {item.type === 'morya-card' ? (
                      <div className="game-modal__thumb-video">
                        <Gamepad2 size={18} aria-hidden="true" />
                        <span>Title Card</span>
                      </div>
                    ) : item.type === 'morya-stages' ? (
                      <div className="game-modal__thumb-video">
                        <Layers size={18} aria-hidden="true" />
                        <span>4 Stages</span>
                      </div>
                    ) : item.type === 'video' ? (
                      <div className="game-modal__thumb-video">
                        <Film size={18} aria-hidden="true" />
                        <span>Video Slot</span>
                      </div>
                    ) : item.src && !failedSrcs[item.src] ? (
                      <img
                        src={item.src}
                        alt=""
                        className="game-modal__thumb-img"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedSrcs((prev) => ({ ...prev, [item.src]: true }))
                        }
                      />
                    ) : (
                      <div className="game-modal__thumb-video">
                        <Gamepad2 size={18} aria-hidden="true" />
                      </div>
                    )}
                    <span className="game-modal__thumb-label">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Detail Breakdown */}
            <div className="game-modal__details">
              <div className="game-modal__col">
                <span className="game-modal__section-label">Overview</span>
                <p id="game-modal-desc" className="game-modal__text">
                  {game.fullDescription}
                </p>

                <span className="game-modal__section-label">Credit & Contribution</span>
                <p className="game-modal__text">{game.contribution}</p>

                <span className="game-modal__section-label">Verified Tech Stack</span>
                <div className="game-modal__badges">
                  {game.technologies.map((tech) => (
                    <span key={tech} className="tech-badge tech-badge--cyan">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="game-modal__col">
                <span className="game-modal__section-label">Verified Gameplay Features</span>
                <ul className="game-modal__list">
                  {game.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>

                <div className="game-modal__actions">
                  {renderModalAction('play')}
                  {renderModalAction('github')}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
