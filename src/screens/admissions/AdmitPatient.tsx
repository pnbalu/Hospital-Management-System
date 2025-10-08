import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus, BedDouble, User, Calendar, Clock, AlertCircle, FileText, Search } from "lucide-react";
import { Button, Card, Badge, Input, Label, Select } from "../../components/ui";

const pendingAdmissions = [
  {
    id: "pa1",
    patient: "Aiden Lee",
    mrn: "MRN-0001",
    age: 37,
    sex: "M",
    admitSource: "Emergency Department",
    admitType: "Emergency",
    diagnosis: "Acute chest pain, rule out MI",
    provider: "Dr. Sarah Carter",
    requestedDate: "2025-10-08",
    requestedTime: "14:30",
    priority: "High",
    status: "pending",
    insurance: "BlueCross PPO",
  },
  {
    id: "pa2",
    patient: "Emma Wilson",
    mrn: "MRN-0004",
    age: 45,
    sex: "F",
    admitSource: "Physician Office",
    admitType: "Elective",
    diagnosis: "Scheduled surgery - Cholecystectomy",
    provider: "Dr. Michael Ross",
    requestedDate: "2025-10-10",
    requestedTime: "07:00",
    priority: "Routine",
    status: "scheduled",
    insurance: "Aetna HMO",
  },
  {
    id: "pa3",
    patient: "James Brown",
    mrn: "MRN-0005",
    age: 62,
    sex: "M",
    admitSource: "Transfer from Outside Hospital",
    admitType: "Transfer",
    diagnosis: "Pneumonia with respiratory distress",
    provider: "Dr. Emily Johnson",
    requestedDate: "2025-10-08",
    requestedTime: "16:00",
    priority: "Urgent",
    status: "in-progress",
    insurance: "Medicare",
  },
];

const recentAdmissions = [
  {
    id: "ra1",
    patient: "Sophia Davis",
    mrn: "MRN-0006",
    room: "ICU-205",
    unit: "Intensive Care",
    admittedDate: "2025-10-08 08:30",
    diagnosis: "Septic shock",
    provider: "Dr. James Liu",
    status: "admitted",
  },
  {
    id: "ra2",
    patient: "Oliver Martinez",
    mrn: "MRN-0007",
    room: "MS-412",
    unit: "Med/Surg",
    admittedDate: "2025-10-07 16:15",
    diagnosis: "Post-operative monitoring",
    provider: "Dr. Michael Ross",
    status: "admitted",
  },
];

