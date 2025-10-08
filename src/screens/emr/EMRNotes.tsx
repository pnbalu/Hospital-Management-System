import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus, FileText, Edit2, Eye, Lock, Calendar, User, Stethoscope } from "lucide-react";
import { Button, Card, Badge, Input, Label, Select } from "../../components/ui";

const clinicalNotes = [
  {
    id: "n1",
    date: "2025-10-08",
    time: "09:15",
    type: "Progress Note",
    patient: "Aiden Lee",
    mrn: "MRN-0001",
    provider: "Dr. Sarah Carter",
    department: "Cardiology",
    chiefComplaint: "Follow-up for hypertension management",
    status: "signed",
    lastModified: "2025-10-08 09:45"
  },
  {
    id: "n2",
    date: "2025-10-08",
    time: "10:30",
    type: "H&P Note",
    patient: "Maya Singh",
    mrn: "MRN-0002",
    provider: "Dr. James Liu",
    department: "Neurology",
    chiefComplaint: "New onset severe headaches",
    status: "draft",
    lastModified: "2025-10-08 11:00"
  },
  {
    id: "n3",
    date: "2025-10-07",
    time: "14:20",
    type: "Consultation Note",
    patient: "Luis Garcia",
    mrn: "MRN-0003",
    provider: "Dr. Priya Patel",
    department: "Endocrinology",
    chiefComplaint: "Diabetes type 2 - poorly controlled",
    status: "signed",
    lastModified: "2025-10-07 15:10"
  },
  {
    id: "n4",
    date: "2025-10-07",
    time: "11:00",
    type: "Discharge Summary",
    patient: "Emma Wilson",
    mrn: "MRN-0004",
    provider: "Dr. Michael Ross",
    department: "General Surgery",
    chiefComplaint: "Post-operative care - appendectomy",
    status: "pending-review",
    lastModified: "2025-10-07 16:30"
  },
];

export const EMRNotes: React.FC = () => {
  const [selectedNote, setSelectedNote] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filteredNotes = filterStatus === "all" 
    ? clinicalNotes 
    : clinicalNotes.filter(note => note.status === filterStatus);

  const getStatusVariant = (status: string): "success" | "warning" | "danger" | "default" => {
    switch (status) {
      case "signed": return "success";
      case "draft": return "warning";
      case "pending-review": return "danger";
      default: return "default";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Clinical Notes</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Document patient encounters and clinical findings</p>
        </div>
        <Button variant="primary">
          <Plus className="h-4 w-4 mr-2" />
          New Note
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {[
          { key: "all", label: "All Notes" },
          { key: "draft", label: "Drafts" },
          { key: "pending-review", label: "Pending Review" },
          { key: "signed", label: "Signed" },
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

      {/* Notes List */}
      <div className="grid gap-4">
        {filteredNotes.map((note, i) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card>
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex gap-4 flex-1">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-red-500 to-orange-500">
                      <FileText className="h-6 w-6 text-custom-blue" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-lg text-gray-900 dark:text-custom-blue">
                            {note.type}
                          </h4>
                          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mt-1">
                            <Calendar className="h-3 w-3" />
                            {note.date} {note.time}
                          </div>
                        </div>
                        <Badge variant={getStatusVariant(note.status)}>
                          {note.status === "signed" && <Lock className="h-3 w-3 mr-1" />}
                          {note.status.replace("-", " ").toUpperCase()}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm mt-3">
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Patient: </span>
                          <span className="font-medium text-gray-900 dark:text-gray-100">
                            {note.patient} ({note.mrn})
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Provider: </span>
                          <span className="text-gray-900 dark:text-gray-100">{note.provider}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Department: </span>
                          <span className="text-gray-900 dark:text-gray-100">{note.department}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Last Modified: </span>
                          <span className="text-gray-900 dark:text-gray-100">{note.lastModified}</span>
                        </div>
                      </div>

                      <div className="mt-3 p-3 rounded-lg bg-gray-50 dark:bg-slate-800/50">
                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Chief Complaint</div>
                        <div className="text-sm text-gray-700 dark:text-gray-300">{note.chiefComplaint}</div>
                      </div>

                      <div className="flex gap-2 mt-4">
                        <Button className="text-xs" variant="ghost">
                          <Eye className="h-3 w-3 mr-1" />
                          View
                        </Button>
                        {note.status !== "signed" && (
                          <Button className="text-xs" variant="ghost">
                            <Edit2 className="h-3 w-3 mr-1" />
                            Edit
                          </Button>
                        )}
                        {note.status === "draft" && (
                          <Button className="text-xs" variant="primary">
                            Sign Note
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Create New Note Card */}
      <Card highlight>
        <div className="text-center py-8">
          <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 mb-4">
            <Stethoscope className="h-8 w-8 text-custom-blue" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue mb-2">
            Document Patient Care
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Create comprehensive clinical documentation for patient encounters
          </p>
          <Button variant="primary">
            <Plus className="h-4 w-4 mr-2" />
            Start New Clinical Note
          </Button>
        </div>
      </Card>
    </div>
  );
};

