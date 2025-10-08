import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus, FlaskConical, Droplets, Scan, MapPin, Clock, AlertTriangle, CheckCircle, User } from "lucide-react";
import { Button, Card, Badge, Input, Label, Select } from "../../components/ui";

const specimens = [
  {
    id: "spec1",
    specimenId: "SPEC-2025-5001",
    patient: "Aiden Lee",
    mrn: "MRN-0001",
    specimenType: "Blood - Venous",
    tests: "CBC, CMP, Lipid Panel",
    collectedBy: "Phlebotomist Johnson",
    collectedDate: "2025-10-08 08:15",
    receivedDate: "2025-10-08 08:30",
    location: "Lab - Hematology",
    priority: "Routine",
    status: "received",
    orderingProvider: "Dr. Sarah Carter",
    tubeType: "Lavender Top (EDTA)",
    volume: "5mL",
  },
  {
    id: "spec2",
    specimenId: "SPEC-2025-5002",
    patient: "Maya Singh",
    mrn: "MRN-0002",
    specimenType: "Urine - Clean Catch",
    tests: "Urinalysis, Culture",
    collectedBy: "Nurse Williams",
    collectedDate: "2025-10-08 09:45",
    receivedDate: "2025-10-08 10:00",
    location: "Lab - Microbiology",
    priority: "Routine",
    status: "processing",
    orderingProvider: "Dr. James Liu",
    tubeType: "Sterile Container",
    volume: "30mL",
  },
  {
    id: "spec3",
    specimenId: "SPEC-2025-5003",
    patient: "Luis Garcia",
    mrn: "MRN-0003",
    specimenType: "Blood - Arterial",
    tests: "ABG (Arterial Blood Gas)",
    collectedBy: "RT Martinez",
    collectedDate: "2025-10-08 10:30",
    receivedDate: null,
    location: "In Transit",
    priority: "Stat",
    status: "collected",
    orderingProvider: "Dr. Priya Patel",
    tubeType: "Heparinized Syringe",
    volume: "2mL",
  },
  {
    id: "spec4",
    specimenId: "SPEC-2025-5004",
    patient: "Emma Wilson",
    mrn: "MRN-0004",
    specimenType: "Blood - Venous",
    tests: "PT/INR, PTT",
    collectedBy: "Phlebotomist Smith",
    collectedDate: "2025-10-08 07:30",
    receivedDate: "2025-10-08 07:45",
    location: "Lab - Coagulation",
    priority: "Urgent",
    status: "completed",
    orderingProvider: "Dr. Michael Ross",
    tubeType: "Blue Top (Citrate)",
    volume: "3mL",
  },
];

