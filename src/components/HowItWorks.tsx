import React from 'react';
import { HOW_IT_WORKS_STEPS, SECTION_HEADERS } from '../data/content';

export const HowItWorks: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="w-full py-20 bg-white"
      aria-labelledby="how-it-works-heading"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="text-[#E63946] text-[12px] font-semibold uppercase tracking-[0.15em] mb-2 font-inter">
            {SECTION_HEADERS.howItWorks.eyebrow}
          </div>
          <h2
            id="how-it-works-heading"
            className="font-sora font-bold text-[32px] sm:text-[36px] text-black tracking-tight mb-4"
          >
            {SECTION_HEADERS.howItWorks.title}
          </h2>
          <p className="font-inter text-[16px] text-[#666666] leading-relaxed">
            {SECTION_HEADERS.howItWorks.subtitle}
          </p>
        </div>

        {/* Steps Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div
              key={step.number}
              className="relative flex flex-col items-start bg-white z-10"
              id={`step-${step.number}`}
            >
              {/* Step Number */}
              <div className="font-sora font-bold text-[36px] sm:text-[40px] text-[#E63946] leading-none mb-4 select-none">
                {step.number}
              </div>

              {/* Step Title */}
              <h3 className="font-sora font-semibold text-[16px] uppercase tracking-wider text-black mb-3">
                {step.title}
              </h3>

              {/* Step Description */}
              <p className="font-inter text-[14px] text-[#666666] leading-relaxed">
                {step.description}
              </p>

              {/* Bottom accent indicator */}
              <div className="w-12 h-[2px] bg-black mt-6" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
