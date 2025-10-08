import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Bell, Moon, Sun, LogOut, User, Settings } from "lucide-react";
import { Button, Input } from "../ui";

interface Module {
  key: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  subs: readonly string[];
  color: string;
}

interface TopBarProps {
  moduleKey: string;
  sub: string;
  onSubChange: (s: string) => void;
  isDark: boolean;
  onThemeToggle: () => void;
  modules: readonly Module[];
}

const ThemeToggle: React.FC<{ isDark: boolean; onToggle: () => void }> = ({ isDark, onToggle }) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onToggle}
    className="p-2.5 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 text-custom-blue shadow-lg hover:shadow-xl transition-shadow"
    aria-label="Toggle theme"
  >
    <AnimatePresence mode="wait">
      {isDark ? (
        <motion.div
          key="sun"
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Sun className="h-4 w-4" />
        </motion.div>
      ) : (
        <motion.div
          key="moon"
          initial={{ rotate: 90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: -90, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Moon className="h-4 w-4" />
        </motion.div>
      )}
    </AnimatePresence>
  </motion.button>
);

export const TopBar: React.FC<TopBarProps> = ({ 
  moduleKey, 
  sub, 
  onSubChange, 
  isDark, 
  onThemeToggle,
  modules 
}) => {
  const mod = modules.find(m => m.key === moduleKey)!;
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    window.location.href = '/#login';
  };
  
  return (
    <div className="sticky top-0 z-20 glass dark:glass-dark border-b border-gray-200/50 dark:border-slate-700/50">
      <div className="flex items-center gap-3 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl bg-gradient-to-br ${mod.color} shadow-lg`}>
            <mod.icon className="h-5 w-5 text-custom-blue" />
          </div>
          <div>
            <div className="text-lg font-bold text-gray-900 dark:text-custom-blue">{mod.label}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Active workspace</div>
          </div>
        </div>
        
        <div className="hidden lg:flex gap-2 ml-6">
          {mod.subs.map(s => (
            <Button
              key={s}
              variant={s === sub ? 'primary' : 'ghost'}
              className="rounded-full"
              onClick={() => onSubChange(s)}
            >
              {s}
            </Button>
          ))}
        </div>
        
        <div className="ml-auto flex items-center gap-3">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Search patients, MRN, orders..." 
              className="pl-10 w-80 bg-gray-50 dark:bg-slate-900/50" 
            />
          </div>
          <ThemeToggle isDark={isDark} onToggle={onThemeToggle} />
          <div className="relative">
            <Button variant="ghost" aria-label="notifications" className="relative">
              <Bell className="h-4 w-4"/>
              <span className="absolute top-1 right-1 h-2 w-2 bg-danger-500 rounded-full ring-2 ring-white dark:ring-slate-800"></span>
            </Button>
          </div>
          <div className="hidden md:block relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition-colors"
            >
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-custom-blue text-sm font-bold">
                JD
              </div>
              <div className="text-sm">
                <div className="font-medium text-gray-900 dark:text-custom-blue">Dr. Jane Doe</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Physician</div>
              </div>
            </button>
            
            {/* User Dropdown Menu */}
            <AnimatePresence>
              {showUserMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-56 rounded-xl bg-white dark:bg-slate-800 shadow-lg border border-gray-200 dark:border-slate-700 py-2 z-50"
                >
                  <button
                    onClick={() => setShowUserMenu(false)}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 flex items-center gap-2"
                  >
                    <User className="h-4 w-4" />
                    Profile
                  </button>
                  <button
                    onClick={() => setShowUserMenu(false)}
                    className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 flex items-center gap-2"
                  >
                    <Settings className="h-4 w-4" />
                    Settings
                  </button>
                  <hr className="my-2 border-gray-200 dark:border-slate-700" />
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2 text-left text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      
      {/* mobile submenu */}
      <div className="lg:hidden flex gap-2 px-6 pb-4 overflow-x-auto">
        {mod.subs.map(s => (
          <Button
            key={s}
            variant={s === sub ? 'primary' : 'ghost'}
            className="whitespace-nowrap rounded-full"
            onClick={() => onSubChange(s)}
          >
            {s}
          </Button>
        ))}
      </div>
    </div>
  );
};

