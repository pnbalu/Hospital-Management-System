import React from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Button, Card, Badge } from "../../components/ui";

interface OrdersHubProps {
  sub: string;
}

export const OrdersHub: React.FC<OrdersHubProps> = ({ sub }) => {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card 
        title={`${sub} Orders`} 
        right={<Button variant="primary"><Plus className="h-4 w-4 mr-1"/>New Order</Button>}
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-slate-700">
                <th className="pb-3 font-medium">Order #</th>
                <th className="pb-3 font-medium">Patient</th>
                <th className="pb-3 font-medium">Priority</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 6 }).map((_, i) => (
                <motion.tr 
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-t border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="py-3">
                    <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                      {sub.slice(0,1)}-2025-{String(100 + i)}
                    </span>
                  </td>
                  <td className="py-3 text-gray-900 dark:text-gray-100">Demo Patient {i+1}</td>
                  <td className="py-3">
                    <Badge variant={i % 3 === 0 ? "danger" : "default"}>
                      {i % 3 === 0 ? "Urgent" : "Routine"}
                    </Badge>
                  </td>
                  <td className="py-3">
                    <Badge variant="warning">Pending</Badge>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      
      <Card title="Work Queue">
        <ul className="space-y-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.li 
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center justify-between p-4 border border-gray-200 dark:border-slate-700 rounded-xl bg-gradient-to-r from-white to-gray-50 dark:from-slate-800 dark:to-slate-900 hover:shadow-md transition-all"
            >
              <div>
                <div className="font-medium text-gray-900 dark:text-gray-100">Task #{i+1}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{sub} • 10m ago</div>
              </div>
              <Button variant="primary">Process</Button>
            </motion.li>
          ))}
        </ul>
      </Card>
    </div>
  );
};

