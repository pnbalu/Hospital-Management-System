import React, { useState } from "react";
import { motion } from "framer-motion";
import { FlaskConical, CheckCircle, AlertTriangle, FileText, Download, Send, Edit2 } from "lucide-react";
import { Button, Card, Badge, Input, Label } from "../../components/ui";

const resultsToSign = [
  {
    id: "res1",
    orderNumber: "LAB-2025-6001",
    patient: "Aiden Lee",
    mrn: "MRN-0001",
    testName: "Complete Blood Count (CBC)",
    completedDate: "2025-10-08 11:45",
    performedBy: "MLT Anderson",
    status: "pending-review",
    critical: false,
    abnormal: false,
    results: [
      { component: "WBC", value: "7.2", unit: "K/uL", range: "4.5-11.0", status: "normal" },
      { component: "RBC", value: "4.8", unit: "M/uL", range: "4.5-5.5", status: "normal" },
      { component: "Hemoglobin", value: "14.5", unit: "g/dL", range: "13.5-17.5", status: "normal" },
      { component: "Hematocrit", value: "42", unit: "%", range: "39-49", status: "normal" },
      { component: "Platelets", value: "245", unit: "K/uL", range: "150-400", status: "normal" },
    ],
  },
  {
    id: "res2",
    orderNumber: "LAB-2025-6003",
    patient: "Luis Garcia",
    mrn: "MRN-0003",
    testName: "Arterial Blood Gas (ABG)",
    completedDate: "2025-10-08 10:50",
    performedBy: "MLT Thompson",
    status: "pending-review",
    critical: true,
    abnormal: true,
    results: [
      { component: "pH", value: "7.28", unit: "", range: "7.35-7.45", status: "low" },
      { component: "PaCO2", value: "52", unit: "mmHg", range: "35-45", status: "high" },
      { component: "PaO2", value: "78", unit: "mmHg", range: "80-100", status: "low" },
      { component: "HCO3", value: "24", unit: "mEq/L", range: "22-26", status: "normal" },
      { component: "O2 Sat", value: "92", unit: "%", range: ">95", status: "low" },
    ],
  },
  {
    id: "res3",
    orderNumber: "LAB-2025-6002",
    patient: "Maya Singh",
    mrn: "MRN-0002",
    testName: "Urinalysis with Microscopy",
    completedDate: "2025-10-08 11:30",
    performedBy: "MLT Garcia",
    status: "draft",
    critical: false,
    abnormal: true,
    results: [
      { component: "Color", value: "Yellow", unit: "", range: "Yellow", status: "normal" },
      { component: "Clarity", value: "Cloudy", unit: "", range: "Clear", status: "abnormal" },
      { component: "Specific Gravity", value: "1.020", unit: "", range: "1.005-1.030", status: "normal" },
      { component: "pH", value: "6.5", unit: "", range: "4.5-8.0", status: "normal" },
      { component: "Protein", value: "2+", unit: "", range: "Negative", status: "abnormal" },
      { component: "WBC", value: "15-20", unit: "/hpf", range: "0-5", status: "high" },
    ],
  },
];

const signedResults = [
  {
    id: "signed1",
    orderNumber: "LAB-2025-6004",
    patient: "Emma Wilson",
    testName: "PT/INR, PTT",
    signedDate: "2025-10-08 09:45",
    signedBy: "Dr. Sarah Carter",
  },
  {
    id: "signed2",
    orderNumber: "LAB-2025-6000",
    patient: "James Brown",
    testName: "Comprehensive Metabolic Panel",
    signedDate: "2025-10-08 08:30",
    signedBy: "Dr. James Liu",
  },
];

