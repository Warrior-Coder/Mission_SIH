import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertTriangle, Clock, MapPin, TrendingDown, Activity, Wrench } from "lucide-react";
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

export default function RecentAlerts({ alerts, isLoading }) {
  if (isLoading) {
    return (
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
          <Skeleton className="h-6 w-32" />
        </CardHeader>
        <CardContent className="space-y-4">
          {Array(5).fill(0).map((_, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg">
              <Skeleton className="w-8 h-8 rounded-lg" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-3 w-24" />
              </div>
              <Skeleton className="h-5 w-16 rounded-full" />
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-orange-500" />
          <CardTitle className="text-xl">Recent Alerts</CardTitle>
        </div>
        <Button size="sm" variant="outline" className="text-xs">
          View All
        </Button>
      </CardHeader>
      <CardContent className="space-y-3">
        {alerts.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
              <Activity className="w-8 h-8 text-green-600" />
            </div>
            <p className="text-gray-500">No active alerts</p>
            <p className="text-sm text-gray-400">All systems operating normally</p>
          </div>
        ) : (
          alerts.slice(0, 8).map((alert, index) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <div className="flex-shrink-0 w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                <AlertIcon type={alert.alert_type} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {alert.message}
                </p>
                <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  <span>{format(new Date(alert.created_date), 'MMM d, HH:mm')}</span>
                  <MapPin className="w-3 h-3 ml-2" />
                  <span>Station {alert.station_id}</span>
                </div>
              </div>
              <SeverityBadge severity={alert.severity} />
            </motion.div>
          ))
        )}
      </CardContent>
    </Card>
  );
}