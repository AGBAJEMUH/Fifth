import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PricingCard } from '@/components/cards/PricingCard';

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: 'Free',
    price: '$0',
    features: [
      '1 career path',
      '5-year timeline',
      'Basic export',
    ],
    cta: 'Start free',
  },
  {
    name: 'Pro',
    price: '$14.99',
    period: '/mo',
    features: [
      '3–5 career paths',
      'Full 15-year timeline',
      'AI scenarios + blind spots',
    ],
    cta: 'Start Pro trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    features: [
      'Bulk licenses',
      'Coaching dashboards',
      'API access',
    ],
    cta: 'Talk to sales',
  },
];

export function Section08Pricing() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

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

      // Cards
      const cards = cardsRef.current?.querySelectorAll('.pricing-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { y: '6vh', opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.12,
            scrollTrigger: {
              trigger: section,
              start: 'top 70%',
              end: 'top 35%',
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
      id="pricing"
      className="relative w-full min-h-screen bg-charcoal py-[8vh] z-[80]"
    >
      <div className="px-[8vw]">
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="font-heading font-bold text-text-primary text-center mb-4"
          style={{ fontSize: 'clamp(28px, 4vw, 56px)', lineHeight: 1.05 }}
        >
          Choose your plan.
        </h2>

        {/* Body */}
        <p
          ref={bodyRef}
          className="text-text-secondary text-center max-w-xl mx-auto mb-16"
          style={{ fontSize: 'clamp(14px, 1.2vw, 18px)', lineHeight: 1.6 }}
        >
          Start free. Upgrade when you need more paths, more years, and deeper
          AI analysis.
        </p>

        {/* Pricing Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-3 gap-6 max-w-5xl mx-auto"
        >
          {plans.map((plan) => (
            <div key={plan.name} className="pricing-card">
              <PricingCard {...plan} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
