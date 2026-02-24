import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navigation } from '@/components/layout/Navigation';
import { NoiseOverlay } from '@/components/visuals/NoiseOverlay';
import { Section01Hero } from '@/sections/Section01Hero';
import { Section02Timeline } from '@/sections/Section02Timeline';
import { Section03Probability } from '@/sections/Section03Probability';
import { Section04Compare } from '@/sections/Section04Compare';
import { Section05AIScenarios } from '@/sections/Section05AIScenarios';
import { Section06BlindSpot } from '@/sections/Section06BlindSpot';
import { Section07DataSources } from '@/sections/Section07DataSources';
import { Section08Pricing } from '@/sections/Section08Pricing';
import { Section09CTA } from '@/sections/Section09CTA';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Wait for all ScrollTriggers to be created
    const timeout = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter((st) => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      
      if (!maxScroll || pinned.length === 0) return;

      // Build pinned ranges with settle centers
      const pinnedRanges = pinned.map((st) => {
        const start = st.start / maxScroll;
        const end = (st.end ?? st.start) / maxScroll;
        const settleRatio = 0.5; // Default settle at middle
        const center = start + (end - start) * settleRatio;
        return { start, end, center };
      });

      // Global snap configuration
      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            // Check if within any pinned range (with buffer)
            const inPinned = pinnedRanges.some(
              (r) => value >= r.start - 0.08 && value <= r.end + 0.08
            );
            
            if (!inPinned) return value; // Flowing section: free scroll

            // Find nearest pinned center
            const target = pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            );

            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        },
      });
    }, 500);

    return () => {
      clearTimeout(timeout);
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div className="relative bg-charcoal min-h-screen">
      {/* Noise overlay */}
      <NoiseOverlay />

      {/* Navigation */}
      <Navigation />

      {/* Main content */}
      <main className="relative">
        <Section01Hero />
        <Section02Timeline />
        <Section03Probability />
        <Section04Compare />
        <Section05AIScenarios />
        <Section06BlindSpot />
        <Section07DataSources />
        <Section08Pricing />
        <Section09CTA />
      </main>
    </div>
  );
}

export default App;
