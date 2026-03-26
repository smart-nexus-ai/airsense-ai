// src/lib/utils.ts
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges Tailwind CSS classes with clsx and tailwind-merge.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Formats a number as Indian Rupee currency.
 * Example: 4999 -> ₹4,999
 */
export function formatPrice(n: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n);
}

/**
 * Returns Tailwind text color class based on AQI value.
 */
export function aqiColor(value: number): string {
  if (value <= 50) return 'text-aqi-good';
  if (value <= 100) return 'text-aqi-moderate';
  if (value <= 150) return 'text-aqi-sensitive';
  if (value <= 200) return 'text-aqi-unhealthy';
  if (value <= 300) return 'text-aqi-very-bad';
  return 'text-aqi-hazardous';
}

/**
 * Returns AQI description label based on value.
 */
export function aqiLabel(value: number): string {
  if (value <= 50) return 'Good';
  if (value <= 100) return 'Moderate';
  if (value <= 150) return 'Sensitive';
  if (value <= 200) return 'Unhealthy';
  if (value <= 300) return 'Very Unhealthy';
  return 'Hazardous';
}

/**
 * Returns Tailwind background color class based on AQI value.
 */
export function aqiBgColor(value: number): string {
  if (value <= 50) return 'bg-aqi-good';
  if (value <= 100) return 'bg-aqi-moderate';
  if (value <= 150) return 'bg-aqi-sensitive';
  if (value <= 200) return 'bg-aqi-unhealthy';
  if (value <= 300) return 'bg-aqi-very-bad';
  return 'bg-aqi-hazardous';
}
