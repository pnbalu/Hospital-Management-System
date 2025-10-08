import React from "react";
import { Home } from "lucide-react";
import { Card, Button } from "./ui";

interface PlaceholderScreenProps {
  moduleName: string;
  subName: string;
  moduleColor: string;
  ModuleIcon: React.ComponentType<{ className?: string }>;
}

export const PlaceholderScreen: React.FC<PlaceholderScreenProps> = ({ 
  moduleName, 
  subName, 
  moduleColor,
  ModuleIcon 
}) => (
  <Card title={`${moduleName} — ${subName}`} highlight>
    <div className="text-center py-12">
      <div className={`inline-flex p-6 rounded-2xl bg-gradient-to-br ${moduleColor} mb-4`}>
        <ModuleIcon className="h-12 w-12 text-custom-blue" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 dark:text-custom-blue mb-2">
        {moduleName} Module
      </h3>
      <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
        This module is ready for development. Connect your backend API to enable {subName.toLowerCase()} workflows and start managing hospital operations efficiently.
      </p>
      <div className="mt-6">
        <Button variant="primary">
          Configure Module
        </Button>
      </div>
    </div>
  </Card>
);

