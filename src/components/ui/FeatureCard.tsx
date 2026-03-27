// src/components/ui/FeatureCard.tsx
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import * as Icons from 'lucide-react';
import { cn } from '@/lib/utils';

interface FeatureCardProps {
  iconName: string;
  title: string;
  description: string;
  index: number;
}

const FeatureCard = ({ iconName, title, description, index }: FeatureCardProps) => {
  // Map icon name to LucideIcon component
  const IconComponent = Icons[iconName as keyof typeof Icons] as LucideIcon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className={cn(
        "relative group p-8 rounded-3xl bg-bg-card border border-white/5 transition-all duration-300",
        "hover:bg-bg-elevated hover:border-brand-primary/20",
        "before:absolute before:inset-0 before:rounded-3xl before:opacity-0 before:bg-gradient-to-br before:from-brand-primary/[0.03] before:to-transparent hover:before:opacity-100"
      )}
    >
      {/* Glow highlight on hover (left border) */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-brand-primary rounded-full group-hover:h-12 transition-all duration-500 shadow-glow-teal" />

      {/* Icon Container */}
      <div className="relative mb-6">
        <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-brand-primary/10 border border-brand-primary/20 group-hover:bg-brand-primary/20 group-hover:scale-110 transition-all duration-500">
          {IconComponent && <IconComponent className="w-6 h-6 text-brand-primary" />}
        </div>
        {/* Subtle glow behind icon */}
        <div className="absolute inset-0 w-12 h-12 bg-brand-primary/30 blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
      </div>

      {/* Content */}
      <h3 className="text-xl font-heading font-bold text-white mb-3 group-hover:text-brand-primary transition-colors duration-300">
        {title}
      </h3>
      <p className="text-white/50 leading-relaxed text-sm md:text-base">
        {description}
      </p>
    </motion.div>
  );
};

export default FeatureCard;
