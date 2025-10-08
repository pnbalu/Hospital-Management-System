import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Activity, Heart, Thermometer, Wind, Droplets, TrendingUp, TrendingDown } from "lucide-react";
import { Button, Card, Badge, Input, Label } from "../../components/ui";

const vitalSigns = [
  {
    id: "v1",
    dateTime: "2025-10-08 09:30",
    patient: "Aiden Lee",
    mrn: "MRN-0001",
    recordedBy: "Nurse Johnson",
    vitals: {
      temperature: { value: 98.6, unit: "°F", status: "normal" },
      bloodPressure: { systolic: 128, diastolic: 82, unit: "mmHg", status: "elevated" },
      heartRate: { value: 72, unit: "bpm", status: "normal" },
      respiratoryRate: { value: 16, unit: "/min", status: "normal" },
      oxygenSaturation: { value: 98, unit: "%", status: "normal" },
      weight: { value: 185, unit: "lbs", status: "normal" },
      height: { value: 70, unit: "in", status: "normal" },
      bmi: { value: 26.5, status: "overweight" },
    }
  },
  {
    id: "v2",
    dateTime: "2025-10-07 14:15",
    patient: "Maya Singh",
    mrn: "MRN-0002",
    recordedBy: "Nurse Williams",
    vitals: {
      temperature: { value: 99.2, unit: "°F", status: "elevated" },
      bloodPressure: { systolic: 118, diastolic: 75, unit: "mmHg", status: "normal" },
      heartRate: { value: 68, unit: "bpm", status: "normal" },
      respiratoryRate: { value: 14, unit: "/min", status: "normal" },
      oxygenSaturation: { value: 99, unit: "%", status: "normal" },
      weight: { value: 142, unit: "lbs", status: "normal" },
      height: { value: 65, unit: "in", status: "normal" },
      bmi: { value: 23.6, status: "normal" },
    }
  },
  {
    id: "v3",
    dateTime: "2025-10-07 10:00",
    patient: "Luis Garcia",
    mrn: "MRN-0003",
    recordedBy: "Nurse Martinez",
    vitals: {
      temperature: { value: 98.4, unit: "°F", status: "normal" },
      bloodPressure: { systolic: 142, diastolic: 88, unit: "mmHg", status: "high" },
      heartRate: { value: 78, unit: "bpm", status: "normal" },
      respiratoryRate: { value: 18, unit: "/min", status: "normal" },
      oxygenSaturation: { value: 97, unit: "%", status: "normal" },
      weight: { value: 210, unit: "lbs", status: "overweight" },
      height: { value: 69, unit: "in", status: "normal" },
      bmi: { value: 31.0, status: "obese" },
    }
  },
];

