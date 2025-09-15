import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User } from "@/entities/User";
import { Shield, Users, FlaskConical, Droplets } from "lucide-react";
import { motion } from "framer-motion";

const roles = [
  {
    id: 'admin',
    title: 'System Administrator',
    icon: Shield,
    color: 'bg-red-500',
    description: 'Full system access, user management, system configuration',
    permissions: ['all_stations', 'user_management', 'system_config', 'reports', 'analytics']
  },
  {
    id: 'field_officer', 
    title: 'Field Officer',
    icon: Users,
    color: 'bg-blue-500',
    description: 'Field operations, station maintenance, data collection',
    permissions: ['assigned_stations', 'field_notes', 'maintenance_reports', 'basic_analytics']
  },
  {
    id: 'researcher',
    title: 'Research Scientist',
    icon: FlaskConical,
    color: 'bg-purple-500',
    description: 'Data analysis, research reports, advanced analytics',
    permissions: ['all_data_view', 'advanced_analytics', 'research_reports', 'export_data']
  }
];

export default function RoleSelector({ onRoleSelect }) {
  const [selectedRole, setSelectedRole] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!selectedRole) return;
    
    setIsLoading(true);
    
    // Simulate login process
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Update user data with role
    await User.updateMyUserData({
      role: selectedRole.id,
      department: selectedRole.title,
      permissions: selectedRole.permissions,
      last_login: new Date().toISOString()
    });

    // Store role in localStorage for persistence
    localStorage.setItem('userRole', selectedRole.id);
    localStorage.setItem('userPermissions', JSON.stringify(selectedRole.permissions));
    
    onRoleSelect(selectedRole);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="w-16 h-16 mx-auto bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-4">
            <Droplets className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AquaMonitor System</h1>
          <p className="text-gray-600">Select your role to access the groundwater monitoring platform</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {roles.map((role, index) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card 
                className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                  selectedRole?.id === role.id ? 'ring-2 ring-blue-500 bg-blue-50' : 'bg-white/80 backdrop-blur-sm'
                } border-0 shadow-md`}
                onClick={() => setSelectedRole(role)}
              >
                <CardHeader className="text-center pb-4">
                  <div className={`w-12 h-12 mx-auto ${role.color} rounded-xl flex items-center justify-center mb-3`}>
                    <role.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">{role.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">{role.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {role.permissions.slice(0, 3).map(permission => (
                      <Badge key={permission} variant="outline" className="text-xs">
                        {permission.replace(/_/g, ' ')}
                      </Badge>
                    ))}
                    {role.permissions.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{role.permissions.length - 3} more
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Button 
            onClick={handleLogin}
            disabled={!selectedRole || isLoading}
            className="bg-blue-600 hover:bg-blue-700 px-8 py-3"
            size="lg"
          >
            {isLoading ? 'Logging in...' : 'Access System'}
          </Button>
        </div>
      </div>
    </div>
  );
}