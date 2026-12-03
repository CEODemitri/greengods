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

export interface TrustBadgeItem {
  text: string;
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
