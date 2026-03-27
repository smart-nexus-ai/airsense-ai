// src/data/devices.ts
import { Product } from '@/types';

export const products: Product[] = [
  {
    id: 'as-aqp-pro',
    name: 'AS-AQP Pro',
    badge: 'Most Popular',
    price: 4999,
    shortDescription: 'Advanced monitoring for professional research labs and smart homes.',
    specs: {
      sensors: '13 Parameters',
      connectivity: 'Dual WiFi + ESP-NOW',
      output: '2 x Relay (Exhauster + Fan)',
      display: 'OLED Smart Panel',
    },
    features: [
      'IAQI, CO2, PM2.5, PM10 Monitoring',
      'VOCs, NO2, Humidity, Pressure',
      'Auto Control with Dual Relays',
      'AI-Powered Health Insights',
      'Firebase Cloud Sync',
      'OTA Firmware Updates',
    ],
    images: ['/images/devices/as-aqp-pro-1.png'],
  },
  {
    id: 'as-aql-lite',
    name: 'AS-AQL Lite',
    badge: 'Best Value',
    price: 2999,
    shortDescription: 'Essential air quality tracking for bedrooms and office spaces.',
    specs: {
      sensors: '4 Parameters',
      connectivity: 'WiFi',
      output: 'Visual LED Alerts',
      display: 'App Only',
    },
    features: [
      'PM2.5, PM10 Monitoring',
      'Temp & Humidity Tracking',
      'Real-time App Access',
      'Push Notification Alerts',
      '30-Day Data History',
    ],
    images: ['/images/devices/as-aql-lite-1.png'],
  },
  {
    id: 'as-aqe-essential',
    name: 'AS-AQE Essential',
    price: 1588,
    shortDescription: 'Minimalist sensor for quick environment checks.',
    specs: {
      sensors: '2 Parameters',
      connectivity: 'Dual WiFi',
      output: 'Visual Status Icon',
      display: 'App Only',
    },
    features: [
      'Basic Pollutant Tracking',
      'Visual App Dashboard',
      '7-Day Data History',
      'Basic Email Alerts',
      'USB Powered',
    ],
    images: ['/images/devices/as-aqe-essential-1.png'],
  },
];
