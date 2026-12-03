import React, { useRef } from 'react';
import gsap from 'gsap';
import { SERVICES } from '../data/content';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Card hover animation with GSAP
  const handleCardMouseEnter = (index: number) => {
    const card = cardRefs.current[index];
    if (card) {
      gsap.to(card, {
        y: -6,
        borderColor: '#000000',
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  };

  const handleCardMouseLeave = (index: number) => {
    const card = cardRefs.current[index];
    if (card) {
      gsap.to(card, {
        y: 0,
        borderColor: '#E5E5E5',
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  };

  // Button hover animation with GSAP
  const handleButtonMouseEnter = (index: number) => {
    const btn = buttonRefs.current[index];
    if (btn) {
      gsap.to(btn, {
        backgroundColor: '#000000',
        color: '#FFFFFF',
        duration: 0.25,
        ease: 'power2.out',
      });
    }
  };

  const handleButtonMouseLeave = (index: number) => {
    const btn = buttonRefs.current[index];
    if (btn) {
      gsap.to(btn, {
        backgroundColor: 'transparent',
        color: '#000000',
        duration: 0.25,
        ease: 'power2.out',
      });
    }
  };

  return (
    <section
      id="services"
      className="w-full py-20 bg-[#FAFAFA] border-t border-b border-[#E5E5E5]"
      aria-labelledby="services-heading"
    >
      <div id="pricing" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-[#E63946] text-[12px] font-semibold uppercase tracking-[0.15em] mb-2 font-inter">
            Clear Scopes & Rates
          </div>
          <h2
            id="services-heading"
            className="font-sora font-bold text-[32px] sm:text-[36px] text-black tracking-tight mb-4"
          >
            Services & Transparent Pricing
          </h2>
          <p className="font-inter text-[16px] text-[#666666] leading-relaxed">
            Transparent pricing. Vetted professionals. Book exactly what your property needs.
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
                onMouseEnter={() => handleCardMouseEnter(index)}
                onMouseLeave={() => handleCardMouseLeave(index)}
                className={`relative bg-[#F5F5F5] border card-shadow p-6 sm:p-7 flex flex-col justify-between group transition-all ${
                  isPopular ? 'border-[#E63946]' : 'border-[#E5E5E5]'
                }`}
                id={`service-card-${service.id}`}
              >
                {/* Top Row: Service Name & Optional Badge */}
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3 min-h-[32px]">
                    <h3 className="font-sora font-semibold text-[18px] text-black leading-tight">
                      {service.name}
                    </h3>
                    {service.badge && (
                      <span className="bg-[#E63946] text-white text-[10px] font-bold uppercase px-2 py-1 tracking-wider shrink-0">
                        {service.badge}
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="font-inter text-[14px] text-[#666666] leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <div>
                  {/* Price & Duration Row */}
                  <div className="pt-4 border-t border-[#E5E5E5] mb-6">
                    <div className="flex items-baseline justify-between mb-2">
                      <div className="flex items-baseline gap-1">
                        <span className="font-sora font-bold text-[20px] text-[#E63946]">
                          {service.price}
                        </span>
                        <span className="font-inter text-[12px] text-[#666666]">
                          {service.priceUnit}
                        </span>
                      </div>
                      <span className="font-inter text-[11px] font-semibold uppercase text-[#666666] tracking-wider">
                        {service.duration}
                      </span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    ref={(el) => (buttonRefs.current[index] = el)}
                    onClick={() => onSelectService(service.name)}
                    onMouseEnter={() => handleButtonMouseEnter(index)}
                    onMouseLeave={() => handleButtonMouseLeave(index)}
                    className="w-full bg-black text-white no-radius py-3 text-[13px] font-semibold uppercase tracking-widest cta-hover transition-colors cursor-pointer border-none text-center"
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
