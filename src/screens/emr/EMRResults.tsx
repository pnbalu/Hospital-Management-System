import React, { useState } from "react";
import { motion } from "framer-motion";
import { FlaskConical, TrendingUp, TrendingDown, Minus, Eye, Download, FileText } from "lucide-react";
import { Button, Card, Badge } from "../../components/ui";

const labResults = [
  {
    id: "r1",
    orderNumber: "LAB-2025-1001",
    patient: "Aiden Lee",
    mrn: "MRN-0001",
    testName: "Complete Blood Count (CBC)",
    dateOrdered: "2025-10-07",
    dateCompleted: "2025-10-08 08:30",
    provider: "Dr. Sarah Carter",
    status: "final",
    critical: false,
    results: [
      { test: "WBC", value: 7.2, unit: "K/uL", range: "4.5-11.0", status: "normal", trend: "stable" },
      { test: "RBC", value: 4.8, unit: "M/uL", range: "4.5-5.5", status: "normal", trend: "stable" },
      { test: "Hemoglobin", value: 14.5, unit: "g/dL", range: "13.5-17.5", status: "normal", trend: "stable" },
      { test: "Hematocrit", value: 42, unit: "%", range: "39-49", status: "normal", trend: "stable" },
      { test: "Platelets", value: 245, unit: "K/uL", range: "150-400", status: "normal", trend: "stable" },
    ]
  },
  {
    id: "r2",
    orderNumber: "LAB-2025-1002",
    patient: "Luis Garcia",
    mrn: "MRN-0003",
    testName: "HbA1c",
    dateOrdered: "2025-10-06",
    dateCompleted: "2025-10-07 16:45",
    provider: "Dr. Priya Patel",
    status: "final",
    critical: true,
    results: [
      { test: "HbA1c", value: 8.2, unit: "%", range: "<5.7", status: "high", trend: "up" },
    ]
  },
  {
    id: "r3",
    orderNumber: "LAB-2025-1003",
    patient: "Maya Singh",
    mrn: "MRN-0002",
    testName: "Comprehensive Metabolic Panel",
    dateOrdered: "2025-10-07",
    dateCompleted: "2025-10-08 10:15",
    provider: "Dr. James Liu",
    status: "preliminary",
    critical: false,
    results: [
      { test: "Glucose", value: 92, unit: "mg/dL", range: "70-100", status: "normal", trend: "stable" },
      { test: "BUN", value: 18, unit: "mg/dL", range: "7-20", status: "normal", trend: "stable" },
      { test: "Creatinine", value: 0.9, unit: "mg/dL", range: "0.6-1.2", status: "normal", trend: "stable" },
      { test: "Sodium", value: 138, unit: "mEq/L", range: "136-145", status: "normal", trend: "stable" },
      { test: "Potassium", value: 4.2, unit: "mEq/L", range: "3.5-5.0", status: "normal", trend: "stable" },
    ]
  },
];

export const EMRResults: React.FC = () => {
  const [expandedResult, setExpandedResult] = useState<string | null>(null);

  const getStatusVariant = (status: string): "success" | "warning" | "danger" | "default" => {
    switch (status) {
      case "final": return "success";
      case "preliminary": return "warning";
      case "pending": return "default";
      default: return "default";
    }
  };

  const getValueStatusColor = (status: string) => {
    switch (status) {
      case "high":
      case "low":
        return "text-danger-500";
      case "normal":
        return "text-success-500";
      default:
        return "text-gray-900 dark:text-gray-100";
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <TrendingUp className="h-3 w-3 text-danger-500" />;
      case "down": return <TrendingDown className="h-3 w-3 text-warning-500" />;
      case "stable": return <Minus className="h-3 w-3 text-success-500" />;
      default: return null;
    }
  };

  const stats = {
    total: labResults.length,
    pending: labResults.filter(r => r.status === "pending").length,
    final: labResults.filter(r => r.status === "final").length,
    critical: labResults.filter(r => r.critical).length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Lab & Test Results</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">View and review patient laboratory results</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Results", value: stats.total, color: "from-blue-500 to-cyan-500" },
          { label: "Pending", value: stats.pending, color: "from-gray-500 to-slate-500" },
          { label: "Final", value: stats.final, color: "from-green-500 to-emerald-500" },
          { label: "Critical", value: stats.critical, color: "from-red-500 to-pink-500" },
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

      {/* Results List */}
      <div className="grid gap-4">
        {labResults.map((result, i) => (
          <motion.div
            key={result.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card highlight={result.critical}>
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex gap-4 flex-1">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-500">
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
                              {result.status}
                            </Badge>
                            {result.critical && (
                              <Badge variant="danger">CRITICAL</Badge>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Patient: </span>
                          <span className="font-medium text-gray-900 dark:text-gray-100">
                            {result.patient} ({result.mrn})
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Provider: </span>
                          <span className="text-gray-900 dark:text-gray-100">{result.provider}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Completed: </span>
                          <span className="text-gray-900 dark:text-gray-100">{result.dateCompleted}</span>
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
                    className="overflow-hidden"
                  >
                    <div className="border-t border-gray-200 dark:border-slate-700 pt-4">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="text-left text-xs text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-slate-700">
                            <th className="pb-2 font-medium">Test</th>
                            <th className="pb-2 font-medium">Value</th>
                            <th className="pb-2 font-medium">Unit</th>
                            <th className="pb-2 font-medium">Reference Range</th>
                            <th className="pb-2 font-medium">Status</th>
                            <th className="pb-2 font-medium">Trend</th>
                          </tr>
                        </thead>
                        <tbody>
                          {result.results.map((r, idx) => (
                            <tr key={idx} className="border-t border-gray-100 dark:border-slate-800">
                              <td className="py-2 font-medium text-gray-900 dark:text-gray-100">{r.test}</td>
                              <td className={`py-2 font-semibold ${getValueStatusColor(r.status)}`}>
                                {r.value}
                              </td>
                              <td className="py-2 text-gray-600 dark:text-gray-400">{r.unit}</td>
                              <td className="py-2 text-gray-600 dark:text-gray-400">{r.range}</td>
                              <td className="py-2">
                                <Badge variant={r.status === "normal" ? "success" : "danger"}>
                                  {r.status}
                                </Badge>
                              </td>
                              <td className="py-2">
                                <div className="flex items-center gap-1">
                                  {getTrendIcon(r.trend)}
                                  <span className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                                    {r.trend}
                                  </span>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </motion.div>
                )}

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    className="text-xs"
                    variant="ghost"
                    onClick={() => setExpandedResult(expandedResult === result.id ? null : result.id)}
                  >
                    <Eye className="h-3 w-3 mr-1" />
                    {expandedResult === result.id ? "Hide" : "View"} Results
                  </Button>
                  <Button className="text-xs" variant="ghost">
                    <Download className="h-3 w-3 mr-1" />
                    Download
                  </Button>
                  {result.status === "preliminary" && (
                    <Button className="text-xs" variant="primary">
                      Sign Report
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

