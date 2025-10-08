import React, { useState } from "react";
import { motion } from "framer-motion";
import { Pill, Clock, AlertTriangle, CheckCircle, User, Calendar, FileText, Eye } from "lucide-react";
import { Button, Card, Badge } from "../../components/ui";

const prescriptionQueue = [
  {
    id: "rx1",
    rxNumber: "RX-2025-3001",
    patient: "Aiden Lee",
    mrn: "MRN-0001",
    medication: "Lisinopril 10mg",
    quantity: 30,
    directions: "Take 1 tablet by mouth daily",
    prescriber: "Dr. Sarah Carter",
    orderedDate: "2025-10-08 09:30",
    priority: "Routine",
    status: "pending",
    location: "Outpatient",
    refills: 3,
    daysSupply: 30,
  },
  {
    id: "rx2",
    rxNumber: "RX-2025-3002",
    patient: "Maya Singh",
    mrn: "MRN-0002",
    medication: "Sumatriptan 100mg",
    quantity: 9,
    directions: "Take 1 tablet at onset of migraine, may repeat after 2 hours",
    prescriber: "Dr. James Liu",
    orderedDate: "2025-10-08 10:15",
    priority: "Urgent",
    status: "verified",
    location: "Outpatient",
    refills: 2,
    daysSupply: 30,
  },
  {
    id: "rx3",
    rxNumber: "RX-2025-3003",
    patient: "Luis Garcia",
    mrn: "MRN-0003",
    medication: "Insulin Glargine 100 units/mL",
    quantity: 3,
    directions: "Inject 20 units subcutaneously at bedtime",
    prescriber: "Dr. Priya Patel",
    orderedDate: "2025-10-08 08:45",
    priority: "Stat",
    status: "filling",
    location: "Inpatient - MS-315",
    refills: 0,
    daysSupply: 30,
  },
  {
    id: "rx4",
    rxNumber: "RX-2025-3004",
    patient: "Emma Wilson",
    mrn: "MRN-0004",
    medication: "Ondansetron 4mg ODT",
    quantity: 12,
    directions: "Dissolve 1 tablet on tongue every 8 hours as needed for nausea",
    prescriber: "Dr. Michael Ross",
    orderedDate: "2025-10-08 11:00",
    priority: "Routine",
    status: "ready",
    location: "Inpatient - SURG-505",
    refills: 0,
    daysSupply: 3,
  },
  {
    id: "rx5",
    rxNumber: "RX-2025-3005",
    patient: "James Brown",
    mrn: "MRN-0005",
    medication: "Amoxicillin 500mg",
    quantity: 21,
    directions: "Take 1 capsule by mouth three times daily",
    prescriber: "Dr. Sarah Carter",
    orderedDate: "2025-10-08 07:30",
    priority: "Routine",
    status: "dispensed",
    location: "Outpatient",
    refills: 0,
    daysSupply: 7,
  },
];

