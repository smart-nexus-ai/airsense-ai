// src/components/sections/HeroSection.tsx
'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { AppWindow, Play, Cpu, Sparkles, Activity, MapPin } from 'lucide-react';

import GlowButton from '../ui/GlowButton';
import SectionLabel from '../ui/SectionLabel';
import IaqiGauge from '../ui/IaqiGauge';

const HeroSection = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { 
        staggerChildren: 0.2, 
        delayChildren: 0.3 
      } 
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.7, 
        ease: "easeOut" as const
      } 
    }
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0"
          style={{ 
            backgroundImage: `radial-gradient(rgba(0, 212, 255, 0.05) 1px, transparent 1px)`,
            backgroundSize: '40px 40px' 
          }}
        />
        {/* Glow blob */}
        <div 
          className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-brand-primary/10 rounded-full blur-[120px] opacity-40 blur-3xl animate-pulse"
        />
      </div>

      <div className="container mx-auto max-w-7xl px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content (Text) */}
        <motion.div
           variants={containerVariants}
           initial="hidden"
           animate="visible"
           className="flex flex-col gap-6"
        >
          <SectionLabel label="Smart Air Monitoring Platform" />
          
          <motion.h1 
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold leading-[1.1] tracking-tight text-white mb-2"
          >
            Monitor Air Quality & <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-brand-primary to-[#0097A7] bg-clip-text text-transparent drop-shadow-sm">
              Environmental Data
            </span>
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-white/50 max-w-xl leading-relaxed"
          >
            AirSense AI empowers homes and research labs with scientific monitoring of up to 13 real-time environmental parameters across your space.
          </motion.p>

          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap gap-4 mt-4"
          >
            <GlowButton className="group flex items-center gap-2">
              <AppWindow className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Download App
            </GlowButton>
            <GlowButton 
              variant="outline" 
              className="group flex items-center gap-2"
              onClick={() => {
                document.querySelector('#dashboard')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <Play className="w-4 h-4 text-brand-primary" fill="currentColor" />
              View Demo
            </GlowButton>
          </motion.div>

          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4 mt-8"
          >
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-bg-card border border-white/5">
              <Cpu className="w-4 h-4 text-brand-primary" />
              <span className="text-sm font-medium text-white/70 tracking-wide">13 Sensors</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-bg-card border border-white/5">
              <Sparkles className="w-4 h-4 text-brand-primary/80" />
              <span className="text-sm font-medium text-white/70 tracking-wide">AI Powered</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-bg-card border border-white/5">
              <Activity className="w-4 h-4 text-brand-primary/60" />
              <span className="text-sm font-medium text-white/70 tracking-wide">Real-Time Sync</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Content (Dashboard Card) */}
        <motion.div
           initial={{ opacity: 0, x: 40, scale: 0.95 }}
           animate={{ opacity: 1, x: 0, scale: 1 }}
           transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
           className="relative"
        >
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 bg-bg-card/70 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-glow-teal-lg overflow-hidden group"
          >
            {/* Mockup Card Header */}
            <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-bg-elevated flex items-center justify-center border border-white/10">
                  <MapPin className="w-5 h-5 text-brand-primary/80" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white tracking-wide">New Delhi, India</h3>
                  <p className="text-[10px] text-white/40 font-medium tracking-widest uppercase">Living Room Prototype</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                 <div className="flex items-center gap-1.5 bg-green-500/10 text-green-400 px-2 py-1 rounded text-[10px] font-bold tracking-tighter uppercase border border-green-500/20">
                   <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                   Online
                 </div>
              </div>
            </div>

            {/* Gauge Row */}
            <div className="flex flex-col items-center py-4">
               <IaqiGauge 
                  value={419} 
                  label="Hazardous" 
                  color="#B71C1C" 
                  size={240} 
               />
            </div>

            {/* Metrics List */}
            <div className="space-y-4 mt-8">
               <div className="flex items-center justify-between p-4 rounded-2xl bg-bg-elevated/50 border border-white/5 transition-all hover:bg-bg-elevated/80 hover:border-brand-primary/20">
                  <span className="text-sm font-medium text-white/60">Air Quality Index</span>
                  <span className="text-lg font-bold text-[#B71C1C]">419 AQI</span>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-bg-elevated/50 border border-white/5 hover:bg-bg-elevated/80 transition-all">
                    <span className="text-xs font-medium text-white/40 block mb-1">Temperature</span>
                    <span className="text-lg font-bold text-white">24.7°C</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-bg-elevated/50 border border-white/5 hover:bg-bg-elevated/80 transition-all">
                    <span className="text-xs font-medium text-white/40 block mb-1">Humidity</span>
                    <span className="text-lg font-bold text-white">32.4%</span>
                  </div>
               </div>
            </div>

            {/* Particle Effects (Mock) */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-brand-primary/5 to-transparent pointer-events-none" />
          </motion.div>
          
          {/* Secondary Blob Overlay behind card for deeper depth */}
          <div className="absolute -inset-1 z-0 bg-gradient-to-r from-brand-primary/20 to-transparent blur-3xl opacity-20 -rotate-12 rounded-[3rem]" />
        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;
