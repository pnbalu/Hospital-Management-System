import React from "react";
import { Plus } from "lucide-react";
import { Button, Card, Input, Select, Label } from "../../components/ui";

export const PatientRegister: React.FC = () => {
  return (
    <div className="max-w-4xl">
      <Card title="Register New Patient" highlight>
        <form className="space-y-6">
          {/* Demographics */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-custom-blue mb-4">Demographics</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name *</Label>
                <Input id="firstName" placeholder="Enter first name" required />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name *</Label>
                <Input id="lastName" placeholder="Enter last name" required />
              </div>
              <div>
                <Label htmlFor="dob">Date of Birth *</Label>
                <Input id="dob" type="date" required />
              </div>
              <div>
                <Label htmlFor="sex">Sex *</Label>
                <Select id="sex" required>
                  <option value="">Select...</option>
                  <option value="M">Male</option>
                  <option value="F">Female</option>
                  <option value="O">Other</option>
                </Select>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-custom-blue mb-4">Contact Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="phone">Phone *</Label>
                <Input id="phone" type="tel" placeholder="(555) 123-4567" required />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="patient@email.com" />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="address">Address *</Label>
                <Input id="address" placeholder="Street address" required />
              </div>
              <div>
                <Label htmlFor="city">City *</Label>
                <Input id="city" placeholder="City" required />
              </div>
              <div>
                <Label htmlFor="state">State *</Label>
                <Input id="state" placeholder="State" required />
              </div>
              <div>
                <Label htmlFor="zip">ZIP Code *</Label>
                <Input id="zip" placeholder="12345" required />
              </div>
            </div>
          </div>

          {/* Insurance Information */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-custom-blue mb-4">Insurance Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="insurance">Insurance Provider</Label>
                <Input id="insurance" placeholder="Insurance provider name" />
              </div>
              <div>
                <Label htmlFor="policyNumber">Policy Number</Label>
                <Input id="policyNumber" placeholder="Policy number" />
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-custom-blue mb-4">Emergency Contact</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="emergencyName">Contact Name *</Label>
                <Input id="emergencyName" placeholder="Full name" required />
              </div>
              <div>
                <Label htmlFor="emergencyPhone">Contact Phone *</Label>
                <Input id="emergencyPhone" type="tel" placeholder="(555) 123-4567" required />
              </div>
              <div>
                <Label htmlFor="relationship">Relationship *</Label>
                <Select id="relationship" required>
                  <option value="">Select...</option>
                  <option value="spouse">Spouse</option>
                  <option value="parent">Parent</option>
                  <option value="child">Child</option>
                  <option value="sibling">Sibling</option>
                  <option value="friend">Friend</option>
                  <option value="other">Other</option>
                </Select>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" variant="primary">
              <Plus className="h-4 w-4 mr-2" />
              Register Patient
            </Button>
            <Button type="button" variant="ghost">
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

