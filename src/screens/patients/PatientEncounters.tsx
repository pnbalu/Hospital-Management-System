import React from "react";
import { motion } from "framer-motion";
import { Plus, Eye, Edit2 } from "lucide-react";
import { Button, Card, Badge } from "../../components/ui";

const demoEncounters = [
  { id: "e1", date: "2025-01-15", type: "Office Visit", provider: "Dr. Sarah Carter", diagnosis: "Annual physical exam", status: "completed" },
  { id: "e2", date: "2024-12-10", type: "Lab Results Review", provider: "Dr. Sarah Carter", diagnosis: "Follow-up - Hypertension", status: "completed" },
  { id: "e3", date: "2025-01-20", type: "New Consult", provider: "Dr. James Liu", diagnosis: "Migraine evaluation", status: "in-progress" },
  { id: "e4", date: "2025-01-18", type: "Follow-up", provider: "Dr. Priya Patel", diagnosis: "Diabetes management", status: "completed" },
];

export const PatientEncounters: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Patient Encounters</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">View and manage patient visit history</p>
        </div>
        <Button variant="primary">
          <Plus className="h-4 w-4 mr-2" />
          New Encounter
        </Button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-slate-700">
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Type</th>
                <th className="pb-3 font-medium">Provider</th>
                <th className="pb-3 font-medium">Diagnosis</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {demoEncounters.map((encounter, i) => (
                <motion.tr
                  key={encounter.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-t border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="py-4 text-gray-900 dark:text-gray-100">{encounter.date}</td>
                  <td className="py-4 text-gray-600 dark:text-gray-400">{encounter.type}</td>
                  <td className="py-4 text-gray-600 dark:text-gray-400">{encounter.provider}</td>
                  <td className="py-4 text-gray-600 dark:text-gray-400">{encounter.diagnosis}</td>
                  <td className="py-4">
                    <Badge variant={encounter.status === 'completed' ? 'success' : 'warning'}>
                      {encounter.status}
                    </Badge>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex gap-2 justify-end">
                      <Button className="text-xs" variant="ghost">
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
                      <Button className="text-xs" variant="ghost">
                        <Edit2 className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

