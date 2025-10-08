import React, { useState } from "react";
import { motion } from "framer-motion";
import { FileText, Send, CheckCircle, Clock, XCircle } from "lucide-react";
import { Button, Card, Badge } from "../../components/ui";

const claims = [
  {
    id: "claim1",
    claimNumber: "CLM-2025-10001",
    patient: "Aiden Lee",
    serviceDate: "2025-10-07",
    insurance: "BlueCross PPO",
    chargeAmount: 1250.00,
    expectedPayment: 1125.00,
    status: "submitted",
    submittedDate: "2025-10-08",
  },
  {
    id: "claim2",
    claimNumber: "CLM-2025-10002",
    patient: "Maya Singh",
    serviceDate: "2025-10-06",
    insurance: "Aetna HMO",
    chargeAmount: 3500.00,
    expectedPayment: 3150.00,
    status: "paid",
    submittedDate: "2025-10-07",
    paidDate: "2025-10-08",
    paidAmount: 3150.00,
  },
  {
    id: "claim3",
    claimNumber: "CLM-2025-10003",
    patient: "Luis Garcia",
    serviceDate: "2025-10-05",
    insurance: "Medicare",
    chargeAmount: 2800.00,
    expectedPayment: 2520.00,
    status: "pending",
    submittedDate: null,
  },
];

export const ClaimsManagement: React.FC = () => {
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filteredClaims = filterStatus === "all" 
    ? claims 
    : claims.filter(c => c.status === filterStatus);

  const getStatusVariant = (status: string): "success" | "warning" | "danger" | "default" => {
    switch (status) {
      case "paid": return "success";
      case "submitted": return "warning";
      case "pending": return "default";
      case "denied": return "danger";
      default: return "default";
    }
  };

  const stats = {
    pending: claims.filter(c => c.status === "pending").length,
    submitted: claims.filter(c => c.status === "submitted").length,
    paid: claims.filter(c => c.status === "paid").length,
    totalValue: claims.reduce((sum, c) => sum + c.chargeAmount, 0),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Claims Management</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Track insurance claims and payments</p>
        </div>
        <Button variant="primary">
          <Send className="h-4 w-4 mr-2" />
          Submit Claims
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Pending", value: stats.pending, color: "from-gray-500 to-slate-500" },
          { label: "Submitted", value: stats.submitted, color: "from-amber-500 to-yellow-500" },
          { label: "Paid", value: stats.paid, color: "from-green-500 to-emerald-500" },
          { label: "Total Value", value: `$${stats.totalValue.toLocaleString()}`, color: "from-blue-500 to-cyan-500" },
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
      <div className="flex gap-2">
        {[
          { key: "all", label: "All" },
          { key: "pending", label: "Pending" },
          { key: "submitted", label: "Submitted" },
          { key: "paid", label: "Paid" },
        ].map(({ key, label }) => (
          <Button
            key={key}
            variant={filterStatus === key ? "primary" : "ghost"}
            onClick={() => setFilterStatus(key)}
          >
            {label}
          </Button>
        ))}
      </div>

      {/* Claims List */}
      <div className="grid gap-4">
        {filteredClaims.map((claim, i) => (
          <motion.div
            key={claim.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card>
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-custom-blue">{claim.patient}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                        {claim.claimNumber}
                      </span>
                      <Badge variant={getStatusVariant(claim.status)}>{claim.status}</Badge>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Insurance: </span>
                      <span className="text-gray-900 dark:text-gray-100">{claim.insurance}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Service Date: </span>
                      <span className="text-gray-900 dark:text-gray-100">{claim.serviceDate}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Charge Amount: </span>
                      <span className="text-gray-900 dark:text-gray-100">${claim.chargeAmount.toFixed(2)}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Expected: </span>
                      <span className="text-gray-900 dark:text-gray-100">${claim.expectedPayment.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-500 dark:text-gray-400">Amount</div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-custom-blue">
                    ${claim.chargeAmount.toFixed(2)}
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

