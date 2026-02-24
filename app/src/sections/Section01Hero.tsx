import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroOrb } from '@/components/visuals/HeroOrb';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Section01Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const microRef = useRef<HTMLDivElement>(null);
  const orbContainerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Load animation (auto-play on mount)
      const loadTl = gsap.timeline({ delay: 0.3 });

      // Headline word reveal
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        loadTl.fromTo(
          words,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.03, ease: 'power2.out' },
          0.2
        );
      }

      // Subheadline
      loadTl.fromTo(
        subheadlineRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.5
      );

      // CTA
      loadTl.fromTo(
        ctaRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.6
      );

      // Micro
      loadTl.fromTo(
        microRef.current,
        { opacity: 0 },
        { opacity: 1, ease: 'power2.out' },
        0.8
      );

      // Scroll-driven exit animation (pinned)
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset to visible when scrolling back
            gsap.set([headlineRef.current, subheadlineRef.current, ctaRef.current, microRef.current], {
              opacity: 1,
              y: 0,
            });
            gsap.set(orbContainerRef.current, { scale: 1, opacity: 1 });
          },
        },
      });

      // ENTRANCE (0-30%): Hold (already visible from load animation)
      // SETTLE (30-70%): Hold

      // EXIT (70-100%)
      scrollTl.fromTo(
        headlineRef.current,
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        subheadlineRef.current,
        { y: 0, opacity: 1 },
        { y: '-6vh', opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(
        ctaRef.current,
        { y: 0, opacity: 1 },
        { y: '-6vh', opacity: 0, ease: 'power2.in' },
        0.74
      );

      scrollTl.fromTo(
        microRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );

      scrollTl.fromTo(
        orbContainerRef.current,
        { scale: 1, opacity: 1 },
        { scale: 0.92, opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const headlineWords = 'Simulate your career before you live it.'.split(' ');

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-charcoal overflow-hidden z-10"
    >
      {/* Background vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, transparent 0%, rgba(11, 12, 16, 0.5) 100%)',
        }}
      />

      {/* Hero Orb */}
      <div
        ref={orbContainerRef}
        className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[min(42vw,520px)] h-[min(42vw,520px)]"
        style={{ willChange: 'transform, opacity' }}
      >
        <HeroOrb />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-start pt-[18vh] px-6">
        {/* Headline */}
        <h1
          ref={headlineRef}
          className="text-center font-heading font-bold text-text-primary max-w-[70vw]"
          style={{ fontSize: 'clamp(32px, 5vw, 72px)', lineHeight: 1.05 }}
        >
          {headlineWords.map((word, i) => (
            <span key={i} className="word inline-block mr-[0.3em]">
              {word}
            </span>
          ))}
        </h1>

        {/* Subheadline */}
        <p
          ref={subheadlineRef}
          className="mt-6 text-center text-text-secondary max-w-xl"
          style={{ fontSize: 'clamp(14px, 1.5vw, 20px)' }}
        >
          Monte Carlo career forecasting for serious decisions.
        </p>

        {/* CTA Row */}
        <div ref={ctaRef} className="mt-12 flex items-center gap-4">
          <Button
            size="lg"
            className="bg-cyan text-charcoal hover:bg-cyan/90 font-heading font-semibold px-8"
          >
            Start Simulation
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <button className="flex items-center gap-2 text-text-secondary hover:text-cyan transition-colors">
            <Play className="w-4 h-4" />
            <span className="text-sm">View demo</span>
          </button>
        </div>
      </div>

      {/* Micro label */}
      <div
        ref={microRef}
        className="absolute bottom-[6vh] left-[6vw] z-10"
      >
        <p className="text-xs font-mono tracking-widest uppercase text-text-secondary/70">
          Data-Driven • Multi-Country • Probabilistic
        </p>
      </div>
    </section>
  );
}
