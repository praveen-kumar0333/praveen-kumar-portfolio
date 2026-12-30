import { Flame, Leaf, Palette, Sparkles } from 'lucide-react';
import './MoryaVisual.css';

const STAGES = [
  { num: '01', name: 'Pandal Build', detail: 'Mandap decor & lighting', icon: Flame },
  { num: '02', name: 'Rangoli Rush', detail: 'Symmetric mandala rounds', icon: Palette },
  { num: '03', name: 'Modak & Mushak', detail: 'Combo arcade gathering', icon: Sparkles },
  { num: '04', name: 'Eco Celebration', detail: 'Sustainable festival choices', icon: Leaf },
];

export default function MoryaVisual({ variant = 'card', compact = false }) {
  if (variant === 'stages') {
    return (
      <div className="morya-visual morya-visual--stages">
        <div className="morya-visual__glow" aria-hidden="true" />
        <div className="morya-stages__header">
          <span className="morya-stages__kicker">Festival Mode · Verified Repository Structure</span>
          <h3 className="morya-stages__title">4 Stages → Grand Morya Finale</h3>
        </div>
        <div className="morya-stages__grid">
          {STAGES.map((stage) => {
            const Icon = stage.icon;
            return (
              <div key={stage.num} className="morya-stage-tile">
                <div className="morya-stage-tile__top">
                  <span className="morya-stage-tile__num tabular-nums">{stage.num}</span>
                  <Icon size={17} aria-hidden="true" />
                </div>
                <span className="morya-stage-tile__name">{stage.name}</span>
                <span className="morya-stage-tile__detail">{stage.detail}</span>
              </div>
            );
          })}
        </div>
        <p className="morya-stages__footnote">
          Plus Challenge Mode (4 timed trials), 21 collectibles, 12 achievements, and Web Audio API soundscapes.
        </p>
      </div>
    );
  }

  return (
    <div className={`morya-visual morya-visual--emblem ${compact ? 'morya-visual--compact' : ''}`}>
      <div className="morya-visual__glow" aria-hidden="true" />

      {/* Decorative Concentric Mandala SVG Geometry (No fake screenshot) */}
      <svg
        viewBox="0 0 420 420"
        className="morya-mandala"
        aria-hidden="true"
        role="img"
      >
        <defs>
          <radialGradient id="moryaAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#9b5cff" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#06070c" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="moryaStroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.82" />
            <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#9b5cff" stopOpacity="0.72" />
          </linearGradient>
        </defs>

        <circle cx="210" cy="210" r="195" fill="url(#moryaAura)" />
        <circle cx="210" cy="210" r="158" fill="none" stroke="url(#moryaStroke)" strokeWidth="1" strokeDasharray="5 7" opacity="0.7" />
        <circle cx="210" cy="210" r="122" fill="none" stroke="url(#moryaStroke)" strokeWidth="1.2" opacity="0.6" />
        <circle cx="210" cy="210" r="82" fill="none" stroke="#fbbf24" strokeWidth="1" opacity="0.45" />

        {Array.from({ length: 12 }).map((_, i) => {
          const angle = i * 30;
          return (
            <path
              key={i}
              d="M 210 66 Q 232 108 210 144 Q 188 108 210 66 Z"
              fill="none"
              stroke="url(#moryaStroke)"
              strokeWidth="1.15"
              opacity="0.58"
              transform={`rotate(${angle} 210 210)`}
            />
          );
        })}

        {Array.from({ length: 8 }).map((_, i) => {
          const angle = i * 45 + 22.5;
          return (
            <path
              key={`inner-${i}`}
              d="M 210 112 Q 226 142 210 168 Q 194 142 210 112 Z"
              fill="rgba(251, 191, 36, 0.08)"
              stroke="#fbbf24"
              strokeWidth="1"
              opacity="0.62"
              transform={`rotate(${angle} 210 210)`}
            />
          );
        })}

        <circle cx="210" cy="210" r="24" fill="rgba(251, 191, 36, 0.14)" stroke="#fbbf24" strokeWidth="1.4" />
        <circle cx="210" cy="210" r="7" fill="#fbbf24" opacity="0.92" />
      </svg>

      {!compact && (
        <div className="morya-emblem__content">
          <span className="morya-emblem__team">Team Morya Makers</span>
          <h3 className="morya-emblem__title">MORYA</h3>
          <p className="morya-emblem__subtitle">The Festival Guardian</p>
          <p className="morya-emblem__tagline">
            &ldquo;Build the celebration. Protect the spirit. Make Morya shine.&rdquo;
          </p>
          <span className="morya-emblem__note">
            Repository title emblem · No screenshots bundled in repo
          </span>
        </div>
      )}
    </div>
  );
}
