import React from "react";
import { motion } from "framer-motion";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'ghost';
}

export const Button: React.FC<ButtonProps> = ({ 
  className = "", 
  children, 
  variant = 'default',
  onClick,
  type,
  disabled
}) => {
  const variantStyles = {
    default: "bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200",
    primary: "bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-700 hover:to-accent-700 text-custom-blue border-transparent shadow-lg shadow-primary-500/30",
    ghost: "bg-transparent hover:bg-gray-100 dark:hover:bg-slate-800 border-transparent text-gray-700 dark:text-gray-200"
  };
  
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200 ${variantStyles[variant]} ${className}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
};

