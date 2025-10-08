import React, { useState } from "react";
import { motion } from "framer-motion";
import { FlaskConical, Clock, AlertCircle, CheckCircle, TrendingUp, User, Calendar } from "lucide-react";
import { Button, Card, Badge } from "../../components/ui";

const pendingTests = [
  {
    id: "test1",
    orderNumber: "LAB-2025-6001",
    specimenId: "SPEC-2025-5001",
    patient: "Aiden Lee",
    mrn: "MRN-0001",
    testName: "Complete Blood Count (CBC)",
    department: "Hematology",
    priority: "Routine",
    status: "in-progress",
    orderedDate: "2025-10-08 08:15",
    expectedCompletion: "2025-10-08 12:00",
    assignedTo: "MLT Anderson",
    turnaroundTime: "4h",
    progress: 65,
  },
  {
    id: "test2",
    orderNumber: "LAB-2025-6002",
    specimenId: "SPEC-2025-5002",
    patient: "Maya Singh",
    mrn: "MRN-0002",
    testName: "Urinalysis with Microscopy",
    department: "Clinical Chemistry",
    priority: "Routine",
    status: "pending",
    orderedDate: "2025-10-08 09:45",
    expectedCompletion: "2025-10-08 11:45",
    assignedTo: "MLT Garcia",
    turnaroundTime: "2h",
    progress: 0,
  },
  {
    id: "test3",
    orderNumber: "LAB-2025-6003",
    specimenId: "SPEC-2025-5003",
    patient: "Luis Garcia",
    mrn: "MRN-0003",
    testName: "Arterial Blood Gas (ABG)",
    department: "Blood Gas",
    priority: "Stat",
    status: "in-progress",
    orderedDate: "2025-10-08 10:30",
    expectedCompletion: "2025-10-08 11:00",
    assignedTo: "MLT Thompson",
    turnaroundTime: "30min",
    progress: 80,
  },
  {
    id: "test4",
    orderNumber: "LAB-2025-6004",
    specimenId: "SPEC-2025-5004",
    patient: "Emma Wilson",
    mrn: "MRN-0004",
    testName: "PT/INR, PTT",
    department: "Coagulation",
    priority: "Urgent",
    status: "quality-check",
    orderedDate: "2025-10-08 07:30",
    expectedCompletion: "2025-10-08 09:30",
    assignedTo: "MLT Wilson",
    turnaroundTime: "2h",
    progress: 95,
  },
  {
    id: "test5",
    orderNumber: "LAB-2025-6005",
    specimenId: "SPEC-2025-5005",
    patient: "Sophia Davis",
    mrn: "MRN-0006",
    testName: "Blood Culture x2",
    department: "Microbiology",
    priority: "Stat",
    status: "pending",
    orderedDate: "2025-10-08 11:00",
    expectedCompletion: "2025-10-08 11:30",
    assignedTo: "MLT Rodriguez",
    turnaroundTime: "30min",
    progress: 0,
  },
];

export const PendingTests: React.FC = () => {
  const [filterPriority, setFilterPriority] = useState<string>("all");
  const [filterDepartment, setFilterDepartment] = useState<string>("all");

  const filteredTests = pendingTests.filter(test => {
    const priorityMatch = filterPriority === "all" || test.priority === filterPriority;
    const deptMatch = filterDepartment === "all" || test.department === filterDepartment;
    return priorityMatch && deptMatch;
  });

  const getStatusVariant = (status: string): "success" | "warning" | "danger" | "default" => {
    switch (status) {
      case "quality-check": return "success";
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
    total: pendingTests.length,
    stat: pendingTests.filter(t => t.priority === "Stat").length,
    urgent: pendingTests.filter(t => t.priority === "Urgent").length,
    overdue: 0,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Pending Tests</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Monitor tests in progress and workload</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Pending", value: stats.total, color: "from-blue-500 to-cyan-500", icon: FlaskConical },
          { label: "STAT Orders", value: stats.stat, color: "from-red-500 to-pink-500", icon: AlertCircle },
          { label: "Urgent", value: stats.urgent, color: "from-amber-500 to-yellow-500", icon: Clock },
          { label: "Overdue", value: stats.overdue, color: "from-orange-500 to-red-500", icon: TrendingUp },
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
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 py-2">Priority:</span>
          {[
            { key: "all", label: "All" },
            { key: "Stat", label: "STAT" },
            { key: "Urgent", label: "Urgent" },
            { key: "Routine", label: "Routine" },
          ].map(({ key, label }) => (
            <Button
              key={key}
              variant={filterPriority === key ? "primary" : "ghost"}
              onClick={() => setFilterPriority(key)}
              className="whitespace-nowrap"
            >
              {label}
            </Button>
          ))}
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 py-2">Department:</span>
          {[
            { key: "all", label: "All" },
            { key: "Hematology", label: "Hematology" },
            { key: "Clinical Chemistry", label: "Chemistry" },
            { key: "Microbiology", label: "Microbiology" },
            { key: "Blood Gas", label: "Blood Gas" },
          ].map(({ key, label }) => (
            <Button
              key={key}
              variant={filterDepartment === key ? "primary" : "ghost"}
              onClick={() => setFilterDepartment(key)}
              className="whitespace-nowrap"
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      {/* Test List */}
      <div className="grid gap-4">
        {filteredTests.map((test, i) => (
          <motion.div
            key={test.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card highlight={test.priority === "Stat"}>
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-lg text-gray-900 dark:text-custom-blue">
                        {test.testName}
                      </h4>
                      {test.priority === "Stat" && (
                        <AlertTriangle className="h-5 w-5 text-danger-500" />
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                        {test.orderNumber}
                      </span>
                      <Badge variant={getPriorityVariant(test.priority)}>
                        {test.priority}
                      </Badge>
                      <Badge variant={getStatusVariant(test.status)}>
                        {test.status.replace("-", " ")}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Patient: </span>
                    <span className="font-medium text-gray-900 dark:text-gray-100">
                      {test.patient} ({test.mrn})
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Department: </span>
                    <span className="text-gray-900 dark:text-gray-100">{test.department}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Assigned To: </span>
                    <span className="text-gray-900 dark:text-gray-100">{test.assignedTo}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">TAT: </span>
                    <span className="text-gray-900 dark:text-gray-100">{test.turnaroundTime}</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-gray-500 dark:text-gray-400">Test Progress</span>
                    <span className="font-medium text-gray-700 dark:text-gray-300">{test.progress}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-700 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${test.progress}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-2 rounded-full ${
                        test.progress >= 90
                          ? "bg-gradient-to-r from-green-500 to-emerald-500"
                          : test.progress >= 50
                          ? "bg-gradient-to-r from-amber-500 to-yellow-500"
                          : "bg-gradient-to-r from-blue-500 to-cyan-500"
                      }`}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <Clock className="h-4 w-4" />
                    <span>Expected: {test.expectedCompletion}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  {test.status === "pending" && (
                    <Button className="text-xs" variant="primary">
                      Start Test
                    </Button>
                  )}
                  {test.status === "in-progress" && (
                    <Button className="text-xs" variant="primary">
                      Update Progress
                    </Button>
                  )}
                  {test.status === "quality-check" && (
                    <Button className="text-xs" variant="primary">
                      Approve Results
                    </Button>
                  )}
                  <Button className="text-xs" variant="ghost">
                    View Specimen
                  </Button>
                  <Button className="text-xs" variant="ghost">
                    View Protocol
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

