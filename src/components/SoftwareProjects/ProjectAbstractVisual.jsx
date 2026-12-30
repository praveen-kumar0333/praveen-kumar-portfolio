export default function ProjectAbstractVisual({ variant = 'study' }) {
  if (variant === 'voice') {
    const bars = [26, 48, 72, 94, 58, 108, 132, 86, 120, 78, 96, 52, 68, 38, 22];
    return (
      <div className="abstract-visual abstract-visual--voice" aria-hidden="true">
        <svg viewBox="0 0 540 240" className="abstract-visual__svg" role="img">
          <defs>
            <linearGradient id="voiceGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#9b5cff" />
            </linearGradient>
          </defs>
          <circle cx="270" cy="120" r="95" fill="rgba(34, 211, 238, 0.08)" />
          {bars.map((h, i) => {
            const x = 90 + i * 24;
            const y = 120 - h / 2;
            return (
              <rect
                key={i}
                x={x}
                y={y}
                width="10"
                height={h}
                rx="5"
                fill="url(#voiceGrad)"
                opacity={0.45 + (h / 132) * 0.55}
              />
            );
          })}
        </svg>
      </div>
    );
  }

  // Personal AI Study Assistant abstract visual (layered knowledge cards & Gemini sparkle node)
  return (
    <div className="abstract-visual abstract-visual--study" aria-hidden="true">
      <svg viewBox="0 0 540 240" className="abstract-visual__svg" role="img">
        <defs>
          <linearGradient id="studyStroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9b5cff" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <circle cx="270" cy="120" r="96" fill="rgba(155, 92, 255, 0.1)" />
        <rect
          x="130"
          y="62"
          width="170"
          height="116"
          rx="12"
          fill="rgba(17, 20, 33, 0.85)"
          stroke="rgba(155, 92, 255, 0.45)"
          strokeWidth="1.5"
        />
        <line x1="154" y1="92" x2="250" y2="92" stroke="#9b5cff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        <line x1="154" y1="116" x2="270" y2="116" stroke="rgba(148, 163, 184, 0.35)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="154" y1="138" x2="236" y2="138" stroke="rgba(148, 163, 184, 0.25)" strokeWidth="2.5" strokeLinecap="round" />

        <rect
          x="240"
          y="80"
          width="170"
          height="108"
          rx="12"
          fill="rgba(12, 14, 23, 0.94)"
          stroke="url(#studyStroke)"
          strokeWidth="1.6"
        />
        <line x1="264" y1="110" x2="365" y2="110" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" opacity="0.82" />
        <line x1="264" y1="134" x2="380" y2="134" stroke="rgba(148, 163, 184, 0.38)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="264" y1="156" x2="340" y2="156" stroke="rgba(148, 163, 184, 0.26)" strokeWidth="2.5" strokeLinecap="round" />

        <path
          d="M 410 42 L 416 58 L 432 64 L 416 70 L 410 86 L 404 70 L 388 64 L 404 58 Z"
          fill="#22d3ee"
          opacity="0.9"
        />
      </svg>
    </div>
  );
}
