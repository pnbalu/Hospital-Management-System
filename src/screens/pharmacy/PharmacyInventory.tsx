import React, { useState } from "react";
import { motion } from "framer-motion";
import { Package, TrendingDown, AlertTriangle, Plus, Search, Edit2, BarChart3 } from "lucide-react";
import { Button, Card, Badge, Input } from "../../components/ui";

const medications = [
  {
    id: "med1",
    name: "Lisinopril 10mg",
    ndc: "0378-0335-77",
    genericName: "Lisinopril",
    strength: "10mg",
    form: "Tablet",
    manufacturer: "Mylan",
    currentStock: 487,
    reorderLevel: 200,
    maxStock: 1000,
    unitCost: 0.12,
    location: "Shelf A-12",
    expiryDate: "2026-03-15",
    status: "adequate",
  },
  {
    id: "med2",
    name: "Amoxicillin 500mg",
    ndc: "0093-4155-73",
    genericName: "Amoxicillin",
    strength: "500mg",
    form: "Capsule",
    manufacturer: "Teva",
    currentStock: 125,
    reorderLevel: 300,
    maxStock: 800,
    unitCost: 0.08,
    location: "Shelf B-05",
    expiryDate: "2025-12-20",
    status: "low",
  },
  {
    id: "med3",
    name: "Insulin Glargine 100 units/mL",
    ndc: "0088-2220-33",
    genericName: "Insulin Glargine",
    strength: "100 units/mL",
    form: "Vial",
    manufacturer: "Sanofi",
    currentStock: 45,
    reorderLevel: 50,
    maxStock: 100,
    unitCost: 125.00,
    location: "Refrigerator 1",
    expiryDate: "2026-01-10",
    status: "critical",
  },
  {
    id: "med4",
    name: "Ondansetron 4mg ODT",
    ndc: "0173-0785-00",
    genericName: "Ondansetron",
    strength: "4mg",
    form: "ODT",
    manufacturer: "Zydus",
    currentStock: 340,
    reorderLevel: 150,
    maxStock: 500,
    unitCost: 0.45,
    location: "Shelf C-18",
    expiryDate: "2026-06-30",
    status: "adequate",
  },
  {
    id: "med5",
    name: "Sumatriptan 100mg",
    ndc: "0378-6082-93",
    genericName: "Sumatriptan",
    strength: "100mg",
    form: "Tablet",
    manufacturer: "Mylan",
    currentStock: 82,
    reorderLevel: 100,
    maxStock: 250,
    unitCost: 2.50,
    location: "Shelf D-22",
    expiryDate: "2025-11-15",
    status: "low",
  },
];

