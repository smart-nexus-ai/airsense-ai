// src/components/sections/PricingSection.tsx
'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionLabel from '../ui/SectionLabel';
import SectionHeading from '../ui/SectionHeading';
import PricingCard from '../ui/PricingCard';
import { hardwareTiers } from '@/data/pricing';
import { cn } from '@/lib/utils';
import ComingSoonBadge from '../ui/ComingSoonBadge';

const PricingSection = () => {
  const [billingCycle, setBillingCycle] = useState<'hardware' | 'app'>('hardware');
  const [showComingSoon, setShowComingSoon] = useState(false);

  return (
    <section id="pricing" className="relative py-24 md:py-32 bg-bg-base overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary/[0.02] rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-6 relative z-10 flex flex-col items-center">
        
        <div className="text-center">
          <SectionLabel label="Pricing" />
          <SectionHeading 
             subtitle="Invest in your health with transparent pricing. No hidden fees."
             align="center"
          >
             Simple, Transparent <span className="text-brand-primary drop-shadow-[0_0_8px_rgba(0,212,255,0.3)]">Pricing</span>
          </SectionHeading>
        </div>

        {/* Toggle Pill */}
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5, delay: 0.1 }}
           className="mt-8 mb-16 relative flex items-center p-1.5 rounded-full bg-bg-elevated/80 border border-white/5 shadow-inner backdrop-blur-sm"
        >
           <button
             onClick={() => setBillingCycle('hardware')}
             className={cn(
               "relative px-6 md:px-8 py-2.5 rounded-full text-sm font-bold transition-all z-10",
               billingCycle === 'hardware' ? "text-bg-base" : "text-white/60 hover:text-white"
             )}
           >
             Hardware
           </button>
           <div className="relative">
              <button
                onClick={() => {
                  setBillingCycle('app');
                  setShowComingSoon(true);
                  setTimeout(() => setBillingCycle('hardware'), 3000); // Revert mock
                }}
                className={cn(
                  "relative px-6 md:px-8 py-2.5 rounded-full text-sm font-bold transition-all z-10",
                  billingCycle === 'app' ? "text-bg-base" : "text-white/60 hover:text-white"
                )}
              >
                App Subscription
              </button>
              <ComingSoonBadge isVisible={showComingSoon} onClose={() => setShowComingSoon(false)} />
           </div>

           {/* Active Pill Background */}
           <motion.div
             layoutId="pricingToggle"
             className="absolute top-1.5 bottom-1.5 w-1/2 bg-brand-primary rounded-full shadow-glow-teal -z-0"
             animate={{ x: billingCycle === 'hardware' ? "0%" : "100%" }}
             transition={{ type: "spring", stiffness: 400, damping: 30 }}
           />
        </motion.div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-5xl items-stretch">
           {hardwareTiers.map((tier, idx) => (
              <PricingCard key={tier.id} tier={tier} index={idx} />
           ))}
        </div>

      </div>
    </section>
  );
};

export default PricingSection;
