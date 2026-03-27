// src/components/sections/AiInsightsSection.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Wind, Droplets, AlertTriangle, ShieldCheck } from 'lucide-react';
import SectionLabel from '../ui/SectionLabel';
import SectionHeading from '../ui/SectionHeading';
import { cn } from '@/lib/utils';

const AiInsightsSection = () => {
  const insights = [
    {
      icon: AlertTriangle,
      color: "text-red-500",
      bgColor: "bg-red-500/10",
      borderColor: "border-red-500/20",
      title: "High IAQI Detected",
      description: "Air quality is hazardous. It is highly recommended to activate HVAC filtration and minimize outdoor air intake."
    },
    {
      icon: Wind,
      color: "text-amber-500",
      bgColor: "bg-amber-500/10",
      borderColor: "border-amber-500/20",
      title: "CO2 Elevating",
      description: "Concentration increasing in the living room. Consider forced ventilation to reduce drowsiness."
    },
    {
      icon: Droplets,
      color: "text-brand-primary",
      bgColor: "bg-brand-primary/10",
      borderColor: "border-brand-primary/20",
      title: "Humidity Optimization",
      description: "Optimizing bedroom moisture levels for better sleep and respiratory comfort."
    }
  ];

  return (
    <section id="ai-insights" className="relative py-24 md:py-32 bg-[#060B14] overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-primary/[0.02] rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      
      <div className="container mx-auto max-w-7xl px-6 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Text Column */}
        <div className="flex flex-col">
          <SectionLabel label="AI-Driven Insights" />
          <SectionHeading 
            subtitle="Our Braz-AI engine translates raw numbers into actionable health advice. Don't just watch the data — understand how it affects your performance and health."
          >
            Live Air <span className="text-brand-primary drop-shadow-[0_0_8px_rgba(0,212,255,0.3)]">Insights</span>
          </SectionHeading>

          <div className="flex flex-col gap-8 mt-4">
            {insights.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="flex items-start gap-5 group"
              >
                <div className={cn("p-4 rounded-2xl flex-shrink-0 transition-all duration-300", item.bgColor, item.borderColor, "border", "group-hover:scale-110")}>
                  <item.icon className={cn("w-6 h-6", item.color)} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-sm text-white/50 leading-relaxed max-w-md">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Insight Card Demo */}
        <motion.div
           initial={{ opacity: 0, x: 40 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="relative max-w-md mx-auto lg:ml-auto w-full"
        >
          <div className="absolute -inset-1 z-0 bg-gradient-to-r from-brand-primary/20 to-transparent blur-2xl opacity-30 rounded-[2.5rem]" />
          <div className="relative z-10 bg-[#111827] border-t-4 border-brand-primary rounded-3xl p-8 shadow-2xl flex flex-col gap-6">
            <div className="flex items-center gap-3 mb-2">
               <div className="w-10 h-10 rounded-xl bg-brand-primary/10 flex items-center justify-center border border-brand-primary/20">
                 <Brain className="w-5 h-5 text-brand-primary" />
               </div>
               <div>
                  <h3 className="text-sm font-bold text-white tracking-widest uppercase">Braz-AI Agent</h3>
                  <p className="text-[10px] text-brand-primary font-medium tracking-widest uppercase mt-0.5">Analyzing Data Stream...</p>
               </div>
            </div>

            <div className="flex flex-col gap-4">
              {insights.map((item, idx) => (
                 <motion.div 
                   key={idx}
                   initial={{ opacity: 0, x: 20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.5, delay: 0.5 + (idx * 0.2) }}
                   className={cn(
                     "p-5 rounded-2xl bg-bg-elevated/50 border-l-4 transition-all hover:bg-bg-elevated",
                     item.color.replace('text', 'border')
                   )}
                 >
                   <div className="flex items-center gap-3 mb-3">
                     <item.icon className={cn("w-4 h-4", item.color)} />
                     <span className="text-xs font-bold text-white uppercase tracking-wider">{item.title}</span>
                   </div>
                   <p className="text-xs text-white/60 leading-relaxed">
                     {item.description}
                   </p>
                 </motion.div>
              ))}
            </div>
            
            <div className="mt-2 flex items-center justify-center gap-2 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">
               <ShieldCheck className="w-3 h-3" /> System Secured
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default AiInsightsSection;
