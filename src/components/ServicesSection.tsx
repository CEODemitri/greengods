import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../utils/scrollMotion';
import { SECTION_HEADERS, SERVICES } from '../data/content';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.from(headerRef.current.children, {
          x: -24,
          opacity: 0,
          duration: 0.65,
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
          y: 28,
          scale: 0.97,
          opacity: 0,
          duration: 0.65,
          stagger: { amount: 0.36, from: 'start' },
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: cards[0],
            start: 'top 86%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Card hover animation with GSAP
  const handleCardMouseEnter = (index: number, isPopular: boolean) => {
    const card = cardRefs.current[index];
    if (card) {
      gsap.to(card, {
        y: -6,
        borderColor: isPopular ? '#E63946' : '#000000',
        duration: 0.25,
        ease: 'power2.out',
      });
    }
  };

  const handleCardMouseLeave = (index: number, isPopular: boolean) => {
    const card = cardRefs.current[index];
    if (card) {
      gsap.to(card, {
        y: 0,
        borderColor: isPopular ? '#000000' : '#E5E5E5',
        duration: 0.25,
        ease: 'power2.out',
      });
    }
  };

  // Button hover animation with GSAP
  const handleButtonMouseEnter = (index: number, isPopular: boolean) => {
    const btn = buttonRefs.current[index];
    if (btn) {
      gsap.to(btn, {
        backgroundColor: isPopular ? '#FFFFFF' : '#E63946',
        color: isPopular ? '#000000' : '#FFFFFF',
        duration: 0.2,
        ease: 'power2.out',
      });
    }
  };

  const handleButtonMouseLeave = (index: number, isPopular: boolean) => {
    const btn = buttonRefs.current[index];
    if (btn) {
      gsap.to(btn, {
        backgroundColor: isPopular ? '#E63946' : '#000000',
        color: '#FFFFFF',
        duration: 0.2,
        ease: 'power2.out',
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="w-full py-20 bg-[#FAFAFA] border-t border-b border-[#E5E5E5] overflow-x-hidden"
      aria-labelledby="services-heading"
    >
      <div id="pricing" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-3xl mb-14">
          <div className="text-[#E63946] text-[12px] font-semibold uppercase tracking-[0.15em] mb-2 font-inter">
            {SECTION_HEADERS.services.eyebrow}
          </div>
          <h2
            id="services-heading"
            className="font-display font-bold text-[32px] sm:text-[36px] text-black tracking-tight mb-4"
          >
            {SECTION_HEADERS.services.title}
          </h2>
          <p className="font-inter text-[16px] text-[#666666] leading-relaxed">
            {SECTION_HEADERS.services.subtitle}
          </p>
        </div>

        {/* Services Grid (3 cols desktop, 2 cols tablet, 1 col mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service: ServiceItem, index: number) => {
            const isPopular = !!service.badge;
            return (
              <div
                key={service.id}
                ref={(el) => (cardRefs.current[index] = el)}
                onMouseEnter={() => handleCardMouseEnter(index, isPopular)}
                onMouseLeave={() => handleCardMouseLeave(index, isPopular)}
                className={`relative border card-shadow p-6 sm:p-7 flex flex-col justify-between group transition-colors ${
                  isPopular
                    ? 'bg-[#000000] border-[#000000] text-white'
                    : 'bg-[#F5F5F5] border-[#E5E5E5] text-black'
                }`}
                id={`service-card-${service.id}`}
              >
                {/* Top Row: Service Name & Optional Badge */}
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3 min-h-[32px]">
                    <h3
                      className={`font-display font-semibold text-[18px] leading-tight ${
                        isPopular ? 'text-white' : 'text-black'
                      }`}
                    >
                      {service.name}
                    </h3>
                    {service.badge && (
                      <span className="bg-[#E63946] text-white text-[10px] font-bold uppercase px-2 py-1 tracking-wider shrink-0">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p
                    className={`font-inter text-[14px] leading-relaxed mb-6 ${
                      isPopular ? 'text-[#CCCCCC]' : 'text-[#666666]'
                    }`}
                  >
                    {service.description}
                  </p>
                </div>

                <div>
                  {/* Price & Duration Row */}
                  <div
                    className={`pt-4 border-t mb-6 ${
                      isPopular ? 'border-[#262626]' : 'border-[#E5E5E5]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between mb-2">
                      <div className="flex items-baseline gap-1">
                        <span className="font-display font-bold text-[20px] text-[#E63946] tabular-nums">
                          {service.price}
                        </span>
                        <span
                          className={`font-inter text-[12px] ${
                            isPopular ? 'text-[#AAAAAA]' : 'text-[#666666]'
                          }`}
                        >
                          {service.priceUnit}
                        </span>
                      </div>
                      <span
                        className={`font-inter text-[11px] font-semibold uppercase tracking-wider ${
                          isPopular ? 'text-[#AAAAAA]' : 'text-[#666666]'
                        }`}
                      >
                        {service.duration}
                      </span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    ref={(el) => (buttonRefs.current[index] = el)}
                    onClick={() => onSelectService(service.name)}
                    onMouseEnter={() => handleButtonMouseEnter(index, isPopular)}
                    onMouseLeave={() => handleButtonMouseLeave(index, isPopular)}
                    className={`w-full no-radius py-3 text-[13px] font-semibold uppercase tracking-widest transition-colors cursor-pointer border-none text-center ${
                      isPopular
                        ? 'bg-[#E63946] text-white'
                        : 'bg-black text-white cta-hover'
                    }`}
                    aria-label={`Book ${service.name} for ${service.price}`}
                  >
                    Book This Service
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
