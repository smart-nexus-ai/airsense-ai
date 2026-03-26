// src/types/index.ts

export interface Product {
  id: string;
  name: string;
  badge?: string;
  price: number;
  shortDescription: string;
  specs: Record<string, string | number>;
  features: string[];
  images: string[];
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  billingNote: string;
  features: {
    text: string;
    included: boolean;
  }[];
  highlighted: boolean;
  comingSoon: boolean;
  ctaLabel: string;
}

export interface Feature {
  icon: string; // Will store component name or SVG string
  title: string;
  description: string;
}

export interface AlertDemo {
  id: string;
  type: 'error' | 'warning' | 'success';
  title: string;
  message: string;
  time: string;
  severity: 'high' | 'medium' | 'low';
}

export interface LegalSection {
  id: string;
  heading: string;
  content: string[];
}

export interface NavLink {
  label: string;
  href: string;
}
