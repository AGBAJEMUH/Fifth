import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TimelineSpine } from '@/components/visuals/TimelineSpine';

gsap.registerPlugin(ScrollTrigger);

const nodes = [
  { y: 22, label: 'Junior Analyst', side: 'left' as const },
  { y: 36, label: 'Data Scientist', side: 'right' as const },
  { y: 52, label: 'Product Manager', side: 'left' as const },
  { y: 68, label: 'Engineering Lead', side: 'right' as const },
  { y: 80, label: 'VP Engineering', side: 'left' as const },
];

export function Section02Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const spineRef = useRef<SVGSVGElement>(null);
  const nodesRef = useRef<(HTMLDivElement | null)[]>([]);
  const microRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0-30%)
      // Headline
      scrollTl.fromTo(
        headlineRef.current,
        { x: '-6vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Body
      scrollTl.fromTo(
        bodyRef.current,
        { x: '-4vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.05
      );

      // Spine
      scrollTl.fromTo(
        spineRef.current,
        { scaleY: 0, opacity: 0 },
        { scaleY: 1, opacity: 1, ease: 'none' },
        0
      );

      // Nodes (staggered)
      nodesRef.current.forEach((node, i) => {
        if (node) {
          scrollTl.fromTo(
            node,
            { scale: 0.2, opacity: 0 },
            { scale: 1, opacity: 1, ease: 'none' },
            0.05 + i * 0.04
          );
        }
      });

      // Micro
      scrollTl.fromTo(
        microRef.current,
        { opacity: 0 },
        { opacity: 1, ease: 'none' },
        0.2
      );

      // SETTLE (30-70%): Hold - elements fully visible

      // EXIT (70-100%)
      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-6vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bodyRef.current,
        { x: 0, opacity: 1 },
        { x: '-4vw', opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(
        spineRef.current,
        { scaleY: 1, opacity: 1 },
        { scaleY: 0.9, opacity: 0, ease: 'power2.in' },
        0.7
      );

      nodesRef.current.forEach((node, i) => {
        if (node) {
          scrollTl.fromTo(
            node,
            { scale: 1, opacity: 1 },
            { scale: 0.85, opacity: 0, ease: 'power2.in' },
            0.72 + i * 0.02
          );
        }
      });

      scrollTl.fromTo(
        microRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="simulator"
      className="relative w-full h-screen bg-charcoal overflow-hidden z-20"
    >
      {/* Faint grid background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(244, 246, 250, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(244, 246, 250, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Center line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-grid" />

      {/* Content */}
      <div className="relative z-10 h-full px-[8vw]">
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="absolute top-[10vh] left-[8vw] font-heading font-bold text-text-primary max-w-[34vw]"
          style={{ fontSize: 'clamp(28px, 4vw, 56px)', lineHeight: 1.05 }}
        >
          Map every turn.
        </h2>

        {/* Body */}
        <p
          ref={bodyRef}
          className="absolute top-[22vh] left-[8vw] text-text-secondary max-w-[30vw]"
          style={{ fontSize: 'clamp(14px, 1.2vw, 18px)', lineHeight: 1.6 }}
        >
          A living timeline of roles, skills, and outcomes. Zoom, pan, and explore
          what each step actually means.
        </p>

        {/* Timeline Spine */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[18vh] bottom-[18vh] w-[2px]">
          <TimelineSpine ref={spineRef} />
        </div>

        {/* Node Labels */}
        {nodes.map((node, i) => (
          <div
            key={node.label}
            ref={(el) => { nodesRef.current[i] = el; }}
            className={`absolute top-[${node.y}vh] ${
              node.side === 'left' ? 'right-[55%]' : 'left-[55%]'
            }`}
            style={{ top: `${node.y}%`, willChange: 'transform, opacity' }}
          >
            <div
              className={`flex items-center gap-3 ${
                node.side === 'left' ? 'flex-row-reverse text-right' : 'flex-row text-left'
              }`}
            >
              {/* Connection line */}
              <div
                className={`w-8 h-px bg-cyan/40 ${
                  node.side === 'left' ? 'bg-gradient-to-l' : 'bg-gradient-to-r'
                } from-cyan/40 to-transparent`}
              />
              
              {/* Node dot */}
              <div className="w-4 h-4 rounded-full border-2 border-cyan bg-charcoal glow-cyan-sm animate-pulse-glow" />
              
              {/* Label */}
              <div className={`${node.side === 'left' ? 'pr-4' : 'pl-4'}`}>
                <p className="text-sm font-heading font-medium text-text-primary">
                  {node.label}
                </p>
              </div>
            </div>
          </div>
        ))}

        {/* Micro stats */}
        <div
          ref={microRef}
          className="absolute bottom-[6vh] right-[6vw]"
        >
          <p className="text-xs font-mono tracking-wider text-text-secondary/70">
            1–15 year range • 50+ archetypes
          </p>
        </div>
      </div>
    </section>
  );
}
