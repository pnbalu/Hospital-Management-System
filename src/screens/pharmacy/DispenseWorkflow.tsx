import React, { useState } from "react";
import { motion } from "framer-motion";
import { Package, User, Pill, Scan, CheckCircle, XCircle, AlertTriangle, FileText } from "lucide-react";
import { Button, Card, Badge, Input, Label } from "../../components/ui";

const readyForDispense = [
  {
    id: "d1",
    rxNumber: "RX-2025-3004",
    patient: "Emma Wilson",
    mrn: "MRN-0004",
    medication: "Ondansetron 4mg ODT",
    quantity: 12,
    prescriber: "Dr. Michael Ross",
    location: "Inpatient - SURG-505",
    verifiedBy: "RPh Johnson",
    preparedBy: "Tech Smith",
    status: "ready",
  },
  {
    id: "d2",
    rxNumber: "RX-2025-3002",
    patient: "Maya Singh",
    mrn: "MRN-0002",
    medication: "Sumatriptan 100mg",
    quantity: 9,
    prescriber: "Dr. James Liu",
    location: "Outpatient",
    verifiedBy: "RPh Williams",
    preparedBy: "Tech Martinez",
    status: "ready",
  },
];

const dispensedToday = [
  {
    id: "dt1",
    rxNumber: "RX-2025-3005",
    patient: "James Brown",
    medication: "Amoxicillin 500mg",
    quantity: 21,
    dispensedTime: "2025-10-08 09:15",
    dispensedBy: "RPh Johnson",
    dispensedTo: "Patient",
  },
  {
    id: "dt2",
    rxNumber: "RX-2025-3001",
    patient: "Aiden Lee",
    medication: "Lisinopril 10mg",
    quantity: 30,
    dispensedTime: "2025-10-08 10:30",
    dispensedBy: "RPh Williams",
    dispensedTo: "Patient",
  },
  {
    id: "dt3",
    rxNumber: "RX-2025-3003",
    patient: "Luis Garcia",
    medication: "Insulin Glargine 100 units/mL",
    quantity: 3,
    dispensedTime: "2025-10-08 11:45",
    dispensedBy: "RPh Johnson",
    dispensedTo: "Nurse - MS-315",
  },
];

export const DispenseWorkflow: React.FC = () => {
  const [view, setView] = useState<"ready" | "dispensed">("ready");
  const [scanMode, setScanMode] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Dispense Workflow</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Verify and dispense medications to patients</p>
        </div>
        <Button variant="primary" onClick={() => setScanMode(!scanMode)}>
          <Scan className="h-4 w-4 mr-2" />
          {scanMode ? "Close Scanner" : "Scan Barcode"}
        </Button>
      </div>

      {/* Barcode Scanner */}
      {scanMode && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
        >
          <Card highlight>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Scan className="h-8 w-8 text-primary-500" />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-custom-blue">Scan Medication Barcode</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Scan the medication or prescription barcode</p>
                </div>
              </div>
              <div>
                <Label htmlFor="barcode">Barcode / RX Number</Label>
                <Input 
                  id="barcode" 
                  placeholder="Scan or enter manually..." 
                  autoFocus
                  className="font-mono"
                />
              </div>
              <div className="flex gap-2">
                <Button variant="primary">Lookup</Button>
                <Button variant="ghost" onClick={() => setScanMode(false)}>Cancel</Button>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* View Toggle */}
      <div className="flex gap-2">
        <Button
          variant={view === "ready" ? "primary" : "ghost"}
          onClick={() => setView("ready")}
        >
          Ready for Pickup ({readyForDispense.length})
        </Button>
        <Button
          variant={view === "dispensed" ? "primary" : "ghost"}
          onClick={() => setView("dispensed")}
        >
          Dispensed Today ({dispensedToday.length})
        </Button>
      </div>

      {/* Ready for Dispense */}
      {view === "ready" && (
        <div className="grid gap-4">
          {readyForDispense.map((rx, i) => (
            <motion.div
              key={rx.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card highlight>
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-lg text-gray-900 dark:text-custom-blue">
                        {rx.medication}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                          {rx.rxNumber}
                        </span>
                        <Badge variant="success">{rx.status}</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4 rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/10 dark:to-emerald-900/10 border border-green-200 dark:border-green-800">
                    <div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Patient</div>
                      <div className="font-semibold text-gray-900 dark:text-custom-blue">{rx.patient}</div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">{rx.mrn}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Quantity</div>
                      <div className="font-semibold text-gray-900 dark:text-custom-blue">{rx.quantity}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Location</div>
                      <div className="text-sm text-gray-900 dark:text-gray-100">{rx.location}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Verified By</div>
                      <div className="text-sm text-gray-900 dark:text-gray-100">{rx.verifiedBy}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Prepared By</div>
                      <div className="text-sm text-gray-900 dark:text-gray-100">{rx.preparedBy}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Prescriber</div>
                      <div className="text-sm text-gray-900 dark:text-gray-100">{rx.prescriber}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
                    <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-400 mt-0.5" />
                    <div className="text-sm text-amber-800 dark:text-amber-200">
                      <strong>Verify patient identity</strong> before dispensing medication. Check patient wristband or photo ID.
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="primary">
                      <Package className="h-4 w-4 mr-1" />
                      Dispense to Patient
                    </Button>
                    <Button variant="ghost">
                      <FileText className="h-4 w-4 mr-1" />
                      Print Label
                    </Button>
                    <Button variant="ghost">View Order</Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* Dispensed Today */}
      {view === "dispensed" && (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-slate-700">
                  <th className="pb-3 font-medium">RX Number</th>
                  <th className="pb-3 font-medium">Patient</th>
                  <th className="pb-3 font-medium">Medication</th>
                  <th className="pb-3 font-medium">Quantity</th>
                  <th className="pb-3 font-medium">Dispensed Time</th>
                  <th className="pb-3 font-medium">Dispensed By</th>
                  <th className="pb-3 font-medium">Dispensed To</th>
                </tr>
              </thead>
              <tbody>
                {dispensedToday.map((rx, i) => (
                  <motion.tr
                    key={rx.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-t border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors"
                  >
                    <td className="py-4">
                      <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                        {rx.rxNumber}
                      </span>
                    </td>
                    <td className="py-4 font-medium text-gray-900 dark:text-gray-100">{rx.patient}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{rx.medication}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{rx.quantity}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{rx.dispensedTime}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{rx.dispensedBy}</td>
                    <td className="py-4 text-gray-600 dark:text-gray-400">{rx.dispensedTo}</td>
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

