import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../utils';
import { Loader2 } from 'lucide-react';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'ghost';
  isLoading?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  type?: "button" | "submit" | "reset";
  [key: string]: any;
}

export const Button = ({ 
  children, 
  className, 
  variant = 'primary', 
  isLoading, 
  fullWidth,
  disabled,
  ...props 
}: ButtonProps) => {
  const baseStyles = "relative px-6 py-3 rounded-xl font-semibold transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-emerald-500 hover:bg-emerald-400 text-white shadow-lg shadow-emerald-500/20",
    secondary: "bg-slate-800 hover:bg-slate-700 text-white border border-slate-700",
    danger: "bg-red-500 hover:bg-red-400 text-white shadow-lg shadow-red-500/20",
    success: "bg-green-500 hover:bg-green-400 text-white shadow-lg shadow-green-500/20",
    ghost: "bg-transparent hover:bg-white/5 text-slate-400 hover:text-white",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={cn(baseStyles, variants[variant], fullWidth && "w-full", className)}
      disabled={isLoading || disabled}
      {...props}
    >
      {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </motion.button>
  );
};
