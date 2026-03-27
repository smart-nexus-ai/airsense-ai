// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    template: '%s | AirSense AI',
    default: 'AirSense AI — Smart Air Quality Monitor',
  },
  description: 'Smart indoor air quality monitoring platform powered by ESP32, Firebase, and AI. Track PM2.5, CO2, VOCs, and more in real-time.',
  keywords: [
    'air quality monitor',
    'IoT',
    'ESP32',
    'India',
    'smart home',
    'AirSense AI',
    'indoor air quality',
    'pollution sensor',
  ],
  openGraph: {
    title: 'AirSense AI — Smart Air Quality Monitor',
    description: 'Breathe smarter with AI-powered indoor air quality monitoring.',
    url: 'https://airsense-ai.vercel.app',
    siteName: 'AirSense AI',
    images: [
      {
        url: 'https://airsense-ai.vercel.app/og-image.jpg', // placeholder
        width: 1200,
        height: 630,
        alt: 'AirSense AI Dashboard Home',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AirSense AI — Smart Air Quality Monitor',
    description: 'Real-time indoor air quality insights at your fingertips.',
    images: ['https://airsense-ai.vercel.app/og-image.jpg'], // placeholder
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { rel: 'manifest', url: '/site.webmanifest' },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}>
      <body className="bg-bg-base text-white antialiased font-sans">
        <SmoothScrollProvider>
          <Navbar />
          {children}
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
