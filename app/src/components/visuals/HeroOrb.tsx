import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export function HeroOrb() {
  const orbRef = useRef<SVGSVGElement>(null);
  const ringsRef = useRef<SVGGElement>(null);
  const dotsRef = useRef<SVGGElement>(null);
  const networkRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!orbRef.current) return;

    // Entrance animation
    const tl = gsap.timeline();
    
    tl.fromTo(orbRef.current,
      { scale: 0.85, opacity: 0, rotate: -10 },
      { scale: 1, opacity: 1, rotate: 0, duration: 1.1, ease: 'power3.out' }
    );

    // Slow continuous rotation for rings
    if (ringsRef.current) {
      gsap.to(ringsRef.current, {
        rotate: 360,
        duration: 60,
        ease: 'none',
        repeat: -1,
      });
    }

    // Slow counter-rotation for dots
    if (dotsRef.current) {
      gsap.to(dotsRef.current, {
        rotate: -360,
        duration: 45,
        ease: 'none',
        repeat: -1,
      });
    }

    // Gentle pulse for network
    if (networkRef.current) {
      gsap.to(networkRef.current, {
        scale: 1.02,
        duration: 3,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
    }
  }, []);

  return (
    <svg
      ref={orbRef}
      viewBox="0 0 400 400"
      className="w-full h-full"
      style={{ willChange: 'transform, opacity' }}
    >
      <defs>
        <radialGradient id="orbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.15" />
          <stop offset="50%" stopColor="#00F0FF" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#00F0FF" stopOpacity="0" />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Background glow */}
      <circle cx="200" cy="200" r="180" fill="url(#orbGlow)" />

      {/* Concentric dashed rings */}
      <g ref={ringsRef} style={{ transformOrigin: '200px 200px' }}>
        {[160, 130, 100, 70, 45].map((r, i) => (
          <circle
            key={i}
            cx="200"
            cy="200"
            r={r}
            fill="none"
            stroke="#00F0FF"
            strokeWidth={1.5 - i * 0.2}
            strokeOpacity={0.3 + i * 0.1}
            strokeDasharray={`${8 + i * 4} ${4 + i * 2}`}
          />
        ))}
      </g>

      {/* Orbiting dots */}
      <g ref={dotsRef} style={{ transformOrigin: '200px 200px' }}>
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * 45 * Math.PI) / 180;
          const x = 200 + 145 * Math.cos(angle);
          const y = 200 + 145 * Math.sin(angle);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={4}
              fill="#00F0FF"
              opacity={0.7}
              filter="url(#glow)"
            />
          );
        })}
      </g>

      {/* Inner node network */}
      <g ref={networkRef} style={{ transformOrigin: '200px 200px' }}>
        {/* Nodes */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 30 * Math.PI) / 180;
          const r = i % 2 === 0 ? 55 : 35;
          const x = 200 + r * Math.cos(angle);
          const y = 200 + r * Math.sin(angle);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i % 3 === 0 ? 5 : 3}
              fill="#00F0FF"
              opacity={i % 3 === 0 ? 1 : 0.6}
              filter="url(#glow)"
            />
          );
        })}
        
        {/* Connecting lines */}
        {Array.from({ length: 12 }).map((_, i) => {
          const angle1 = (i * 30 * Math.PI) / 180;
          const angle2 = ((i + 1) * 30 * Math.PI) / 180;
          const r1 = i % 2 === 0 ? 55 : 35;
          const r2 = (i + 1) % 2 === 0 ? 55 : 35;
          const x1 = 200 + r1 * Math.cos(angle1);
          const y1 = 200 + r1 * Math.sin(angle1);
          const x2 = 200 + r2 * Math.cos(angle2);
          const y2 = 200 + r2 * Math.sin(angle2);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#00F0FF"
              strokeWidth={1}
              opacity={0.3}
            />
          );
        })}
        
        {/* Center node */}
        <circle cx="200" cy="200" r="8" fill="#00F0FF" filter="url(#glow)" />
      </g>
    </svg>
  );
}
