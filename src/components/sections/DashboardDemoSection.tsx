// src/components/sections/DashboardDemoSection.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Activity, Brain, Wind, Thermometer, Droplets, Gauge } from 'lucide-react';
import SectionLabel from '../ui/SectionLabel';
import SectionHeading from '../ui/SectionHeading';
import IaqiGauge from '../ui/IaqiGauge';
import { cn } from '@/lib/utils';

const DashboardDemoSection = () => {
  // Simulated Live Data State
  const [data, setData] = useState({
    iaqi: 72,
    co2: 485,
    pm25: 22,
    no2: 34,
    temp: 27.4,
    humidity: 61,
    pressure: 1013,
  });

  // Relay statuses
  const [relays] = useState({
    exhauster: false,
    fan: true
  });

  // Simulated live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => ({
        iaqi: prev.iaqi + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 3),
        co2: prev.co2 + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 10),
        pm25: prev.pm25 + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 2),
        no2: prev.no2 + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 1),
        temp: parseFloat((prev.temp + (Math.random() > 0.5 ? 0.1 : -0.1)).toFixed(1)),
        humidity: prev.humidity + (Math.random() > 0.5 ? 1 : -1),
        pressure: prev.pressure + (Math.random() > 0.5 ? 1 : -1) * 0.1,
      }));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const getAqiColor = (val: number) => {
    if (val <= 50) return '#2E7D32';
    if (val <= 100) return '#F9A825';
    if (val <= 150) return '#E65100';
    return '#B71C1C';
  };

  const getAqiLabel = (val: number) => {
    if (val <= 50) return 'GOOD';
    if (val <= 100) return 'MODERATE';
    if (val <= 150) return 'SENSITIVE';
    return 'UNHEALTHY';
  };

  return (
    <section id="dashboard" className="relative py-24 md:py-32 bg-bg-base overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-brand-primary/[0.03] rounded-full blur-[150px] pointer-events-none" />
      
      <div className="container mx-auto max-w-7xl px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          <SectionLabel label="Dashboard" />
          <SectionHeading 
            subtitle="The scientific platform that translates air data into real-world insights."
            align="center"
          >
            Scientific <span className="text-brand-primary drop-shadow-sm">Dashboard</span>
          </SectionHeading>
        </div>

        {/* Dashboard Mockup Card */}
        <motion.div
           initial={{ opacity: 0, y: 40 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="mt-16 mx-auto max-w-5xl rounded-[3rem] bg-bg-card border border-white/10 shadow-glow-teal-lg overflow-hidden flex flex-col"
        >
          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between p-6 md:p-8 border-b border-white/5 bg-white/[0.02]">
             <div className="flex items-center gap-4 mb-4 sm:mb-0">
                <div className="w-12 h-12 rounded-2xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center">
                   <MapPin className="w-6 h-6 text-brand-primary" />
                </div>
                <div>
                   <h3 className="text-lg font-bold text-white tracking-tight leading-none">Living Room — New Delhi</h3>
                   <p className="text-xs text-brand-primary/60 font-medium tracking-widest uppercase mt-1">Status: Active Sensor Node</p>
                </div>
             </div>
             <div className="flex gap-3">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-[10px] font-bold text-green-400 tracking-tighter uppercase">
                   <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                   Sensor Online
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-[10px] font-bold text-green-400 tracking-tighter uppercase">
                   <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                   Control Online
                </div>
             </div>
          </div>

          <div className="flex flex-col lg:flex-row divide-y lg:divide-y-0 lg:divide-x divide-white/5">
             {/* Left Half: Gauge */}
             <div className="lg:w-2/5 p-10 flex flex-col items-center justify-center bg-white/[0.01]">
                <IaqiGauge 
                  value={data.iaqi} 
                  label={getAqiLabel(data.iaqi)} 
                  color={getAqiColor(data.iaqi)} 
                  size={300} 
                />
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                   <div className="px-4 py-2 rounded-2xl bg-white/5 border border-white/5 text-center">
                      <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest">Humidex</p>
                      <p className="text-lg font-bold text-white">29.1°C</p>
                   </div>
                   <div className="px-4 py-2 rounded-2xl bg-white/5 border border-white/5 text-center">
                      <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest">Last Update</p>
                      <p className="text-lg font-bold text-brand-primary">2m ago</p>
                   </div>
                </div>
             </div>

             {/* Right Half: Pollutant Grid */}
             <div className="lg:w-3/5 p-8 md:p-10 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 bg-white/[0.02]">
                {[
                   { name: 'CO2', value: data.co2, unit: 'ppm', status: 'Good', icon: Wind, color: 'text-green-400' },
                   { name: 'PM2.5', value: data.pm25, unit: 'µg/m³', status: 'Moderate', icon: Activity, color: 'text-amber-400' },
                   { name: 'NO2', value: data.no2, unit: 'ppb', status: 'Good', icon: Gauge, color: 'text-green-400' },
                   { name: 'Temperature', value: data.temp, unit: '°C', status: 'Optimal', icon: Thermometer, color: 'text-brand-primary' },
                   { name: 'Humidity', value: data.humidity, unit: '%', status: 'Ideal', icon: Droplets, color: 'text-brand-primary' },
                   { name: 'Pressure', value: data.pressure.toFixed(1), unit: 'hPa', status: 'Stable', icon: Activity, color: 'text-white/40' },
                ].map((item, idx) => (
                   <motion.div 
                     key={item.name}
                     initial={{ opacity: 0, scale: 0.95 }}
                     animate={{ opacity: 1, scale: 1 }}
                     transition={{ delay: 0.1 * idx }}
                     className="p-5 rounded-3xl bg-bg-elevated/40 border border-white/5 hover:border-brand-primary/20 transition-all group"
                   >
                      <div className="flex items-center justify-between mb-4">
                         <div className="p-2 rounded-xl bg-bg-elevated border border-white/10 group-hover:bg-brand-primary/10 transition-colors">
                            <item.icon className="w-4 h-4 text-white/40 group-hover:text-brand-primary transition-colors" />
                         </div>
                         <div className={cn("w-1.5 h-1.5 rounded-full", item.color.replace('text', 'bg'))} />
                      </div>
                      <p className="text-[10px] font-bold text-white/30 tracking-[0.15em] uppercase mb-1">{item.name}</p>
                      <div className="flex items-baseline gap-1">
                         <span className="text-xl md:text-2xl font-bold text-white tracking-tight">{item.value}</span>
                         <span className="text-[10px] font-bold text-white/20 uppercase">{item.unit}</span>
                      </div>
                   </motion.div>
                ))}
             </div>
          </div>

          {/* Bottom Bar: Control Strip + AI Insight */}
          <div className="p-8 border-t border-white/5 bg-white/[0.04] grid md:grid-cols-2 gap-8 items-center">
             <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-3">
                   <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Exhauster:</span>
                   <div className={cn(
                     "px-3 py-1 rounded-full text-[10px] font-bold tracking-tighter uppercase",
                     relays.exhauster ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-white/5 text-white/20 border border-white/5"
                   )}>
                      {relays.exhauster ? 'Running' : 'Offline'}
                   </div>
                </div>
                <div className="flex items-center gap-3">
                   <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Purifier:</span>
                   <div className={cn(
                     "px-3 py-1 rounded-full text-[10px] font-bold tracking-tighter uppercase",
                     relays.fan ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-white/5 text-white/20 border border-white/5"
                   )}>
                      {relays.fan ? 'Running' : 'Offline'}
                   </div>
                </div>
             </div>

             <motion.div 
               animate={{ x: [0, 5, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="flex items-start gap-4 p-4 rounded-2xl bg-brand-primary/5 border border-brand-primary/20"
             >
                <div className="p-2 rounded-xl bg-brand-primary/10 border border-brand-primary/20">
                   <Brain className="w-5 h-5 text-brand-primary" />
                </div>
                <div>
                   <p className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.2em] mb-1">AI Health Insight</p>
                   <p className="text-sm font-medium text-white/80 leading-snug">
                     Moderate IAQI detected. Ventilation recommended to lower CO2 levels for better sleep.
                   </p>
                </div>
             </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DashboardDemoSection;
