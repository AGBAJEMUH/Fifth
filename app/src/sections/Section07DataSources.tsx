import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DataStackCard } from '@/components/cards/DataStackCard';
import { Card } from '@/components/ui/card';

gsap.registerPlugin(ScrollTrigger);

const dataSources = [
  { country: 'USA', sources: 'O*NET / BLS' },
  { country: 'UK', sources: 'ONS / Glassdoor' },
  { country: 'Germany', sources: 'Destatis' },
  { country: 'Canada', sources: 'StatCan' },
];

const coverage = [
  { label: '50+ archetypes', description: 'Career paths' },
  { label: '6 countries', description: 'Global coverage' },
  { label: '1–15 year', description: 'Projections' },
];

export function Section07DataSources() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const coverageRef = useRef<HTMLDivElement>(null);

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

      // Body
      gsap.fromTo(
        bodyRef.current,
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

      // Stack cards
      const stackCards = stackRef.current?.querySelectorAll('.data-card');
      if (stackCards) {
        gsap.fromTo(
          stackCards,
          { x: '6vw', opacity: 0 },
          {
            x: 0,
            opacity: 1,
            stagger: 0.1,
            scrollTrigger: {
              trigger: section,
              start: 'top 70%',
              end: 'top 40%',
              scrub: true,
            },
          }
        );
      }

      // Coverage cards
      const coverageCards = coverageRef.current?.querySelectorAll('.coverage-card');
      if (coverageCards) {
        gsap.fromTo(
          coverageCards,
          { y: '4vh', opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            scrollTrigger: {
              trigger: section,
              start: 'top 60%',
              end: 'top 30%',
              scrub: true,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-charcoal-light py-[8vh] z-[70]"
    >
      <div className="px-[8vw]">
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-heading font-bold text-text-primary mb-4"
          style={{ fontSize: 'clamp(28px, 4vw, 56px)', lineHeight: 1.05 }}
        >
          Built on real labor data.
        </h2>

        {/* Body */}
        <p
          ref={bodyRef}
          className="text-text-secondary max-w-[34vw] mb-12"
          style={{ fontSize: 'clamp(14px, 1.2vw, 18px)', lineHeight: 1.6 }}
        >
          We normalize official datasets and market signals so your simulations
          reflect reality—not generic assumptions.
        </p>

        {/* Two column layout */}
        <div className="flex gap-12">
          {/* Data Stack */}
          <div ref={stackRef} className="flex-1 max-w-md space-y-3">
            {dataSources.map((source) => (
              <div key={source.country} className="data-card">
                <DataStackCard {...source} />
              </div>
            ))}
          </div>
        </div>

        {/* Coverage Row */}
        <div
          ref={coverageRef}
          className="grid grid-cols-3 gap-6 mt-16"
        >
          {coverage.map((item) => (
            <Card
              key={item.label}
              className="coverage-card p-6 bg-charcoal/60 border-border/40 text-center"
            >
              <p className="text-2xl font-heading font-bold text-cyan mb-1">
                {item.label}
              </p>
              <p className="text-sm text-text-secondary">{item.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
