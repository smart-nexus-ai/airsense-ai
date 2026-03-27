// src/components/ui/GlowButton.tsx
import React from 'react';
import { cn } from '@/lib/utils';

interface GlowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'filled' | 'outline' | 'ghost';
  className?: string;
  children: React.ReactNode;
}

const GlowButton = ({ variant = 'filled', className, children, ...props }: GlowButtonProps) => {
  return (
    <button
      className={cn(
        'relative px-6 py-2.5 rounded-full font-medium transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:pointer-events-none text-sm md:text-base',
        variant === 'filled' 
          ? 'bg-brand-primary text-bg-base shadow-glow-teal hover:shadow-glow-teal-lg hover:bg-[#0097A7] border-none' 
          : variant === 'outline'
            ? 'border border-brand-primary/50 text-brand-primary hover:bg-brand-primary/10 hover:shadow-glow-teal hover:border-brand-primary'
            : 'text-white/60 hover:text-white bg-transparent',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default GlowButton;
