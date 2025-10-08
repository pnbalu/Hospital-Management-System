import React from "react";
import { motion } from "framer-motion";
import { CalendarDays, BedDouble, FlaskConical, Syringe, Plus } from "lucide-react";
import { Card, Badge, Button } from "../../components/ui";

export const Dashboard: React.FC = () => {
  return (
    <div className="grid gap-6 grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
      <Card 
        title="Today at a Glance" 
        right={<Badge variant="success">Live</Badge>}
        className="xl:col-span-2"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { k: "Appointments", v: 36, change: "+12%", variant: "success" as const, icon: CalendarDays },
            { k: "Admitted", v: 92, change: "+5%", variant: "default" as const, icon: BedDouble },
            { k: "Pending Lab", v: 18, change: "-8%", variant: "warning" as const, icon: FlaskConical },
            { k: "Pending Rx", v: 9, change: "-15%", variant: "success" as const, icon: Syringe },
          ].map(({ k, v, change, variant, icon: Icon }) => (
            <motion.div
              key={k}
              whileHover={{ y: -4 }}
              className="rounded-xl border border-gray-200 dark:border-slate-700 bg-gradient-to-br from-white to-gray-50 dark:from-slate-800 dark:to-slate-900 p-4 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <Icon className="h-5 w-5 text-gray-400" />
                <Badge variant={variant}>{change}</Badge>
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-custom-blue mb-1">{v}</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{k}</div>
            </motion.div>
          ))}
        </div>
      </Card>
      
      <Card title="Bed Occupancy">
        <div className="space-y-3">
          {[
            { dept: "ICU", pct: 83, color: "from-danger-500 to-orange-500" },
            { dept: "Med/Surg", pct: 71, color: "from-warning-500 to-yellow-500" },
            { dept: "Pediatrics", pct: 64, color: "from-success-500 to-emerald-500" },
          ].map(({ dept, pct, color }) => (
            <div key={dept}>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-gray-700 dark:text-gray-300">{dept}</span>
                <span className="text-gray-500 dark:text-gray-400">{pct}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-700 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className={`h-2 rounded-full bg-gradient-to-r ${color}`}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>
      
      <Card title="Recent Alerts" highlight>
        <ul className="space-y-3">
          {[
            { icon: "⚠️", text: "CBC reagent low in Lab", variant: "warning" as const, time: "5m ago" },
            { icon: "⚠️", text: "Pharmacy stockout risk: Amoxicillin 500mg", variant: "danger" as const, time: "12m ago" },
            { icon: "ℹ️", text: "New claim EDI mapping deployed", variant: "default" as const, time: "1h ago" },
          ].map((alert, i) => (
            <motion.li 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 dark:bg-slate-800/50"
            >
              <span className="text-lg">{alert.icon}</span>
              <div className="flex-1">
                <div className="text-sm text-gray-700 dark:text-gray-300">{alert.text}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{alert.time}</div>
              </div>
            </motion.li>
          ))}
        </ul>
      </Card>
      
      <Card 
        title="Today's Appointments" 
        right={<Button variant="primary"><Plus className="h-4 w-4 mr-1"/>New</Button>}
        className="xl:col-span-2"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-slate-700">
                <th className="pb-3 font-medium">Time</th>
                <th className="pb-3 font-medium">Patient</th>
                <th className="pb-3 font-medium">Provider</th>
                <th className="pb-3 font-medium">Reason</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["08:30", "Aiden Lee", "Dr. Carter", "Follow-up", "Confirmed"],
                ["09:15", "Maya Singh", "Dr. Liu", "New consult", "Checked-in"],
                ["09:45", "Luis Garcia", "Dr. Patel", "Lab results", "Waiting"],
              ].map((r, i) => (
                <motion.tr 
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="border-t border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="py-3 text-gray-900 dark:text-gray-100">{r[0]}</td>
                  <td className="py-3 font-medium text-gray-900 dark:text-gray-100">{r[1]}</td>
                  <td className="py-3 text-gray-600 dark:text-gray-400">{r[2]}</td>
                  <td className="py-3 text-gray-600 dark:text-gray-400">{r[3]}</td>
                  <td className="py-3">
                    <Badge variant={i === 1 ? "success" : i === 2 ? "warning" : "default"}>
                      {r[4]}
                    </Badge>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      
      <Card title="My Tasks">
        <ul className="space-y-3">
          {[
            { task: "Sign 5 lab results", priority: "high" },
            { task: "Discharge summary for 3 patients", priority: "medium" },
            { task: "Approve 2 claims", priority: "low" },
          ].map((item, i) => (
            <motion.li 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-slate-800/50 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
              <span className="flex-1 text-sm text-gray-700 dark:text-gray-300">{item.task}</span>
              <Badge variant={item.priority === 'high' ? 'danger' : item.priority === 'medium' ? 'warning' : 'default'}>
                {item.priority}
              </Badge>
            </motion.li>
          ))}
        </ul>
      </Card>
    </div>
  );
};

