// src/components/ui/ComingSoonBadge.tsx
'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hammer } from 'lucide-react';

interface ComingSoonBadgeProps {
  isVisible: boolean;
  onClose: () => void;
}

const ComingSoonBadge = ({ isVisible, onClose }: ComingSoonBadgeProps) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
           initial={{ opacity: 0, y: 10, scale: 0.9 }}
           animate={{ opacity: 1, y: 0, scale: 1 }}
           exit={{ opacity: 0, y: 5, scale: 0.9 }}
           className="absolute z-20 left-1/2 -translate-x-1/2 top-[110%] w-max max-w-[200px] pointer-events-none"
        >
          <div className="bg-[#1A2235] border border-amber-500/30 rounded-lg p-3 shadow-2xl backdrop-blur-md">
            <div className="flex items-center gap-2 text-amber-500">
              <Hammer className="w-4 h-4 animate-bounce" />
              <span className="text-xs font-bold tracking-tight uppercase">Product Launching Soon!</span>
            </div>
            <p className="text-[10px] text-white/50 mt-1 leading-tight">
              We&apos;re putting the finishing touches on production.
            </p>
          </div>
          {/* Tooltip arrow */}
          <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#1A2235] border-t border-l border-amber-500/30 rotate-45" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ComingSoonBadge;
