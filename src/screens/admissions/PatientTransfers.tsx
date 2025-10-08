import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRightLeft, BedDouble, AlertCircle, Clock, CheckCircle, Plus } from "lucide-react";
import { Button, Card, Badge } from "../../components/ui";

const transferRequests = [
  {
    id: "t1",
    patient: "Sophia Davis",
    mrn: "MRN-0006",
    currentRoom: "ICU-205",
    currentUnit: "Intensive Care",
    requestedRoom: "MS-308",
    requestedUnit: "Medical/Surgical",
    reason: "Patient stable, no longer requires ICU-level care",
    requestedBy: "Dr. James Liu",
    requestedDate: "2025-10-08 10:30",
    priority: "Routine",
    status: "pending",
    bedAvailable: true,
  },
  {
    id: "t2",
    patient: "Oliver Martinez",
    mrn: "MRN-0007",
    currentRoom: "MS-412",
    currentUnit: "Medical/Surgical",
    requestedRoom: "TELE-201",
    requestedUnit: "Telemetry",
    reason: "Cardiac monitoring required - new arrhythmia",
    requestedBy: "Dr. Sarah Carter",
    requestedDate: "2025-10-08 14:15",
    priority: "Urgent",
    status: "approved",
    bedAvailable: true,
  },
  {
    id: "t3",
    patient: "Emma Wilson",
    mrn: "MRN-0004",
    currentRoom: "SURG-505",
    currentUnit: "Surgical",
    requestedRoom: "MS-220",
    requestedUnit: "Medical/Surgical",
    reason: "Post-op recovery, step-down from surgical unit",
    requestedBy: "Dr. Michael Ross",
    requestedDate: "2025-10-08 08:00",
    priority: "Routine",
    status: "in-progress",
    bedAvailable: true,
  },
  {
    id: "t4",
    patient: "James Brown",
    mrn: "MRN-0005",
    currentRoom: "ED-12",
    currentUnit: "Emergency Department",
    requestedRoom: "ICU-210",
    requestedUnit: "Intensive Care",
    reason: "Respiratory failure, requires mechanical ventilation",
    requestedBy: "Dr. Emily Johnson",
    requestedDate: "2025-10-08 16:45",
    priority: "Stat",
    status: "pending",
    bedAvailable: false,
  },
];

const completedTransfers = [
  {
    id: "tc1",
    patient: "Luis Garcia",
    mrn: "MRN-0003",
    fromRoom: "ICU-203",
    toRoom: "MS-315",
    transferredDate: "2025-10-08 12:30",
    status: "completed",
  },
  {
    id: "tc2",
    patient: "Maya Singh",
    mrn: "MRN-0002",
    fromRoom: "MS-410",
    toRoom: "TELE-205",
    transferredDate: "2025-10-07 18:20",
    status: "completed",
  },
];