export const SpecimenTracking: React.FC = () => {
  const [showCollectForm, setShowCollectForm] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filteredSpecimens = filterStatus === "all"
    ? specimens
    : specimens.filter(s => s.status === filterStatus);

  const getStatusVariant = (status: string): "success" | "warning" | "danger" | "default" => {
    switch (status) {
      case "completed": return "success";
      case "processing": return "warning";
      case "received": return "success";
      case "collected": return "warning";
      case "rejected": return "danger";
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
    collected: specimens.filter(s => s.status === "collected").length,
    received: specimens.filter(s => s.status === "received").length,
    processing: specimens.filter(s => s.status === "processing").length,
    completed: specimens.filter(s => s.status === "completed").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Specimen Tracking</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Track and manage laboratory specimens</p>
        </div>
        <Button variant="primary" onClick={() => setShowCollectForm(!showCollectForm)}>
          <Plus className="h-4 w-4 mr-2" />
          Log Collection
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Collected", value: stats.collected, color: "from-blue-500 to-cyan-500", icon: Droplets },
          { label: "Received", value: stats.received, color: "from-green-500 to-emerald-500", icon: CheckCircle },
          { label: "Processing", value: stats.processing, color: "from-amber-500 to-yellow-500", icon: FlaskConical },
          { label: "Completed", value: stats.completed, color: "from-purple-500 to-pink-500", icon: CheckCircle },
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

      {/* Collection Form */}
      {showCollectForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
        >
          <Card title="Log Specimen Collection" highlight>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="patient">Patient *</Label>
                  <Input id="patient" placeholder="Search patient..." required />
                </div>
                <div>
                  <Label htmlFor="specimenType">Specimen Type *</Label>
                  <Select id="specimenType" required>
                    <option value="">Select type...</option>
                    <option value="blood-venous">Blood - Venous</option>
                    <option value="blood-arterial">Blood - Arterial</option>
                    <option value="urine">Urine</option>
                    <option value="stool">Stool</option>
                    <option value="sputum">Sputum</option>
                    <option value="csf">Cerebrospinal Fluid (CSF)</option>
                    <option value="tissue">Tissue/Biopsy</option>
                    <option value="swab">Swab (Throat/Wound/etc.)</option>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="tests">Tests Ordered</Label>
                  <Input id="tests" placeholder="CBC, CMP, etc." />
                </div>
                <div>
                  <Label htmlFor="collectedBy">Collected By</Label>
                  <Input id="collectedBy" placeholder="Staff name" />
                </div>
                <div>
                  <Label htmlFor="collectionTime">Collection Date/Time *</Label>
                  <Input id="collectionTime" type="datetime-local" required />
                </div>
                <div>
                  <Label htmlFor="priority">Priority *</Label>
                  <Select id="priority" required>
                    <option value="">Select priority...</option>
                    <option value="stat">STAT</option>
                    <option value="urgent">Urgent</option>
                    <option value="routine">Routine</option>
                  </Select>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <Button type="submit" variant="primary">
                  Log Specimen
                </Button>
                <Button type="button" variant="ghost" onClick={() => setShowCollectForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </Card>
        </motion.div>
      )}

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {[
          { key: "all", label: "All" },
          { key: "collected", label: "Collected" },
          { key: "received", label: "Received" },
          { key: "processing", label: "Processing" },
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

      {/* Specimen List */}
      <div className="grid gap-4">
        {filteredSpecimens.map((spec, i) => (
          <motion.div
            key={spec.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card highlight={spec.priority === "Stat"}>
              <div className="flex gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-500 shrink-0">
                  <FlaskConical className="h-6 w-6 text-custom-blue" />
                </div>

                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-lg text-gray-900 dark:text-custom-blue">
                          {spec.specimenType}
                        </h4>
                        {spec.priority === "Stat" && (
                          <AlertTriangle className="h-5 w-5 text-danger-500" />
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                          {spec.specimenId}
                        </span>
                        <Badge variant={getPriorityVariant(spec.priority)}>
                          {spec.priority}
                        </Badge>
                        <Badge variant={getStatusVariant(spec.status)}>
                          {spec.status}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-gray-50 dark:bg-slate-800/50">
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Tests Ordered</div>
                    <div className="text-sm font-medium text-gray-700 dark:text-gray-300">{spec.tests}</div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Patient: </span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {spec.patient}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Tube/Container: </span>
                      <span className="text-gray-900 dark:text-gray-100">{spec.tubeType}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Volume: </span>
                      <span className="text-gray-900 dark:text-gray-100">{spec.volume}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Collected By: </span>
                      <span className="text-gray-900 dark:text-gray-100">{spec.collectedBy}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Collected: </span>
                      <span className="text-gray-900 dark:text-gray-100">{spec.collectedDate}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Received: </span>
                      <span className="text-gray-900 dark:text-gray-100">
                        {spec.receivedDate || "In Transit"}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Location: </span>
                      <span className="text-gray-900 dark:text-gray-100">{spec.location}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Provider: </span>
                      <span className="text-gray-900 dark:text-gray-100">{spec.orderingProvider}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {spec.status === "collected" && (
                      <Button className="text-xs" variant="primary">
                        <Scan className="h-3 w-3 mr-1" />
                        Receive Specimen
                      </Button>
                    )}
                    {spec.status === "received" && (
                      <Button className="text-xs" variant="primary">
                        Start Testing
                      </Button>
                    )}
                    <Button className="text-xs" variant="ghost">
                      <MapPin className="h-3 w-3 mr-1" />
                      Track
                    </Button>
                    <Button className="text-xs" variant="ghost">
                      Print Label
                    </Button>
                    {spec.status !== "completed" && (
                      <Button className="text-xs" variant="ghost">
                        Reject
                      </Button>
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

