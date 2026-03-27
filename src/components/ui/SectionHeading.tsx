// src/components/ui/SectionHeading.tsx
'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  children: React.ReactNode;
  subtitle?: string;
  className?: string;
  align?: 'left' | 'center';
}

const SectionHeading = ({ children, subtitle, className, align = 'left' }: SectionHeadingProps) => {
  return (
    <div className={cn(
      'flex flex-col gap-4 mb-12',
      align === 'center' ? 'items-center text-center' : 'items-start text-left',
      className
    )}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white tracking-tight leading-tight"
      >
        {children}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className={cn(
            "text-lg text-white/50 max-w-2xl",
            align === 'center' ? 'mx-auto' : ''
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};

export default SectionHeading;
