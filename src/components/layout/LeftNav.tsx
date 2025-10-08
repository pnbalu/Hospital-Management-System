import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Badge } from "../ui";

interface Module {
  key: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  subs: readonly string[];
  color: string;
}

interface LeftNavProps {
  current: string;
  onChange: (k: string) => void;
  modules: readonly Module[];
}

export const LeftNav: React.FC<LeftNavProps> = ({ current, onChange, modules }) => (
  <aside className="hidden lg:flex lg:w-72 xl:w-80 h-screen sticky top-0 border-r border-gray-200/50 dark:border-slate-700/50 glass dark:glass-dark flex-col">
    <div className="p-6 border-b border-gray-200/50 dark:border-slate-700/50">
      <div className="flex items-center gap-3 mb-2">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary-600 to-accent-600 flex items-center justify-center shadow-lg">
          <Sparkles className="h-6 w-6 text-custom-blue" />
        </div>
        <div>
          <div className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
            MediCare
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">Hospital Management</div>
        </div>
      </div>
    </div>
    
    <nav className="flex-1 overflow-y-auto p-4 space-y-2">
      {modules.map(({ key, label, icon: Icon, color }) => {
        const isActive = current === key;
        return (
          <motion.button
            key={key}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onChange(key)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group ${
              isActive 
                ? `bg-gradient-to-r ${color} text-custom-blue shadow-lg` 
                : 'hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-700 dark:text-gray-300'
            }`}
          >
            <Icon className={`h-5 w-5 ${isActive ? '' : 'group-hover:scale-110 transition-transform'}`} />
            <span>{label}</span>
            {isActive && (
              <motion.div
                layoutId="activeIndicator"
                className="ml-auto h-2 w-2 rounded-full bg-white"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </motion.button>
        );
      })}
    </nav>
    
    <div className="p-6 border-t border-gray-200/50 dark:border-slate-700/50">
      <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center justify-between">
        <span>v1.0 • 2025</span>
        <Badge variant="success">Pro</Badge>
      </div>
    </div>
  </aside>
);

