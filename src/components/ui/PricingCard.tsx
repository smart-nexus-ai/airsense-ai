// src/components/ui/PricingCard.tsx
'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PricingTier } from '@/types';
import GlowButton from './GlowButton';
import ComingSoonBadge from './ComingSoonBadge';

interface PricingCardProps {
  tier: PricingTier;
  index: number;
}

const PricingCard = ({ tier, index }: PricingCardProps) => {
  const [showComingSoon, setShowComingSoon] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className={cn(
        "relative flex flex-col p-8 md:p-10 rounded-[3rem] bg-bg-card border transition-all duration-300",
        tier.highlighted
          ? "border-brand-primary/40 shadow-glow-teal scale-100 lg:scale-105"
          : "border-white/5 hover:border-brand-primary/20"
      )}
    >
      {/* Popular Pulse Glow */}
      {tier.highlighted && (
        <div className="absolute inset-0 bg-brand-primary/5 rounded-[3rem] animate-pulse pointer-events-none" />
      )}

      {/* Badge */}
      {tier.highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-brand-primary text-bg-base text-[10px] font-bold tracking-widest uppercase shadow-lg whitespace-nowrap">
          Most Popular
        </div>
      )}

      {/* Header */}
      <div className="text-center mb-8 relative z-10">
        <h3 className="text-xl md:text-2xl font-bold text-white mb-4">{tier.name}</h3>
        <div className="flex flex-col items-center justify-center">
           <span className="text-4xl md:text-5xl font-heading font-bold text-brand-primary tracking-tighter shadow-sm">
              ₹{tier.price}
           </span>
           <span className="text-xs font-medium text-white/40 mt-2 uppercase tracking-widest">
              / {tier.billingNote}
           </span>
        </div>
      </div>

      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

      {/* Features List */}
      <div className="flex-1 flex flex-col gap-4 mb-10 relative z-10">
        {tier.features.map((feature, i) => (
           <div key={i} className="flex items-start gap-3">
              <div className="mt-0.5">
                 {feature.included ? (
                    <div className="w-5 h-5 rounded-full bg-brand-primary/10 flex items-center justify-center border border-brand-primary/20">
                      <Check className="w-3 h-3 text-brand-primary" strokeWidth={3} />
                    </div>
                 ) : (
                    <div className="w-5 h-5 rounded-full flex items-center justify-center opacity-30">
                      <Minus className="w-3 h-3 text-white/50" />
                    </div>
                 )}
              </div>
              <span className={cn(
                 "text-sm",
                 feature.included ? "text-white/80 font-medium" : "text-white/30"
              )}>
                 {feature.text}
              </span>
           </div>
        ))}
      </div>

      {/* Action Button */}
      <div className="mt-auto relative z-10 flex flex-col items-center">
         <ComingSoonBadge isVisible={showComingSoon} onClose={() => setShowComingSoon(false)} />
         <GlowButton 
           variant={tier.highlighted ? "filled" : "outline"} 
           className="w-full text-base py-3.5"
           onClick={() => setShowComingSoon(true)}
         >
            {tier.ctaLabel}
         </GlowButton>
      </div>
    </motion.div>
  );
};

export default PricingCard;
