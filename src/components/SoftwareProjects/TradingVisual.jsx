export default function TradingVisual() {
  const candles = [
    { x: 64, high: 98, low: 184, open: 158, close: 122, bull: true },
    { x: 108, high: 88, low: 162, open: 122, close: 146, bull: false },
    { x: 152, high: 104, low: 176, open: 146, close: 118, bull: true },
    { x: 196, high: 76, low: 146, open: 118, close: 94, bull: true },
    { x: 240, high: 64, low: 128, open: 94, close: 114, bull: false },
    { x: 284, high: 72, low: 140, open: 114, close: 84, bull: true },
    { x: 328, high: 52, low: 118, open: 84, close: 66, bull: true },
    { x: 372, high: 48, low: 108, open: 66, close: 88, bull: false },
    { x: 416, high: 36, low: 98, open: 88, close: 52, bull: true },
    { x: 460, high: 28, low: 86, open: 52, close: 40, bull: true },
  ];

  return (
    <div className="trading-visual" aria-label="Abstract algorithmic market chart visual">
      <svg viewBox="0 0 540 240" className="trading-visual__svg" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="tradingArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#9b5cff" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="tradingLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#9b5cff" />
            <stop offset="55%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#67e8f9" />
          </linearGradient>
        </defs>

        {/* Subtle Chart Grid */}
        {[48, 96, 144, 192].map((y) => (
          <line
            key={y}
            x1="28"
            y1={y}
            x2="512"
            y2={y}
            stroke="rgba(148, 163, 184, 0.12)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        ))}

        {/* Moving Average Area */}
        <path
          d="M 40 168 L 64 148 L 108 138 L 152 128 L 196 106 L 240 100 L 284 94 L 328 74 L 372 72 L 416 62 L 460 46 L 500 38 L 500 220 L 40 220 Z"
          fill="url(#tradingArea)"
        />

        {/* Smooth Signal Curve */}
        <path
          d="M 40 168 L 64 148 L 108 138 L 152 128 L 196 106 L 240 100 L 284 94 L 328 74 L 372 72 L 416 62 L 460 46 L 500 38"
          fill="none"
          stroke="url(#tradingLine)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Stylized Candlesticks */}
        {candles.map((c) => {
          const top = Math.min(c.open, c.close);
          const height = Math.max(8, Math.abs(c.open - c.close));
          const strokeColor = c.bull ? '#22d3ee' : '#9b5cff';
          return (
            <g key={c.x}>
              <line
                x1={c.x}
                y1={c.high}
                x2={c.x}
                y2={c.low}
                stroke={strokeColor}
                strokeWidth="1.5"
                opacity="0.72"
              />
              <rect
                x={c.x - 7}
                y={top}
                width="14"
                height={height}
                rx="2.5"
                fill={c.bull ? 'rgba(34, 211, 238, 0.35)' : 'rgba(155, 92, 255, 0.35)'}
                stroke={strokeColor}
                strokeWidth="1.4"
              />
            </g>
          );
        })}

        {/* Active Node Highlight */}
        <circle cx="460" cy="46" r="10" fill="rgba(34, 211, 238, 0.18)" />
        <circle cx="460" cy="46" r="4.5" fill="#22d3ee" />
      </svg>
    </div>
  );
}
