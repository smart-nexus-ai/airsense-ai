// src/components/sections/HowItWorksSection.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Plug, Activity, Zap, ArrowRight } from 'lucide-react';
import SectionLabel from '../ui/SectionLabel';
import SectionHeading from '../ui/SectionHeading';


const HowItWorksSection = () => {
  const steps = [
    {
      num: '01',
      icon: Plug,
      title: "Connect",
      description: "Plug in your AirSense device. Open the app and provision via the built-in hotspot. Ready in under 60 seconds.",
      chip: "WiFi Provisioning"
    },
    {
      num: '02',
      icon: Activity,
      title: "Monitor",
      description: "Watch live data from up to 13 sensors update every 60 seconds directly on your mobile dashboard with real-time Firebase sync.",
      chip: "13 Sensor Params"
    },
    {
      num: '03',
      icon: Zap,
      title: "Automate",
      description: "Trigger exhauster and fan control automatically when IAQI exceeds your threshold. Night mode suppresses triggers while you sleep.",
      chip: "Auto Relay Control"
    }
  ];

  return (
    <section id="how-it-works" className="relative py-24 md:py-32 bg-[#0A0F1A] overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-full h-[400px] bg-brand-primary/[0.02] blur-[100px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      
      <div className="container mx-auto max-w-7xl px-6 relative z-10">
        
        {/* Header Content */}
        <div className="flex flex-col items-center text-center">
          <SectionLabel label="Simple Setup" />
          <SectionHeading 
            subtitle="Transform your space from uncontrolled to fully monitored and automated in less time than it takes to brew coffee."
            align="center"
          >
            Three Steps to <span className="text-brand-primary drop-shadow-[0_0_8px_rgba(0,212,255,0.3)]">Pure Air</span>
          </SectionHeading>
        </div>

        {/* Steps Container */}
        <div className="relative mt-20 flex flex-col md:flex-row gap-8 lg:gap-12">
          
          {/* Connecting Arrows (Desktop Only) */}
          <div className="hidden md:block absolute top-[60px] left-[15%] right-[15%] h-[2px] border-t-2 border-dashed border-brand-primary/20 -z-10" />

          {steps.map((step, idx) => (
             <motion.div 
               key={step.num}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6, delay: idx * 0.2 }}
               className="flex-1 relative group"
             >
                {/* Step Card Background */}
                <div className="relative h-full flex flex-col items-center text-center p-8 rounded-3xl bg-bg-card/50 border border-white/5 hover:bg-bg-elevated/50 hover:border-brand-primary/20 transition-all duration-300">
                   
                   {/* Watermark Number */}
                   <span className="absolute -top-6 -right-2 text-[120px] font-heading font-black text-white/[0.03] select-none leading-none z-0 transition-all duration-500 group-hover:scale-110 group-hover:text-brand-primary/[0.05]">
                     {step.num}
                   </span>
                   
                   {/* Icon Circular Reveal */}
                   <div className="relative z-10 w-20 h-20 mb-8 flex items-center justify-center rounded-full bg-bg-elevated/80 border border-white/10 group-hover:border-brand-primary/50 group-hover:bg-brand-primary/10 transition-colors duration-500">
                      <div className="absolute inset-0 rounded-full bg-brand-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <step.icon className="w-8 h-8 text-white/50 group-hover:text-brand-primary transition-colors duration-300" />
                   </div>

                   {/* Content */}
                   <div className="relative z-10 flex flex-col items-center">
                     <span className="text-[10px] text-brand-primary font-bold tracking-[0.2em] uppercase mb-4">
                       Step {step.num}
                     </span>
                     <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                     <p className="text-white/50 text-base leading-relaxed mb-8 max-w-[280px]">
                       {step.description}
                     </p>
                     
                     {/* Chip */}
                     <div className="mt-auto inline-flex px-4 py-1.5 rounded-full bg-brand-primary/5 border border-brand-primary/20 text-xs font-medium text-brand-primary/80 group-hover:text-brand-primary transition-colors uppercase tracking-widest whitespace-nowrap">
                       {step.chip}
                     </div>
                   </div>

                </div>

                {/* Mobile Arrows Between Steps */}
                {idx < steps.length - 1 && (
                  <div className="flex md:hidden justify-center my-6">
                     <ArrowRight className="w-6 h-6 text-brand-primary/30 rotate-90" />
                  </div>
                )}
             </motion.div>
          ))}
          
        </div>

      </div>
    </section>
  );
};

export default HowItWorksSection;
