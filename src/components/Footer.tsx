import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../utils/scrollMotion';
import { BRAND_INFO, NAV_LINKS } from '../data/content';
import { LogoMark, PhoneIcon, EmailIcon, ClockIcon } from './Icons';

interface FooterProps {
  onNavigate: (targetId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const footerRef = useRef<HTMLElement | null>(null);
  const colsRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (colsRef.current) {
        gsap.from(colsRef.current.children, {
          y: 16,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            once: true,
          },
        });
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleLinkMouseEnter = (index: number) => {
    const el = linkRefs.current[index];
    if (el) {
      gsap.to(el, {
        color: '#E63946',
        duration: 0.2,
        ease: 'power2.out',
      });
    }
  };

  const handleLinkMouseLeave = (index: number) => {
    const el = linkRefs.current[index];
    if (el) {
      gsap.to(el, {
        color: '#FFFFFF',
        duration: 0.2,
        ease: 'power2.out',
      });
    }
  };

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="w-full bg-[#000000] text-white pt-16 pb-12 overflow-x-hidden"
      aria-label="Footer"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Four Columns Layout on Desktop, Single Column on Mobile */}
        <div
          ref={colsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-[#333333]"
        >
          {/* Col 1: Brand Logo & Tagline */}
          <div className="flex flex-col items-start">
            <button
              onClick={() => onNavigate('top')}
              className="flex items-center gap-3 bg-transparent border-none p-0 cursor-pointer text-left mb-4"
              aria-label={`${BRAND_INFO.name} home`}
            >
              <LogoMark className="w-6 h-6" color="#FFFFFF" />
              <span className="font-display font-bold text-xl text-white tracking-[-0.02em]">
                {BRAND_INFO.name}
              </span>
            </button>
            <p className="font-inter font-normal text-[0.875rem] text-white leading-[1.6]">
              {BRAND_INFO.footerTagline}
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="flex flex-col">
            <div className="font-display font-semibold text-[11px] uppercase tracking-[0.15em] text-[#E63946] mb-4">
              Quick Navigation
            </div>
            <nav className="flex flex-col gap-3" aria-label="Footer Links">
              {NAV_LINKS.map((link, index) => (
                <a
                  key={link.target}
                  ref={(el) => (linkRefs.current[index] = el)}
                  href={`#${link.target}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.target);
                  }}
                  onMouseEnter={() => handleLinkMouseEnter(index)}
                  onMouseLeave={() => handleLinkMouseLeave(index)}
                  className="font-inter font-medium text-[13px] uppercase tracking-wider text-white transition-colors w-fit link-hover"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Col 3: Contact Details */}
          <div className="flex flex-col">
            <div className="font-display font-semibold text-[11px] uppercase tracking-[0.15em] text-[#E63946] mb-4">
              Contact & Dispatch
            </div>
            <div className="flex flex-col gap-3 font-inter text-[14px] text-white">
              <div className="flex items-center gap-3">
                <PhoneIcon className="w-4 h-4 text-[#E63946] shrink-0" color="#E63946" />
                <a href={`tel:${BRAND_INFO.phone}`} className="hover:text-[#E63946] transition-colors text-white">
                  {BRAND_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <EmailIcon className="w-4 h-4 text-[#E63946] shrink-0" color="#E63946" />
                <a href={`mailto:${BRAND_INFO.email}`} className="hover:text-[#E63946] transition-colors text-white">
                  {BRAND_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <ClockIcon className="w-4 h-4 text-[#E63946] shrink-0" color="#E63946" />
                <span>{BRAND_INFO.hours}</span>
              </div>
            </div>
          </div>

          {/* Col 4: Guarantee & Service Commitment */}
          <div className="flex flex-col">
            <div className="font-display font-semibold text-[11px] uppercase tracking-[0.15em] text-[#E63946] mb-4">
              {BRAND_INFO.guaranteeTitle}
            </div>
            <p className="font-inter text-[13px] text-white text-opacity-80 leading-relaxed mb-4">
              {BRAND_INFO.guaranteeDescription}
            </p>
            <div className="bg-[#222222] border border-[#333333] p-3 text-[12px] font-inter text-white flex justify-between items-center">
              <span>{BRAND_INFO.guaranteeLabel}</span>
              <span className="text-[#E63946] font-semibold">{BRAND_INFO.guaranteeBadge}</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-inter font-normal text-[0.75rem] text-white text-opacity-70">
            {BRAND_INFO.copyright}
          </p>
          <div className="font-inter text-[0.75rem] text-white text-opacity-70">
            {BRAND_INFO.bottomTagline}
          </div>
        </div>
      </div>
    </footer>
  );
};