export const LabResultsEntry: React.FC = () => {
  const [view, setView] = useState<"pending" | "signed">("pending");
  const [expandedResult, setExpandedResult] = useState<string | null>(null);

  const getStatusVariant = (status: string): "success" | "warning" | "danger" | "default" => {
    switch (status) {
      case "pending-review": return "warning";
      case "draft": return "default";
      case "signed": return "success";
      default: return "default";
    }
  };

  const getValueColor = (status: string) => {
    switch (status) {
      case "high":
      case "low":
        return "text-danger-500 font-semibold";
      case "abnormal":
        return "text-warning-500 font-semibold";
      case "normal":
        return "text-success-500";
      default:
        return "text-gray-900 dark:text-gray-100";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Lab Results</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Enter, review, and sign laboratory results</p>
        </div>
      </div>

      {/* View Toggle */}
      <div className="flex gap-2">
        <Button
          variant={view === "pending" ? "primary" : "ghost"}
          onClick={() => setView("pending")}
        >
          Pending Review ({resultsToSign.length})
        </Button>
        <Button
          variant={view === "signed" ? "primary" : "ghost"}
          onClick={() => setView("signed")}
        >
          Signed Today ({signedResults.length})
        </Button>
      </div>

      {/* Pending Results */}
      {view === "pending" && (
        <div className="grid gap-4">
          {resultsToSign.map((result, i) => (
            <motion.div
              key={result.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card highlight={result.critical}>
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex gap-4 flex-1">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-500 shrink-0">
                        <FlaskConical className="h-6 w-6 text-custom-blue" />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-semibold text-lg text-gray-900 dark:text-custom-blue">
                              {result.testName}
                            </h4>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                                {result.orderNumber}
                              </span>
                              <Badge variant={getStatusVariant(result.status)}>
                                {result.status.replace("-", " ")}
                              </Badge>
                              {result.critical && (
                                <Badge variant="danger">
                                  <AlertTriangle className="h-3 w-3 mr-1" />
                                  CRITICAL
                                </Badge>
                              )}
                              {result.abnormal && !result.critical && (
                                <Badge variant="warning">ABNORMAL</Badge>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm mt-3">
                          <div>
                            <span className="text-gray-500 dark:text-gray-400">Patient: </span>
                            <span className="font-medium text-gray-900 dark:text-gray-100">
                              {result.patient} ({result.mrn})
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-500 dark:text-gray-400">Completed: </span>
                            <span className="text-gray-900 dark:text-gray-100">{result.completedDate}</span>
                          </div>
                          <div>
                            <span className="text-gray-500 dark:text-gray-400">Performed By: </span>
                            <span className="text-gray-900 dark:text-gray-100">{result.performedBy}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Results Table */}
                  {expandedResult === result.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="border-t border-gray-200 dark:border-slate-700 pt-4"
                    >
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left text-xs text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-slate-700">
                            <th className="pb-2 font-medium">Component</th>
                            <th className="pb-2 font-medium">Value</th>
                            <th className="pb-2 font-medium">Unit</th>
                            <th className="pb-2 font-medium">Reference Range</th>
                            <th className="pb-2 font-medium">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {result.results.map((r, idx) => (
                            <tr key={idx} className="border-t border-gray-100 dark:border-slate-800">
                              <td className="py-2 font-medium text-gray-900 dark:text-gray-100">{r.component}</td>
                              <td className={`py-2 ${getValueColor(r.status)}`}>{r.value}</td>
                              <td className="py-2 text-gray-600 dark:text-gray-400">{r.unit}</td>
                              <td className="py-2 text-gray-600 dark:text-gray-400">{r.range}</td>
                              <td className="py-2">
                                <Badge variant={
                                  r.status === "normal" ? "default" :
                                  r.status === "abnormal" ? "warning" :
                                  "danger"
                                }>
                                  {r.status}
                                </Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </motion.div>
                  )}

                  {result.critical && (
                    <div className="flex items-start gap-2 p-3 rounded-lg bg-danger-50 dark:bg-danger-900/20 border border-danger-200 dark:border-danger-800">
                      <AlertTriangle className="h-4 w-4 text-danger-600 dark:text-danger-400 mt-0.5" />
                      <div className="text-sm text-danger-800 dark:text-danger-200">
                        <strong>Critical Values Detected:</strong> Provider notification required. Ensure results are communicated immediately.
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button
                      className="text-xs"
                      variant="ghost"
                      onClick={() => setExpandedResult(expandedResult === result.id ? null : result.id)}
                    >
                      <FileText className="h-3 w-3 mr-1" />
                      {expandedResult === result.id ? "Hide" : "View"} Results
                    </Button>
                    {result.status === "draft" && (
                      <Button className="text-xs" variant="ghost">
                        <Edit2 className="h-3 w-3 mr-1" />
                        Edit Results
                      </Button>
                    )}
                    {result.status === "pending-review" && (
                      <Button className="text-xs" variant="primary">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Sign & Release
                      </Button>
                    )}
                    <Button className="text-xs" variant="ghost">
                      <Download className="h-3 w-3 mr-1" />
                      Download
                    </Button>
                    {result.critical && (
                      <Button className="text-xs" variant="danger">
                        <Send className="h-3 w-3 mr-1" />
                        Notify Provider
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Signed Results */}
      {view === "signed" && (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-slate-700">
                  <th className="pb-3 font-medium">Order Number</th>
                  <th className="pb-3 font-medium">Patient</th>
                  <th className="pb-3 font-medium">Test Name</th>
                  <th className="pb-3 font-medium">Signed Date</th>
                  <th className="pb-3 font-medium">Signed By</th>
                  <th className="pb-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {signedResults.map((result, i) => (
                  <motion.tr
                    key={result.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-t border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="py-4">
                      <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                        {result.orderNumber}
                      </span>
                    </td>
                    <td className="py-4 font-medium text-gray-900 dark:text-gray-100">
                      {result.patient}
                    </td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{result.testName}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{result.signedDate}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{result.signedBy}</td>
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

