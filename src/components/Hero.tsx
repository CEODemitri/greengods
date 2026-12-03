import React, { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../utils/scrollMotion';
import { ChevronIcon, LogoMark } from './Icons';
import { BRAND_INFO, HERO_CONTENT } from '../data/content';
import zeusHeroImg from '../assets/images/greengods_zeus_hero_1796320755271.jpg';

interface HeroProps {
  onViewPricing: () => void;
  onBookService: () => void;
  onSelectService?: (serviceName: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onViewPricing,
  onBookService,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const bigTextRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);
  const leftHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const rightDescRef = useRef<HTMLDivElement | null>(null);
  const primaryBtnRef = useRef<HTMLButtonElement | null>(null);
  const secondaryBtnRef = useRef<HTMLButtonElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const [splitHeight, setSplitHeight] = useState<number>(0);
  const [imgError, setImgError] = useState<boolean>(false);

  // Dynamically calculate the baseline bottom of the big text so the black ground touches it exactly
  useEffect(() => {
    const updateSplit = () => {
      if (bigTextRef.current && heroRef.current) {
        let top = 0;
        let el: HTMLElement | null = bigTextRef.current;
        while (el && el !== heroRef.current) {
          top += el.offsetTop;
          el = el.offsetParent as HTMLElement | null;
        }
        const textEl = bigTextRef.current.firstElementChild as HTMLElement | null;
        const fontSize = textEl ? parseFloat(window.getComputedStyle(textEl).fontSize) || 0 : 0;
        // In Playfair Display with leading-none, uppercase baseline sits ~8.5% above font box bottom
        const baselineOffset = fontSize * 0.085;
        const height = Math.round(top + bigTextRef.current.offsetHeight - baselineOffset);
        if (height > 0) {
          setSplitHeight(height);
        }
      }
    };

    updateSplit();
    window.addEventListener('resize', updateSplit);

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && bigTextRef.current) {
      ro = new ResizeObserver(updateSplit);
      ro.observe(bigTextRef.current);
    }

    return () => {
      window.removeEventListener('resize', updateSplit);
      ro?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from(bigTextRef.current, {
        y: 35,
        opacity: 0,
        duration: 0.9,
      })
        .from(
          imageRef.current,
          {
            y: 32,
            opacity: 0,
            duration: 0.95,
          },
          '-=0.65'
        )
        .from(
          leftHeadingRef.current,
          {
            y: 24,
            opacity: 0,
            duration: 0.75,
          },
          '-=0.65'
        )
        .from(
          rightDescRef.current,
          {
            y: 18,
            opacity: 0,
            duration: 0.7,
          },
          '-=0.55'
        )
        .from(
          badgeRef.current,
          {
            opacity: 0,
            y: -8,
            duration: 0.45,
          },
          '-=0.5'
        );

      // Subtle scrubbed scroll parallax for editorial depth
      if (heroRef.current && bigTextRef.current) {
        gsap.to(bigTextRef.current, {
          y: -28,
          opacity: 0.45,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (heroRef.current && imageRef.current) {
        gsap.to(imageRef.current, {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // GSAP Primary CTA hover
  const handlePrimaryEnter = () => {
    if (primaryBtnRef.current) {
      gsap.to(primaryBtnRef.current, {
        backgroundColor: '#FFFFFF',
        color: '#000000',
        duration: 0.18,
        ease: 'power2.out',
      });
    }
  };

  const handlePrimaryLeave = () => {
    if (primaryBtnRef.current) {
      gsap.to(primaryBtnRef.current, {
        backgroundColor: '#E63946',
        color: '#FFFFFF',
        duration: 0.18,
        ease: 'power2.out',
      });
    }
  };

  // GSAP Secondary CTA hover
  const handleSecondaryEnter = () => {
    if (secondaryBtnRef.current) {
      gsap.to(secondaryBtnRef.current, {
        borderColor: '#E63946',
        color: '#E63946',
        duration: 0.18,
        ease: 'power2.out',
      });
    }
  };

  const handleSecondaryLeave = () => {
    if (secondaryBtnRef.current) {
      gsap.to(secondaryBtnRef.current, {
        borderColor: '#666666',
        color: '#CCCCCC',
        duration: 0.18,
        ease: 'power2.out',
      });
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative w-full min-h-[calc(100vh-72px)] sm:h-[calc(100vh-72px)] sm:min-h-[640px] overflow-hidden select-none border-b border-[#E5E5E5] flex flex-col justify-between"
      aria-label="GreenGods Hero Showcase"
    >
      {/* ============================================================== */}
      {/* SPLIT BACKGROUND: Top White (#FFFFFF) & Bottom Black (#000000) */}
      {/* The black ground starts directly at the bottom of the hero text*/}
      {/* ============================================================== */}
      <div className="absolute inset-0 flex flex-col pointer-events-none">
        <div
          style={splitHeight > 0 ? { height: `${splitHeight}px` } : undefined}
          className="w-full bg-[#FFFFFF] h-[84px] min-[375px]:h-[94px] min-[440px]:h-[108px] sm:h-[136px] md:h-[162px] lg:h-[196px] xl:h-[232px]"
        />
        <div className="flex-1 w-full bg-[#000000] border-t border-[#1C1C1C]" />
      </div>

      {/* Hero Content Canvas — aligned to max-w-7xl matching Header & all sections */}
      <div className="relative w-full max-w-7xl mx-auto h-full flex flex-col justify-between px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-5 sm:pb-7 z-10">
        {/* ============================================================ */}
        {/* UPPER WHITE REGION: Clean Unboxed Kicker & Edge-to-Edge Text */}
        {/* ============================================================ */}
        <div className="relative w-full flex flex-col items-center pt-1 shrink-0 z-10">
          <div ref={badgeRef} className="mb-1.5 sm:mb-2">
            <span className="inline-flex items-center gap-2 text-[#555555] text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em]">
              <span>{HERO_CONTENT.kickerLeft}</span>
              <span aria-hidden="true" className="text-[#E63946]">·</span>
              <span>{HERO_CONTENT.kickerRight}</span>
            </span>
          </div>

          <div
            ref={bigTextRef}
            className="w-full select-none overflow-hidden"
            aria-hidden="true"
          >
            <span className="w-full flex justify-between items-baseline font-display font-black text-[34px] min-[375px]:text-[42px] min-[440px]:text-[52px] sm:text-[74px] md:text-[94px] lg:text-[126px] xl:text-[158px] text-black tracking-[-0.02em] leading-none uppercase">
              {HERO_CONTENT.displayWord.split('').map((char, index) => (
                <span key={index} className="inline-block leading-none">
                  {char}
                </span>
              ))}
            </span>
          </div>
        </div>

        {/* ============================================================ */}
        {/* LOWER BLACK REGION: Left Single Content Column +             */}
        {/* Right-Aligned GreenGods Zeus Figure (stacked on mobile)      */}
        {/* ============================================================ */}
        <div className="relative z-30 flex-1 min-h-0 w-full grid grid-cols-1 sm:grid-cols-12 items-end gap-4 sm:gap-6 lg:gap-10 pt-2 sm:pt-6">
          {/* Single Unified Content Column (below image on mobile, left 7 cols on sm+) */}
          <div className="order-2 sm:order-1 sm:col-span-7 flex flex-col justify-end pb-2 sm:pb-4 space-y-3 sm:space-y-5">
            <h1
              ref={leftHeadingRef}
              className="font-display text-[25px] min-[375px]:text-[27px] sm:text-[28px] md:text-[34px] lg:text-[42px] xl:text-[46px] 2xl:text-[50px] font-bold text-white leading-[1.15] sm:leading-[1.12] tracking-[-0.02em] [text-wrap:balance] max-w-[600px]"
            >
              {HERO_CONTENT.headline}
            </h1>

            <div
              ref={rightDescRef}
              className="flex flex-col space-y-3.5 sm:space-y-5"
            >
              <p className="text-[13px] min-[390px]:text-[13.5px] md:text-[14.5px] lg:text-[15.5px] xl:text-[16px] leading-[1.55] sm:leading-[1.6] text-[#D1D5DB] font-inter max-w-[520px]">
                {HERO_CONTENT.description}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-3.5 xl:gap-4 w-full">
                <button
                  ref={primaryBtnRef}
                  onClick={onBookService}
                  onMouseEnter={handlePrimaryEnter}
                  onMouseLeave={handlePrimaryLeave}
                  className="bg-[#E63946] text-white no-radius px-5 sm:px-6 xl:px-7 py-3 sm:py-3.5 text-[11px] sm:text-[12px] xl:text-[13px] font-semibold uppercase tracking-widest transition-colors cursor-pointer border-none shadow-lg whitespace-nowrap shrink-0"
                >
                  {HERO_CONTENT.primaryCta}
                </button>

                <button
                  ref={secondaryBtnRef}
                  onClick={onViewPricing}
                  onMouseEnter={handleSecondaryEnter}
                  onMouseLeave={handleSecondaryLeave}
                  className="border border-[#666666] text-[#CCCCCC] no-radius px-5 sm:px-6 py-3 sm:py-3.5 text-[11px] sm:text-[12px] xl:text-[13px] font-semibold uppercase tracking-widest bg-transparent hover:border-[#E63946] hover:text-[#E63946] transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  {HERO_CONTENT.secondaryCta}
                </button>
              </div>

              {/* Clean Unboxed Trust Indicators */}
              <div className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-3.5 pt-1 text-[10.5px] sm:text-[11px] xl:text-[12px] font-medium uppercase tracking-wider text-[#999999]">
                {HERO_CONTENT.trustStats.map((stat, idx) => (
                  <React.Fragment key={stat.label}>
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-[#555555] select-none shrink-0">
                        ·
                      </span>
                    )}
                    <span className="whitespace-nowrap shrink-0">
                      {stat.highlight && (
                        <>
                          <strong className="text-white font-semibold">{stat.highlight}</strong>{' '}
                        </>
                      )}
                      {stat.label}
                    </span>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Visual Anchor: GreenGods Zeus Character (centered above copy on mobile, right 5 cols on sm+) */}
          <div
            ref={imageRef}
            className="order-1 sm:order-2 flex sm:col-span-5 h-[220px] min-[390px]:h-[250px] min-[440px]:h-[275px] sm:h-full min-h-0 items-end justify-center sm:justify-end pointer-events-none relative"
          >
            {!imgError ? (
              <img
                src={zeusHeroImg}
                alt={HERO_CONTENT.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%), linear-gradient(to top, transparent 0%, black 7%, black 100%)',
                  WebkitMaskComposite: 'source-in',
                  maskImage:
                    'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%), linear-gradient(to top, transparent 0%, black 7%, black 100%)',
                  maskComposite: 'intersect',
                }}
                className="max-h-full max-w-full w-auto h-full sm:h-auto object-contain object-bottom select-none"
                loading="eager"
              />
            ) : (
              <div className="w-full max-w-[360px] h-[220px] sm:h-[340px] border border-[#222222] bg-[#0A0A0A] flex flex-col items-center justify-center p-6 text-center">
                <LogoMark className="w-10 h-10 mb-3" color="#FFFFFF" />
                <span className="font-display text-xs uppercase tracking-[0.2em] text-white">
                  {BRAND_INFO.name}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Bottom subtle scroll anchor */}
        <div className="relative z-30 w-full flex justify-center pt-2 shrink-0 pointer-events-auto">
          <button
            onClick={onViewPricing}
            className="flex items-center gap-2 text-[#888888] hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0 group"
            aria-label="Scroll to services"
          >
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-medium whitespace-nowrap">
              {HERO_CONTENT.scrollLabel}
            </span>
            <ChevronIcon
              direction="down"
              className="w-3.5 h-3.5 text-[#E63946] group-hover:translate-y-0.5 transition-transform"
            />
          </button>
        </div>
      </div>
    </section>
  );
};
