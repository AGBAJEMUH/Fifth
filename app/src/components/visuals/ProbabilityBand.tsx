import { forwardRef } from 'react';

export const ProbabilityBand = forwardRef<SVGSVGElement>((_, ref) => {
  // Generate the percentile curves
  const generateCurve = (percentile: number) => {
    const points: string[] = [];
    for (let i = 0; i <= 100; i += 2) {
      const x = 10 + (i / 100) * 80;
      // Create a widening curve
      const baseY = 65;
      const spread = (i / 100) * percentile * 0.4;
      const y = baseY - (i / 100) * 35 + (percentile === 90 ? -spread : spread);
      points.push(`${x},${y}`);
    }
    return points.join(' ');
  };

  const upperCurve = generateCurve(90);
  const lowerCurve = generateCurve(10).split(' ').reverse().join(' ');
  const meanCurve = generateCurve(50);

  return (
    <svg
      ref={ref}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="w-full h-full"
      style={{ willChange: 'transform, opacity' }}
    >
      <defs>
        <linearGradient id="bandGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#00F0FF" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#00F0FF" stopOpacity="0.2" />
        </linearGradient>
        <filter id="lineGlow">
          <feGaussianBlur stdDeviation="1" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Filled probability band */}
      <polygon
        points={`${upperCurve} ${lowerCurve}`}
        fill="url(#bandGradient)"
        className="probability-band"
      />

      {/* Upper percentile curve (90th) */}
      <polyline
        points={upperCurve}
        fill="none"
        stroke="#00F0FF"
        strokeWidth="0.3"
        strokeOpacity="0.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Lower percentile curve (10th) */}
      <polyline
        points={lowerCurve.split(' ').reverse().join(' ')}
        fill="none"
        stroke="#00F0FF"
        strokeWidth="0.3"
        strokeOpacity="0.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Mean line */}
      <polyline
        points={meanCurve}
        fill="none"
        stroke="#00F0FF"
        strokeWidth="0.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#lineGlow)"
        className="mean-line"
      />

      {/* Year markers */}
      {[0, 3, 6, 9, 12, 15].map((year, i) => {
        const x = 10 + (i / 5) * 80;
        return (
          <g key={year}>
            <line
              x1={x}
              y1="65"
              x2={x}
              y2="67"
              stroke="#00F0FF"
              strokeWidth="0.2"
              strokeOpacity="0.4"
            />
            <text
              x={x}
              y="70"
              fill="#A9B3C2"
              fontSize="2.5"
              textAnchor="middle"
              fontFamily="JetBrains Mono, monospace"
            >
              {year}
            </text>
          </g>
        );
      })}

      {/* Percentile labels */}
      <text x="92" y="22" fill="#00F0FF" fontSize="2.5" fontFamily="JetBrains Mono, monospace" opacity="0.8">
        90th
      </text>
      <text x="92" y="42" fill="#00F0FF" fontSize="2.5" fontFamily="JetBrains Mono, monospace" opacity="0.8">
        Median
      </text>
      <text x="92" y="62" fill="#00F0FF" fontSize="2.5" fontFamily="JetBrains Mono, monospace" opacity="0.8">
        10th
      </text>
    </svg>
  );
});

ProbabilityBand.displayName = 'ProbabilityBand';
