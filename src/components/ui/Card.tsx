import React from "react";
import { motion } from "framer-motion";

interface CardProps {
  className?: string;
  title?: string;
  right?: React.ReactNode;
  children?: React.ReactNode;
  highlight?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  className = "", 
  title, 
  right, 
  children, 
  highlight = false 
}) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className={`rounded-2xl border border-gray-200 dark:border-slate-700 shadow-xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl overflow-hidden ${
      highlight ? 'ring-2 ring-primary-500 dark:ring-accent-500' : ''
    } ${className}`}
  >
    {(title || right) && (
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-slate-700 bg-gradient-to-r from-gray-50/50 to-transparent dark:from-slate-900/50">
        <h3 className="font-semibold text-base text-gray-800 dark:text-gray-100">{title}</h3>
        <div>{right}</div>
      </div>
    )}
    <div className="p-6">{children}</div>
  </motion.div>
);