export const EMRVitals: React.FC = () => {
  const [showForm, setShowForm] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "high":
      case "obese":
        return "text-danger-500";
      case "elevated":
      case "overweight":
        return "text-warning-500";
      case "normal":
        return "text-success-500";
      default:
        return "text-gray-500";
    }
  };

  const getTrendIcon = (value: number, normal: number) => {
    if (value > normal) return <TrendingUp className="h-3 w-3 text-danger-500" />;
    if (value < normal) return <TrendingDown className="h-3 w-3 text-success-500" />;
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Vital Signs</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Monitor and track patient vital signs</p>
        </div>
        <Button variant="primary" onClick={() => setShowForm(!showForm)}>
          <Plus className="h-4 w-4 mr-2" />
          Record Vitals
        </Button>
      </div>

      {/* Quick Entry Form */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
        >
          <Card title="Record New Vital Signs" highlight>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="patient">Patient *</Label>
                  <Input id="patient" placeholder="Search patient..." required />
                </div>
                <div>
                  <Label htmlFor="dateTime">Date & Time *</Label>
                  <Input id="dateTime" type="datetime-local" required />
                </div>
                <div>
                  <Label htmlFor="recordedBy">Recorded By</Label>
                  <Input id="recordedBy" placeholder="Staff name" />
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <Label htmlFor="temp">Temperature (°F)</Label>
                  <Input id="temp" type="number" step="0.1" placeholder="98.6" />
                </div>
                <div>
                  <Label htmlFor="bp">Blood Pressure</Label>
                  <Input id="bp" placeholder="120/80" />
                </div>
                <div>
                  <Label htmlFor="hr">Heart Rate (bpm)</Label>
                  <Input id="hr" type="number" placeholder="72" />
                </div>
                <div>
                  <Label htmlFor="rr">Resp. Rate (/min)</Label>
                  <Input id="rr" type="number" placeholder="16" />
                </div>
                <div>
                  <Label htmlFor="o2">O2 Saturation (%)</Label>
                  <Input id="o2" type="number" placeholder="98" />
                </div>
                <div>
                  <Label htmlFor="weight">Weight (lbs)</Label>
                  <Input id="weight" type="number" placeholder="150" />
                </div>
                <div>
                  <Label htmlFor="height">Height (in)</Label>
                  <Input id="height" type="number" placeholder="68" />
                </div>
                <div>
                  <Label htmlFor="pain">Pain Level (0-10)</Label>
                  <Input id="pain" type="number" min="0" max="10" placeholder="0" />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <Button type="submit" variant="primary">
                  Save Vitals
                </Button>
                <Button type="button" variant="ghost" onClick={() => setShowForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </Card>
        </motion.div>
      )}

      {/* Vitals Records */}
      <div className="grid gap-4">
        {filteredNotes.map((record, i) => (
          <motion.div
            key={record.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card>
              <div className="space-y-4">
                {/* Patient Info */}
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold text-base text-gray-900 dark:text-custom-blue">
                      {record.patient}
                    </h4>
                    <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 mt-1">
                      <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                        {record.mrn}
                      </span>
                      <span>{record.dateTime}</span>
                      <span>Recorded by: {record.recordedBy}</span>
                    </div>
                  </div>
                </div>

                {/* Vital Signs Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {/* Temperature */}
                  <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30">
                    <div className="flex items-center gap-2 mb-2">
                      <Thermometer className="h-4 w-4 text-red-500" />
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Temp</span>
                    </div>
                    <div className={`text-2xl font-bold ${getStatusColor(record.vitals.temperature.status)}`}>
                      {record.vitals.temperature.value}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{record.vitals.temperature.unit}</div>
                  </div>

                  {/* Blood Pressure */}
                  <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-900/30">
                    <div className="flex items-center gap-2 mb-2">
                      <Activity className="h-4 w-4 text-purple-500" />
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400">BP</span>
                    </div>
                    <div className={`text-2xl font-bold ${getStatusColor(record.vitals.bloodPressure.status)}`}>
                      {record.vitals.bloodPressure.systolic}/{record.vitals.bloodPressure.diastolic}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{record.vitals.bloodPressure.unit}</div>
                  </div>

                  {/* Heart Rate */}
                  <div className="p-3 rounded-xl bg-pink-50 dark:bg-pink-900/10 border border-pink-100 dark:border-pink-900/30">
                    <div className="flex items-center gap-2 mb-2">
                      <Heart className="h-4 w-4 text-pink-500" />
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Heart Rate</span>
                    </div>
                    <div className={`text-2xl font-bold ${getStatusColor(record.vitals.heartRate.status)}`}>
                      {record.vitals.heartRate.value}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{record.vitals.heartRate.unit}</div>
                  </div>

                  {/* O2 Saturation */}
                  <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30">
                    <div className="flex items-center gap-2 mb-2">
                      <Wind className="h-4 w-4 text-blue-500" />
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400">SpO2</span>
                    </div>
                    <div className={`text-2xl font-bold ${getStatusColor(record.vitals.oxygenSaturation.status)}`}>
                      {record.vitals.oxygenSaturation.value}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{record.vitals.oxygenSaturation.unit}</div>
                  </div>
                </div>

                {/* Additional Vitals */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  <div className="flex justify-between p-2 rounded-lg bg-gray-50 dark:bg-slate-800/50">
                    <span className="text-gray-600 dark:text-gray-400">Weight:</span>
                    <span className="font-semibold text-gray-900 dark:text-gray-100">
                      {record.vitals.weight.value} {record.vitals.weight.unit}
                    </span>
                  </div>
                  <div className="flex justify-between p-2 rounded-lg bg-gray-50 dark:bg-slate-800/50">
                    <span className="text-gray-600 dark:text-gray-400">Height:</span>
                    <span className="font-semibold text-gray-900 dark:text-gray-100">
                      {record.vitals.height.value} {record.vitals.height.unit}
                    </span>
                  </div>
                  <div className="flex justify-between p-2 rounded-lg bg-gray-50 dark:bg-slate-800/50">
                    <span className="text-gray-600 dark:text-gray-400">BMI:</span>
                    <span className={`font-semibold ${getStatusColor(record.vitals.bmi.status)}`}>
                      {record.vitals.bmi.value}
                    </span>
                  </div>
                  <div className="flex justify-between p-2 rounded-lg bg-gray-50 dark:bg-slate-800/50">
                    <span className="text-gray-600 dark:text-gray-400">Resp Rate:</span>
                    <span className="font-semibold text-gray-900 dark:text-gray-100">
                      {record.vitals.respiratoryRate.value} {record.vitals.respiratoryRate.unit}
                    </span>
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

