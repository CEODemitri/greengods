import React, { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../utils/scrollMotion';
import { SECTION_HEADERS, SERVICES } from '../data/content';
import { BookingFormData, FormErrors } from '../types';
import { CheckmarkIcon } from './Icons';

interface BookingSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

const STORAGE_KEY = 'greengods_booking_form_state';

export const BookingSection: React.FC<BookingSectionProps> = ({
  selectedService,
  onServiceChange,
}) => {
  const [formData, setFormData] = useState<BookingFormData>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          service: selectedService || parsed.service || SERVICES[0].name,
          fullName: parsed.fullName || '',
          email: parsed.email || '',
          phone: parsed.phone || '',
          address: parsed.address || '',
          preferredDate: parsed.preferredDate || '',
          notes: parsed.notes || '',
        };
      } catch {
        // fallback
      }
    }
    return {
      service: selectedService || SERVICES[0].name,
      fullName: '',
      email: '',
      phone: '',
      address: '',
      preferredDate: '',
      notes: '',
    };
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  const summaryRef = useRef<HTMLDivElement | null>(null);
  const submitBtnRef = useRef<HTMLButtonElement | null>(null);
  const successRef = useRef<HTMLDivElement | null>(null);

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

      if (formRef.current) {
        gsap.from(formRef.current, {
          x: -26,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 85%',
            once: true,
          },
        });
      }

      if (summaryRef.current) {
        gsap.from(summaryRef.current, {
          x: 26,
          opacity: 0,
          duration: 0.7,
          delay: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: summaryRef.current,
            start: 'top 85%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Sync selectedService prop with internal state if it changes externally
  useEffect(() => {
    if (selectedService && selectedService !== formData.service) {
      setFormData((prev) => {
        const next = { ...prev, service: selectedService };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        return next;
      });
    }
  }, [selectedService]);

  // Save form data to localStorage on changes
  const updateField = (field: keyof BookingFormData, value: string) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: value };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });

    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }

    if (field === 'service') {
      onServiceChange(value);
    }
  };

  // Find active service object for price calculation
  const currentService =
    SERVICES.find((s) => s.name === formData.service) || SERVICES[0];

  // GSAP button hover
  const handleBtnMouseEnter = () => {
    if (submitBtnRef.current && !isSubmitting) {
      gsap.to(submitBtnRef.current, {
        backgroundColor: '#E63946',
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  };

  const handleBtnMouseLeave = () => {
    if (submitBtnRef.current && !isSubmitting) {
      gsap.to(submitBtnRef.current, {
        backgroundColor: '#000000',
        duration: 0.3,
        ease: 'power2.out',
      });
    }
  };

  // Validation
  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.service.trim()) {
      newErrors.service = 'Please select a service';
    }
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[\d\s()+-]{7,}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Service address is required';
    }
    if (!formData.preferredDate.trim()) {
      newErrors.preferredDate = 'Please choose a preferred service date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate clean, instant client-side confirmation
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Clear storage
      localStorage.removeItem(STORAGE_KEY);
    }, 400);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      service: SERVICES[0].name,
      fullName: '',
      email: '',
      phone: '',
      address: '',
      preferredDate: '',
      notes: '',
    });
    setErrors({});
  };

  // Today's date in YYYY-MM-DD format for min date
  const todayFormatted = new Date().toISOString().split('T')[0];

  return (
    <section
      ref={sectionRef}
      id="booking"
      className="w-full py-20 bg-[#FAFAFA] border-t border-b border-[#E5E5E5] overflow-x-hidden"
      aria-labelledby="booking-heading"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div ref={headerRef} className="max-w-3xl mb-14">
          <div className="text-[#E63946] text-[12px] font-semibold uppercase tracking-[0.15em] mb-2 font-inter">
            {SECTION_HEADERS.booking.eyebrow}
          </div>
          <h2
            id="booking-heading"
            className="font-display font-bold text-[32px] sm:text-[36px] text-black tracking-tight mb-4"
          >
            {SECTION_HEADERS.booking.title}
          </h2>
          <p className="font-inter text-[16px] text-[#666666] leading-relaxed">
            {SECTION_HEADERS.booking.subtitle}
          </p>
        </div>

        {/* Success Confirmation View */}
        {isSubmitted ? (
          <div
            ref={successRef}
            className="bg-white border-2 border-black card-shadow p-8 md:p-12 max-w-2xl mx-auto text-center"
            role="status"
            aria-live="polite"
          >
            <div className="w-12 h-12 bg-black text-white flex items-center justify-center mx-auto mb-6">
              <CheckmarkIcon className="w-6 h-6 text-[#E63946]" />
            </div>

            <h3 className="font-display font-bold text-2xl text-black mb-3">
              Booking Request Received
            </h3>

            <p className="font-inter font-medium text-base text-[#333333] max-w-lg mx-auto mb-6 leading-relaxed">
              Booking request received! We'll contact you at <span className="font-semibold text-black">{formData.email}</span> within 24 hours to finalize details.
            </p>

            <div className="bg-[#F5F5F5] border border-[#E5E5E5] p-5 text-left mb-8 text-sm font-inter">
              <div className="font-display font-semibold text-black mb-2">
                Confirmed Request Details:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[#666666]">
                <div><span className="text-black font-medium">Service:</span> {formData.service}</div>
                <div><span className="text-black font-medium">Estimated:</span> {currentService.price}</div>
                <div><span className="text-black font-medium">Name:</span> {formData.fullName}</div>
                <div><span className="text-black font-medium">Date:</span> {formData.preferredDate}</div>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="bg-black text-white uppercase font-inter font-semibold text-[14px] tracking-widest px-8 py-3.5 cursor-pointer border-none no-radius cta-hover"
            >
              Book Another Service
            </button>
          </div>
        ) : (
          /* Two-column layout (Form left, Summary right) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Form Column (7 cols) */}
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-7 bg-white border border-[#E5E5E5] card-shadow p-6 sm:p-8 flex flex-col gap-6"
              aria-label="Service Booking Form"
            >
              {/* Service Select */}
              <div className="flex flex-col">
                <label
                  htmlFor="service-select"
                  className="font-inter font-medium text-[14px] text-[#333333] mb-2"
                >
                  Service <span className="text-[#E63946]">*</span>
                </label>
                <select
                  id="service-select"
                  name="service"
                  value={formData.service}
                  onChange={(e) => updateField('service', e.target.value)}
                  aria-label="Select a service"
                  aria-required="true"
                  aria-invalid={!!errors.service}
                  aria-describedby={errors.service ? 'service-error' : undefined}
                  className={`w-full bg-[#F5F5F5] border px-4 py-3 font-inter text-[15px] text-[#333333] focus:border-2 focus:border-black focus:outline-none transition-none cursor-pointer no-radius ${
                    errors.service ? 'border-2 border-[#E63946]' : 'border-[#E5E5E5]'
                  }`}
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name} — {s.price} ({s.duration})
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <span id="service-error" className="text-[#E63946] text-xs font-inter mt-1.5" role="alert">
                    {errors.service}
                  </span>
                )}
              </div>

              {/* Full Name & Email row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label
                    htmlFor="full-name"
                    className="font-inter font-medium text-[14px] text-[#333333] mb-2"
                  >
                    Full Name <span className="text-[#E63946]">*</span>
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="John Smith"
                    aria-label="Full name"
                    aria-required="true"
                    aria-invalid={!!errors.fullName}
                    aria-describedby={errors.fullName ? 'fullname-error' : undefined}
                    className={`w-full bg-[#F5F5F5] border px-4 py-3 font-inter text-[15px] text-[#333333] focus:border-2 focus:border-black focus:outline-none transition-none no-radius ${
                      errors.fullName ? 'border-2 border-[#E63946]' : 'border-[#E5E5E5]'
                    }`}
                  />
                  {errors.fullName && (
                    <span id="fullname-error" className="text-[#E63946] text-xs font-inter mt-1.5" role="alert">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="flex flex-col">
                  <label
                    htmlFor="email-address"
                    className="font-inter font-medium text-[14px] text-[#333333] mb-2"
                  >
                    Email Address <span className="text-[#E63946]">*</span>
                  </label>
                  <input
                    id="email-address"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="john@example.com"
                    aria-label="Email address"
                    aria-required="true"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={`w-full bg-[#F5F5F5] border px-4 py-3 font-inter text-[15px] text-[#333333] focus:border-2 focus:border-black focus:outline-none transition-none no-radius ${
                      errors.email ? 'border-2 border-[#E63946]' : 'border-[#E5E5E5]'
                    }`}
                  />
                  {errors.email && (
                    <span id="email-error" className="text-[#E63946] text-xs font-inter mt-1.5" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              {/* Phone & Date row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label
                    htmlFor="phone-number"
                    className="font-inter font-medium text-[14px] text-[#333333] mb-2"
                  >
                    Phone Number <span className="text-[#E63946]">*</span>
                  </label>
                  <input
                    id="phone-number"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="(555) 123-4567"
                    aria-label="Phone number"
                    aria-required="true"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    className={`w-full bg-[#F5F5F5] border px-4 py-3 font-inter text-[15px] text-[#333333] focus:border-2 focus:border-black focus:outline-none transition-none no-radius ${
                      errors.phone ? 'border-2 border-[#E63946]' : 'border-[#E5E5E5]'
                    }`}
                  />
                  {errors.phone && (
                    <span id="phone-error" className="text-[#E63946] text-xs font-inter mt-1.5" role="alert">
                      {errors.phone}
                    </span>
                  )}
                </div>

                <div className="flex flex-col">
                  <label
                    htmlFor="preferred-date"
                    className="font-inter font-medium text-[14px] text-[#333333] mb-2"
                  >
                    Preferred Date <span className="text-[#E63946]">*</span>
                  </label>
                  <input
                    id="preferred-date"
                    type="date"
                    name="preferredDate"
                    min={todayFormatted}
                    value={formData.preferredDate}
                    onChange={(e) => updateField('preferredDate', e.target.value)}
                    aria-label="Preferred service date"
                    aria-required="true"
                    aria-invalid={!!errors.preferredDate}
                    aria-describedby={errors.preferredDate ? 'date-error' : undefined}
                    className={`w-full bg-[#F5F5F5] border px-4 py-3 font-inter text-[15px] text-[#333333] focus:border-2 focus:border-black focus:outline-none transition-none no-radius ${
                      errors.preferredDate ? 'border-2 border-[#E63946]' : 'border-[#E5E5E5]'
                    }`}
                  />
                  {errors.preferredDate && (
                    <span id="date-error" className="text-[#E63946] text-xs font-inter mt-1.5" role="alert">
                      {errors.preferredDate}
                    </span>
                  )}
                </div>
              </div>

              {/* Address */}
              <div className="flex flex-col">
                <label
                  htmlFor="service-address"
                  className="font-inter font-medium text-[14px] text-[#333333] mb-2"
                >
                  Property Address <span className="text-[#E63946]">*</span>
                </label>
                <input
                  id="service-address"
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  placeholder="123 Main Street, City, State, ZIP"
                  aria-label="Service address"
                  aria-required="true"
                  aria-invalid={!!errors.address}
                  aria-describedby={errors.address ? 'address-error' : undefined}
                  className={`w-full bg-[#F5F5F5] border px-4 py-3 font-inter text-[15px] text-[#333333] focus:border-2 focus:border-black focus:outline-none transition-none no-radius ${
                    errors.address ? 'border-2 border-[#E63946]' : 'border-[#E5E5E5]'
                  }`}
                />
                {errors.address && (
                  <span id="address-error" className="text-[#E63946] text-xs font-inter mt-1.5" role="alert">
                    {errors.address}
                  </span>
                )}
              </div>

              {/* Additional Notes (Optional) */}
              <div className="flex flex-col">
                <label
                  htmlFor="additional-notes"
                  className="font-inter font-medium text-[14px] text-[#333333] mb-2"
                >
                  Additional Property Notes (Optional)
                </label>
                <textarea
                  id="additional-notes"
                  name="notes"
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => updateField('notes', e.target.value)}
                  placeholder="Any specific property instructions, gate access codes, or timing details..."
                  aria-label="Additional notes"
                  className="w-full bg-[#F5F5F5] border border-[#E5E5E5] px-4 py-3 font-inter text-[15px] text-[#333333] focus:border-2 focus:border-black focus:outline-none transition-none no-radius"
                />
              </div>

              {/* Submit Button */}
              <button
                ref={submitBtnRef}
                type="submit"
                disabled={isSubmitting}
                onMouseEnter={handleBtnMouseEnter}
                onMouseLeave={handleBtnMouseLeave}
                className="w-full bg-black text-white no-radius py-4 px-8 font-inter font-semibold text-[14px] uppercase tracking-widest cta-hover transition-colors cursor-pointer border-none"
              >
                {isSubmitting ? 'Processing Request...' : 'Request Booking'}
              </button>
            </form>

            {/* Summary Column (5 cols) */}
            <div
              ref={summaryRef}
              className="lg:col-span-5 bg-[#F5F5F5] border border-[#E5E5E5] card-shadow p-6 sm:p-8 flex flex-col justify-between sticky top-24"
            >
              <div>
                <h3 className="font-display font-semibold text-[18px] text-black pb-4 border-b border-[#E5E5E5] mb-6">
                  Booking Summary
                </h3>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-start">
                    <span className="font-inter text-sm text-[#666666]">Selected Service</span>
                    <span className="font-inter font-semibold text-sm text-black text-right max-w-[200px]">
                      {currentService.name}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="font-inter text-sm text-[#666666]">Standard Scope</span>
                    <span className="font-inter font-medium text-sm text-[#333333]">
                      {currentService.duration}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="font-inter text-sm text-[#666666]">Preferred Date</span>
                    <span className="font-inter font-medium text-sm text-[#333333]">
                      {formData.preferredDate || 'Not selected yet'}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="font-inter text-sm text-[#666666]">Rate Structure</span>
                    <span className="font-inter font-medium text-sm text-[#333333]">
                      {currentService.priceUnit}
                    </span>
                  </div>
                </div>

                {/* Total Estimate */}
                <div className="bg-white border border-[#E5E5E5] p-5 mb-6">
                  <div className="text-xs font-inter uppercase text-[#666666] tracking-wider mb-1">
                    Estimated Total
                  </div>
                  <div className="font-display font-bold text-[24px] sm:text-[28px] text-[#E63946]">
                    {currentService.price}
                  </div>
                  <div className="text-[12px] font-inter text-[#666666] mt-1">
                    Fixed transparent pricing per schedule.
                  </div>
                </div>
              </div>

              {/* Note */}
              <div className="pt-4 border-t border-[#E5E5E5]">
                <p className="font-inter text-xs text-[#666666] leading-relaxed">
                  Final price confirmed upon review. No hidden fees or unexpected charges.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
