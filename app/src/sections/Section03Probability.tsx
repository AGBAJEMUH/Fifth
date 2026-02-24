import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProbabilityBand } from '@/components/visuals/ProbabilityBand';

gsap.registerPlugin(ScrollTrigger);

export function Section03Probability() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const bandRef = useRef<SVGSVGElement>(null);
  const legendRef = useRef<HTMLDivElement>(null);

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

      // Probability band
      scrollTl.fromTo(
        bandRef.current,
        { scaleX: 0.2, opacity: 0, y: '3vh' },
        { scaleX: 1, opacity: 1, y: 0, ease: 'none' },
        0
      );

      // Legend
      scrollTl.fromTo(
        legendRef.current,
        { y: '2vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.15
      );

      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      scrollTl.fromTo(
        headlineRef.current,
        { y: 0, opacity: 1 },
        { y: '-4vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bodyRef.current,
        { y: 0, opacity: 1 },
        { y: '-2vh', opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(
        bandRef.current,
        { scaleX: 1, opacity: 1 },
        { scaleX: 0.85, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        legendRef.current,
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
      className="relative w-full h-screen bg-charcoal overflow-hidden z-30"
    >
      {/* Content */}
      <div className="relative z-10 h-full px-[8vw]">
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="absolute top-[10vh] left-[8vw] font-heading font-bold text-text-primary"
          style={{ fontSize: 'clamp(28px, 4vw, 56px)', lineHeight: 1.05 }}
        >
          See the range.
        </h2>

        {/* Body */}
        <p
          ref={bodyRef}
          className="absolute top-[22vh] left-[8vw] text-text-secondary max-w-[30vw]"
          style={{ fontSize: 'clamp(14px, 1.2vw, 18px)', lineHeight: 1.6 }}
        >
          Real careers have variance. We model thousands of futures so you can
          plan for the upside—and protect against the downside.
        </p>

        {/* Probability Band */}
        <div className="absolute right-[8vw] top-[20vh] bottom-[20vh] w-[50vw] animate-float">
          <ProbabilityBand ref={bandRef} />
        </div>

        {/* Legend */}
        <div
          ref={legendRef}
          className="absolute bottom-[10vh] left-[8vw] flex flex-col gap-2"
        >
          <div className="flex items-center gap-2">
            <div className="w-6 h-0.5 bg-cyan" />
            <span className="text-xs font-mono text-text-secondary">
              Mean trajectory
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-3 bg-cyan/20 rounded-sm" />
            <span className="text-xs font-mono text-text-secondary">
              10–90 percentile band
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
