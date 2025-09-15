
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GroundwaterAlert, SystemNotification } from "@/entities/all";
import { 
  AlertTriangle, 
  Bell, 
  Search,
  Filter,
  Clock,
  MapPin,
  TrendingDown,
  Wrench,
  Activity,
  Settings,
  CheckCircle,
  X
} from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

const AlertIcon = ({ type }) => {
  switch (type) {
    case 'critical_depletion':
      return <TrendingDown className="w-4 h-4 text-red-500" />;
    case 'rapid_decline':
      return <AlertTriangle className="w-4 h-4 text-orange-500" />;
    case 'sensor_malfunction':
      return <Wrench className="w-4 h-4 text-gray-500" />;
    case 'recharge_event':
      return <Activity className="w-4 h-4 text-blue-500" />;
    default:
      return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
  }
};

const SeverityBadge = ({ severity }) => {
  const colors = {
    low: 'bg-blue-100 text-blue-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-orange-100 text-orange-800',
    critical: 'bg-red-100 text-red-800'
  };
  
  return (
    <Badge className={`text-xs ${colors[severity] || colors.medium}`}>
      {severity}
    </Badge>
  );
};

// Enhanced mock alerts for comprehensive display
const allAlerts = [
  {
    id: 'alert_1',
    station_id: 'DWLR_RJ_001',
    station_name: 'Jaipur Desert Monitor',
    alert_type: 'critical_depletion',
    severity: 'critical',
    message: 'Critical groundwater depletion - water level dropped 3.2m in 24 hours',
    threshold_value: 50.0,
    current_value: 52.8,
    created_date: new Date(Date.now() - 1800000).toISOString(),
    location: 'Jaipur, Rajasthan',
    is_resolved: false
  },
  {
    id: 'alert_2',
    station_id: 'DWLR_GJ_001',
    alert_type: 'rapid_decline',
    severity: 'high',
    message: 'Rapid water level decline observed - 2.5m drop in last 24 hours',
    threshold_value: 2.0,
    current_value: 2.8,
    created_date: new Date(Date.now() - 3600000).toISOString(),
    location: 'Ahmedabad, Gujarat',
    is_resolved: false
  },
  {
    id: 'alert_3',
    station_id: 'DWLR_HR_001',
    alert_type: 'sensor_malfunction',
    severity: 'medium',
    message: 'Station communication failure - offline for 8 hours',
    threshold_value: 4.0,
    current_value: 8.2,
    created_date: new Date(Date.now() - 28800000).toISOString(),
    location: 'Gurgaon, Haryana',
    is_resolved: false
  },
  {
    id: 'alert_4',
    station_id: 'DWLR_UP_001',
    alert_type: 'critical_depletion',
    severity: 'critical',
    message: 'Groundwater level below critical threshold',
    threshold_value: 25.0,
    current_value: 28.5,
    created_date: new Date(Date.now() - 7200000).toISOString(),
    location: 'Lucknow, Uttar Pradesh',
    is_resolved: false
  },
  {
    id: 'alert_5',
    station_id: 'DWLR_KA_002',
    alert_type: 'recharge_event',
    severity: 'low',
    message: 'Positive recharge detected following recent rainfall',
    threshold_value: 1.0,
    current_value: 2.3,
    created_date: new Date(Date.now() - 10800000).toISOString(),
    location: 'Mysore, Karnataka',
    is_resolved: true,
    resolved_at: new Date(Date.now() - 3600000).toISOString()
  }
];

const notificationSettings = {
  email_alerts: true,
  sms_alerts: false,
  push_notifications: true,
  critical_only: false,
  notification_frequency: 'immediate'
};

