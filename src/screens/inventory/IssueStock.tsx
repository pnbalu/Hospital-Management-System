import React from "react";
import { PackageMinus } from "lucide-react";
import { Button, Card, Input, Label, Select } from "../../components/ui";

export const IssueStock: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Issue Stock</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Issue supplies to departments</p>
        </div>
      </div>

      {/* Issue Form */}
      <Card title="Issue Inventory" highlight>
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="itemCode">Item Code *</Label>
              <Input id="itemCode" placeholder="Search item..." required />
            </div>
            <div>
              <Label htmlFor="quantity">Quantity to Issue *</Label>
              <Input id="quantity" type="number" placeholder="0" required />
            </div>
            <div>
              <Label htmlFor="department">Issue To (Department) *</Label>
              <Select id="department" required>
                <option value="">Select department...</option>
                <option value="icu">ICU</option>
                <option value="medsurg">Med/Surg</option>
                <option value="ed">Emergency Department</option>
                <option value="or">Operating Room</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="requestedBy">Requested By</Label>
              <Input id="requestedBy" placeholder="Staff name" />
            </div>
          </div>
          <Button type="submit" variant="primary">
            <PackageMinus className="h-4 w-4 mr-2" />
            Issue Items
          </Button>
        </form>
      </Card>
    </div>
  );
};

