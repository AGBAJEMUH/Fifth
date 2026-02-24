import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ComparisonCard } from '@/components/cards/ComparisonCard';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const careers = [
  {
    category: 'Technology',
    title: 'Software Engineer',
    metrics: [
      '10-yr median: $185k',
      'Leadership prob: 42%',
      'Skill velocity: High',
    ],
    image: '/images/tech-engineer.jpg',
  },
  {
    category: 'Medicine',
    title: 'Physician',
    metrics: [
      '10-yr median: $245k',
      'Leadership prob: 28%',
      'Skill velocity: Steady',
    ],
    image: '/images/medicine-physician.jpg',
  },
  {
    category: 'Business',
    title: 'Product Manager',
    metrics: [
      '10-yr median: $165k',
      'Leadership prob: 55%',
      'Skill velocity: High',
    ],
    image: '/images/business-pm.jpg',
  },
];

export function Section04Compare() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const ctaRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0-30%)
      // Headline
      scrollTl.fromTo(
        headlineRef.current,
        { y: '-6vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );

      // Body
      scrollTl.fromTo(
        bodyRef.current,
        { y: '-3vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.05
      );

      // Cards (staggered from different directions)
      cardsRef.current.forEach((card, i) => {
        if (card) {
          const directions = [
            { x: '-50vw', rotate: -2 },
            { y: '60vh', scale: 0.92 },
            { x: '50vw', rotate: 2 },
          ];
          const dir = directions[i];
          scrollTl.fromTo(
            card,
            { ...dir, opacity: 0 },
            { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, ease: 'none' },
            0.05 + i * 0.06
          );
        }
      });

      // CTA
      scrollTl.fromTo(
        ctaRef.current,
        { scale: 0.9, opacity: 0 },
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

      cardsRef.current.forEach((card, i) => {
        if (card) {
          scrollTl.fromTo(
            card,
            { y: 0, opacity: 1 },
            { y: '-10vh', opacity: 0, ease: 'power2.in' },
            0.7 + i * 0.02
          );
        }
      });

      scrollTl.fromTo(
        ctaRef.current,
        { opacity: 1 },
        { y: '3vh', opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="compare"
      className="relative w-full h-screen bg-charcoal overflow-hidden z-40"
    >
      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center px-[8vw] pt-[10vh]">
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-heading font-bold text-text-primary text-center"
          style={{ fontSize: 'clamp(28px, 4vw, 56px)', lineHeight: 1.05 }}
        >
          Compare paths side-by-side.
        </h2>

        {/* Body */}
        <p
          ref={bodyRef}
          className="mt-4 text-text-secondary text-center max-w-[44vw]"
          style={{ fontSize: 'clamp(14px, 1.2vw, 18px)', lineHeight: 1.6 }}
        >
          Stack up to three careers. Salary bands, skill growth, and demand—aligned
          year by year.
        </p>

        {/* Cards */}
        <div className="flex-1 flex items-center justify-center gap-6 w-full max-w-6xl mt-8">
          {careers.map((career, i) => (
            <div
              key={career.title}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="w-[28%] h-[48vh]"
              style={{ willChange: 'transform, opacity' }}
            >
              <ComparisonCard {...career} />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div ref={ctaRef} className="mb-[10vh]">
          <Button
            size="lg"
            className="bg-cyan text-charcoal hover:bg-cyan/90 font-heading font-semibold px-8"
          >
            Compare now
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
