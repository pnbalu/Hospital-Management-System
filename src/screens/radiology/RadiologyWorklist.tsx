import React, { useState } from "react";
import { motion } from "framer-motion";
import { Image as ImageIcon, Clock, AlertTriangle, CheckCircle, User, Calendar, Eye } from "lucide-react";
import { Button, Card, Badge } from "../../components/ui";

const imagingOrders = [
  {
    id: "img1",
    orderNumber: "RAD-2025-7001",
    patient: "Aiden Lee",
    mrn: "MRN-0001",
    examType: "Chest X-Ray PA and Lateral",
    modality: "X-Ray",
    bodyPart: "Chest",
    orderingProvider: "Dr. Sarah Carter",
    technologist: "RT Johnson",
    orderedDate: "2025-10-08 08:30",
    scheduledTime: "2025-10-08 10:00",
    priority: "Routine",
    status: "scheduled",
    location: "Radiology - Room 1",
    indication: "Pre-operative clearance",
  },
  {
    id: "img2",
    orderNumber: "RAD-2025-7002",
    patient: "Maya Singh",
    mrn: "MRN-0002",
    examType: "MRI Brain with and without contrast",
    modality: "MRI",
    bodyPart: "Brain",
    orderingProvider: "Dr. James Liu",
    technologist: "RT Martinez",
    orderedDate: "2025-10-08 09:15",
    scheduledTime: "2025-10-08 14:00",
    priority: "Urgent",
    status: "in-progress",
    location: "Radiology - MRI Suite",
    indication: "Severe headaches, rule out mass",
  },
  {
    id: "img3",
    orderNumber: "RAD-2025-7003",
    patient: "Luis Garcia",
    mrn: "MRN-0003",
    examType: "CT Abdomen/Pelvis with contrast",
    modality: "CT",
    bodyPart: "Abdomen/Pelvis",
    orderingProvider: "Dr. Priya Patel",
    technologist: "RT Williams",
    orderedDate: "2025-10-08 07:45",
    scheduledTime: "2025-10-08 09:00",
    priority: "Stat",
    status: "completed",
    location: "Radiology - CT Suite",
    indication: "Acute abdominal pain",
  },
  {
    id: "img4",
    orderNumber: "RAD-2025-7004",
    patient: "Emma Wilson",
    mrn: "MRN-0004",
    examType: "Ultrasound Abdomen Complete",
    modality: "Ultrasound",
    bodyPart: "Abdomen",
    orderingProvider: "Dr. Michael Ross",
    technologist: "Unassigned",
    orderedDate: "2025-10-08 10:30",
    scheduledTime: "2025-10-08 15:00",
    priority: "Routine",
    status: "pending",
    location: "Radiology - US Room",
    indication: "Right upper quadrant pain",
  },
];

export const RadiologyWorklist: React.FC = () => {
  const [filterModality, setFilterModality] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filteredOrders = imagingOrders.filter(order => {
    const modalityMatch = filterModality === "all" || order.modality === filterModality;
    const statusMatch = filterStatus === "all" || order.status === statusMatch;
    return modalityMatch && statusMatch;
  });

  const getStatusVariant = (status: string): "success" | "warning" | "danger" | "default" => {
    switch (status) {
      case "completed": return "success";
      case "in-progress": return "warning";
      case "scheduled": return "default";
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
    pending: imagingOrders.filter(o => o.status === "pending").length,
    scheduled: imagingOrders.filter(o => o.status === "scheduled").length,
    inProgress: imagingOrders.filter(o => o.status === "in-progress").length,
    completed: imagingOrders.filter(o => o.status === "completed").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Radiology Worklist</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage imaging orders and examinations</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Pending", value: stats.pending, color: "from-gray-500 to-slate-500", icon: Clock },
          { label: "Scheduled", value: stats.scheduled, color: "from-blue-500 to-cyan-500", icon: Calendar },
          { label: "In Progress", value: stats.inProgress, color: "from-amber-500 to-yellow-500", icon: ImageIcon },
          { label: "Completed", value: stats.completed, color: "from-green-500 to-emerald-500", icon: CheckCircle },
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
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 py-2">Modality:</span>
          {[
            { key: "all", label: "All" },
            { key: "X-Ray", label: "X-Ray" },
            { key: "CT", label: "CT" },
            { key: "MRI", label: "MRI" },
            { key: "Ultrasound", label: "Ultrasound" },
          ].map(({ key, label }) => (
            <Button
              key={key}
              variant={filterModality === key ? "primary" : "ghost"}
              onClick={() => setFilterModality(key)}
              className="whitespace-nowrap"
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      {/* Imaging Orders */}
      <div className="grid gap-4">
        {filteredOrders.map((order, i) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card highlight={order.priority === "Stat"}>
              <div className="flex gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 shrink-0">
                  <ImageIcon className="h-6 w-6 text-custom-blue" />
                </div>

                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-lg text-gray-900 dark:text-custom-blue">
                          {order.examType}
                        </h4>
                        {order.priority === "Stat" && (
                          <AlertTriangle className="h-5 w-5 text-danger-500" />
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                          {order.orderNumber}
                        </span>
                        <Badge variant={getPriorityVariant(order.priority)}>
                          {order.priority}
                        </Badge>
                        <Badge variant={getStatusVariant(order.status)}>
                          {order.status}
                        </Badge>
                        <Badge>{order.modality}</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-gray-50 dark:bg-slate-800/50">
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Clinical Indication</div>
                    <div className="text-sm text-gray-700 dark:text-gray-300">{order.indication}</div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Patient: </span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {order.patient} ({order.mrn})
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Provider: </span>
                      <span className="text-gray-900 dark:text-gray-100">{order.orderingProvider}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Scheduled: </span>
                      <span className="text-gray-900 dark:text-gray-100">{order.scheduledTime}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Technologist: </span>
                      <span className="text-gray-900 dark:text-gray-100">{order.technologist}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {order.status === "pending" && (
                      <Button className="text-xs" variant="primary">Schedule</Button>
                    )}
                    {order.status === "scheduled" && (
                      <Button className="text-xs" variant="primary">Start Exam</Button>
                    )}
                    {order.status === "in-progress" && (
                      <Button className="text-xs" variant="primary">Complete Exam</Button>
                    )}
                    {order.status === "completed" && (
                      <Button className="text-xs" variant="primary">Enter Report</Button>
                    )}
                    <Button className="text-xs" variant="ghost">View Order</Button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

