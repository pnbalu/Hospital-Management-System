import React from "react";
import { motion } from "framer-motion";
import { CreditCard, DollarSign, CheckCircle } from "lucide-react";
import { Button, Card, Badge } from "../../components/ui";

const recentPayments = [
  {
    id: "pay1",
    receiptNumber: "RCT-2025-9001",
    patient: "Maya Singh",
    billNumber: "INV-2025-8002",
    amount: 3150.00,
    paymentMethod: "Credit Card",
    paymentDate: "2025-10-08 10:30",
    processedBy: "Cashier Johnson",
  },
  {
    id: "pay2",
    receiptNumber: "RCT-2025-9002",
    patient: "Luis Garcia",
    billNumber: "INV-2025-8003",
    amount: 1500.00,
    paymentMethod: "Check",
    paymentDate: "2025-10-08 09:15",
    processedBy: "Cashier Williams",
  },
];

export const PaymentProcessing: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Payment Processing</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Process and record patient payments</p>
        </div>
        <Button variant="primary">
          <DollarSign className="h-4 w-4 mr-2" />
          New Payment
        </Button>
      </div>

      {/* Today's Payments */}
      <Card title="Payments Today">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-slate-700">
                <th className="pb-3 font-medium">Receipt #</th>
                <th className="pb-3 font-medium">Patient</th>
                <th className="pb-3 font-medium">Bill #</th>
                <th className="pb-3 font-medium">Amount</th>
                <th className="pb-3 font-medium">Method</th>
                <th className="pb-3 font-medium">Time</th>
                <th className="pb-3 font-medium">Processed By</th>
              </tr>
            </thead>
            <tbody>
              {recentPayments.map((payment, i) => (
                <motion.tr
                  key={payment.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-t border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="py-4">
                    <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                      {payment.receiptNumber}
                    </span>
                  </td>
                  <td className="py-4 font-medium text-gray-900 dark:text-gray-100">{payment.patient}</td>
                  <td className="py-4 text-gray-600 dark:text-gray-400">{payment.billNumber}</td>
                  <td className="py-4 font-semibold text-success-600 dark:text-success-400">
                    ${payment.amount.toFixed(2)}
                  </td>
                  <td className="py-4">
                    <Badge>{payment.paymentMethod}</Badge>
                  </td>
                  <td className="py-4 text-gray-600 dark:text-gray-400">{payment.paymentDate}</td>
                  <td className="py-4 text-gray-600 dark:text-gray-400">{payment.processedBy}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