export const PatientTransfers: React.FC = () => {
  const [view, setView] = useState<"pending" | "completed">("pending");

  const getStatusVariant = (status: string): "success" | "warning" | "danger" | "default" => {
    switch (status) {
      case "completed": return "success";
      case "approved": return "success";
      case "in-progress": return "warning";
      case "pending": return "default";
      default: return "default";
    }
  };

  const getPriorityVariant = (priority: string): "success" | "warning" | "danger" | "default" => {
    switch (priority) {
      case "Stat": return "danger";
      case "Urgent": return "warning";
      case "Routine": return "default";
      default: return "default";
    }
  };

  const stats = {
    pending: transferRequests.filter(t => t.status === "pending").length,
    approved: transferRequests.filter(t => t.status === "approved").length,
    inProgress: transferRequests.filter(t => t.status === "in-progress").length,
    completed: completedTransfers.length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Patient Transfers</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage patient transfers between units and rooms</p>
        </div>
        <Button variant="primary">
          <Plus className="h-4 w-4 mr-2" />
          New Transfer Request
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Pending", value: stats.pending, color: "from-gray-500 to-slate-500" },
          { label: "Approved", value: stats.approved, color: "from-green-500 to-emerald-500" },
          { label: "In Progress", value: stats.inProgress, color: "from-amber-500 to-yellow-500" },
          { label: "Completed Today", value: stats.completed, color: "from-blue-500 to-cyan-500" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card>
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">{stat.label}</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-custom-blue">{stat.value}</div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* View Toggle */}
      <div className="flex gap-2">
        <Button
          variant={view === "pending" ? "primary" : "ghost"}
          onClick={() => setView("pending")}
        >
          Transfer Requests
        </Button>
        <Button
          variant={view === "completed" ? "primary" : "ghost"}
          onClick={() => setView("completed")}
        >
          Completed Transfers
        </Button>
      </div>

      {/* Transfer Requests */}
      {view === "pending" && (
        <div className="grid gap-4">
          {transferRequests.map((transfer, i) => (
            <motion.div
              key={transfer.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card highlight={transfer.priority === "Stat"}>
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-lg text-gray-900 dark:text-custom-blue">
                        {transfer.patient}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                          {transfer.mrn}
                        </span>
                        <Badge variant={getPriorityVariant(transfer.priority)}>
                          {transfer.priority}
                        </Badge>
                        <Badge variant={getStatusVariant(transfer.status)}>
                          {transfer.status}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Transfer Details */}
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-gray-50 to-transparent dark:from-slate-900/50">
                    {/* From */}
                    <div className="flex-1">
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Current Location</div>
                      <div className="font-semibold text-gray-900 dark:text-custom-blue">{transfer.currentRoom}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{transfer.currentUnit}</div>
                    </div>

                    {/* Arrow */}
                    <div className="p-2 rounded-lg bg-teal-500">
                      <ArrowRightLeft className="h-5 w-5 text-custom-blue" />
                    </div>

                    {/* To */}
                    <div className="flex-1">
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Requested Location</div>
                      <div className="font-semibold text-gray-900 dark:text-custom-blue">{transfer.requestedRoom}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">{transfer.requestedUnit}</div>
                      {!transfer.bedAvailable && (
                        <Badge variant="danger" className="mt-1">No Bed Available</Badge>
                      )}
                    </div>
                  </div>

                  {/* Reason */}
                  <div className="p-3 rounded-lg bg-gray-50 dark:bg-slate-800/50">
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Transfer Reason</div>
                    <div className="text-sm text-gray-700 dark:text-gray-300">{transfer.reason}</div>
                  </div>

                  {/* Metadata */}
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Requested By: </span>
                      <span className="text-gray-900 dark:text-gray-100">{transfer.requestedBy}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Requested: </span>
                      <span className="text-gray-900 dark:text-gray-100">{transfer.requestedDate}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    {transfer.status === "pending" && (
                      <>
                        <Button className="text-xs" variant="primary">
                          Approve Transfer
                        </Button>
                        <Button className="text-xs" variant="ghost">
                          Assign Different Bed
                        </Button>
                      </>
                    )}
                    {transfer.status === "approved" && (
                      <Button className="text-xs" variant="primary">
                        Complete Transfer
                      </Button>
                    )}
                    {transfer.status === "in-progress" && (
                      <Button className="text-xs" variant="primary">
                        Mark as Complete
                      </Button>
                    )}
                    <Button className="text-xs" variant="ghost">
                      Cancel Transfer
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Completed Transfers */}
      {view === "completed" && (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-slate-700">
                  <th className="pb-3 font-medium">Patient</th>
                  <th className="pb-3 font-medium">MRN</th>
                  <th className="pb-3 font-medium">From</th>
                  <th className="pb-3 font-medium">To</th>
                  <th className="pb-3 font-medium">Transferred</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {completedTransfers.map((transfer, i) => (
                  <motion.tr
                    key={transfer.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-t border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="py-4 font-medium text-gray-900 dark:text-gray-100">
                      {transfer.patient}
                    </td>
                    <td className="py-4">
                      <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                        {transfer.mrn}
                      </span>
                    </td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{transfer.fromRoom}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{transfer.toRoom}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{transfer.transferredDate}</td>
                    <td className="py-4">
                      <Badge variant="success">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        {transfer.status}
                      </Badge>
                    </td>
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

