import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../utils/scrollMotion';
import { SECTION_HEADERS, TESTIMONIALS } from '../data/content';

export const TestimonialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.from(headerRef.current.children, {
          y: 18,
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

      const cards = cardRefs.current.filter(Boolean);
      if (cards.length > 0) {
        gsap.from(cards, {
          y: (idx) => (idx === 1 ? 42 : 24),
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: cards[0],
            start: 'top 85%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="w-full py-20 bg-white overflow-x-hidden"
      aria-labelledby="testimonials-heading"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-3xl mb-14">
          <div className="text-[#E63946] text-[12px] font-semibold uppercase tracking-[0.15em] mb-2 font-inter">
            {SECTION_HEADERS.testimonials.eyebrow}
          </div>
          <h2
            id="testimonials-heading"
            className="font-display font-bold text-[32px] sm:text-[36px] text-black tracking-tight mb-4"
          >
            {SECTION_HEADERS.testimonials.title}
          </h2>
          <p className="font-inter text-[16px] text-[#666666] leading-relaxed">
            {SECTION_HEADERS.testimonials.subtitle}
          </p>
        </div>

        {/* Testimonials Cards Grid — Center Spotlight Contrast */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {TESTIMONIALS.map((t, index) => {
            const isSpotlight = index === 1;
            const stars = '★'.repeat(t.rating) + '☆'.repeat(5 - t.rating);

            return (
              <div
                key={index}
                ref={(el) => (cardRefs.current[index] = el)}
                className={`border card-shadow p-6 sm:p-8 flex flex-col justify-between ${
                  isSpotlight
                    ? 'bg-[#000000] border-[#000000] text-white'
                    : 'bg-[#F5F5F5] border-[#E5E5E5] text-black'
                }`}
              >
                {/* Rating text & Quote */}
                <div>
                  <div
                    className="text-[#E63946] text-[16px] tracking-widest mb-4 select-none"
                    aria-label={`Rating: ${t.rating} out of 5 stars`}
                  >
                    {stars}
                  </div>

                  <p
                    className={`font-inter italic text-[15px] leading-relaxed mb-6 ${
                      isSpotlight ? 'text-[#E5E5E5]' : 'text-[#333333]'
                    }`}
                  >
                    "{t.quote}"
                  </p>
                </div>

                {/* Client Name & Location */}
                <div
                  className={`pt-4 border-t ${
                    isSpotlight ? 'border-[#262626]' : 'border-[#E5E5E5]'
                  }`}
                >
                  <div
                    className={`font-display font-semibold text-[15px] ${
                      isSpotlight ? 'text-white' : 'text-black'
                    }`}
                  >
                    {t.name}
                  </div>
                  <div
                    className={`font-inter text-[13px] mt-0.5 ${
                      isSpotlight ? 'text-[#999999]' : 'text-[#666666]'
                    }`}
                  >
                    {t.location}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
