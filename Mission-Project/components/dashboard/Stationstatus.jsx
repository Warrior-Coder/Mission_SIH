import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Radio, Battery, Signal, Thermometer, Activity } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

const StatusIndicator = ({ status }) => {
  const colors = {
    active: 'bg-green-400',
    inactive: 'bg-red-400', 
    maintenance: 'bg-yellow-400'
  };
  
  return (
    <div className={`w-3 h-3 rounded-full ${colors[status] || colors.inactive} ${status === 'active' ? 'animate-pulse' : ''}`} />
  );
};

const RiskBadge = ({ risk }) => {
  const colors = {
    safe: 'bg-green-100 text-green-800',
    moderate: 'bg-yellow-100 text-yellow-800',
    critical: 'bg-red-100 text-red-800'
  };
  
  return (
    <Badge className={`text-xs ${colors[risk] || colors.moderate}`}>
      {risk}
    </Badge>
  );
};

export default function StationStatus({ stations, isLoading }) {
  if (isLoading) {
    return (
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
          <Skeleton className="h-6 w-32" />
        </CardHeader>
        <CardContent className="space-y-4">
          {Array(6).fill(0).map((_, i) => (
            <div key={i} className="flex items-center gap-3 p-3 rounded-lg">
              <Skeleton className="w-3 h-3 rounded-full" />
              <div className="flex-1 space-y-1">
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

  const criticalStations = stations.filter(s => s.risk_level === 'critical' || s.status !== 'active');
  const displayStations = criticalStations.length > 0 ? criticalStations.slice(0, 8) : stations.slice(0, 8);

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-purple-600" />
          <CardTitle className="text-xl">Station Status</CardTitle>
        </div>
        <Button size="sm" variant="outline" className="text-xs">
          View All
        </Button>
      </CardHeader>
      <CardContent className="space-y-3">
        {displayStations.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <Radio className="w-8 h-8 text-blue-600" />
            </div>
            <p className="text-gray-500">No stations to display</p>
          </div>
        ) : (
          displayStations.map((station, index) => (
            <motion.div
              key={station.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <StatusIndicator status={station.status} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {station.station_name}
                </p>
                <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Radio className="w-3 h-3" />
                    {station.station_id}
                  </span>
                  <span className="flex items-center gap-1">
                    <Thermometer className="w-3 h-3" />
                    {station.current_water_level?.toFixed(1) || 'N/A'}m
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <RiskBadge risk={station.risk_level} />
                <span className="text-xs text-gray-400">
                  {station.last_updated ? format(new Date(station.last_updated), 'HH:mm') : 'N/A'}
                </span>
              </div>
            </motion.div>
          ))
        )}
        
        {criticalStations.length > 0 && (
          <div className="mt-4 p-3 bg-red-50 rounded-lg border border-red-200">
            <div className="flex items-center gap-2 text-sm text-red-700">
              <Activity className="w-4 h-4" />
              <span className="font-medium">
                {criticalStations.length} stations need immediate attention
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}