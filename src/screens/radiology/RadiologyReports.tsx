import React, { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Eye, Download, CheckCircle, Edit2, Send, AlertTriangle } from "lucide-react";
import { Button, Card, Badge } from "../../components/ui";

const pendingReports = [
  {
    id: "rep1",
    orderNumber: "RAD-2025-7003",
    patient: "Luis Garcia",
    mrn: "MRN-0003",
    examType: "CT Abdomen/Pelvis with contrast",
    modality: "CT",
    examDate: "2025-10-08 09:30",
    orderingProvider: "Dr. Priya Patel",
    status: "pending-dictation",
    radiologist: "Dr. Anderson",
    critical: false,
  },
  {
    id: "rep2",
    orderNumber: "RAD-2025-7002",
    patient: "Maya Singh",
    mrn: "MRN-0002",
    examType: "MRI Brain with and without contrast",
    modality: "MRI",
    examDate: "2025-10-08 14:45",
    orderingProvider: "Dr. James Liu",
    status: "draft",
    radiologist: "Dr. Thompson",
    critical: true,
  },
];

const signedReports = [
  {
    id: "signed1",
    orderNumber: "RAD-2025-7001",
    patient: "Aiden Lee",
    examType: "Chest X-Ray PA and Lateral",
    signedDate: "2025-10-08 11:30",
    radiologist: "Dr. Anderson",
  },
];

export const RadiologyReports: React.FC = () => {
  const [view, setView] = useState<"pending" | "signed">("pending");

  const getStatusVariant = (status: string): "success" | "warning" | "danger" | "default" => {
    switch (status) {
      case "signed": return "success";
      case "draft": return "warning";
      case "pending-dictation": return "default";
      default: return "default";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Radiology Reports</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Dictate, review, and sign radiology reports</p>
        </div>
      </div>

      {/* View Toggle */}
      <div className="flex gap-2">
        <Button variant={view === "pending" ? "primary" : "ghost"} onClick={() => setView("pending")}>
          Pending Reports ({pendingReports.length})
        </Button>
        <Button variant={view === "signed" ? "primary" : "ghost"} onClick={() => setView("signed")}>
          Signed Today ({signedReports.length})
        </Button>
      </div>

      {/* Pending Reports */}
      {view === "pending" && (
        <div className="grid gap-4">
          {pendingReports.map((report, i) => (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card highlight={report.critical}>
                <div className="flex gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 shrink-0">
                    <FileText className="h-6 w-6 text-custom-blue" />
                  </div>

                  <div className="flex-1 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold text-lg text-gray-900 dark:text-custom-blue">
                          {report.examType}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                            {report.orderNumber}
                          </span>
                          <Badge variant={getStatusVariant(report.status)}>
                            {report.status.replace("-", " ")}
                          </Badge>
                          {report.critical && (
                            <Badge variant="danger">CRITICAL FINDINGS</Badge>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Patient: </span>
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          {report.patient} ({report.mrn})
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Exam Date: </span>
                        <span className="text-gray-900 dark:text-gray-100">{report.examDate}</span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Radiologist: </span>
                        <span className="text-gray-900 dark:text-gray-100">{report.radiologist}</span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Ordering Provider: </span>
                        <span className="text-gray-900 dark:text-gray-100">{report.orderingProvider}</span>
                      </div>
                    </div>

                    {report.critical && (
                      <div className="flex items-start gap-2 p-3 rounded-lg bg-danger-50 dark:bg-danger-900/20 border border-danger-200 dark:border-danger-800">
                        <AlertTriangle className="h-4 w-4 text-danger-600 dark:text-danger-400 mt-0.5" />
                        <div className="text-sm text-danger-800 dark:text-danger-200">
                          <strong>Critical Findings:</strong> Immediate provider notification required.
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2">
                      {report.status === "pending-dictation" && (
                        <Button className="text-xs" variant="primary">
                          <FileText className="h-3 w-3 mr-1" />
                          Dictate Report
                        </Button>
                      )}
                      {report.status === "draft" && (
                        <>
                          <Button className="text-xs" variant="ghost">
                            <Edit2 className="h-3 w-3 mr-1" />
                            Edit
                          </Button>
                          <Button className="text-xs" variant="primary">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Sign Report
                          </Button>
                        </>
                      )}
                      {report.critical && (
                        <Button className="text-xs" variant="danger">
                          <Send className="h-3 w-3 mr-1" />
                          Notify Provider
                        </Button>
                      )}
                      <Button className="text-xs" variant="ghost">
                        <Eye className="h-3 w-3 mr-1" />
                        View Images
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Signed Reports */}
      {view === "signed" && (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-slate-700">
                  <th className="pb-3 font-medium">Order Number</th>
                  <th className="pb-3 font-medium">Patient</th>
                  <th className="pb-3 font-medium">Exam Type</th>
                  <th className="pb-3 font-medium">Signed Date</th>
                  <th className="pb-3 font-medium">Radiologist</th>
                  <th className="pb-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {signedReports.map((report, i) => (
                  <motion.tr
                    key={report.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-t border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="py-4">
                      <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                        {report.orderNumber}
                      </span>
                    </td>
                    <td className="py-4 font-medium text-gray-900 dark:text-gray-100">{report.patient}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{report.examType}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{report.signedDate}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{report.radiologist}</td>
                    <td className="py-4 text-right">
                      <div className="flex gap-2 justify-end">
                        <Button className="text-xs" variant="ghost">View</Button>
                        <Button className="text-xs" variant="ghost">
                          <Download className="h-3 w-3 mr-1" />
                          Download
                        </Button>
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

