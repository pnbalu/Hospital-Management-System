import React from "react";
import { motion } from "framer-motion";
import { Users, Plus, Edit2, Lock } from "lucide-react";
import { Button, Card, Badge } from "../../components/ui";

const users = [
  {
    id: "user1",
    name: "Dr. Sarah Carter",
    email: "s.carter@hospital.com",
    role: "Physician",
    department: "Cardiology",
    status: "active",
    lastLogin: "2025-10-08 08:00",
  },
  {
    id: "user2",
    name: "Nurse Johnson",
    email: "johnson@hospital.com",
    role: "Nurse",
    department: "Med/Surg",
    status: "active",
    lastLogin: "2025-10-08 07:30",
  },
  {
    id: "user3",
    name: "Admin User",
    email: "admin@hospital.com",
    role: "Administrator",
    department: "IT",
    status: "active",
    lastLogin: "2025-10-08 09:15",
  },
];

export const UserManagement: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-custom-blue">User Management</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Manage system users and access</p>
        </div>
        <Button variant="primary">
          <Plus className="h-4 w-4 mr-2" />
          Add User
        </Button>
      </div>

      {/* Users List */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-slate-700">
                <th className="pb-3 font-medium">Name</th>
                <th className="pb-3 font-medium">Email</th>
                <th className="pb-3 font-medium">Role</th>
                <th className="pb-3 font-medium">Department</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Last Login</th>
                <th className="pb-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, i) => (
                <motion.tr
                  key={user.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-t border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="py-4 font-medium text-gray-900 dark:text-gray-100">{user.name}</td>
                  <td className="py-4 text-gray-600 dark:text-gray-400">{user.email}</td>
                  <td className="py-4"><Badge>{user.role}</Badge></td>
                  <td className="py-4 text-gray-600 dark:text-gray-400">{user.department}</td>
                  <td className="py-4">
                    <Badge variant="success">{user.status}</Badge>
                  </td>
                  <td className="py-4 text-gray-600 dark:text-gray-400">{user.lastLogin}</td>
                  <td className="py-4 text-right">
                    <div className="flex gap-2 justify-end">
                      <Button className="text-xs" variant="ghost">
                        <Edit2 className="h-3 w-3 mr-1" />
                        Edit
                      </Button>
                      <Button className="text-xs" variant="ghost">
                        <Lock className="h-3 w-3 mr-1" />
                        Reset Password
                      </Button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

