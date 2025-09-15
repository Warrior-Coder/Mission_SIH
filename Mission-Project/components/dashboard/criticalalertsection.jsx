import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, MapPin, Clock, TrendingDown, Wrench } from "lucide-react";
import { motion } from "framer-motion";
import { format } from "date-fns";

const AlertIcon = ({ type }) => {
  switch (type) {
    case 'critical_depletion':
      return <TrendingDown className="w-4 h-4 text-red-500" />;
    case 'sensor_malfunction':
      return <Wrench className="w-4 h-4 text-orange-500" />;
    default:
      return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
  }
};

// Enhanced mock critical alerts
const criticalAlerts = [
  {
    id: 'alert_1',
    station_id: 'DWLR_RJ_001',
    station_name: 'Jaipur Desert Monitor',
    alert_type: 'critical_depletion',
    severity: 'critical',
    message: 'Water level dropped 3.2m in 24 hours - immediate intervention required',
    current_value: 52.8,
    threshold_value: 50.0,
    created_date: new Date(Date.now() - 1800000).toISOString(), // 30 min ago
    location: 'Jaipur, Rajasthan'
  },
  {
    id: 'alert_2',
    station_id: 'DWLR_GJ_002',
    station_name: 'Ahmedabad Industrial Zone',
    alert_type: 'critical_depletion', 
    severity: 'critical',
    message: 'Groundwater depletion exceeding sustainable limits',
    current_value: 38.5,
    threshold_value: 35.0,
    created_date: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
    location: 'Ahmedabad, Gujarat'
  },
  {
    id: 'alert_3',
    station_id: 'DWLR_HR_001',
    station_name: 'Gurgaon IT Corridor',
    alert_type: 'sensor_malfunction',
    severity: 'high',
    message: 'Communication failure - station offline for 8 hours',
    current_value: 0,
    threshold_value: 2,
    created_date: new Date(Date.now() - 28800000).toISOString(), // 8 hours ago
    location: 'Gurgaon, Haryana'
  }
];

export default function CriticalAlertsSection({ onViewAll }) {
  return (
    <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
            <AlertTriangle className="w-5 h-5 text-red-600" />
          </div>
          <div>
            <CardTitle className="text-xl">Critical Alerts</CardTitle>
            <p className="text-sm text-gray-500">Require immediate attention</p>
          </div>
        </div>
        <Badge className="bg-red-100 text-red-800 border-red-200">
          {criticalAlerts.length} Active
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        {criticalAlerts.map((alert, index) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-start gap-4 p-4 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors cursor-pointer"
          >
            <div className="flex-shrink-0 w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertIcon type={alert.alert_type} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-gray-900 text-sm">
                  {alert.station_name}
                </h4>
                <Badge className="bg-red-200 text-red-800 text-xs">
                  {alert.severity}
                </Badge>
              </div>
              <p className="text-sm text-gray-700 mb-2">{alert.message}</p>
              <div className="flex items-center gap-4 text-xs text-gray-600">
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span>{alert.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{format(new Date(alert.created_date), 'HH:mm MMM d')}</span>
                </div>
              </div>
              {alert.current_value > 0 && (
                <div className="mt-2 text-xs">
                  <span className="text-gray-500">Current: </span>
                  <span className="font-medium text-red-600">{alert.current_value}m</span>
                  <span className="text-gray-500"> | Threshold: </span>
                  <span className="font-medium">{alert.threshold_value}m</span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
        
        <Button 
          variant="outline" 
          className="w-full mt-4 border-red-200 text-red-700 hover:bg-red-50"
          onClick={onViewAll}
        >
          View All Critical Alerts
        </Button>
      </CardContent>
    </Card>
  );
}