import React from "react";
import { motion } from "framer-motion";
import { Plus, Pill, Edit2 } from "lucide-react";
import { Button, Card, Badge } from "../../components/ui";

const demoMedications = [
  { id: "m1", name: "Lisinopril", dosage: "10mg", frequency: "Once daily", prescriber: "Dr. Sarah Carter", startDate: "2024-06-15", status: "active", refills: 3 },
  { id: "m2", name: "Atorvastatin", dosage: "20mg", frequency: "Once daily at bedtime", prescriber: "Dr. Sarah Carter", startDate: "2024-06-15", status: "active", refills: 5 },
  { id: "m3", name: "Sumatriptan", dosage: "100mg", frequency: "As needed for migraine", prescriber: "Dr. James Liu", startDate: "2025-01-20", status: "active", refills: 2 },
  { id: "m4", name: "Metformin", dosage: "500mg", frequency: "Twice daily with meals", prescriber: "Dr. Priya Patel", startDate: "2023-03-10", status: "active", refills: 6 },
  { id: "m5", name: "Glipizide", dosage: "5mg", frequency: "Once daily before breakfast", prescriber: "Dr. Priya Patel", startDate: "2023-08-22", status: "active", refills: 4 },
];

export const PatientMedications: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Current Medications</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Active prescriptions and medication history</p>
        </div>
        <Button variant="primary">
          <Plus className="h-4 w-4 mr-2" />
          Prescribe Medication
        </Button>
      </div>

      <div className="grid gap-4">
        {demoMedications.map((med, i) => (
          <motion.div
            key={med.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card>
              <div className="flex items-start justify-between">
                <div className="flex gap-4 flex-1">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 text-custom-blue">
                    <Pill className="h-6 w-6" />
                  </div>
                  
                  <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold text-lg text-gray-900 dark:text-custom-blue">
                          {med.name}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {med.dosage} • {med.frequency}
                        </p>
                      </div>
                      <Badge variant="success">{med.status}</Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Prescriber: </span>
                        <span className="text-gray-900 dark:text-gray-100">{med.prescriber}</span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Start Date: </span>
                        <span className="text-gray-900 dark:text-gray-100">{med.startDate}</span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Refills: </span>
                        <Badge>{med.refills} remaining</Badge>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-2">
                      <Button className="text-xs" variant="ghost">
                        <Edit2 className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                      <Button className="text-xs" variant="ghost">
                        Refill Request
                      </Button>
                      <Button className="text-xs" variant="ghost">
                        Discontinue
                      </Button>
                    </div>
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

