// src/data/pricing.ts
import { PricingTier } from '@/types';

export const hardwareTiers: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter (Essential)',
    price: '1,588',
    billingNote: 'one-time purchase',
    highlighted: false,
    comingSoon: false,
    ctaLabel: 'Get Started',
    features: [
      { text: '2 Sensor Parameters', included: true },
      { text: 'Visual App Dashboard', included: true },
      { text: '7-Day Data History', included: true },
      { text: 'Basic Email Alerts', included: true },
      { text: 'Relay Auto-Control', included: false },
      { text: 'AI Health Insights', included: false },
    ]
  },
  {
    id: 'popular',
    name: 'Popular (Pro)',
    price: '4,999',
    billingNote: 'one-time purchase',
    highlighted: true,
    comingSoon: false,
    ctaLabel: 'Buy Now',
    features: [
      { text: '13 Sensor Parameters', included: true },
      { text: 'Relay Auto-Control (2x)', included: true },
      { text: 'AI Health Insights', included: true },
      { text: '30-Day Data History', included: true },
      { text: 'Full Push Alerts', included: true },
      { text: 'OLED Smart Panel', included: true },
    ]
  },
  {
    id: 'standard',
    name: 'Standard (Lite)',
    price: '2,999',
    billingNote: 'one-time purchase',
    highlighted: false,
    comingSoon: false,
    ctaLabel: 'Buy Now',
    features: [
      { text: '4 Sensor Parameters', included: true },
      { text: 'Visual App Dashboard', included: true },
      { text: '15-Day Data History', included: true },
      { text: 'Full Push Alerts', included: true },
      { text: 'Relay Auto-Control', included: false },
      { text: 'AI Health Insights', included: false },
    ]
  }
];
