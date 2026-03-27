// src/components/sections/AlertsSection.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Info, CheckCircle, Smartphone } from 'lucide-react';
import SectionLabel from '../ui/SectionLabel';
import SectionHeading from '../ui/SectionHeading';
import { cn } from '@/lib/utils';

const AlertsSection = () => {
  const alerts = [
    {
      icon: AlertTriangle,
      color: "text-red-500",
      borderColor: "border-red-500",
      title: "IAQI reached 187 — Exhauster auto-activated",
      detail: "Threshold: 150",
      time: "2 min ago"
    },
    {
      icon: Info,
      color: "text-amber-500",
      borderColor: "border-amber-500",
      title: "CO2 rising — 1,240 ppm detected",
      detail: "Normal limit: 1,000 ppm",
      time: "15 min ago"
    },
    {
      icon: CheckCircle,
      color: "text-green-500",
      borderColor: "border-green-500",
      title: "Alert cleared — Air quality restored",
      detail: "IAQI back to 98 (safe)",
      time: "1 hr ago"
    }
  ];

  return (
    <section id="alerts" className="relative py-24 md:py-32 bg-bg-base overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-brand-primary/[0.03] rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/3 pointer-events-none" />
      
      <div className="container mx-auto max-w-7xl px-6 relative z-10 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Left Column (Alerts List) */}
        <div className="flex flex-col lg:order-1 order-2">
          <SectionLabel label="Intelligent Alerts" />
          <SectionHeading 
            subtitle="Get instant push notifications on your phone whenever air quality breaches your safety limits. Act before the hidden threat affects you."
          >
            Know Before It Gets <span className="text-brand-primary drop-shadow-[0_0_8px_rgba(0,212,255,0.3)]">Dangerous</span>
          </SectionHeading>

          <div className="flex flex-col gap-4 mt-8">
            {alerts.map((alert, idx) => (
               <motion.div 
                 key={idx}
                 initial={{ opacity: 0, x: -30 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: idx * 0.15 }}
                 className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-bg-card border-l-[4px] border-white/5 hover:bg-bg-elevated transition-colors shadow-sm"
                 style={{ borderLeftColor: alert.borderColor.replace('border-', '') }}
               >
                  <div className="flex items-start md:items-center gap-4">
                     <div className={cn("p-2 rounded-xl bg-bg-elevated/50 flex flex-shrink-0 mt-1 md:mt-0")}>
                        <alert.icon className={cn("w-5 h-5", alert.color)} />
                     </div>
                     <div className="flex flex-col gap-1">
                        <span className="text-[15px] font-bold text-white tracking-tight">{alert.title}</span>
                        <span className="text-xs text-white/50">{alert.detail}</span>
                     </div>
                  </div>
                  <div className="text-[10px] font-bold text-white/30 uppercase tracking-widest pl-14 md:pl-0">
                     {alert.time}
                  </div>
               </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column (Phone Mockup) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring" }}
          className="relative mx-auto w-full max-w-[320px] lg:order-2 order-1"
        >
           {/* Phone Frame */}
           <div className="relative z-10 w-full aspect-[9/19] rounded-[3rem] bg-[#0A0F1A] border-[8px] border-[#1A2235] shadow-2xl overflow-hidden flex flex-col pt-12">
              {/* Dynamic Island / Notch Mockup */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#1A2235] rounded-b-xl" />
              
              {/* Wallpaper/Background */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#111827] to-[#0A0F1A]" />
              <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-48 h-48 bg-brand-primary/10 rounded-full blur-[40px] animate-pulse" />

              {/* Time */}
              <div className="relative z-20 flex justify-center mt-4 mb-10">
                 <span className="text-5xl font-heading font-medium text-white/90">09:41</span>
              </div>

              {/* Push Notification */}
              <motion.div 
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-20 mx-4 mt-auto mb-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-4 shadow-lg"
              >
                 <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                       <div className="w-5 h-5 rounded-md bg-brand-primary flex items-center justify-center">
                          <Smartphone className="w-3 h-3 text-bg-base" />
                       </div>
                       <span className="text-[11px] font-bold text-white/90 uppercase tracking-wider">AirSense AI</span>
                    </div>
                    <span className="text-[10px] text-white/50">now</span>
                 </div>
                 <p className="text-sm font-bold text-white mb-1 leading-snug">Danger: IAQI reached 187</p>
                 <p className="text-xs text-white/70 leading-relaxed">Threshold breached. Exhauster auto-activated. Check dashboard for details.</p>
              </motion.div>
           </div>
           
           {/* Glow behind phone */}
           <div className="absolute inset-0 bg-brand-primary/20 blur-3xl rounded-[3rem] -z-10 transform scale-90 translate-y-8" />
        </motion.div>

      </div>
    </section>
  );
};

export default AlertsSection;
