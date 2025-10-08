import React, { useState } from "react";
import { motion } from "framer-motion";
import { LogOut, FileText, Pill, Calendar, Home, Plus, CheckCircle, Clock } from "lucide-react";
import { Button, Card, Badge, Input, Label, Select } from "../../components/ui";

const dischargeQueue = [
  {
    id: "d1",
    patient: "Oliver Martinez",
    mrn: "MRN-0007",
    room: "MS-412",
    unit: "Medical/Surgical",
    admittedDate: "2025-10-05",
    los: 3,
    provider: "Dr. Michael Ross",
    diagnosis: "Post-operative appendectomy",
    dischargeType: "Home",
    status: "ready",
    dischargeSummary: false,
    medicationReconciliation: true,
    followUp: true,
    transportationArranged: false,
  },
  {
    id: "d2",
    patient: "Luis Garcia",
    mrn: "MRN-0003",
    room: "MS-315",
    unit: "Medical/Surgical",
    admittedDate: "2025-10-06",
    los: 2,
    provider: "Dr. Priya Patel",
    diagnosis: "Diabetic ketoacidosis, resolved",
    dischargeType: "Home with home health",
    status: "pending-summary",
    dischargeSummary: false,
    medicationReconciliation: true,
    followUp: true,
    transportationArranged: true,
  },
  {
    id: "d3",
    patient: "Sophia Davis",
    mrn: "MRN-0006",
    room: "ICU-205",
    unit: "Intensive Care",
    admittedDate: "2025-10-04",
    los: 4,
    provider: "Dr. James Liu",
    diagnosis: "Septic shock, improving",
    dischargeType: "Transfer to Skilled Nursing Facility",
    status: "pending-placement",
    dischargeSummary: true,
    medicationReconciliation: true,
    followUp: true,
    transportationArranged: false,
  },
];

const recentDischarges = [
  {
    id: "rd1",
    patient: "Aiden Lee",
    mrn: "MRN-0001",
    room: "TELE-203",
    dischargedDate: "2025-10-08 11:30",
    los: 2,
    dischargeType: "Home",
    provider: "Dr. Sarah Carter",
  },
  {
    id: "rd2",
    patient: "Maya Singh",
    mrn: "MRN-0002",
    room: "MS-410",
    dischargedDate: "2025-10-07 16:45",
    los: 1,
    dischargeType: "Home",
    provider: "Dr. James Liu",
  },
];

