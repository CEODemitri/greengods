import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { LogoMark } from './Icons';
import { BRAND_INFO } from '../data/content';

interface HeaderProps {
  activeSection?: string;
  onNavigate: (targetId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeSection = '', onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const logoMarkRef = useRef<SVGSVGElement | null>(null);
  const mobileDrawerRef = useRef<HTMLDivElement | null>(null);
  const ctaBtnRef = useRef<HTMLButtonElement | null>(null);
  const navLinkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const drawerCloseBtnRef = useRef<HTMLButtonElement | null>(null);

  // Logo hover animation with GSAP
  const handleLogoMouseEnter = () => {
    if (!logoMarkRef.current) return;
    gsap.killTweensOf(logoMarkRef.current);
    gsap.to(logoMarkRef.current, {
      rotation: 15,
      duration: 0.3,
      ease: 'power2.out',
      transformOrigin: '50% 50%',
      onComplete: () => {
        gsap.to(logoMarkRef.current, {
          rotation: 0,
          duration: 0.4,
          ease: 'elastic.out(1, 0.6)',
          transformOrigin: '50% 50%',
        });
      },
    });
  };

  // Nav link hover animation with GSAP
  const handleLinkMouseEnter = (index: number) => {
    const el = navLinkRefs.current[index];
    if (el) {
      gsap.to(el, {
        color: '#E63946',
        duration: 0.2,
        ease: 'power2.out',
      });
    }
  };

  const handleLinkMouseLeave = (index: number, isActive: boolean) => {
    const el = navLinkRefs.current[index];
    if (el) {
      gsap.to(el, {
        color: isActive ? '#000000' : '#333333',
        duration: 0.2,
        ease: 'power2.out',
      });
    }
  };

  // CTA Button hover animation with GSAP
  const handleCtaMouseEnter = () => {
    if (ctaBtnRef.current) {
      gsap.to(ctaBtnRef.current, {
        backgroundColor: '#E63946',
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  };

  const handleCtaMouseLeave = () => {
    if (ctaBtnRef.current) {
      gsap.to(ctaBtnRef.current, {
        backgroundColor: '#000000',
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  };

  // Mobile menu open/close animation with GSAP & Focus trapping
  useEffect(() => {
    if (!mobileDrawerRef.current) return;

    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      gsap.killTweensOf(mobileDrawerRef.current);
      gsap.fromTo(
        mobileDrawerRef.current,
        { x: '100%', opacity: 1 },
        { x: '0%', opacity: 1, duration: 0.4, ease: 'power3.inOut' }
      );
      drawerCloseBtnRef.current?.focus();
    } else {
      document.body.style.overflow = '';
      gsap.to(mobileDrawerRef.current, {
        x: '100%',
        duration: 0.3,
        ease: 'power3.inOut',
      });
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Handle Escape key to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Services', target: 'services' },
    { label: 'Pricing', target: 'pricing' },
    { label: 'How It Works', target: 'how-it-works' },
    { label: 'Contact', target: 'contact' },
  ];

  return (
    <>
      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only-focusable z-50 bg-[#000000] text-white px-4 py-2 text-xs uppercase tracking-widest font-semibold fixed top-2 left-2 focus:not-sr-only"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 w-full h-[72px] bg-[#FFFFFF] border-b border-[#E5E5E5] flex items-center">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => onNavigate('top')}
            onMouseEnter={handleLogoMouseEnter}
            className="flex items-center gap-3 bg-transparent border-none p-0 cursor-pointer text-left focus-visible:outline-none"
            aria-label={`${BRAND_INFO.name} home`}
          >
            <div className="w-8 h-8 flex items-center justify-center">
              <svg
                ref={logoMarkRef}
                className="w-8 h-8"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="GreenGods logo"
              >
                <path
                  d="M16 2L6 12C6 12 6 22 16 22C26 22 26 12 26 12L16 2Z"
                  stroke="black"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
                <path d="M16 2V22" stroke="black" strokeWidth="2" strokeLinecap="square" />
                <path d="M6 12H26" stroke="black" strokeWidth="1" strokeDasharray="2 2" />
              </svg>
            </div>
            <span className="font-sora font-bold text-xl tracking-tight text-black">
              {BRAND_INFO.name}
            </span>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
            {navLinks.map((link, index) => {
              const isActive =
                activeSection === link.target ||
                (link.target === 'pricing' && activeSection === 'services');
              return (
                <a
                  key={link.target}
                  ref={(el) => (navLinkRefs.current[index] = el)}
                  href={`#${link.target}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.target);
                  }}
                  onMouseEnter={() => handleLinkMouseEnter(index)}
                  onMouseLeave={() => handleLinkMouseLeave(index, isActive)}
                  className={`link-hover text-[14px] font-medium uppercase tracking-wider transition-colors py-2 relative ${
                    isActive ? 'text-black' : 'text-[#333333]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#E63946]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden md:flex items-center">
            <button
              ref={ctaBtnRef}
              onClick={() => onNavigate('booking')}
              onMouseEnter={handleCtaMouseEnter}
              onMouseLeave={handleCtaMouseLeave}
              className="bg-black text-white no-radius px-6 py-3 text-[14px] font-semibold uppercase tracking-widest cta-hover transition-colors cursor-pointer border-none"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Hamburger Button (Text & CSS Lines, No SVG icons) */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 bg-transparent border-none cursor-pointer flex flex-col justify-center items-center gap-1.5 w-10 h-10"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-drawer"
            >
              <span className={`block w-6 h-[2px] bg-[#000000] transition-transform duration-200 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-6 h-[2px] bg-[#000000] transition-opacity duration-200 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-[2px] bg-[#000000] transition-transform duration-200 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (Slides from right, White background, Focus trap) */}
      <div
        id="mobile-drawer"
        ref={mobileDrawerRef}
        className="fixed inset-y-0 right-0 z-50 w-full sm:w-80 bg-[#FFFFFF] border-l border-[#E5E5E5] flex flex-col justify-between p-6 md:hidden shadow-2xl"
        style={{ transform: 'translateX(100%)' }}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
      >
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-[#E5E5E5]">
            <div className="flex items-center gap-2">
              <LogoMark className="w-6 h-6" color="#000000" />
              <span className="font-sora font-bold text-lg text-[#000000]">{BRAND_INFO.name}</span>
            </div>
            <button
              ref={drawerCloseBtnRef}
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-1.5 bg-[#F5F5F5] border border-[#E5E5E5] font-inter text-xs uppercase font-semibold text-[#000000] tracking-wider"
              aria-label="Close menu"
            >
              Close
            </button>
          </div>

          <nav className="flex flex-col gap-4 mt-8" aria-label="Mobile Menu Links">
            {navLinks.map((link) => (
              <a
                key={link.target}
                href={`#${link.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  onNavigate(link.target);
                }}
                className="font-inter font-semibold text-lg uppercase tracking-[0.05em] py-3 text-[#333333] hover:text-[#E63946] border-b border-[#F5F5F5]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-[#E5E5E5] flex flex-col gap-4">
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate('booking');
            }}
            className="w-full bg-[#000000] text-white uppercase font-inter font-semibold text-[0.875rem] tracking-[0.08em] py-4 text-center cursor-pointer border-none"
            style={{ borderRadius: 0 }}
          >
            Book a Service
          </button>
          <div className="text-center font-inter text-xs text-[#666666]">
            {BRAND_INFO.phone} • {BRAND_INFO.hours}
          </div>
        </div>
      </div>

      {/* Backdrop overlay for mobile */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-[#000000] bg-opacity-40 z-40 md:hidden"
          aria-hidden="true"
        />
      )}
    </>
  );
};