export default function Alerts() {
  const [alerts, setAlerts] = useState(allAlerts);
  const [filteredAlerts, setFilteredAlerts] = useState(allAlerts);
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let currentFiltered = alerts;

    if (searchTerm) {
      currentFiltered = currentFiltered.filter(alert =>
        alert.station_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alert.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alert.station_id.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (severityFilter !== 'all') {
      currentFiltered = currentFiltered.filter(alert => alert.severity === severityFilter);
    }

    if (statusFilter !== 'all') {
      if (statusFilter === 'active') {
        currentFiltered = currentFiltered.filter(alert => !alert.is_resolved);
      } else if (statusFilter === 'resolved') {
        currentFiltered = currentFiltered.filter(alert => alert.is_resolved);
      }
    }

    setFilteredAlerts(currentFiltered);
  }, [searchTerm, severityFilter, statusFilter, alerts]);

  const handleResolveAlert = async (alertId) => {
    setAlerts(prev => 
      prev.map(alert => 
        alert.id === alertId 
          ? { ...alert, is_resolved: true, resolved_at: new Date().toISOString() }
          : alert
      )
    );
  };

  const handleDismissAlert = async (alertId) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  const activeAlerts = alerts.filter(alert => !alert.is_resolved);
  const criticalAlerts = activeAlerts.filter(alert => alert.severity === 'critical');

  return (
    <div className="p-4 md:p-8 space-y-8 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Alerts Management</h1>
                <p className="text-gray-600">Monitor and manage system notifications and alerts</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Badge className="bg-red-100 text-red-800">
                {criticalAlerts.length} Critical
              </Badge>
              <Badge className="bg-yellow-100 text-yellow-800">
                {activeAlerts.length} Total Active
              </Badge>
            </div>
          </div>
          <div className="h-1 w-full bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-full opacity-30"></div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { title: 'Active Alerts', value: activeAlerts.length, color: 'text-orange-600', bgColor: 'bg-orange-100' },
            { title: 'Critical', value: criticalAlerts.length, color: 'text-red-600', bgColor: 'bg-red-100' },
            { title: 'Resolved Today', value: alerts.filter(a => a.is_resolved && a.resolved_at && new Date(a.resolved_at).toDateString() === new Date().toDateString()).length, color: 'text-green-600', bgColor: 'bg-green-100' },
            { title: 'Avg Response Time', value: '12 min', color: 'text-blue-600', bgColor: 'bg-blue-100' }
          ].map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                      <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                      <AlertTriangle className={`w-6 h-6 ${stat.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <Tabs defaultValue="active" className="space-y-6">
          <TabsList className="bg-white/80 backdrop-blur-sm border-0 shadow-md">
            <TabsTrigger value="active">Active Alerts</TabsTrigger>
            <TabsTrigger value="all">All Alerts</TabsTrigger>
            <TabsTrigger value="resolved">Resolved</TabsTrigger>
            <TabsTrigger value="settings">Notification Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-6">
            {/* Search and Filters */}
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search alerts by station, message, or location..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="flex gap-3">
                    <Select value={severityFilter} onValueChange={setSeverityFilter}>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Severity" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Severity</SelectItem>
                        <SelectItem value="critical">Critical</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-32">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="resolved">Resolved</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Alerts List */}
            <div className="space-y-4">
              {filteredAlerts.filter(alert => !alert.is_resolved).map((alert, index) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all ${
                    alert.severity === 'critical' ? 'border-l-4 border-red-500' :
                    alert.severity === 'high' ? 'border-l-4 border-orange-500' :
                    'border-l-4 border-yellow-500'
                  }`}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            alert.severity === 'critical' ? 'bg-red-100' :
                            alert.severity === 'high' ? 'bg-orange-100' :
                            'bg-yellow-100'
                          }`}>
                            <AlertIcon type={alert.alert_type} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold text-gray-900">{alert.station_name}</h3>
                              <SeverityBadge severity={alert.severity} />
                            </div>
                            <p className="text-gray-700 mb-3">{alert.message}</p>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <div className="flex items-center gap-1">
                                <MapPin className="w-3 h-3" />
                                <span>{alert.location}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                <span>{format(new Date(alert.created_date), 'MMM d, HH:mm')}</span>
                              </div>
                            </div>
                            {alert.current_value && alert.threshold_value && (
                              <div className="mt-2 text-sm">
                                <span className="text-gray-500">Current: </span>
                                <span className={`font-medium ${alert.severity === 'critical' ? 'text-red-600' : 'text-orange-600'}`}>
                                  {alert.current_value}
                                </span>
                                <span className="text-gray-500"> | Threshold: </span>
                                <span className="font-medium">{alert.threshold_value}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleResolveAlert(alert.id)}
                            className="text-green-600 border-green-200 hover:bg-green-50"
                          >
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Resolve
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDismissAlert(alert.id)}
                            className="text-gray-600 border-gray-200 hover:bg-gray-50"
                          >
                            <X className="w-4 h-4 mr-1" />
                            Dismiss
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="all" className="space-y-6">
            <div className="space-y-4">
              {filteredAlerts.map((alert, index) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`bg-white/80 backdrop-blur-sm border-0 shadow-lg ${
                    alert.is_resolved ? 'opacity-60' : ''
                  }`}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            alert.is_resolved ? 'bg-green-100' : 'bg-red-100'
                          }`}>
                            {alert.is_resolved ? (
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            ) : (
                              <AlertIcon type={alert.alert_type} />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="font-semibold text-gray-900">{alert.station_name}</h3>
                              <SeverityBadge severity={alert.severity} />
                              {alert.is_resolved && (
                                <Badge className="bg-green-100 text-green-800">Resolved</Badge>
                              )}
                            </div>
                            <p className="text-gray-700 mb-3">{alert.message}</p>
                            <div className="flex items-center gap-4 text-sm text-gray-600">
                              <span>{format(new Date(alert.created_date), 'MMM d, HH:mm')}</span>
                              {alert.resolved_at && (
                                <span>• Resolved: {format(new Date(alert.resolved_at), 'MMM d, HH:mm')}</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="resolved" className="space-y-6">
            <div className="space-y-4">
              {filteredAlerts.filter(alert => alert.is_resolved).map((alert, index) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg border-l-4 border-green-500">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold text-gray-900">{alert.station_name}</h3>
                            <Badge className="bg-green-100 text-green-800">Resolved</Badge>
                            <SeverityBadge severity={alert.severity} />
                          </div>
                          <p className="text-gray-700 mb-3">{alert.message}</p>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span>Created: {format(new Date(alert.created_date), 'MMM d, HH:mm')}</span>
                            {alert.resolved_at && (
                              <span>• Resolved: {format(new Date(alert.resolved_at), 'MMM d, HH:mm')}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="settings">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Notification Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Email Alerts</h4>
                      <p className="text-sm text-gray-600">Receive alerts via email</p>
                    </div>
                    <Button variant="outline" className="text-green-600">
                      {notificationSettings.email_alerts ? 'Enabled' : 'Disabled'}
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">SMS Notifications</h4>
                      <p className="text-sm text-gray-600">Get critical alerts via SMS</p>
                    </div>
                    <Button variant="outline" className="text-red-600">
                      {notificationSettings.sms_alerts ? 'Enabled' : 'Disabled'}
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Push Notifications</h4>
                      <p className="text-sm text-gray-600">Browser push notifications</p>
                    </div>
                    <Button variant="outline" className="text-green-600">
                      {notificationSettings.push_notifications ? 'Enabled' : 'Disabled'}
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Critical Only Mode</h4>
                      <p className="text-sm text-gray-600">Only receive critical severity alerts</p>
                    </div>
                    <Button variant="outline" className="text-red-600">
                      {notificationSettings.critical_only ? 'Enabled' : 'Disabled'}
                    </Button>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    Save Settings
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
