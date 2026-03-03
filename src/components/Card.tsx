import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const Card = ({ children, className, delay = 0 }: CardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        "bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl",
        className
      )}
    >
      {children}
    </motion.div>
  );
};
