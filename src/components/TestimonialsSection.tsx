import React from 'react';
import { SECTION_HEADERS, TESTIMONIALS } from '../data/content';

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="w-full py-20 bg-white"
      aria-labelledby="testimonials-heading"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-[#E63946] text-[12px] font-semibold uppercase tracking-[0.15em] mb-2 font-inter">
            {SECTION_HEADERS.testimonials.eyebrow}
          </div>
          <h2
            id="testimonials-heading"
            className="font-sora font-bold text-[32px] sm:text-[36px] text-black tracking-tight mb-4"
          >
            {SECTION_HEADERS.testimonials.title}
          </h2>
          <p className="font-inter text-[16px] text-[#666666] leading-relaxed">
            {SECTION_HEADERS.testimonials.subtitle}
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((t, index) => {
            // Text-based rating rendering
            const stars = '★'.repeat(t.rating) + '☆'.repeat(5 - t.rating);

            return (
              <div
                key={index}
                className="bg-[#F5F5F5] border border-[#E5E5E5] card-shadow p-6 sm:p-8 flex flex-col justify-between"
              >
                {/* Rating text & Quote */}
                <div>
                  <div
                    className="text-[#E63946] text-[16px] tracking-widest mb-4 select-none"
                    aria-label={`Rating: ${t.rating} out of 5 stars`}
                  >
                    {stars}
                  </div>

                  <p className="font-inter italic text-[15px] text-[#333333] leading-relaxed mb-6">
                    "{t.quote}"
                  </p>
                </div>

                {/* Client Name & Location */}
                <div className="pt-4 border-t border-[#E5E5E5]">
                  <div className="font-sora font-semibold text-[15px] text-black">
                    {t.name}
                  </div>
                  <div className="font-inter text-[13px] text-[#666666] mt-0.5">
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
