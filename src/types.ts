export interface NavLinkItem {
  label: string;
  target: string;
}

export interface BrandInfo {
  name: string;
  tagline: string;
  footerTagline: string;
  phone: string;
  email: string;
  hours: string;
  copyright: string;
  guaranteeTitle: string;
  guaranteeDescription: string;
  guaranteeLabel: string;
  guaranteeBadge: string;
  bottomTagline: string;
}

export interface HeroTrustStat {
  highlight?: string;
  label: string;
}

export interface HeroContent {
  kickerLeft: string;
  kickerRight: string;
  displayWord: string;
  headline: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  scrollLabel: string;
  imageAlt: string;
  trustStats: HeroTrustStat[];
}

export interface SectionHeaderContent {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  price: string;
  priceNumeric: number;
  priceUnit: string;
  duration: string;
  badge?: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  location: string;
  rating: number;
}

export interface BookingFormData {
  service: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  preferredDate: string;
  notes: string;
}

export interface FormErrors {
  service?: string;
  fullName?: string;
  email?: string;
  phone?: string;
  address?: string;
  preferredDate?: string;
}
