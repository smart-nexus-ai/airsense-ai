// src/components/modals/ProductDetailModal.tsx
'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Truck, ShieldCheck, Flag, Plus, Minus, ShoppingCart, Zap } from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';
import { Product } from '@/types';
import GlowButton from '../ui/GlowButton';

interface ProductDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
}

const ProductDetailModal = ({ isOpen, onClose, product }: ProductDetailModalProps) => {
  // Body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 lg:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto bg-bg-card rounded-[2.5rem] border border-brand-primary/20 shadow-glow-teal-lg flex flex-col md:flex-row no-scrollbar"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-10 p-2 rounded-full bg-bg-elevated/50 text-white/50 hover:text-white hover:bg-bg-elevated transition-colors border border-white/5"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Column — Visuals */}
            <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col items-center bg-bg-elevated/20 border-r border-white/5">
              <div className="relative group w-full aspect-square flex items-center justify-center rounded-[2.5rem] bg-bg-elevated/30 border border-white/5 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/10 to-transparent pointer-events-none" />
                <div className="w-64 h-64 rounded-full bg-brand-primary/10 blur-[80px] animate-pulse group-hover:scale-125 transition-transform duration-1000" />
                <div className="relative text-white font-heading font-bold text-3xl opacity-20 group-hover:opacity-40 transition-opacity">
                  {product.name}
                </div>
                
                {/* Coming Soon Ribbon */}
                <div className="absolute -top-1 -left-1 w-32 h-32 overflow-hidden">
                  <div className="absolute top-6 -left-8 w-40 py-1 bg-amber-500 text-white text-[10px] font-bold text-center -rotate-45 shadow-sm uppercase tracking-widest">
                    Coming Soon
                  </div>
                </div>
              </div>

              {/* Thumbnails (Mock) */}
              <div className="flex gap-4 mt-8 w-full">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex-1 aspect-square rounded-2xl bg-bg-elevated/40 border border-white/10 flex items-center justify-center text-[10px] text-white/20 font-bold uppercase transition-all hover:border-brand-primary/40 hover:bg-brand-primary/5 cursor-pointer">
                    View Angle {i}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column — Details */}
            <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                {product.badge && (
                  <span className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase",
                    product.badge === 'Most Popular' ? "bg-brand-primary text-bg-base" : "bg-amber-500 text-white"
                  )}>
                    {product.badge}
                  </span>
                )}
                <div className="flex items-center gap-1.5 text-amber-500">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-3 h-3 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-white/50">(24 reviews)</span>
                </div>
              </div>

              <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">{product.name}</h2>
              <div className="flex items-baseline gap-2 mb-8">
                 <span className="text-3xl font-heading font-bold text-brand-primary tracking-tight">
                   {formatPrice(product.price)}
                 </span>
                 <span className="text-sm text-white/30 font-medium tracking-wide">/ One-time purchase</span>
              </div>

              <div className="h-px w-full bg-white/5 mb-8" />

              <p className="text-base text-white/60 leading-relaxed mb-8">
                {product.shortDescription}
              </p>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-y-6 gap-x-8 mb-10">
                {Object.entries(product.specs).map(([key, val]) => (
                  <div key={key} className="flex flex-col gap-1">
                    <span className="text-[10px] text-white/30 font-bold uppercase tracking-[0.15em]">{key}</span>
                    <span className="text-sm font-semibold text-white/90">{val}</span>
                  </div>
                ))}
              </div>

              {/* Selector / UI Elements */}
              <div className="flex flex-wrap gap-8 mb-10">
                {/* Color Selector */}
                <div className="flex flex-col gap-3">
                  <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Color</span>
                  <div className="flex gap-2">
                    <button className="w-8 h-8 rounded-full bg-black border-2 border-brand-primary shadow-glow-teal ring-4 ring-brand-primary/10" />
                    <button className="w-8 h-8 rounded-full bg-white border border-white/10 hover:ring-2 hover:ring-white/20 transition-all" />
                  </div>
                </div>
                {/* Quantity */}
                <div className="flex flex-col gap-3">
                  <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Quantity</span>
                  <div className="flex items-center gap-4 px-3 py-1.5 rounded-full bg-bg-elevated/50 border border-white/5">
                    <button className="p-1 text-white/40 hover:text-white transition-colors"><Minus className="w-4 h-4" /></button>
                    <span className="text-sm font-bold text-white tabular-nums">1</span>
                    <button className="p-1 text-white/40 hover:text-white transition-colors"><Plus className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <GlowButton variant="filled" className="flex-1 flex items-center justify-center gap-2 group h-14 text-base">
                  <Zap className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Buy Now
                </GlowButton>
                <GlowButton variant="outline" className="flex-1 flex items-center justify-center gap-2 group h-14 text-base">
                  <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Add to Cart
                </GlowButton>
              </div>

              {/* Shipping info */}
              <div className="flex flex-wrap items-center gap-y-3 gap-x-6 pt-6 border-t border-white/5 mt-auto">
                 <div className="flex items-center gap-2 text-white/40 group hover:text-white/60 transition-colors">
                    <Truck className="w-4 h-4 text-brand-primary/60 group-hover:text-brand-primary transition-colors" />
                    <span className="text-[10px] font-bold tracking-widest uppercase">Free Shipping</span>
                 </div>
                 <div className="flex items-center gap-2 text-white/40 group hover:text-white/60 transition-colors">
                    <ShieldCheck className="w-4 h-4 text-brand-primary/60 group-hover:text-brand-primary transition-colors" />
                    <span className="text-[10px] font-bold tracking-widest uppercase">1 Year Warranty</span>
                 </div>
                 <div className="flex items-center gap-2 text-white/40 group hover:text-white/60 transition-colors">
                    <Flag className="w-4 h-4 text-brand-primary/60 group-hover:text-brand-primary transition-colors" />
                    <span className="text-[10px] font-bold tracking-widest uppercase">Made in India</span>
                 </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProductDetailModal;
