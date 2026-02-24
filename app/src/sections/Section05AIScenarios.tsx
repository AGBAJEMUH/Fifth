import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SuggestionBubble } from '@/components/layout/SuggestionBubble';

gsap.registerPlugin(ScrollTrigger);

export function Section05AIScenarios() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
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

      // Bubble
      scrollTl.fromTo(
        bubbleRef.current,
        { scale: 0.65, opacity: 0, y: '6vh', rotate: -1 },
        { scale: 1, opacity: 1, y: 0, rotate: 0, ease: 'none' },
        0
      );

      // Micro
      scrollTl.fromTo(
        microRef.current,
        { y: '2vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.15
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
        bubbleRef.current,
        { scale: 1, opacity: 1 },
        { scale: 0.9, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        microRef.current,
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
      id="ai-scenarios"
      className="relative w-full h-screen bg-charcoal overflow-hidden z-50"
    >
      {/* Content */}
      <div className="relative z-10 h-full px-[8vw]">
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="absolute top-[10vh] left-[8vw] font-heading font-bold text-text-primary"
          style={{ fontSize: 'clamp(28px, 4vw, 56px)', lineHeight: 1.05 }}
        >
          Explore 'what ifs'.
        </h2>

        {/* Body */}
        <p
          ref={bodyRef}
          className="absolute top-[22vh] left-[8vw] text-text-secondary max-w-[30vw]"
          style={{ fontSize: 'clamp(14px, 1.2vw, 18px)', lineHeight: 1.6 }}
        >
          Generate alternate futures in one click. Change location, skills, or
          timing—and see the probability shift instantly.
        </p>

        {/* Suggestion Bubble */}
        <div
          ref={bubbleRef}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(44vw,640px)]"
          style={{ willChange: 'transform, opacity' }}
        >
          <SuggestionBubble text="What if you added AI/ML skills in Year 3?" />
        </div>

        {/* Micro list */}
        <div
          ref={microRef}
          className="absolute bottom-[10vh] left-[8vw]"
        >
          <p className="text-xs font-mono tracking-wider text-text-secondary/70">
            Switch city • Add a credential • Change industry
          </p>
        </div>
      </div>
    </section>
  );
}
