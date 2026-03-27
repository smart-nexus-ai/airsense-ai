// src/components/ui/ProductCard.tsx
'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Eye, ShoppingCart } from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';
import { Product } from '@/types';
import GlowButton from './GlowButton';
import ComingSoonBadge from './ComingSoonBadge';

interface ProductCardProps {
  product: Product;
  index: number;
  onViewDetails?: () => void;
}

const ProductCard = ({ product, index, onViewDetails }: ProductCardProps) => {
  const [showComingSoon, setShowComingSoon] = useState(false);
  const isHighlighted = product.badge === 'Most Popular';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      whileHover={{ y: -6 }}
      className={cn(
        "relative flex flex-col h-full rounded-[2.5rem] bg-bg-card border p-8 md:p-10 transition-all duration-500",
        isHighlighted 
          ? "border-brand-primary/40 shadow-glow-teal scale-[1.03] lg:scale-105" 
          : "border-white/5 hover:border-brand-primary/30 hover:shadow-glow-teal"
      )}
    >
      {/* Badge */}
      {product.badge && (
        <div className={cn(
          "absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-lg",
          product.badge === 'Most Popular' ? "bg-brand-primary text-bg-base" : "bg-amber-500 text-white"
        )}>
          {product.badge}
        </div>
      )}

      {/* Image Placeholder */}
      <div className="relative aspect-square w-full bg-bg-elevated/40 rounded-3xl overflow-hidden mb-8 border border-white/5 flex items-center justify-center group/img">
         <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-transparent pointer-events-none" />
         <div className="w-48 h-48 rounded-full bg-brand-primary/10 blur-[60px] animate-pulse group-hover/img:scale-125 transition-transform duration-700" />
         <div className="relative text-white font-heading font-bold text-lg opacity-40">
           {product.name}
         </div>
         {/* Labeling the image area */}
         <div className="absolute bottom-4 right-4 text-[10px] italic text-white/20 whitespace-nowrap">
           [ Device Mockup Placeholder ]
         </div>
      </div>

      {/* Title & Info */}
      <div className="flex-1 flex flex-col">
        <h3 className="text-2xl font-heading font-bold text-white mb-2">{product.name}</h3>
        <p className="text-sm text-white/50 mb-6 leading-relaxed line-clamp-2">
          {product.shortDescription}
        </p>

        {/* Price Tag */}
        <div className="flex items-baseline gap-2 mb-8">
           <span className="text-3xl font-heading font-bold text-brand-primary tracking-tight">
             {formatPrice(product.price)}
           </span>
           <span className="text-xs text-white/30 font-medium">/ One-time purchase</span>
        </div>

        {/* Specs Selection / Chips */}
        <div className="flex flex-wrap gap-2 mb-8">
           {Object.entries(product.specs).map(([key, val]) => (
              <div 
                key={key} 
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/5"
              >
                <span className="text-[10px] text-white/40 capitalize font-bold">{key}:</span>
                <span className="text-[10px] text-brand-primary/80 font-bold whitespace-nowrap uppercase tracking-tighter">
                  {val}
                </span>
              </div>
           ))}
        </div>

        {/* Feature List */}
        <div className="space-y-3 mb-10 overflow-hidden">
          {product.features.map((feature) => (
            <div key={feature} className="flex items-start gap-3 group/feat">
              <div className="mt-1 w-4 h-4 rounded-full bg-brand-primary/10 flex items-center justify-center group-hover/feat:bg-brand-primary/20 transition-colors">
                <Check className="w-2.5 h-2.5 text-brand-primary" strokeWidth={3} />
              </div>
              <span className="text-[13px] text-white/60 font-medium tracking-tight">
                {feature}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3 mt-auto relative">
        <ComingSoonBadge isVisible={showComingSoon} onClose={() => setShowComingSoon(false)} />
        <GlowButton variant="filled" className="w-full flex items-center justify-center gap-2 group" onClick={() => setShowComingSoon(true)}>
          <ShoppingCart className="w-4 h-4" />
          Buy Now
        </GlowButton>
        <GlowButton 
          variant="outline" 
          className="w-full flex items-center justify-center gap-2"
          onClick={onViewDetails}
        >
          <Eye className="w-4 h-4" />
          View Details
        </GlowButton>
      </div>
    </motion.div>
  );
};

export default ProductCard;
