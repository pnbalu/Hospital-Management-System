import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Search, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { Button, Card, Badge, Input, Label } from "../../components/ui";

const verifications = [
  {
    id: "ver1",
    patient: "Aiden Lee",
    mrn: "MRN-0001",
    insurance: "BlueCross PPO",
    policyNumber: "BC123456789",
    groupNumber: "GRP001",
    status: "active",
    copay: 25,
    deductible: 1500,
    deductibleMet: 800,
    outOfPocketMax: 5000,
    outOfPocketMet: 1200,
    verifiedDate: "2025-10-08 09:00",
  },
  {
    id: "ver2",
    patient: "Maya Singh",
    mrn: "MRN-0002",
    insurance: "Aetna HMO",
    policyNumber: "AET987654321",
    groupNumber: "GRP002",
    status: "active",
    copay: 40,
    deductible: 2000,
    deductibleMet: 2000,
    outOfPocketMax: 6000,
    outOfPocketMet: 3500,
    verifiedDate: "2025-10-08 08:30",
  },
];

export const EligibilityCheck: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Insurance Eligibility</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Verify patient insurance coverage and benefits</p>
        </div>
      </div>

      {/* Verification Form */}
      <Card title="Verify Coverage" highlight>
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="patient">Patient *</Label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input id="patient" placeholder="Search patient..." className="pl-10" required />
              </div>
            </div>
            <div>
              <Label htmlFor="serviceDate">Service Date</Label>
              <Input id="serviceDate" type="date" />
            </div>
          </div>
          <Button type="submit" variant="primary">
            <ShieldCheck className="h-4 w-4 mr-2" />
            Verify Eligibility
          </Button>
        </form>
      </Card>

      {/* Recent Verifications */}
      <div className="grid gap-4">
        {verifications.map((ver, i) => (
          <motion.div
            key={ver.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card>
              <div className="flex gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-sky-500 to-blue-500 shrink-0">
                  <ShieldCheck className="h-6 w-6 text-custom-blue" />
                </div>

                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-lg text-gray-900 dark:text-custom-blue">
                        {ver.patient}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                          {ver.mrn}
                        </span>
                        <Badge variant={ver.status === "active" ? "success" : "danger"}>
                          <CheckCircle className="h-3 w-3 mr-1" />
                          {ver.status}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Insurance: </span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">{ver.insurance}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Policy #: </span>
                      <span className="text-gray-900 dark:text-gray-100">{ver.policyNumber}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Copay: </span>
                      <span className="text-gray-900 dark:text-gray-100">${ver.copay}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 rounded-lg bg-gray-50 dark:bg-slate-800/50">
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Deductible</div>
                      <div className="text-sm font-semibold text-gray-900 dark:text-custom-blue">
                        ${ver.deductibleMet.toLocaleString()} / ${ver.deductible.toLocaleString()}
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-gray-200 dark:bg-slate-700 mt-2 overflow-hidden">
                        <div 
                          className="h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
                          style={{ width: `${(ver.deductibleMet / ver.deductible) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-gray-50 dark:bg-slate-800/50">
                      <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Out-of-Pocket Max</div>
                      <div className="text-sm font-semibold text-gray-900 dark:text-custom-blue">
                        ${ver.outOfPocketMet.toLocaleString()} / ${ver.outOfPocketMax.toLocaleString()}
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-gray-200 dark:bg-slate-700 mt-2 overflow-hidden">
                        <div 
                          className="h-1.5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"
                          style={{ width: `${(ver.outOfPocketMet / ver.outOfPocketMax) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    Verified: {ver.verifiedDate}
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

