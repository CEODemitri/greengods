import {
  BrandInfo,
  HeroContent,
  NavLinkItem,
  SectionHeaderContent,
  ServiceItem,
  StepItem,
  TestimonialItem,
} from '../types';

/**
 * ============================================================================
 * TEMPLATE CONFIGURATION — SINGLE SOURCE OF TRUTH
 * Edit the objects below to customize brand identity, copy, services,
 * process steps, and testimonials across the entire site.
 * ============================================================================
 */

export const BRAND_INFO: BrandInfo = {
  name: 'GreenGods',
  tagline: 'Top tier outdoor care. Book in seconds.',
  footerTagline: 'Precision outdoor care. Book in seconds.',
  phone: '(555) 123-4567',
  email: 'hello@greengods.com',
  hours: 'Mon–Sat, 7am–7pm',
  copyright: `© ${new Date().getFullYear()} GreenGods. All rights reserved.`,
  guaranteeTitle: 'Quality Guarantee',
  guaranteeDescription:
    'Every job is performed by fully vetted, licensed, and insured exterior maintenance specialists.',
  guaranteeLabel: 'Licensed & Insured',
  guaranteeBadge: '100% Guaranteed',
  bottomTagline: 'Precision Standards · Zero Friction Scheduling',
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Services', target: 'services' },
  { label: 'Pricing', target: 'pricing' },
  { label: 'How It Works', target: 'how-it-works' },
  { label: 'Contact', target: 'contact' },
];

export const HERO_CONTENT: HeroContent = {
  kickerLeft: 'Top Tier Outdoor Care',
  kickerRight: 'Book in Seconds',
  displayWord: 'BEAUTIFULER',
  headline: 'Empowering Outdoor Spaces with Precision and Purpose.',
  description:
    'GreenGods delivers transparent flat-rate pricing, certified outdoor care experts, and instant appointment booking in under 60 seconds.',
  primaryCta: 'Book a Service',
  secondaryCta: 'View Pricing',
  scrollLabel: 'Explore Rates & Services',
  imageAlt: 'GreenGods emerald Greek deity holding botanical lightning staff',
  trustStats: [
    { highlight: '4.9 / 5', label: 'Rating' },
    { label: 'Licensed & Insured' },
    { label: '1,200+ Yards Done' },
  ],
};

export const SECTION_HEADERS: Record<
  'services' | 'howItWorks' | 'booking' | 'testimonials',
  SectionHeaderContent
> = {
  services: {
    eyebrow: 'Clear Scopes & Rates',
    title: 'Services & Transparent Pricing',
    subtitle:
      'Transparent pricing. Vetted professionals. Book exactly what your property needs.',
  },
  howItWorks: {
    eyebrow: 'Seamless Execution',
    title: 'How It Works',
    subtitle: 'Three simple steps. One immaculate outdoor space.',
  },
  booking: {
    eyebrow: 'Instant Scheduling',
    title: 'Book a Service',
    subtitle:
      "Fill out the request form below and we'll confirm your reservation within 24 hours.",
  },
  testimonials: {
    eyebrow: 'Verified Feedback',
    title: 'What Our Clients Say',
    subtitle:
      'Real feedback from residential and commercial property owners.',
  },
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'gutter-cleaning',
    name: 'Gutter Cleaning',
    description:
      'Thorough removal of debris, downspout flushing, and drainage check.',
    price: '$89',
    priceNumeric: 89,
    priceUnit: 'per visit',
    duration: '1–2 hours',
    badge: 'Most Popular',
  },
  {
    id: 'bush-trimming',
    name: 'Bush & Hedge Trimming',
    description:
      'Precision trimming, shaping, and cleanup for shrubs and hedges.',
    price: '$119',
    priceNumeric: 119,
    priceUnit: 'per visit',
    duration: '2–3 hours',
  },
  {
    id: 'lawn-care',
    name: 'Lawn Mowing & Care',
    description: 'Mowing, edging, and fertilization for a pristine lawn.',
    price: '$69',
    priceNumeric: 69,
    priceUnit: 'per visit',
    duration: '1–2 hours',
  },
  {
    id: 'leaf-removal',
    name: 'Leaf Removal',
    description: 'Complete leaf cleanup, bagging, and disposal.',
    price: '$99',
    priceNumeric: 99,
    priceUnit: 'per visit',
    duration: '1–3 hours',
  },
  {
    id: 'landscape-design',
    name: 'Full Landscape Design',
    description: 'Custom design, plant selection, and installation planning.',
    price: '$499',
    priceNumeric: 499,
    priceUnit: 'starting at',
    duration: '1–2 weeks',
  },
  {
    id: 'seasonal-cleanup',
    name: 'Seasonal Cleanup',
    description:
      'Spring or fall cleanup — debris removal, pruning, and bed refresh.',
    price: '$149',
    priceNumeric: 149,
    priceUnit: 'per visit',
    duration: '2–4 hours',
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    number: '01',
    title: 'Choose Your Service',
    description:
      'Browse services, see exact pricing, and select what you need.',
  },
  {
    number: '02',
    title: 'Book Online',
    description:
      'Pick a date and time, provide your address, and confirm in seconds.',
  },
  {
    number: '03',
    title: 'We Show Up',
    description:
      'Vetted professionals arrive on time, complete the job, and leave it clean.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Booked gutter cleaning on Tuesday, done by Thursday. Professional, quick, and fairly priced.',
    name: 'Sarah M.',
    location: 'Austin, TX',
    rating: 5,
  },
  {
    quote:
      "The team redesigned our entire backyard. It's now the best part of our home.",
    name: 'James R.',
    location: 'Denver, CO',
    rating: 5,
  },
  {
    quote:
      'Finally a landscaping service with transparent pricing. No surprises. Just good work.',
    name: 'Elena K.',
    location: 'Seattle, WA',
    rating: 4,
  },
];
