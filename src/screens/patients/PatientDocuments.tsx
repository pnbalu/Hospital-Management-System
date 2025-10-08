import React from "react";
import { motion } from "framer-motion";
import { Upload, FileText, Eye, Download } from "lucide-react";
import { Button, Card, Badge } from "../../components/ui";

const demoDocuments = [
  { id: "d1", name: "Lab Results - CBC Panel", type: "Lab Report", date: "2025-01-15", size: "245 KB", uploadedBy: "Lab System" },
  { id: "d2", name: "Chest X-Ray", type: "Radiology", date: "2024-11-20", size: "1.2 MB", uploadedBy: "Dr. Michael Ross" },
  { id: "d3", name: "Insurance Card", type: "Insurance", date: "2024-01-05", size: "156 KB", uploadedBy: "Admin" },
  { id: "d4", name: "MRI Brain Scan", type: "Radiology", date: "2025-01-18", size: "8.5 MB", uploadedBy: "Dr. James Liu" },
  { id: "d5", name: "HbA1c Test Results", type: "Lab Report", date: "2025-01-10", size: "198 KB", uploadedBy: "Lab System" },
];

export const PatientDocuments: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Patient Documents</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Medical records, lab results, and imaging</p>
        </div>
        <Button variant="primary">
          <Upload className="h-4 w-4 mr-2" />
          Upload Document
        </Button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-slate-700">
                <th className="pb-3 font-medium">Document Name</th>
                <th className="pb-3 font-medium">Type</th>
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Size</th>
                <th className="pb-3 font-medium">Uploaded By</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {demoDocuments.map((doc, i) => (
                <motion.tr
                  key={doc.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-t border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-primary-500" />
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {doc.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-4">
                    <Badge>{doc.type}</Badge>
                  </td>
                  <td className="py-4 text-gray-600 dark:text-gray-400">{doc.date}</td>
                  <td className="py-4 text-gray-600 dark:text-gray-400">{doc.size}</td>
                  <td className="py-4 text-gray-600 dark:text-gray-400">{doc.uploadedBy}</td>
                  <td className="py-4 text-right">
                    <div className="flex gap-2 justify-end">
                      <Button className="text-xs" variant="ghost">
                        <Eye className="h-3 w-3 mr-1" />
                        View
                      </Button>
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
    </div>
  );
};

