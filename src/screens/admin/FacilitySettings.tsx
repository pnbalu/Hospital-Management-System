import React from "react";
import { Building2 } from "lucide-react";
import { Button, Card, Input, Label } from "../../components/ui";

export const FacilitySettings: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Facility Settings</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Configure hospital settings and preferences</p>
        </div>
      </div>

      {/* Settings Form */}
      <Card title="Hospital Information">
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="facilityName">Facility Name</Label>
              <Input id="facilityName" defaultValue="MediCare Hospital" />
            </div>
            <div>
              <Label htmlFor="facilityCode">Facility Code</Label>
              <Input id="facilityCode" defaultValue="MCH-001" />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="address">Address</Label>
              <Input id="address" defaultValue="123 Medical Center Drive" />
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" type="tel" defaultValue="(555) 123-4567" />
            </div>
            <div>
              <Label htmlFor="fax">Fax</Label>
              <Input id="fax" type="tel" defaultValue="(555) 123-4568" />
            </div>
          </div>
          <Button type="submit" variant="primary">
            Save Settings
          </Button>
        </form>
      </Card>
    </div>
  );
};