export const PharmacyQueue: React.FC = () => {
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterLocation, setFilterLocation] = useState<string>("all");

  const filteredQueue = prescriptionQueue.filter(rx => {
    const statusMatch = filterStatus === "all" || rx.status === filterStatus;
    const locationMatch = filterLocation === "all" || 
      (filterLocation === "inpatient" && rx.location.includes("Inpatient")) ||
      (filterLocation === "outpatient" && rx.location === "Outpatient");
    return statusMatch && locationMatch;
  });

  const getStatusVariant = (status: string): "success" | "warning" | "danger" | "default" => {
    switch (status) {
      case "dispensed": return "success";
      case "ready": return "success";
      case "filling": return "warning";
      case "verified": return "warning";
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
    pending: prescriptionQueue.filter(r => r.status === "pending").length,
    verified: prescriptionQueue.filter(r => r.status === "verified").length,
    filling: prescriptionQueue.filter(r => r.status === "filling").length,
    ready: prescriptionQueue.filter(r => r.status === "ready").length,
    dispensed: prescriptionQueue.filter(r => r.status === "dispensed").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Pharmacy Queue</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage and process prescription orders</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: "Pending", value: stats.pending, color: "from-gray-500 to-slate-500", icon: Clock },
          { label: "Verified", value: stats.verified, color: "from-blue-500 to-cyan-500", icon: CheckCircle },
          { label: "Filling", value: stats.filling, color: "from-amber-500 to-yellow-500", icon: Pill },
          { label: "Ready", value: stats.ready, color: "from-green-500 to-emerald-500", icon: CheckCircle },
          { label: "Dispensed", value: stats.dispensed, color: "from-purple-500 to-pink-500", icon: CheckCircle },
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

      {/* Filters */}
      <div className="space-y-3">
        <div className="flex gap-2 overflow-x-auto pb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 py-2">Status:</span>
          {[
            { key: "all", label: "All" },
            { key: "pending", label: "Pending" },
            { key: "verified", label: "Verified" },
            { key: "filling", label: "Filling" },
            { key: "ready", label: "Ready" },
            { key: "dispensed", label: "Dispensed" },
          ].map(({ key, label }) => (
            <Button
              key={key}
              variant={filterStatus === key ? "primary" : "ghost"}
              onClick={() => setFilterStatus(key)}
              className="whitespace-nowrap"
            >
              {label}
            </Button>
          ))}
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 py-2">Location:</span>
          {[
            { key: "all", label: "All" },
            { key: "inpatient", label: "Inpatient" },
            { key: "outpatient", label: "Outpatient" },
          ].map(({ key, label }) => (
            <Button
              key={key}
              variant={filterLocation === key ? "primary" : "ghost"}
              onClick={() => setFilterLocation(key)}
              className="whitespace-nowrap"
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      {/* Prescription Queue */}
      <div className="grid gap-4">
        {filteredQueue.map((rx, i) => (
          <motion.div
            key={rx.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card highlight={rx.priority === "Stat"}>
              <div className="flex gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 shrink-0">
                  <Pill className="h-6 w-6 text-custom-blue" />
                </div>

                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-lg text-gray-900 dark:text-custom-blue">
                          {rx.medication}
                        </h4>
                        {rx.priority === "Stat" && (
                          <AlertTriangle className="h-5 w-5 text-danger-500" />
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                          {rx.rxNumber}
                        </span>
                        <Badge variant={getPriorityVariant(rx.priority)}>
                          {rx.priority}
                        </Badge>
                        <Badge variant={getStatusVariant(rx.status)}>
                          {rx.status}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-gray-50 dark:bg-slate-800/50">
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Directions</div>
                    <div className="text-sm text-gray-700 dark:text-gray-300">{rx.directions}</div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Patient: </span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {rx.patient}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Prescriber: </span>
                      <span className="text-gray-900 dark:text-gray-100">{rx.prescriber}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Quantity: </span>
                      <span className="text-gray-900 dark:text-gray-100">{rx.quantity}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Days Supply: </span>
                      <span className="text-gray-900 dark:text-gray-100">{rx.daysSupply} days</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Location: </span>
                      <span className="text-gray-900 dark:text-gray-100">{rx.location}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Refills: </span>
                      <Badge>{rx.refills} remaining</Badge>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Ordered: </span>
                      <span className="text-gray-900 dark:text-gray-100">{rx.orderedDate}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {rx.status === "pending" && (
                      <Button className="text-xs" variant="primary">
                        Verify Order
                      </Button>
                    )}
                    {rx.status === "verified" && (
                      <Button className="text-xs" variant="primary">
                        Start Filling
                      </Button>
                    )}
                    {rx.status === "filling" && (
                      <Button className="text-xs" variant="primary">
                        Mark Ready
                      </Button>
                    )}
                    {rx.status === "ready" && (
                      <Button className="text-xs" variant="primary">
                        Dispense
                      </Button>
                    )}
                    <Button className="text-xs" variant="ghost">
                      <Eye className="h-3 w-3 mr-1" />
                      View Details
                    </Button>
                    {rx.status !== "dispensed" && (
                      <Button className="text-xs" variant="ghost">
                        Hold/Cancel
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredQueue.length === 0 && (
        <Card>
          <div className="text-center py-12">
            <Pill className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue mb-2">
              No prescriptions found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              No prescriptions match the selected filters.
            </p>
          </div>
        </Card>
      )}
    </div>
  );
};

