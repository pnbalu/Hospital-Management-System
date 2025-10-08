import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, DollarSign } from "lucide-react";
import { Card, Badge } from "../../components/ui";

const arAging = [
  { range: "0-30 days", amount: 128000, count: 45, percentage: 45 },
  { range: "31-60 days", amount: 93400, count: 32, percentage: 33 },
  { range: "61-90 days", amount: 44200, count: 18, percentage: 15 },
  { range: "90+ days", amount: 21300, count: 12, percentage: 7 },
];

export const AccountsReceivable: React.FC = () => {
  const totalAR = arAging.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Accounts Receivable</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Monitor outstanding balances and aging</p>
        </div>
      </div>

      {/* Total AR */}
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Total A/R</div>
            <div className="text-4xl font-bold text-gray-900 dark:text-custom-blue">
              ${totalAR.toLocaleString()}
            </div>
          </div>
          <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-500 to-green-500">
            <DollarSign className="h-8 w-8 text-custom-blue" />
          </div>
        </div>
      </Card>

      {/* A/R Aging */}
      <Card title="A/R Aging">
        <div className="space-y-4">
          {arAging.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-700 dark:text-gray-300">{item.range}</span>
                <div className="flex items-center gap-3">
                  <span className="text-gray-500 dark:text-gray-400">{item.count} accounts</span>
                  <span className="font-semibold text-gray-900 dark:text-custom-blue">
                    ${item.amount.toLocaleString()}
                  </span>
                </div>
              </div>
              <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-700 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.percentage}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className={`h-2 rounded-full ${
                    i === 3 ? 'bg-gradient-to-r from-danger-500 to-orange-500' :
                    i === 2 ? 'bg-gradient-to-r from-warning-500 to-yellow-500' :
                    'bg-gradient-to-r from-success-500 to-emerald-500'
                  }`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </Card>
    </div>
  );
};

