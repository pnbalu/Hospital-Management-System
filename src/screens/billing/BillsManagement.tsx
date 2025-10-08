import React, { useState } from "react";
import { motion } from "framer-motion";
import { Receipt, DollarSign, FileText, Send, Eye, Download } from "lucide-react";
import { Button, Card, Badge } from "../../components/ui";

const bills = [
  {
    id: "bill1",
    billNumber: "INV-2025-8001",
    patient: "Aiden Lee",
    mrn: "MRN-0001",
    serviceDate: "2025-10-07",
    totalCharges: 1250.00,
    adjustments: -125.00,
    payments: 0,
    balance: 1125.00,
    status: "pending",
    insurance: "BlueCross PPO",
    guarantor: "Self",
  },
  {
    id: "bill2",
    billNumber: "INV-2025-8002",
    patient: "Maya Singh",
    mrn: "MRN-0002",
    serviceDate: "2025-10-06",
    totalCharges: 3500.00,
    adjustments: -350.00,
    payments: 3150.00,
    balance: 0,
    status: "paid",
    insurance: "Aetna HMO",
    guarantor: "Self",
  },
  {
    id: "bill3",
    billNumber: "INV-2025-8003",
    patient: "Luis Garcia",
    mrn: "MRN-0003",
    serviceDate: "2025-10-05",
    totalCharges: 2800.00,
    adjustments: -280.00,
    payments: 1500.00,
    balance: 1020.00,
    status: "partial-payment",
    insurance: "Medicare",
    guarantor: "Self",
  },
];

export const BillsManagement: React.FC = () => {
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filteredBills = filterStatus === "all" 
    ? bills 
    : bills.filter(b => b.status === filterStatus);

  const getStatusVariant = (status: string): "success" | "warning" | "danger" | "default" => {
    switch (status) {
      case "paid": return "success";
      case "partial-payment": return "warning";
      case "pending": return "default";
      case "overdue": return "danger";
      default: return "default";
    }
  };

  const stats = {
    total: bills.reduce((sum, b) => sum + b.totalCharges, 0),
    pending: bills.filter(b => b.status === "pending").reduce((sum, b) => sum + b.balance, 0),
    paid: bills.filter(b => b.status === "paid").length,
    overdue: 0,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Bills Management</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage patient bills and invoices</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Charges", value: `$${stats.total.toLocaleString()}`, color: "from-blue-500 to-cyan-500" },
          { label: "Pending", value: `$${stats.pending.toLocaleString()}`, color: "from-amber-500 to-yellow-500" },
          { label: "Paid Bills", value: stats.paid, color: "from-green-500 to-emerald-500" },
          { label: "Overdue", value: stats.overdue, color: "from-red-500 to-pink-500" },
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
          { key: "partial-payment", label: "Partial" },
          { key: "paid", label: "Paid" },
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

      {/* Bills List */}
      <div className="grid gap-4">
        {filteredBills.map((bill, i) => (
          <motion.div
            key={bill.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card>
              <div className="flex gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500 to-green-500 shrink-0">
                  <Receipt className="h-6 w-6 text-custom-blue" />
                </div>

                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-lg text-gray-900 dark:text-custom-blue">
                        {bill.patient}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                          {bill.billNumber}
                        </span>
                        <Badge variant={getStatusVariant(bill.status)}>
                          {bill.status.replace("-", " ")}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-500 dark:text-gray-400">Balance Due</div>
                      <div className="text-2xl font-bold text-gray-900 dark:text-custom-blue">
                        ${bill.balance.toFixed(2)}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Service Date: </span>
                      <span className="text-gray-900 dark:text-gray-100">{bill.serviceDate}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Total Charges: </span>
                      <span className="text-gray-900 dark:text-gray-100">${bill.totalCharges.toFixed(2)}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Adjustments: </span>
                      <span className="text-gray-900 dark:text-gray-100">${bill.adjustments.toFixed(2)}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Payments: </span>
                      <span className="text-gray-900 dark:text-gray-100">${bill.payments.toFixed(2)}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Insurance: </span>
                      <span className="text-gray-900 dark:text-gray-100">{bill.insurance}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button className="text-xs" variant="ghost">
                      <Eye className="h-3 w-3 mr-1" />
                      View Details
                    </Button>
                    <Button className="text-xs" variant="ghost">
                      <Download className="h-3 w-3 mr-1" />
                      Download
                    </Button>
                    {bill.balance > 0 && (
                      <>
                        <Button className="text-xs" variant="primary">
                          <DollarSign className="h-3 w-3 mr-1" />
                          Post Payment
                        </Button>
                        <Button className="text-xs" variant="ghost">
                          <Send className="h-3 w-3 mr-1" />
                          Send Statement
                        </Button>
                      </>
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