export const AdmitPatient: React.FC = () => {
  const [showAdmitForm, setShowAdmitForm] = useState(false);
  const [view, setView] = useState<"pending" | "recent">("pending");

  const stats = {
    pending: pendingAdmissions.filter(a => a.status === "pending").length,
    scheduled: pendingAdmissions.filter(a => a.status === "scheduled").length,
    inProgress: pendingAdmissions.filter(a => a.status === "in-progress").length,
    totalAdmitted: recentAdmissions.length,
  };

  const getPriorityVariant = (priority: string): "success" | "warning" | "danger" | "default" => {
    switch (priority) {
      case "High": return "danger";
      case "Urgent": return "warning";
      case "Routine": return "default";
      default: return "default";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Patient Admissions</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage patient admissions and bed assignments</p>
        </div>
        <Button variant="primary" onClick={() => setShowAdmitForm(!showAdmitForm)}>
          <Plus className="h-4 w-4 mr-2" />
          New Admission
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Pending", value: stats.pending, color: "from-orange-500 to-red-500", icon: AlertCircle },
          { label: "Scheduled", value: stats.scheduled, color: "from-blue-500 to-cyan-500", icon: Calendar },
          { label: "In Progress", value: stats.inProgress, color: "from-amber-500 to-yellow-500", icon: Clock },
          { label: "Total Admitted", value: stats.totalAdmitted, color: "from-green-500 to-emerald-500", icon: BedDouble },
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

      {/* Admission Form */}
      {showAdmitForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
        >
          <Card title="New Patient Admission" highlight>
            <form className="space-y-6">
              {/* Patient Information */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 dark:text-custom-blue mb-4">Patient Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <Label htmlFor="searchPatient">Search Patient</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input id="searchPatient" placeholder="Search by name or MRN..." className="pl-10" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="patientName">Patient Name *</Label>
                    <Input id="patientName" placeholder="Full name" required />
                  </div>
                  <div>
                    <Label htmlFor="mrn">MRN *</Label>
                    <Input id="mrn" placeholder="Medical Record Number" required />
                  </div>
                </div>
              </div>

              {/* Admission Details */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 dark:text-custom-blue mb-4">Admission Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="admitSource">Admit Source *</Label>
                    <Select id="admitSource" required>
                      <option value="">Select source...</option>
                      <option value="ed">Emergency Department</option>
                      <option value="office">Physician Office</option>
                      <option value="transfer">Transfer from Another Facility</option>
                      <option value="direct">Direct Admission</option>
                      <option value="observation">Observation to Inpatient</option>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="admitType">Admission Type *</Label>
                    <Select id="admitType" required>
                      <option value="">Select type...</option>
                      <option value="emergency">Emergency</option>
                      <option value="urgent">Urgent</option>
                      <option value="elective">Elective</option>
                      <option value="newborn">Newborn</option>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="attendingProvider">Attending Physician *</Label>
                    <Select id="attendingProvider" required>
                      <option value="">Select provider...</option>
                      <option value="carter">Dr. Sarah Carter</option>
                      <option value="liu">Dr. James Liu</option>
                      <option value="patel">Dr. Priya Patel</option>
                      <option value="ross">Dr. Michael Ross</option>
                      <option value="johnson">Dr. Emily Johnson</option>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="admitDate">Admit Date & Time *</Label>
                    <Input id="admitDate" type="datetime-local" required />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="diagnosis">Admitting Diagnosis *</Label>
                    <Input id="diagnosis" placeholder="Primary diagnosis for admission" required />
                  </div>
                </div>
              </div>

              {/* Bed Assignment */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 dark:text-custom-blue mb-4">Bed Assignment</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="unit">Unit *</Label>
                    <Select id="unit" required>
                      <option value="">Select unit...</option>
                      <option value="icu">Intensive Care Unit (ICU)</option>
                      <option value="medsurg">Medical/Surgical</option>
                      <option value="peds">Pediatrics</option>
                      <option value="maternity">Maternity</option>
                      <option value="psych">Psychiatry</option>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="room">Room Number</Label>
                    <Input id="room" placeholder="e.g., 301" />
                  </div>
                  <div>
                    <Label htmlFor="bed">Bed</Label>
                    <Input id="bed" placeholder="e.g., A" />
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <Button type="submit" variant="primary">
                  <Plus className="h-4 w-4 mr-2" />
                  Admit Patient
                </Button>
                <Button type="button" variant="ghost" onClick={() => setShowAdmitForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </Card>
        </motion.div>
      )}

      {/* View Toggle */}
      <div className="flex gap-2">
        <Button
          variant={view === "pending" ? "primary" : "ghost"}
          onClick={() => setView("pending")}
        >
          Pending Admissions
        </Button>
        <Button
          variant={view === "recent" ? "primary" : "ghost"}
          onClick={() => setView("recent")}
        >
          Recent Admissions
        </Button>
      </div>

      {/* Pending Admissions */}
      {view === "pending" && (
        <div className="grid gap-4">
          {pendingAdmissions.map((admission, i) => (
            <motion.div
              key={admission.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card>
                <div className="flex gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 shrink-0">
                    <BedDouble className="h-6 w-6 text-custom-blue" />
                  </div>

                  <div className="flex-1 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold text-lg text-gray-900 dark:text-custom-blue">
                          {admission.patient}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                            {admission.mrn}
                          </span>
                          <Badge variant={getPriorityVariant(admission.priority)}>
                            {admission.priority}
                          </Badge>
                          <Badge>{admission.status}</Badge>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Demographics: </span>
                        <span className="text-gray-900 dark:text-gray-100">
                          {admission.age}y, {admission.sex}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Type: </span>
                        <span className="text-gray-900 dark:text-gray-100">{admission.admitType}</span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Source: </span>
                        <span className="text-gray-900 dark:text-gray-100">{admission.admitSource}</span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Provider: </span>
                        <span className="text-gray-900 dark:text-gray-100">{admission.provider}</span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Insurance: </span>
                        <span className="text-gray-900 dark:text-gray-100">{admission.insurance}</span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Requested: </span>
                        <span className="text-gray-900 dark:text-gray-100">
                          {admission.requestedDate} {admission.requestedTime}
                        </span>
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-gray-50 dark:bg-slate-800/50">
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Admitting Diagnosis</div>
                      <div className="text-sm text-gray-700 dark:text-gray-300">{admission.diagnosis}</div>
                    </div>

                    <div className="flex gap-2">
                      <Button className="text-xs" variant="primary">
                        Assign Bed
                      </Button>
                      <Button className="text-xs" variant="ghost">
                        View Details
                      </Button>
                      <Button className="text-xs" variant="ghost">
                        Cancel Admission
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Recent Admissions */}
      {view === "recent" && (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-slate-700">
                  <th className="pb-3 font-medium">Patient</th>
                  <th className="pb-3 font-medium">MRN</th>
                  <th className="pb-3 font-medium">Room</th>
                  <th className="pb-3 font-medium">Unit</th>
                  <th className="pb-3 font-medium">Admitted</th>
                  <th className="pb-3 font-medium">Provider</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentAdmissions.map((admission, i) => (
                  <motion.tr
                    key={admission.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-t border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="py-4 font-medium text-gray-900 dark:text-gray-100">
                      {admission.patient}
                    </td>
                    <td className="py-4">
                      <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                        {admission.mrn}
                      </span>
                    </td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{admission.room}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{admission.unit}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{admission.admittedDate}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{admission.provider}</td>
                    <td className="py-4">
                      <Badge variant="success">{admission.status}</Badge>
                    </td>
                    <td className="py-4 text-right">
                      <div className="flex gap-2 justify-end">
                        <Button className="text-xs" variant="ghost">View Chart</Button>
                      </div>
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

