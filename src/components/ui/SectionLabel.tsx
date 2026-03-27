// src/components/ui/SectionLabel.tsx
'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface SectionLabelProps {
  label: string;
  className?: string;
}

const SectionLabel = ({ label, className }: SectionLabelProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className={cn(
        'flex items-center gap-2 px-3 py-1 rounded-full border border-brand-primary/20 bg-brand-primary/5 w-fit mb-4',
        className
      )}
    >
      <div className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse shadow-glow-teal" />
      <span className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase text-brand-primary/80">
        {label}
      </span>
    </motion.div>
  );
};

export default SectionLabel;
