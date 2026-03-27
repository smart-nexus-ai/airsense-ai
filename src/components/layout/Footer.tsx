// src/components/layout/Footer.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0A0F1A] border-t border-white/5 pt-16 pb-8 px-6">
      <div className="container mx-auto max-w-7xl">
        
        {/* Top Section - 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2.5 w-fit">
              <Image
                src="/android-chrome-192x192.png"
                alt="AirSense AI Logo"
                width={32}
                height={32}
                className="rounded-xl"
              />
              <span className="text-white font-bold text-lg tracking-tight">
                AirSense <span className="text-[#00D4FF]">AI</span>
              </span>
            </Link>
            
            <div>
              <p className="text-sm font-bold text-white mb-2">Monitor. Analyze. Breathe Easy.</p>
              <p className="text-sm text-white/50 leading-relaxed max-w-xs">
                Open-source IoT air quality platform built for smart homes and research labs.
              </p>
            </div>

            <div className="flex gap-4">
              <a href="https://github.com/firdous-rahaman" target="_blank" rel="noreferrer" className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 text-white/50 hover:bg-brand-primary/10 hover:text-brand-primary hover:border-brand-primary/30 border border-transparent transition-all">
                 GH
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 text-white/50 hover:bg-brand-primary/10 hover:text-brand-primary hover:border-brand-primary/30 border border-transparent transition-all">
                 IN
              </a>
            </div>
          </div>

          {/* Column 2: Product */}
          <div className="flex flex-col gap-4">
             <h4 className="text-xs font-bold uppercase tracking-widest text-white/30 mb-2">Product</h4>
             <Link href="/#features" className="text-sm text-white/60 hover:text-brand-primary transition-colors w-fit">Features</Link>
             <Link href="/#devices" className="text-sm text-white/60 hover:text-brand-primary transition-colors w-fit">Devices</Link>
             <Link href="/#dashboard" className="text-sm text-white/60 hover:text-brand-primary transition-colors w-fit">Dashboard</Link>
             <Link href="/#pricing" className="text-sm text-white/60 hover:text-brand-primary transition-colors w-fit">Pricing</Link>
             <Link href="/#download" className="text-sm text-brand-primary/80 hover:text-brand-primary transition-colors w-fit font-medium">Download App</Link>
          </div>

          {/* Column 3: Company */}
          <div className="flex flex-col gap-4">
             <h4 className="text-xs font-bold uppercase tracking-widest text-white/30 mb-2">Company</h4>
             <Link href="/#contact" className="text-sm text-white/60 hover:text-brand-primary transition-colors w-fit">Contact</Link>
             <a 
               href="https://firdous-rahaman.vercel.app/" 
               target="_blank" 
               rel="noopener noreferrer" 
               className="text-sm text-white/60 hover:text-brand-primary transition-colors w-fit flex items-center gap-1 group/ext"
             >
               Portfolio
               <ExternalLink className="w-3 h-3 opacity-50 group-hover/ext:opacity-100 transition-opacity" />
             </a>
          </div>

          {/* Column 4: Legal */}
          <div className="flex flex-col gap-4">
             <h4 className="text-xs font-bold uppercase tracking-widest text-white/30 mb-2">Legal</h4>
             <Link href="/privacy" className="text-sm text-white/60 hover:text-brand-primary transition-colors w-fit">Privacy Policy</Link>
             <Link href="/terms" className="text-sm text-white/60 hover:text-brand-primary transition-colors w-fit">Terms & Conditions</Link>
             <Link href="/cookies" className="text-sm text-white/60 hover:text-brand-primary transition-colors w-fit">Cookie Policy</Link>
          </div>

        </div>

        {/* Divider */}
        <div className="h-px w-full bg-white/5 mb-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40">
           <p>
             © {new Date().getFullYear()} AirSense AI. Built by{" "}
             <a href="https://firdous-rahaman.vercel.app/" 
                target="_blank" rel="noopener noreferrer"
                className="text-brand-primary hover:underline">
               Firdous Rahaman
             </a>
             , CGEC Coochbehar.
           </p>
           <p>Made with ❤️ in India 🇮🇳</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
