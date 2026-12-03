import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../utils/scrollMotion';
import { HOW_IT_WORKS_STEPS, SECTION_HEADERS } from '../data/content';

export const HowItWorks: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const connectorRef = useRef<HTMLDivElement | null>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.from(headerRef.current.children, {
          y: 20,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 86%',
            once: true,
          },
        });
      }

      if (connectorRef.current) {
        gsap.fromTo(
          connectorRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: connectorRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      const steps = stepRefs.current.filter(Boolean);
      if (steps.length > 0) {
        gsap.from(steps, {
          y: 26,
          opacity: 0,
          duration: 0.65,
          stagger: 0.16,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: steps[0],
            start: 'top 85%',
            once: true,
          },
        });
      }

      const bars = barRefs.current.filter(Boolean);
      if (bars.length > 0) {
        gsap.fromTo(
          bars,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.5,
            stagger: 0.16,
            delay: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: steps[0] || bars[0],
              start: 'top 85%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="w-full py-20 bg-white overflow-x-hidden"
      aria-labelledby="how-it-works-heading"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-3xl mb-16">
          <div className="text-[#E63946] text-[12px] font-semibold uppercase tracking-[0.15em] mb-2 font-inter">
            {SECTION_HEADERS.howItWorks.eyebrow}
          </div>
          <h2
            id="how-it-works-heading"
            className="font-display font-bold text-[32px] sm:text-[36px] text-black tracking-tight mb-4"
          >
            {SECTION_HEADERS.howItWorks.title}
          </h2>
          <p className="font-inter text-[16px] text-[#666666] leading-relaxed">
            {SECTION_HEADERS.howItWorks.subtitle}
          </p>
        </div>

        {/* Steps Grid with Horizontal Sequence Line on Desktop */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-[20px] left-0 right-0 h-[1px] bg-[#EAEAEA]"
          >
            <div
              ref={connectorRef}
              className="h-full w-full bg-[#000000] origin-left"
            />
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {HOW_IT_WORKS_STEPS.map((step, index) => (
              <div
                key={step.number}
                ref={(el) => (stepRefs.current[index] = el)}
                className="relative flex flex-col items-start z-10"
                id={`step-${step.number}`}
              >
                {/* Step Number masked cleanly over connecting rule */}
                <div className="bg-white pr-4 font-display font-bold text-[36px] sm:text-[40px] text-[#E63946] leading-none mb-5 select-none tabular-nums">
                  {step.number}
                </div>

                {/* Step Title */}
                <h3 className="font-display font-semibold text-[16px] uppercase tracking-wider text-black mb-3">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="font-inter text-[14px] text-[#666666] leading-relaxed">
                  {step.description}
                </p>

                {/* Bottom accent indicator */}
                <div
                  ref={(el) => (barRefs.current[index] = el)}
                  className="w-12 h-[2px] bg-black mt-6 origin-left"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
