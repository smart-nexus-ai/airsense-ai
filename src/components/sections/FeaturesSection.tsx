// src/components/sections/FeaturesSection.tsx
'use client';

import React from 'react';
import SectionLabel from '../ui/SectionLabel';
import SectionHeading from '../ui/SectionHeading';
import FeatureCard from '../ui/FeatureCard';
import { features } from '@/data/features';


const FeaturesSection = () => {
  return (
    <section 
      id="features" 
      className="relative py-24 md:py-32 bg-bg-base overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-primary/[0.02] rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-primary/[0.02] rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-6 relative z-10">
        {/* Header Content */}
        <div className="flex flex-col items-center text-center">
          <SectionLabel label="What We Offer" />
          <SectionHeading 
            subtitle="Explore our comprehensive suite of advanced indoor monitoring and automation capabilities."
            align="center"
          >
            Everything You Need <br className="hidden md:block" />
            <span className="text-brand-primary drop-shadow-[0_0_8px_rgba(0,212,255,0.4)]">To Monitor Your Air</span>
          </SectionHeading>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-16">
          {features.map((feature, idx) => (
            <FeatureCard
              key={feature.title}
              iconName={feature.icon}
              title={feature.title}
              description={feature.description}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
