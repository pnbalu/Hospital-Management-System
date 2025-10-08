import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus, ClipboardList, FlaskConical, ImageIcon, Pill, Calendar, User, AlertTriangle } from "lucide-react";
import { Button, Card, Badge } from "../../components/ui";

const medicalOrders = [
  {
    id: "o1",
    orderNumber: "ORD-2025-1001",
    dateTime: "2025-10-08 09:30",
    patient: "Aiden Lee",
    mrn: "MRN-0001",
    provider: "Dr. Sarah Carter",
    type: "Lab",
    category: "Laboratory",
    description: "CBC with differential, CMP, Lipid Panel",
    priority: "Routine",
    status: "pending",
    dueDate: "2025-10-08",
  },
  {
    id: "o2",
    orderNumber: "ORD-2025-1002",
    dateTime: "2025-10-08 10:15",
    patient: "Maya Singh",
    mrn: "MRN-0002",
    provider: "Dr. James Liu",
    type: "Radiology",
    category: "Imaging",
    description: "MRI Brain with and without contrast",
    priority: "Urgent",
    status: "in-progress",
    dueDate: "2025-10-08",
  },
  {
    id: "o3",
    orderNumber: "ORD-2025-1003",
    dateTime: "2025-10-08 08:45",
    patient: "Luis Garcia",
    mrn: "MRN-0003",
    provider: "Dr. Priya Patel",
    type: "Pharmacy",
    category: "Medication",
    description: "Metformin 500mg PO BID #60",
    priority: "Routine",
    status: "completed",
    dueDate: "2025-10-08",
  },
  {
    id: "o4",
    orderNumber: "ORD-2025-1004",
    dateTime: "2025-10-07 15:30",
    patient: "Emma Wilson",
    mrn: "MRN-0004",
    provider: "Dr. Michael Ross",
    type: "Lab",
    category: "Laboratory",
    description: "PT/INR, PTT",
    priority: "STAT",
    status: "in-progress",
    dueDate: "2025-10-07",
  },
  {
    id: "o5",
    orderNumber: "ORD-2025-1005",
    dateTime: "2025-10-07 14:00",
    patient: "James Brown",
    mrn: "MRN-0005",
    provider: "Dr. Sarah Carter",
    type: "Radiology",
    category: "Imaging",
    description: "Chest X-Ray PA and Lateral",
    priority: "Routine",
    status: "completed",
    dueDate: "2025-10-07",
  },
];

export const EMROrders: React.FC = () => {
  const [filterType, setFilterType] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filteredOrders = medicalOrders.filter(order => {
    const typeMatch = filterType === "all" || order.type === filterType;
    const statusMatch = filterStatus === "all" || order.status === filterStatus;
    return typeMatch && statusMatch;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "Lab": return <FlaskConical className="h-5 w-5 text-custom-blue" />;
      case "Radiology": return <ImageIcon className="h-5 w-5 text-custom-blue" />;
      case "Pharmacy": return <Pill className="h-5 w-5 text-custom-blue" />;
      default: return <ClipboardList className="h-5 w-5 text-custom-blue" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Lab": return "from-amber-500 to-yellow-500";
      case "Radiology": return "from-violet-500 to-purple-500";
      case "Pharmacy": return "from-pink-500 to-rose-500";
      default: return "from-gray-500 to-slate-500";
    }
  };

  const getStatusVariant = (status: string): "success" | "warning" | "danger" | "default" => {
    switch (status) {
      case "completed": return "success";
      case "in-progress": return "warning";
      case "pending": return "default";
      case "cancelled": return "danger";
      default: return "default";
    }
  };

  const getPriorityVariant = (priority: string): "success" | "warning" | "danger" | "default" => {
    switch (priority) {
      case "STAT": return "danger";
      case "Urgent": return "warning";
      case "Routine": return "default";
      default: return "default";
    }
  };

  const stats = {
    total: medicalOrders.length,
    pending: medicalOrders.filter(o => o.status === "pending").length,
    inProgress: medicalOrders.filter(o => o.status === "in-progress").length,
    completed: medicalOrders.filter(o => o.status === "completed").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Medical Orders</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage lab, radiology, and pharmacy orders</p>
        </div>
        <Button variant="primary">
          <Plus className="h-4 w-4 mr-2" />
          New Order
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total", value: stats.total, color: "from-blue-500 to-cyan-500" },
          { label: "Pending", value: stats.pending, color: "from-gray-500 to-slate-500" },
          { label: "In Progress", value: stats.inProgress, color: "from-amber-500 to-yellow-500" },
          { label: "Completed", value: stats.completed, color: "from-green-500 to-emerald-500" },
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

      {/* Filters */}
      <div className="space-y-3">
        <div className="flex gap-2 overflow-x-auto pb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 py-2">Type:</span>
          {[
            { key: "all", label: "All" },
            { key: "Lab", label: "Lab" },
            { key: "Radiology", label: "Radiology" },
            { key: "Pharmacy", label: "Pharmacy" },
          ].map(({ key, label }) => (
            <Button
              key={key}
              variant={filterType === key ? "primary" : "ghost"}
              onClick={() => setFilterType(key)}
              className="whitespace-nowrap"
            >
              {label}
            </Button>
          ))}
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 py-2">Status:</span>
          {[
            { key: "all", label: "All" },
            { key: "pending", label: "Pending" },
            { key: "in-progress", label: "In Progress" },
            { key: "completed", label: "Completed" },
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
      </div>

      {/* Orders List */}
      <div className="grid gap-4">
        {filteredOrders.map((order, i) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card>
              <div className="flex gap-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${getTypeColor(order.type)} shrink-0`}>
                  {getTypeIcon(order.type)}
                </div>

                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-base text-gray-900 dark:text-custom-blue">
                          {order.description}
                        </h4>
                        {order.priority === "STAT" && (
                          <AlertTriangle className="h-4 w-4 text-danger-500" />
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
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Patient: </span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {order.patient} ({order.mrn})
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Provider: </span>
                      <span className="text-gray-900 dark:text-gray-100">{order.provider}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Ordered: </span>
                      <span className="text-gray-900 dark:text-gray-100">{order.dateTime}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button className="text-xs" variant="ghost">View Details</Button>
                    {order.status === "pending" && (
                      <Button className="text-xs" variant="primary">Process</Button>
                    )}
                    {order.status !== "completed" && (
                      <Button className="text-xs" variant="ghost">Cancel</Button>
                    )}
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