export const PharmacyInventory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filteredMeds = medications.filter(med => {
    const searchMatch = searchTerm === "" || 
      med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      med.genericName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      med.ndc.includes(searchTerm);
    const statusMatch = filterStatus === "all" || med.status === filterStatus;
    return searchMatch && statusMatch;
  });

  const getStockPercentage = (current: number, max: number) => {
    return (current / max) * 100;
  };

  const getStockColor = (status: string) => {
    switch (status) {
      case "critical": return "from-danger-500 to-red-500";
      case "low": return "from-warning-500 to-yellow-500";
      case "adequate": return "from-success-500 to-emerald-500";
      default: return "from-gray-500 to-slate-500";
    }
  };

  const getStatusVariant = (status: string): "success" | "warning" | "danger" | "default" => {
    switch (status) {
      case "adequate": return "success";
      case "low": return "warning";
      case "critical": return "danger";
      default: return "default";
    }
  };

  const stats = {
    total: medications.length,
    adequate: medications.filter(m => m.status === "adequate").length,
    low: medications.filter(m => m.status === "low").length,
    critical: medications.filter(m => m.status === "critical").length,
    totalValue: medications.reduce((sum, m) => sum + (m.currentStock * m.unitCost), 0),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Pharmacy Inventory</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Monitor medication stock levels and manage inventory</p>
        </div>
        <Button variant="primary">
          <Plus className="h-4 w-4 mr-2" />
          Receive Stock
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: "Total Items", value: stats.total, color: "from-blue-500 to-cyan-500", icon: Package },
          { label: "Adequate", value: stats.adequate, color: "from-green-500 to-emerald-500", icon: CheckCircle },
          { label: "Low Stock", value: stats.low, color: "from-amber-500 to-yellow-500", icon: TrendingDown },
          { label: "Critical", value: stats.critical, color: "from-red-500 to-pink-500", icon: AlertTriangle },
          { 
            label: "Total Value", 
            value: `$${stats.totalValue.toLocaleString(undefined, {minimumFractionDigits: 0, maximumFractionDigits: 0})}`, 
            color: "from-purple-500 to-pink-500", 
            icon: BarChart3 
          },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">{stat.label}</div>
                  <div className="text-xl font-bold text-gray-900 dark:text-custom-blue">{stat.value}</div>
                </div>
                <div className={`p-2 rounded-lg bg-gradient-to-br ${stat.color}`}>
                  <stat.icon className="h-4 w-4 text-custom-blue" />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search by medication name, generic, or NDC..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          {[
            { key: "all", label: "All" },
            { key: "critical", label: "Critical" },
            { key: "low", label: "Low Stock" },
            { key: "adequate", label: "Adequate" },
          ].map(({ key, label }) => (
            <Button
              key={key}
              variant={filterStatus === key ? "primary" : "ghost"}
              onClick={() => setFilterStatus(key)}
              className="whitespace-nowrap"
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      {/* Inventory List */}
      <div className="grid gap-4">
        {filteredMeds.map((med, i) => (
          <motion.div
            key={med.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card highlight={med.status === "critical"}>
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex gap-4 flex-1">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 shrink-0">
                      <Pill className="h-6 w-6 text-custom-blue" />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-lg text-gray-900 dark:text-custom-blue">
                            {med.name}
                          </h4>
                          <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            {med.genericName} • {med.form}
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="font-mono text-xs bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">
                              NDC: {med.ndc}
                            </span>
                            <Badge variant={getStatusVariant(med.status)}>
                              {med.status}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm mt-3">
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Current Stock: </span>
                          <span className="font-semibold text-gray-900 dark:text-gray-100">
                            {med.currentStock}
                          </span>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Reorder Level: </span>
                          <span className="text-gray-900 dark:text-gray-100">{med.reorderLevel}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Unit Cost: </span>
                          <span className="text-gray-900 dark:text-gray-100">${med.unitCost.toFixed(2)}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Location: </span>
                          <span className="text-gray-900 dark:text-gray-100">{med.location}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Manufacturer: </span>
                          <span className="text-gray-900 dark:text-gray-100">{med.manufacturer}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Expiry: </span>
                          <span className="text-gray-900 dark:text-gray-100">{med.expiryDate}</span>
                        </div>
                        <div>
                          <span className="text-gray-500 dark:text-gray-400">Total Value: </span>
                          <span className="font-semibold text-gray-900 dark:text-gray-100">
                            ${(med.currentStock * med.unitCost).toFixed(2)}
                          </span>
                        </div>
                      </div>

                      {/* Stock Level Bar */}
                      <div className="mt-3">
                        <div className="flex justify-between text-xs mb-2">
                          <span className="text-gray-500 dark:text-gray-400">Stock Level</span>
                          <span className="font-medium text-gray-700 dark:text-gray-300">
                            {med.currentStock} / {med.maxStock} ({getStockPercentage(med.currentStock, med.maxStock).toFixed(0)}%)
                          </span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-gray-200 dark:bg-slate-700 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${getStockPercentage(med.currentStock, med.maxStock)}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className={`h-2 rounded-full bg-gradient-to-r ${getStockColor(med.status)}`}
                          />
                        </div>
                        {/* Reorder indicator */}
                        <div 
                          className="relative -mt-3 h-3 flex items-center" 
                          style={{ paddingLeft: `${(med.reorderLevel / med.maxStock) * 100}%` }}
                        >
                          <div className="w-0.5 h-3 bg-amber-500"></div>
                          <span className="text-xs text-amber-600 dark:text-amber-400 ml-1">Reorder</span>
                        </div>
                      </div>

                      {med.status === "critical" && (
                        <div className="flex items-start gap-2 p-3 rounded-lg bg-danger-50 dark:bg-danger-900/20 border border-danger-200 dark:border-danger-800 mt-3">
                          <AlertTriangle className="h-4 w-4 text-danger-600 dark:text-danger-400 mt-0.5" />
                          <div className="text-sm text-danger-800 dark:text-danger-200">
                            <strong>Critical Stock Level:</strong> Stock is below reorder level. Please reorder immediately.
                          </div>
                        </div>
                      )}

                      <div className="flex gap-2 mt-3">
                        <Button className="text-xs" variant="primary">
                          <Plus className="h-3 w-3 mr-1" />
                          Reorder
                        </Button>
                        <Button className="text-xs" variant="ghost">
                          <Edit2 className="h-3 w-3 mr-1" />
                          Adjust Stock
                        </Button>
                        <Button className="text-xs" variant="ghost">
                          View History
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredMeds.length === 0 && (
        <Card>
          <div className="text-center py-12">
            <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue mb-2">
              No medications found
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              No medications match your search criteria.
            </p>
          </div>
        </Card>
      )}
    </div>
  );
};

