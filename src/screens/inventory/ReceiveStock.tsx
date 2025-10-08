import React from "react";
import { motion } from "framer-motion";
import { PackagePlus, Scan } from "lucide-react";
import { Button, Card, Input, Label, Select } from "../../components/ui";

export const ReceiveStock: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Receive Stock</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Log incoming inventory deliveries</p>
        </div>
      </div>

      {/* Receive Form */}
      <Card title="Receive Inventory" highlight>
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="itemCode">Item Code *</Label>
              <div className="relative">
                <Scan className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input id="itemCode" placeholder="Scan or enter..." className="pl-10" required />
              </div>
            </div>
            <div>
              <Label htmlFor="quantity">Quantity Received *</Label>
              <Input id="quantity" type="number" placeholder="0" required />
            </div>
            <div>
              <Label htmlFor="lot">Lot Number</Label>
              <Input id="lot" placeholder="Lot number" />
            </div>
            <div>
              <Label htmlFor="expiry">Expiry Date</Label>
              <Input id="expiry" type="date" />
            </div>
          </div>
          <Button type="submit" variant="primary">
            <PackagePlus className="h-4 w-4 mr-2" />
            Receive Items
          </Button>
        </form>
      </Card>
    </div>
  );
};

