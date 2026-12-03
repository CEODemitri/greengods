/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { HowItWorks } from './components/HowItWorks';
import { BookingSection } from './components/BookingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { SERVICES } from './data/content';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].name);
  const [activeSection, setActiveSection] = useState<string>('hero');

  const scrollToSection = (targetId: string) => {
    if (targetId === 'top' || targetId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 72;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleSelectServiceFromCard = (serviceName: string) => {
    setSelectedService(serviceName);
    scrollToSection('booking');
  };

  // IntersectionObserver to track currently viewed section for nav highlighting
  useEffect(() => {
    const sections = ['hero', 'services', 'pricing', 'how-it-works', 'booking', 'testimonials', 'contact'];
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0.1,
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#FFFFFF] flex flex-col font-inter text-[#333333]">
      {/* 1. Sticky Navigation */}
      <Header
        activeSection={activeSection}
        onNavigate={scrollToSection}
      />

      <main id="main-content" className="flex-1 flex flex-col">
        {/* 2. Hero Section */}
        <Hero
          onViewPricing={() => scrollToSection('services')}
          onBookService={() => scrollToSection('booking')}
          onSelectService={handleSelectServiceFromCard}
        />

        {/* 3. Services & Pricing */}
        <ServicesSection
          onSelectService={handleSelectServiceFromCard}
        />

        {/* 4. How It Works */}
        <HowItWorks />

        {/* 5. Booking Form */}
        <BookingSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />

        {/* 6. Testimonials */}
        <TestimonialsSection />
      </main>

      {/* 7. Footer */}
      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
