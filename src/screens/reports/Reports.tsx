import React from "react";
import { motion } from "framer-motion";
import { Card } from "../../components/ui";

export const Reports: React.FC = () => (
  <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
    <Card title="Bed Occupancy">
      <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">Overall 76% capacity</div>
      <div className="h-3 w-full rounded-full bg-gray-200 dark:bg-slate-700 overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "76%" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-3 rounded-full bg-gradient-to-r from-primary-500 to-accent-500"
        />
      </div>
      <div className="grid grid-cols-3 gap-3 mt-6">
        {[
          { label: "ICU", value: "83%" },
          { label: "Med/Surg", value: "71%" },
          { label: "Pediatrics", value: "64%" },
        ].map((item) => (
          <div key={item.label} className="text-center p-3 rounded-xl bg-gray-50 dark:bg-slate-800/50">
            <div className="text-2xl font-bold text-gray-900 dark:text-custom-blue">{item.value}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{item.label}</div>
          </div>
        ))}
      </div>
    </Card>
    
    <Card title="Lab TAT (hours)">
      <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
        Median 2.3h • 90th percentile 5.8h
      </div>
      <div className="flex items-end justify-between gap-2 h-32">
        {[2.1, 2.6, 1.8, 3.1, 2.9, 2.3, 2.8].map((v, i) => (
          <motion.div 
            key={i}
            initial={{ height: 0 }}
            animate={{ height: `${(v / 3.5) * 100}%` }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex-1 bg-gradient-to-t from-primary-500 to-accent-500 rounded-t-lg min-w-0"
          />
        ))}
      </div>
      <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
        <span>Mon</span>
        <span>Sun</span>
      </div>
    </Card>
    
    <Card title="A/R Aging">
      <ul className="space-y-3">
        {[
          { range: "0–30 days", amount: "$128,000", pct: 45 },
          { range: "31–60 days", amount: "$93,400", pct: 33 },
          { range: "61–90 days", amount: "$44,200", pct: 15 },
          { range: "90+ days", amount: "$21,300", pct: 7 },
        ].map((item, i) => (
          <motion.li 
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center justify-between"
          >
            <div className="flex-1">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-700 dark:text-gray-300">{item.range}</span>
                <span className="font-semibold text-gray-900 dark:text-custom-blue">{item.amount}</span>
              </div>
              <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-700 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${item.pct}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className={`h-2 rounded-full ${
                    i === 3 ? 'bg-gradient-to-r from-danger-500 to-orange-500' :
                    i === 2 ? 'bg-gradient-to-r from-warning-500 to-yellow-500' :
                    'bg-gradient-to-r from-success-500 to-emerald-500'
                  }`}
                />
              </div>
            </div>
          </motion.li>
        ))}
      </ul>
    </Card>
  </div>
);