export const DischargeProcess: React.FC = () => {
  const [view, setView] = useState<"queue" | "recent">("queue");
  const [showDischargeForm, setShowDischargeForm] = useState(false);

  const getStatusVariant = (status: string): "success" | "warning" | "danger" | "default" => {
    switch (status) {
      case "ready": return "success";
      case "pending-summary": return "warning";
      case "pending-placement": return "danger";
      default: return "default";
    }
  };

  const stats = {
    ready: dischargeQueue.filter(d => d.status === "ready").length,
    pendingSummary: dischargeQueue.filter(d => d.status === "pending-summary").length,
    pendingPlacement: dischargeQueue.filter(d => d.status === "pending-placement").length,
    dischargedToday: recentDischarges.length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Patient Discharge</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage patient discharge process and documentation</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Ready to Discharge", value: stats.ready, color: "from-green-500 to-emerald-500", icon: CheckCircle },
          { label: "Pending Summary", value: stats.pendingSummary, color: "from-amber-500 to-yellow-500", icon: FileText },
          { label: "Pending Placement", value: stats.pendingPlacement, color: "from-red-500 to-pink-500", icon: Clock },
          { label: "Discharged Today", value: stats.dischargedToday, color: "from-blue-500 to-cyan-500", icon: Home },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">{stat.label}</div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-custom-blue">{stat.value}</div>
                </div>
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>
                  <stat.icon className="h-5 w-5 text-custom-blue" />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* View Toggle */}
      <div className="flex gap-2">
        <Button
          variant={view === "queue" ? "primary" : "ghost"}
          onClick={() => setView("queue")}
        >
          Discharge Queue
        </Button>
        <Button
          variant={view === "recent" ? "primary" : "ghost"}
          onClick={() => setView("recent")}
        >
          Recent Discharges
        </Button>
      </div>

      {/* Discharge Queue */}
      {view === "queue" && (
        <div className="grid gap-4">
          {dischargeQueue.map((discharge, i) => (
            <motion.div
              key={discharge.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card>
                <div className="flex gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 shrink-0">
                    <LogOut className="h-6 w-6 text-custom-blue" />
                  </div>

                  <div className="flex-1 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold text-lg text-gray-900 dark:text-custom-blue">
                          {discharge.patient}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                            {discharge.mrn}
                          </span>
                          <Badge variant={getStatusVariant(discharge.status)}>
                            {discharge.status.replace("-", " ")}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Room: </span>
                        <span className="font-medium text-gray-900 dark:text-gray-100">{discharge.room}</span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Unit: </span>
                        <span className="text-gray-900 dark:text-gray-100">{discharge.unit}</span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">LOS: </span>
                        <span className="text-gray-900 dark:text-gray-100">{discharge.los} days</span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Provider: </span>
                        <span className="text-gray-900 dark:text-gray-100">{discharge.provider}</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-gray-50 dark:bg-slate-800/50">
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Diagnosis</div>
                      <div className="text-sm text-gray-700 dark:text-gray-300">{discharge.diagnosis}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        Discharge to: <span className="font-medium text-gray-700 dark:text-gray-300">{discharge.dischargeType}</span>
                      </div>
                    </div>

                    {/* Checklist */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      <div className={`flex items-center gap-2 text-xs p-2 rounded-lg ${
                        discharge.dischargeSummary 
                          ? 'bg-success-50 dark:bg-success-900/20 text-success-700 dark:text-success-400'
                          : 'bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400'
                      }`}>
                        {discharge.dischargeSummary ? <CheckCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                        <span>Summary</span>
                      </div>
                      <div className={`flex items-center gap-2 text-xs p-2 rounded-lg ${
                        discharge.medicationReconciliation 
                          ? 'bg-success-50 dark:bg-success-900/20 text-success-700 dark:text-success-400'
                          : 'bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400'
                      }`}>
                        {discharge.medicationReconciliation ? <CheckCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                        <span>Meds</span>
                      </div>
                      <div className={`flex items-center gap-2 text-xs p-2 rounded-lg ${
                        discharge.followUp 
                          ? 'bg-success-50 dark:bg-success-900/20 text-success-700 dark:text-success-400'
                          : 'bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400'
                      }`}>
                        {discharge.followUp ? <CheckCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                        <span>Follow-up</span>
                      </div>
                      <div className={`flex items-center gap-2 text-xs p-2 rounded-lg ${
                        discharge.transportationArranged 
                          ? 'bg-success-50 dark:bg-success-900/20 text-success-700 dark:text-success-400'
                          : 'bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400'
                      }`}>
                        {discharge.transportationArranged ? <CheckCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                        <span>Transport</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      {discharge.status === "ready" && (
                        <Button className="text-xs" variant="primary">
                          <LogOut className="h-3 w-3 mr-1" />
                          Discharge Patient
                        </Button>
                      )}
                      {discharge.status === "pending-summary" && (
                        <Button className="text-xs" variant="primary">
                          <FileText className="h-3 w-3 mr-1" />
                          Complete Summary
                        </Button>
                      )}
                      <Button className="text-xs" variant="ghost">
                        View Checklist
                      </Button>
                      <Button className="text-xs" variant="ghost">
                        Print Instructions
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Recent Discharges */}
      {view === "recent" && (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-slate-700">
                  <th className="pb-3 font-medium">Patient</th>
                  <th className="pb-3 font-medium">MRN</th>
                  <th className="pb-3 font-medium">Room</th>
                  <th className="pb-3 font-medium">Discharged</th>
                  <th className="pb-3 font-medium">LOS</th>
                  <th className="pb-3 font-medium">Discharge To</th>
                  <th className="pb-3 font-medium">Provider</th>
                </tr>
              </thead>
              <tbody>
                {recentDischarges.map((discharge, i) => (
                  <motion.tr
                    key={discharge.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-t border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="py-4 font-medium text-gray-900 dark:text-gray-100">
                      {discharge.patient}
                    </td>
                    <td className="py-4">
                      <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                        {discharge.mrn}
                      </span>
                    </td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{discharge.room}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{discharge.dischargedDate}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{discharge.los} days</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{discharge.dischargeType}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{discharge.provider}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};

