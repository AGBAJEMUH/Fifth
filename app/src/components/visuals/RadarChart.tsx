import { forwardRef } from 'react';

const axes = [
  { label: 'Communication', angle: 0 },
  { label: 'Leadership', angle: 60 },
  { label: 'Data', angle: 120 },
  { label: 'Coding', angle: 180 },
  { label: 'Strategy', angle: 240 },
  { label: 'Domain', angle: 300 },
];

// User profile values (0-100)
const userValues = [75, 45, 85, 90, 60, 70];

// Role requirement values
const roleValues = [80, 70, 80, 85, 75, 85];

export const RadarChart = forwardRef<SVGSVGElement>((_, ref) => {
  const centerX = 50;
  const centerY = 50;
  const maxRadius = 35;

  const getPoint = (value: number, angle: number) => {
    const rad = ((angle - 90) * Math.PI) / 180;
    const r = (value / 100) * maxRadius;
    return {
      x: centerX + r * Math.cos(rad),
      y: centerY + r * Math.sin(rad),
    };
  };

  const userPoints = axes.map((axis, i) => getPoint(userValues[i], axis.angle));
  const rolePoints = axes.map((axis, i) => getPoint(roleValues[i], axis.angle));

  const createPolygon = (points: { x: number; y: number }[]) =>
    points.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <svg
      ref={ref}
      viewBox="0 0 100 100"
      className="w-full h-full"
      style={{ willChange: 'transform, opacity' }}
    >
      <defs>
        <radialGradient id="userGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#00F0FF" stopOpacity="0.1" />
        </radialGradient>
        <filter id="radarGlow">
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Grid circles */}
      {[25, 50, 75, 100].map((level) => (
        <circle
          key={level}
          cx={centerX}
          cy={centerY}
          r={(level / 100) * maxRadius}
          fill="none"
          stroke="#00F0FF"
          strokeWidth="0.2"
          strokeOpacity="0.2"
        />
      ))}

      {/* Axes */}
      {axes.map((axis) => {
        const end = getPoint(100, axis.angle);
        return (
          <line
            key={axis.label}
            x1={centerX}
            y1={centerY}
            x2={end.x}
            y2={end.y}
            stroke="#00F0FF"
            strokeWidth="0.2"
            strokeOpacity="0.3"
          />
        );
      })}

      {/* Axis labels */}
      {axes.map((axis) => {
        const labelPos = getPoint(115, axis.angle);
        return (
          <text
            key={axis.label}
            x={labelPos.x}
            y={labelPos.y}
            fill="#A9B3C2"
            fontSize="3.5"
            textAnchor="middle"
            dominantBaseline="middle"
            fontFamily="JetBrains Mono, monospace"
          >
            {axis.label}
          </text>
        );
      })}

      {/* User profile polygon (filled) */}
      <polygon
        points={createPolygon(userPoints)}
        fill="url(#userGradient)"
        stroke="#00F0FF"
        strokeWidth="0.5"
        strokeLinejoin="round"
        className="user-polygon"
      />

      {/* Role requirement polygon (outline) */}
      <polygon
        points={createPolygon(rolePoints)}
        fill="none"
        stroke="#D60B79"
        strokeWidth="0.5"
        strokeLinejoin="round"
        strokeDasharray="2 1"
        className="role-polygon"
      />

      {/* User data points */}
      {userPoints.map((point, i) => (
        <circle
          key={i}
          cx={point.x}
          cy={point.y}
          r="1.5"
          fill="#00F0FF"
          filter="url(#radarGlow)"
        />
      ))}

      {/* Center point */}
      <circle cx={centerX} cy={centerY} r="1" fill="#00F0FF" opacity="0.5" />
    </svg>
  );
});

RadarChart.displayName = 'RadarChart';
