import React from "react";
import { motion } from "framer-motion";
import { Shield, Plus, Edit2 } from "lucide-react";
import { Button, Card, Badge } from "../../components/ui";

const roles = [
  {
    id: "role1",
    name: "Physician",
    description: "Full clinical access",
    userCount: 15,
    permissions: ["View All Patients", "Create Orders", "Sign Notes", "Prescribe Medications"],
  },
  {
    id: "role2",
    name: "Nurse",
    description: "Clinical care provider",
    userCount: 45,
    permissions: ["View Assigned Patients", "Document Vitals", "Administer Medications"],
  },
  {
    id: "role3",
    name: "Administrator",
    description: "System administration",
    userCount: 3,
    permissions: ["User Management", "System Settings", "All Modules"],
  },
];

export const RolePermissions: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">Role & Permissions</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage user roles and access permissions</p>
        </div>
        <Button variant="primary">
          <Plus className="h-4 w-4 mr-2" />
          Add Role
        </Button>
      </div>

      {/* Roles List */}
      <div className="grid gap-4">
        {roles.map((role, i) => (
          <motion.div
            key={role.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card>
              <div className="flex gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-slate-500 to-gray-500 shrink-0">
                  <Shield className="h-6 w-6 text-custom-blue" />
                </div>
                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-semibold text-lg text-gray-900 dark:text-custom-blue">{role.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{role.description}</p>
                      <Badge className="mt-2">{role.userCount} users</Badge>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">Permissions</div>
                    <div className="flex flex-wrap gap-2">
                      {role.permissions.map((perm, idx) => (
                        <Badge key={idx}>{perm}</Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button className="text-xs" variant="ghost">
                      <Edit2 className="h-3 w-3 mr-1" />
                      Edit Permissions
                    </Button>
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

