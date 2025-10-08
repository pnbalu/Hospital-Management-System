import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Plus } from "lucide-react";
import { Button, Card, Input, Badge } from "../../components/ui";

const demoPatients = [
  { id: "p1", mrn: "MRN-0001", first_name: "Aiden", last_name: "Lee", dob: "1988-03-12", sex: "M", phone: "(303) 555-0199", status: "active" },
  { id: "p2", mrn: "MRN-0002", first_name: "Maya", last_name: "Singh", dob: "1995-11-02", sex: "F", phone: "(720) 555-0112", status: "active" },
  { id: "p3", mrn: "MRN-0003", first_name: "Luis", last_name: "Garcia", dob: "1977-07-21", sex: "M", phone: "(970) 555-0144", status: "active" },
];

export const PatientsList: React.FC = () => {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    if (!q) return demoPatients;
    return demoPatients.filter(p =>
      `${p.first_name} ${p.last_name} ${p.mrn}`.toLowerCase().includes(q.toLowerCase())
    );
  }, [q]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input 
            placeholder="Search by name or MRN..." 
            value={q} 
            onChange={e => setQ(e.target.value)} 
            className="pl-10" 
          />
        </div>
        <Button variant="primary">
          <Plus className="h-4 w-4 mr-2"/>
          Register Patient
        </Button>
      </div>
      
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-slate-700">
                <th className="pb-3 font-medium">MRN</th>
                <th className="pb-3 font-medium">Name</th>
                <th className="pb-3 font-medium">DOB</th>
                <th className="pb-3 font-medium">Sex</th>
                <th className="pb-3 font-medium">Phone</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {filtered.map((p, i) => (
                  <motion.tr 
                    key={p.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-t border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="py-4">
                      <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                        {p.mrn}
                      </span>
                    </td>
                    <td className="py-4 font-medium text-gray-900 dark:text-gray-100">
                      {p.first_name} {p.last_name}
                    </td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{p.dob}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{p.sex}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{p.phone}</td>
                    <td className="py-4">
                      <Badge variant="success">Active</Badge>
                    </td>
                    <td className="py-4 text-right">
                      <div className="flex gap-2 justify-end">
                        <Button className="text-xs" variant="ghost">View</Button>
                        <Button className="text-xs" variant="primary">New Encounter</Button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

