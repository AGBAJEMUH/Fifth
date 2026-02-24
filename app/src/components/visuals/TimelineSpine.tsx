import { forwardRef } from 'react';

interface Node {
  y: number;
  label: string;
  side: 'left' | 'right';
}

const nodes: Node[] = [
  { y: 22, label: 'Junior Analyst', side: 'left' },
  { y: 36, label: 'Data Scientist', side: 'right' },
  { y: 52, label: 'Product Manager', side: 'left' },
  { y: 68, label: 'Engineering Lead', side: 'right' },
  { y: 80, label: 'VP Engineering', side: 'left' },
];

export const TimelineSpine = forwardRef<SVGSVGElement>((_, ref) => {
  return (
    <svg
      ref={ref}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="w-full h-full"
      style={{ willChange: 'transform, opacity' }}
    >
      <defs>
        <filter id="nodeGlow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Main spine */}
      <line
        x1="50"
        y1="18"
        x2="50"
        y2="82"
        stroke="#00F0FF"
        strokeWidth="0.5"
        strokeLinecap="round"
      />

      {/* Nodes and branches */}
      {nodes.map((node, i) => {
        const branchX = node.side === 'left' ? 25 : 75;
        const controlX = node.side === 'left' ? 35 : 65;
        
        return (
          <g key={i}>
            {/* Curved branch */}
            <path
              d={`M 50 ${node.y} Q ${controlX} ${node.y} ${branchX} ${node.y}`}
              fill="none"
              stroke="#00F0FF"
              strokeWidth="0.3"
              strokeOpacity="0.5"
              strokeLinecap="round"
              className="timeline-branch"
            />
            
            {/* Tick mark */}
            <line
              x1={branchX}
              y1={node.y - 1}
              x2={branchX}
              y2={node.y + 1}
              stroke="#00F0FF"
              strokeWidth="0.3"
              strokeOpacity="0.7"
            />
            
            {/* Node on spine */}
            <circle
              cx="50"
              cy={node.y}
              r="1.8"
              fill="#0B0C10"
              stroke="#00F0FF"
              strokeWidth="0.4"
              filter="url(#nodeGlow)"
              className="timeline-node"
            />
          </g>
        );
      })}
    </svg>
  );
});

TimelineSpine.displayName = 'TimelineSpine';
