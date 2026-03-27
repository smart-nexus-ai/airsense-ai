// src/app/page.tsx
import HeroSection from '@/components/sections/HeroSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import DevicesSection from '@/components/sections/DevicesSection';
import DashboardDemoSection from '@/components/sections/DashboardDemoSection';
import AiInsightsSection from '@/components/sections/AiInsightsSection';
import AlertsSection from '@/components/sections/AlertsSection';
import HowItWorksSection from '@/components/sections/HowItWorksSection';
import PricingSection from '@/components/sections/PricingSection';
import ContactSection from '@/components/sections/ContactSection';

export default function Home() {
  return (
    <main className="flex flex-col w-full">
      <HeroSection />
      <FeaturesSection />
      <DevicesSection />
      <DashboardDemoSection />
      <AiInsightsSection />
      <AlertsSection />
      <HowItWorksSection />
      <PricingSection />
      <ContactSection />
      {/* Subsequent sections will be added here in following phases */}
    </main>
  );
}
