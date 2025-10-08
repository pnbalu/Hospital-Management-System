import React from "react";
import { motion } from "framer-motion";
import { Plus, AlertCircle, Edit2, Trash2 } from "lucide-react";
import { Button, Card, Badge } from "../../components/ui";

const demoAllergies = [
  { id: "a1", allergen: "Penicillin", reaction: "Severe rash, hives", severity: "High", onset: "2015-03-20", status: "active" },
  { id: "a2", allergen: "Shellfish", reaction: "Anaphylaxis", severity: "High", onset: "2010-07-15", status: "active" },
  { id: "a3", allergen: "Latex", reaction: "Contact dermatitis", severity: "Moderate", onset: "2018-05-10", status: "active" },
  { id: "a4", allergen: "Aspirin", reaction: "Gastrointestinal upset", severity: "Low", onset: "2012-11-22", status: "active" },
];

export const PatientAllergies: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Patient Allergies</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Critical allergy information</p>
        </div>
        <Button variant="primary">
          <Plus className="h-4 w-4 mr-2" />
          Add Allergy
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {demoAllergies.map((allergy, i) => (
          <motion.div
            key={allergy.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card highlight={allergy.severity === 'High'}>
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <AlertCircle className={`h-5 w-5 ${
                      allergy.severity === 'High' ? 'text-danger-500' :
                      allergy.severity === 'Moderate' ? 'text-warning-500' :
                      'text-gray-400'
                    }`} />
                    <h4 className="font-semibold text-lg text-gray-900 dark:text-custom-blue">
                      {allergy.allergen}
                    </h4>
                  </div>
                  <Badge variant={
                    allergy.severity === 'High' ? 'danger' :
                    allergy.severity === 'Moderate' ? 'warning' :
                    'default'
                  }>
                    {allergy.severity}
                  </Badge>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Reaction: </span>
                    <span className="text-gray-900 dark:text-gray-100">{allergy.reaction}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 dark:text-gray-400">Onset Date: </span>
                    <span className="text-gray-900 dark:text-gray-100">{allergy.onset}</span>
                  </div>
                  <div>
                    <Badge variant="success">{allergy.status}</Badge>
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button className="text-xs flex-1" variant="ghost">
                    <Edit2 className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                  <Button className="text-xs flex-1" variant="ghost">
                    <Trash2 className="h-3 w-3 mr-1" />
                    Remove
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

