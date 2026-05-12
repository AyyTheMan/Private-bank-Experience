import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

// --- Button ---
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  icon,
  ...props 
}) => {
  const baseStyle = "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm tracking-wide";
  
  const variants = {
    // Primary: Black button, White text (High Contrast)
    primary: "bg-stone-900 text-stone-50 hover:bg-black shadow-[0_5px_15px_rgba(0,0,0,0.1)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.15)] hover:-translate-y-0.5",
    // Secondary: Light Grey button, Dark text
    secondary: "bg-stone-200 text-stone-800 hover:bg-stone-300",
    // Ghost: Transparent, Dark text
    ghost: "bg-transparent text-stone-500 hover:text-stone-900 hover:bg-stone-100",
    // Outline: Thin border
    outline: "border border-stone-300 text-stone-600 hover:border-stone-900 hover:text-stone-900 bg-transparent"
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props as any}
    >
      {icon && <span className="text-lg">{icon}</span>}
      {children}
    </motion.button>
  );
};

// --- Input ---
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, className = '', ...props }) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && <label className="text-xs font-semibold text-stone-500 uppercase tracking-wider ml-1">{label}</label>}
      <input 
        className={`w-full bg-stone-100/50 border-b-2 border-stone-200 px-4 py-3 text-stone-900 placeholder-stone-400 focus:outline-none focus:border-stone-900 focus:bg-white transition-colors duration-300 rounded-t-md ${className}`}
        {...props}
      />
    </div>
  );
};

// --- Card ---
interface CardProps extends HTMLMotionProps<"div"> {
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', hover = false, ...props }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={hover ? { y: -5, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" } : {}}
      // Light background (white/stone-50), subtle border (stone-200)
      className={`bg-white/80 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-stone-200/50 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};