import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RadarChart } from '@/components/visuals/RadarChart';
import { GapCallout } from '@/components/layout/GapCallout';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Section06BlindSpot() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const radarContainerRef = useRef<HTMLDivElement>(null);
  const calloutRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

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
        { y: '-4vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );

      // Body
      scrollTl.fromTo(
        bodyRef.current,
        { y: '-2vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.05
      );

      // Radar
      scrollTl.fromTo(
        radarContainerRef.current,
        { scale: 0.25, opacity: 0, rotate: -8 },
        { scale: 1, opacity: 1, rotate: 0, ease: 'none' },
        0
      );

      // Callout
      scrollTl.fromTo(
        calloutRef.current,
        { x: '6vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.15
      );

      // CTA
      scrollTl.fromTo(
        ctaRef.current,
        { scale: 0.92, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'none' },
        0.2
      );

      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      scrollTl.fromTo(
        headlineRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bodyRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(
        radarContainerRef.current,
        { scale: 1, opacity: 1 },
        { scale: 0.9, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        calloutRef.current,
        { x: 0, opacity: 1 },
        { x: '3vw', opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(
        ctaRef.current,
        { y: 0, opacity: 1 },
        { y: '2vh', opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-charcoal overflow-hidden z-[60]"
    >
      {/* Content */}
      <div className="relative z-10 h-full px-[8vw]">
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="absolute top-[10vh] left-[8vw] font-heading font-bold text-text-primary"
          style={{ fontSize: 'clamp(28px, 4vw, 56px)', lineHeight: 1.05 }}
        >
          Find your gaps.
        </h2>

        {/* Body */}
        <p
          ref={bodyRef}
          className="absolute top-[22vh] left-[8vw] text-text-secondary max-w-[30vw]"
          style={{ fontSize: 'clamp(14px, 1.2vw, 18px)', lineHeight: 1.6 }}
        >
          We compare your skills to high-performers in your target role—then show
          which gaps matter most.
        </p>

        {/* Radar Chart */}
        <div
          ref={radarContainerRef}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(44vw,520px)] h-[min(44vw,520px)] animate-rotate-gentle"
          style={{ willChange: 'transform, opacity' }}
        >
          <RadarChart />
        </div>

        {/* Gap Callout */}
        <div
          ref={calloutRef}
          className="absolute right-[8vw] top-[46vh] w-[22vw] -translate-y-1/2"
          style={{ willChange: 'transform, opacity' }}
        >
          <GapCallout
            skill="Leadership"
            impact="+12% promotion probability if improved"
          />
        </div>

        {/* CTA */}
        <div
          ref={ctaRef}
          className="absolute bottom-[10vh] left-1/2 -translate-x-1/2"
          style={{ willChange: 'transform, opacity' }}
        >
          <Button
            size="lg"
            className="bg-cyan text-charcoal hover:bg-cyan/90 font-heading font-semibold px-8"
          >
            <Search className="w-4 h-4 mr-2" />
            Run blind spot check
          </Button>
        </div>
      </div>
    </section>
  );
}
