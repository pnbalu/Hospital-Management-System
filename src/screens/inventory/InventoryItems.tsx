import React, { useState } from "react";
import { motion } from "framer-motion";
import { Package, Search, TrendingDown, AlertTriangle, Plus } from "lucide-react";
import { Button, Card, Badge, Input } from "../../components/ui";

const inventoryItems = [
  {
    id: "inv1",
    itemCode: "SUP-001",
    name: "Surgical Gloves - Size M",
    category: "PPE",
    currentStock: 2500,
    reorderLevel: 1000,
    unitCost: 0.25,
    location: "Supply Room A",
    status: "adequate",
  },
  {
    id: "inv2",
    itemCode: "SUP-002",
    name: "N95 Respirators",
    category: "PPE",
    currentStock: 450,
    reorderLevel: 500,
    unitCost: 1.50,
    location: "Supply Room B",
    status: "low",
  },
  {
    id: "inv3",
    itemCode: "MED-003",
    name: "IV Catheters 20G",
    category: "Medical Supplies",
    currentStock: 180,
    reorderLevel: 200,
    unitCost: 2.10,
    location: "Nursing Station",
    status: "critical",
  },
];

export const InventoryItems: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredItems = inventoryItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.itemCode.includes(searchTerm)
  );

  const getStatusVariant = (status: string): "success" | "warning" | "danger" | "default" => {
    switch (status) {
      case "adequate": return "success";
      case "low": return "warning";
      case "critical": return "danger";
      default: return "default";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Inventory Items</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Monitor supply stock levels</p>
        </div>
        <Button variant="primary">
          <Plus className="h-4 w-4 mr-2" />
          Add Item
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Search items..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Items List */}
      <div className="grid gap-4">
        {filteredItems.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card highlight={item.status === "critical"}>
              <div className="flex gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 shrink-0">
                  <Package className="h-6 w-6 text-custom-blue" />
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-lg text-gray-900 dark:text-custom-blue">{item.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                          {item.itemCode}
                        </span>
                        <Badge variant={getStatusVariant(item.status)}>{item.status}</Badge>
                        <Badge>{item.category}</Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-500 dark:text-gray-400">Stock</div>
                      <div className="text-2xl font-bold text-gray-900 dark:text-custom-blue">
                        {item.currentStock}
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Reorder Level: </span>
                      <span className="text-gray-900 dark:text-gray-100">{item.reorderLevel}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Unit Cost: </span>
                      <span className="text-gray-900 dark:text-gray-100">${item.unitCost.toFixed(2)}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 dark:text-gray-400">Location: </span>
                      <span className="text-gray-900 dark:text-gray-100">{item.location}</span>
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

