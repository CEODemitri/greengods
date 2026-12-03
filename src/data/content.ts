import { ServiceItem, StepItem, TestimonialItem, TrustBadgeItem } from '../types';

export const BRAND_INFO = {
  name: 'GreenGods',
  tagline: 'Top tier outdoor care. Book in seconds.',
  footerTagline: 'Precision outdoor care. Book in seconds.',
  phone: '(555) 123-4567',
  email: 'hello@greengods.com',
  hours: 'Mon–Sat, 7am–7pm',
  copyright: '© 2028 GreenGods. All rights reserved.',
};

export const TRUST_BADGES: TrustBadgeItem[] = [
  { text: '4.9/5 average rating' },
  { text: 'Licensed & insured' },
  { text: '1,200+ jobs completed' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'gutter-cleaning',
    name: 'Gutter Cleaning',
    description: 'Thorough removal of debris, downspout flushing, and drainage check.',
    price: '$89',
    priceNumeric: 89,
    priceUnit: 'per visit',
    duration: '1–2 hours',
    badge: 'Most Popular',
  },
  {
    id: 'bush-trimming',
    name: 'Bush & Hedge Trimming',
    description: 'Precision trimming, shaping, and cleanup for shrubs and hedges.',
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
    description: 'Spring or fall cleanup — debris removal, pruning, and bed refresh.',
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
    description: 'Browse services, see exact pricing, and select what you need.',
  },
  {
    number: '02',
    title: 'Book Online',
    description: 'Pick a date and time, provide your address, and confirm in seconds.',
  },
  {
    number: '03',
    title: 'We Show Up',
    description: 'Vetted professionals arrive on time, complete the job, and leave it clean.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote: 'Booked gutter cleaning on Tuesday, done by Thursday. Professional, quick, and fairly priced.',
    name: 'Sarah M.',
    location: 'Austin, TX',
    rating: 5,
  },
  {
    quote: "The team redesigned our entire backyard. It's now the best part of our home.",
    name: 'James R.',
    location: 'Denver, CO',
    rating: 5,
  },
  {
    quote: 'Finally a landscaping service with transparent pricing. No surprises. Just good work.',
    name: 'Elena K.',
    location: 'Seattle, WA',
    rating: 4,
  },
];
