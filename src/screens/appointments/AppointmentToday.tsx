import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Calendar, Clock, User, FileText, Phone, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { Button, Card, Badge, Input } from "../../components/ui";

const todayAppointments = [
  { id: "apt1", time: "08:00", patient: "Aiden Lee", mrn: "MRN-0001", provider: "Dr. Sarah Carter", department: "Cardiology", reason: "Annual Physical", status: "confirmed", duration: "30min", phone: "(303) 555-0199" },
  { id: "apt2", time: "08:30", patient: "Maya Singh", mrn: "MRN-0002", provider: "Dr. Sarah Carter", department: "Cardiology", reason: "Follow-up - Hypertension", status: "checked-in", duration: "15min", phone: "(720) 555-0112" },
  { id: "apt3", time: "09:00", patient: "Luis Garcia", mrn: "MRN-0003", provider: "Dr. James Liu", department: "Neurology", reason: "Migraine Consultation", status: "in-progress", duration: "45min", phone: "(970) 555-0144" },
  { id: "apt4", time: "09:30", patient: "Emma Wilson", mrn: "MRN-0004", provider: "Dr. Priya Patel", department: "Endocrinology", reason: "Diabetes Management", status: "waiting", duration: "30min", phone: "(303) 555-0201" },
  { id: "apt5", time: "10:00", patient: "James Brown", mrn: "MRN-0005", provider: "Dr. Sarah Carter", department: "Cardiology", reason: "Chest Pain Evaluation", status: "confirmed", duration: "30min", phone: "(720) 555-0308" },
  { id: "apt6", time: "10:30", patient: "Sophia Davis", mrn: "MRN-0006", provider: "Dr. Michael Ross", department: "Orthopedics", reason: "Knee Pain", status: "no-show", duration: "20min", phone: "(970) 555-0425" },
  { id: "apt7", time: "11:00", patient: "Oliver Martinez", mrn: "MRN-0007", provider: "Dr. James Liu", department: "Neurology", reason: "Headache Follow-up", status: "completed", duration: "15min", phone: "(303) 555-0532" },
  { id: "apt8", time: "11:30", patient: "Isabella Johnson", mrn: "MRN-0008", provider: "Dr. Priya Patel", department: "Endocrinology", reason: "Thyroid Check", status: "confirmed", duration: "30min", phone: "(720) 555-0649" },
];

export const AppointmentToday: React.FC = () => {
  const [filter, setFilter] = useState<string>("all");

  const filteredAppointments = filter === "all" 
    ? todayAppointments 
    : todayAppointments.filter(apt => apt.status === filter);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle className="h-4 w-4" />;
      case "in-progress": return <Clock className="h-4 w-4" />;
      case "no-show": return <XCircle className="h-4 w-4" />;
      case "waiting": return <AlertCircle className="h-4 w-4" />;
      default: return <Calendar className="h-4 w-4" />;
    }
  };

  const getStatusVariant = (status: string): "success" | "warning" | "danger" | "default" => {
    switch (status) {
      case "completed": return "success";
      case "in-progress": return "warning";
      case "no-show": return "danger";
      case "waiting": return "warning";
      case "checked-in": return "success";
      default: return "default";
    }
  };

  const stats = {
    total: todayAppointments.length,
    completed: todayAppointments.filter(a => a.status === "completed").length,
    inProgress: todayAppointments.filter(a => a.status === "in-progress").length,
    waiting: todayAppointments.filter(a => a.status === "waiting").length,
    noShow: todayAppointments.filter(a => a.status === "no-show").length,
  };

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: "Total", value: stats.total, color: "from-blue-500 to-cyan-500", icon: Calendar },
          { label: "Completed", value: stats.completed, color: "from-green-500 to-emerald-500", icon: CheckCircle },
          { label: "In Progress", value: stats.inProgress, color: "from-amber-500 to-yellow-500", icon: Clock },
          { label: "Waiting", value: stats.waiting, color: "from-orange-500 to-red-500", icon: AlertCircle },
          { label: "No Show", value: stats.noShow, color: "from-red-500 to-pink-500", icon: XCircle },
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

      {/* Filters and Actions */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {[
            { key: "all", label: "All" },
            { key: "confirmed", label: "Confirmed" },
            { key: "checked-in", label: "Checked In" },
            { key: "in-progress", label: "In Progress" },
            { key: "waiting", label: "Waiting" },
            { key: "completed", label: "Completed" },
            { key: "no-show", label: "No Show" },
          ].map(({ key, label }) => (
            <Button
              key={key}
              variant={filter === key ? "primary" : "ghost"}
              onClick={() => setFilter(key)}
              className="whitespace-nowrap"
            >
              {label}
            </Button>
          ))}
        </div>
        <Button variant="primary">
          <Plus className="h-4 w-4 mr-2" />
          New Appointment
        </Button>
      </div>

      {/* Appointments List */}
      <div className="grid gap-4">
        {filteredAppointments.map((apt, i) => (
          <motion.div
            key={apt.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card>
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                {/* Time */}
                <div className="flex items-center gap-3 md:w-32">
                  <div className="p-2 rounded-lg bg-primary-50 dark:bg-primary-900/20">
                    <Clock className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-custom-blue">{apt.time}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{apt.duration}</div>
                  </div>
                </div>

                {/* Patient Info */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <User className="h-4 w-4 text-gray-400" />
                      <span className="font-medium text-gray-900 dark:text-custom-blue">{apt.patient}</span>
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">MRN: {apt.mrn}</div>
                  </div>

                  <div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      <strong>Provider:</strong> {apt.provider}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{apt.department}</div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <FileText className="h-4 w-4 text-gray-400" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{apt.reason}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                      <Phone className="h-3 w-3" />
                      {apt.phone}
                    </div>
                  </div>
                </div>

                {/* Status and Actions */}
                <div className="flex md:flex-col items-center gap-2 md:w-40">
                  <Badge variant={getStatusVariant(apt.status)} className="flex items-center gap-1">
                    {getStatusIcon(apt.status)}
                    <span className="capitalize">{apt.status.replace("-", " ")}</span>
                  </Badge>
                  <div className="flex gap-2 ml-auto md:ml-0">
                    <Button className="text-xs" variant="ghost">View</Button>
                    {apt.status === "confirmed" && (
                      <Button className="text-xs" variant="primary">Check In</Button>
                    )}
                    {apt.status === "waiting" && (
                      <Button className="text-xs" variant="primary">Start</Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredAppointments.length === 0 && (
        <Card>
          <div className="text-center py-12">
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue mb-2">
              No appointments found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              No appointments match the selected filter.
            </p>
          </div>
        </Card>
      )}
    </div>
  );
};

