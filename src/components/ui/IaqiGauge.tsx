// src/components/ui/IaqiGauge.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface IaqiGaugeProps {
  value: number;
  label: string;
  color: string;
  size?: number;
}

const IaqiGauge = ({ value, label, color, size = 200 }: IaqiGaugeProps) => {
  const [percentage, setPercentage] = useState(0);
  const radius = size * 0.4;
  const stroke = 12;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;

  useEffect(() => {
    // Animate to full value
    const timeout = setTimeout(() => {
      setPercentage(Math.min(value / 500, 1));
    }, 500);
    return () => clearTimeout(timeout);
  }, [value]);

  const strokeDashoffset = circumference - percentage * circumference;

  return (
    <div className="relative flex flex-col items-center justify-center" style={{ width: size, height: size }}>
      <svg
        height={size}
        width={size}
        className="transform -rotate-90"
      >
        {/* Background Circle */}
        <circle
          stroke="rgba(255, 255, 255, 0.05)"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={size / 2}
          cy={size / 2}
        />
        {/* Progress Circle */}
        <motion.circle
          stroke={color}
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference + ' ' + circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={size / 2}
          cy={size / 2}
          className="drop-shadow-[0_0_8px_rgba(0,212,255,0.4)]"
          style={{ stroke: color }}
        />
      </svg>
      
      {/* Center Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <motion.span 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-4xl font-heading font-bold text-white"
        >
          {value}
        </motion.span>
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="text-xs font-medium tracking-[0.2em] uppercase mt-1 px-2 py-0.5 rounded"
          style={{ color: color, backgroundColor: `${color}15` }}
        >
          {label}
        </motion.span>
      </div>
    </div>
  );
};

export default IaqiGauge;
