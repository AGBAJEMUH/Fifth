import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Section09CTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Headline
      gsap.fromTo(
        headlineRef.current,
        { y: '-3vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 45%',
            scrub: true,
          },
        }
      );

      // Subheadline
      gsap.fromTo(
        subheadlineRef.current,
        { y: '-2vh', opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'top 45%',
            scrub: true,
          },
        }
      );

      // CTA
      gsap.fromTo(
        ctaRef.current,
        { scale: 0.95, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'top 40%',
            scrub: true,
          },
        }
      );

      // Footer
      gsap.fromTo(
        footerRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            end: 'top 30%',
            scrub: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-charcoal flex flex-col items-center justify-center z-[90]"
    >
      {/* Background vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, transparent 0%, rgba(11, 12, 16, 0.5) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-heading font-bold text-text-primary mb-6"
          style={{ fontSize: 'clamp(32px, 5vw, 72px)', lineHeight: 1.05 }}
        >
          Ready to simulate your next move?
        </h2>

        {/* Subheadline */}
        <p
          ref={subheadlineRef}
          className="text-text-secondary mb-10"
          style={{ fontSize: 'clamp(16px, 1.5vw, 22px)' }}
        >
          Start free. No credit card required.
        </p>

        {/* CTA */}
        <div ref={ctaRef}>
          <Button
            size="lg"
            className="bg-cyan text-charcoal hover:bg-cyan/90 font-heading font-semibold px-10 py-6 text-lg"
          >
            Start Simulation
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>

      {/* Footer */}
      <div
        ref={footerRef}
        className="absolute bottom-[6vh] left-0 right-0 text-center"
      >
        <p className="text-xs text-text-secondary/50">
          © FutureMap OS • Privacy • Terms
        </p>
      </div>
    </section>
  );
}
