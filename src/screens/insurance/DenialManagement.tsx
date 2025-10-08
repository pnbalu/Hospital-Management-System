import React from "react";
import { motion } from "framer-motion";
import { XCircle, RefreshCw } from "lucide-react";
import { Button, Card, Badge } from "../../components/ui";

const denials = [
  {
    id: "den1",
    claimNumber: "CLM-2025-9998",
    patient: "Oliver Martinez",
    denialCode: "CO-50",
    denialReason: "Non-covered service",
    denialDate: "2025-10-07",
    amount: 850.00,
    status: "pending-appeal",
  },
];

export const DenialManagement: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Denial Management</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage claim denials and appeals</p>
        </div>
      </div>

      {/* Denials List */}
      <div className="grid gap-4">
        {denials.map((denial, i) => (
          <motion.div
            key={denial.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card highlight>
              <div className="flex gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-red-500 to-pink-500 shrink-0">
                  <XCircle className="h-6 w-6 text-custom-blue" />
                </div>
                <div className="flex-1 space-y-2">
                  <h4 className="font-semibold text-gray-900 dark:text-custom-blue">{denial.patient}</h4>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                      {denial.claimNumber}
                    </span>
                    <Badge variant="danger">{denial.status.replace("-", " ")}</Badge>
                  </div>
                  <div className="text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Reason: </span>
                    <span className="text-gray-900 dark:text-gray-100">{denial.denialReason}</span>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button className="text-xs" variant="primary">
                      <RefreshCw className="h-3 w-3 mr-1" />
                      File Appeal
                    </Button>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-500 dark:text-gray-400">Amount</div>
                  <div className="text-xl font-bold text-danger-500">
                    ${denial.amount.toFixed(2)}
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

