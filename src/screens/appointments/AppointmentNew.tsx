import React, { useState } from "react";
import { Calendar, Clock, Plus, Search } from "lucide-react";
import { Button, Card, Input, Select, Label } from "../../components/ui";

export const AppointmentNew: React.FC = () => {
  const [step, setStep] = useState(1);

  return (
    <div className="max-w-4xl mx-auto">
      <Card title="Schedule New Appointment" highlight>
        {/* Progress Steps */}
        <div className="flex items-center justify-between mb-8">
          {[
            { num: 1, label: "Patient" },
            { num: 2, label: "Details" },
            { num: 3, label: "Confirm" },
          ].map((s, i) => (
            <div key={s.num} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`h-10 w-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                    step >= s.num
                      ? "bg-gradient-to-br from-primary-600 to-accent-600 text-custom-blue shadow-lg"
                      : "bg-gray-200 dark:bg-slate-700 text-gray-500 dark:text-gray-400"
                  }`}
                >
                  {s.num}
                </div>
                <div className="text-xs mt-2 font-medium text-gray-600 dark:text-gray-400">
                  {s.label}
                </div>
              </div>
              {i < 2 && (
                <div
                  className={`h-1 flex-1 mx-2 rounded transition-all ${
                    step > s.num ? "bg-gradient-to-r from-primary-600 to-accent-600" : "bg-gray-200 dark:bg-slate-700"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <form className="space-y-6">
          {/* Step 1: Patient Selection */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue mb-4">
                Select Patient
              </h3>

              <div>
                <Label htmlFor="searchPatient">Search Patient</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="searchPatient"
                    placeholder="Search by name or MRN..."
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input id="firstName" placeholder="Patient first name" required />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input id="lastName" placeholder="Patient last name" required />
                </div>
                <div>
                  <Label htmlFor="mrn">MRN</Label>
                  <Input id="mrn" placeholder="Medical Record Number" />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input id="phone" type="tel" placeholder="(555) 123-4567" required />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="button" variant="primary" onClick={() => setStep(2)}>
                  Next
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Appointment Details */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue mb-4">
                Appointment Details
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="department">Department *</Label>
                  <Select id="department" required>
                    <option value="">Select Department...</option>
                    <option value="cardiology">Cardiology</option>
                    <option value="neurology">Neurology</option>
                    <option value="endocrinology">Endocrinology</option>
                    <option value="orthopedics">Orthopedics</option>
                    <option value="pediatrics">Pediatrics</option>
                    <option value="internal">Internal Medicine</option>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="provider">Provider *</Label>
                  <Select id="provider" required>
                    <option value="">Select Provider...</option>
                    <option value="carter">Dr. Sarah Carter</option>
                    <option value="liu">Dr. James Liu</option>
                    <option value="patel">Dr. Priya Patel</option>
                    <option value="ross">Dr. Michael Ross</option>
                    <option value="johnson">Dr. Emily Johnson</option>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="appointmentType">Appointment Type *</Label>
                  <Select id="appointmentType" required>
                    <option value="">Select Type...</option>
                    <option value="new">New Patient</option>
                    <option value="followup">Follow-up</option>
                    <option value="consultation">Consultation</option>
                    <option value="physical">Physical Exam</option>
                    <option value="lab-review">Lab Review</option>
                    <option value="procedure">Procedure</option>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="duration">Duration *</Label>
                  <Select id="duration" required>
                    <option value="">Select Duration...</option>
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="45">45 minutes</option>
                    <option value="60">1 hour</option>
                    <option value="90">1.5 hours</option>
                    <option value="120">2 hours</option>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="date">Date *</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input id="date" type="date" className="pl-10" required />
                  </div>
                </div>

                <div>
                  <Label htmlFor="time">Time *</Label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input id="time" type="time" className="pl-10" required />
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="reason">Reason for Visit *</Label>
                <Input
                  id="reason"
                  placeholder="Brief description of visit reason"
                  required
                />
              </div>

              <div>
                <Label htmlFor="notes">Additional Notes</Label>
                <textarea
                  id="notes"
                  rows={3}
                  className="w-full rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-accent-500 focus:border-transparent transition-all resize-none"
                  placeholder="Any special instructions or notes..."
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="button" variant="ghost" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button type="button" variant="primary" onClick={() => setStep(3)}>
                  Next
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Confirmation */}
          {step === 3 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue mb-4">
                Review & Confirm
              </h3>

              <div className="rounded-xl bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 p-6 border border-primary-200 dark:border-primary-800">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-custom-blue mb-3">
                      Patient Information
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Name:</span>{" "}
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          John Doe
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">MRN:</span>{" "}
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          MRN-0009
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Phone:</span>{" "}
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          (555) 123-4567
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-custom-blue mb-3">
                      Appointment Details
                    </h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Date:</span>{" "}
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          October 10, 2025
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Time:</span>{" "}
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          10:00 AM
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Duration:</span>{" "}
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          30 minutes
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Provider:</span>{" "}
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          Dr. Sarah Carter
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Department:</span>{" "}
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          Cardiology
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400">Type:</span>{" "}
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          Follow-up
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-primary-200 dark:border-primary-800">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-custom-blue mb-2">
                    Reason for Visit
                  </h4>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Annual physical examination and blood pressure check
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
                <div className="text-amber-600 dark:text-amber-400">ℹ️</div>
                <div className="text-sm text-amber-800 dark:text-amber-200">
                  <strong>Reminder:</strong> Patient will receive confirmation via SMS and email.
                  Please ensure contact information is correct.
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="button" variant="ghost" onClick={() => setStep(2)}>
                  Back
                </Button>
                <Button type="submit" variant="primary">
                  <Plus className="h-4 w-4 mr-2" />
                  Confirm & Schedule
                </Button>
              </div>
            </div>
          )}
        </form>
      </Card>
    </div>
  );
};

