import React from "react";

export const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement>> = ({ 
  className = "", 
  children, 
  ...props 
}) => (
  <select 
    className={`w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-accent-500 focus:border-transparent transition-all ${className}`} 
    {...props}
  >
    {children}
  </select>
);

