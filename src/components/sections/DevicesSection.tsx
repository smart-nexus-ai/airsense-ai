// src/components/sections/DevicesSection.tsx
'use client';

import React, { useState } from 'react';
import SectionLabel from '../ui/SectionLabel';
import SectionHeading from '../ui/SectionHeading';
import ProductCard from '../ui/ProductCard';
import { products } from '@/data/devices';
import { motion } from 'framer-motion';
import GlowButton from '../ui/GlowButton';
import ProductDetailModal from '../modals/ProductDetailModal';
import { Product } from '@/types';

const DevicesSection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <section 
      id="devices" 
      className="relative py-24 md:py-32 bg-[#060B14] overflow-hidden"
    >
      <ProductDetailModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        product={selectedProduct} 
      />
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[600px] bg-brand-primary/[0.03] rounded-full blur-[180px] -rotate-12 pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-primary/10 to-transparent" />

      <div className="container mx-auto max-w-7xl px-6 relative z-10">
        
        {/* Header Content */}
        <div className="flex flex-col items-center text-center">
          <SectionLabel label="Precision Hardware" />
          <SectionHeading 
            subtitle="Choose the perfect AirSense AI device for your specific spatial monitoring needs."
            align="center"
          >
            Scientific Environmental <br className="hidden md:block" />
            <span className="text-brand-primary drop-shadow-[0_0_8px_rgba(0,212,255,0.4)]">Hardware Lineup</span>
          </SectionHeading>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 mt-20 items-stretch">
          {products.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              index={idx}
              onViewDetails={() => handleViewDetails(product)}
            />
          ))}
        </div>

        {/* Bottom Callout */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 p-8 md:p-12 rounded-[3.5rem] bg-bg-card border border-brand-primary/10 flex flex-col md:flex-row items-center justify-between gap-8 relative group overflow-hidden"
        >
          {/* Subtle glow border */}
          <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-brand-primary/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 origin-center" />
          
          <div className="max-w-2xl text-center md:text-left">
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-white mb-4 italic">
              Need a Custom Solution?
            </h3>
            <p className="text-white/50 text-base md:text-lg">
              We offer personalized sensor integration and bulk orders for research institutes, data centers, and multi-story offices.
            </p>
          </div>
          <GlowButton variant="outline" className="px-10 py-4 h-fit whitespace-nowrap">
            Contact Support
          </GlowButton>
        </motion.div>

      </div>
    </section>
  );
};

export default DevicesSection;
