import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Radio, MapPin, Droplets, Activity, Clock } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

const StatusIndicator = ({ status }) => {
  const colors = {
    active: 'bg-green-400 animate-pulse',
    inactive: 'bg-red-400',
    maintenance: 'bg-yellow-400'
  };
  
  return <div className={`w-3 h-3 rounded-full ${colors[status] || colors.inactive}`} />;
};

const RiskBadge = ({ risk }) => {
  const colors = {
    safe: 'bg-green-100 text-green-800 border-green-200',
    moderate: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    critical: 'bg-red-100 text-red-800 border-red-200'
  };
  
  return (
    <Badge className={`text-xs border ${colors[risk] || colors.moderate}`}>
      {risk}
    </Badge>
  );
};

const StationCard = ({ station, isSelected, onSelect, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
    >
      <Card 
        className={`cursor-pointer transition-all duration-200 hover:shadow-lg bg-white/80 backdrop-blur-sm border-0 shadow-md ${
          isSelected ? 'ring-2 ring-blue-500 shadow-blue-100' : ''
        }`}
        onClick={() => onSelect(station)}
      >
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Radio className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-lg">{station.station_name}</h3>
                <p className="text-sm text-gray-500">ID: {station.station_id}</p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <StatusIndicator status={station.status} />
              <RiskBadge risk={station.risk_level} />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>{station.district}, {station.state}</span>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Droplets className="w-4 h-4" />
              <span>Water Level: {station.current_water_level?.toFixed(2) || 'N/A'}m below ground</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Activity className="w-4 h-4" />
              <span>Well Depth: {station.well_depth || 'N/A'}m</span>
            </div>

            {station.last_updated && (
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Clock className="w-4 h-4" />
                <span>Updated: {format(new Date(station.last_updated), 'MMM d, yyyy HH:mm')}</span>
              </div>
            )}
          </div>

          {station.risk_level === 'critical' && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-700 font-medium">
                ⚠️ Critical water depletion detected
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default function StationGrid({ stations, onSelectStation, selectedStation, isLoading }) {
  if (isLoading) {
    return (
      <div className="grid gap-6">
        {Array(6).fill(0).map((_, i) => (
          <Card key={i} className="bg-white/80 backdrop-blur-sm border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Skeleton className="w-10 h-10 rounded-lg" />
                  <div className="space-y-2">
                    <Skeleton className="h-5 w-32" />
                    <Skeleton className="h-4 w-24" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Skeleton className="w-3 h-3 rounded-full" />
                  <Skeleton className="h-5 w-16 rounded-full" />
                </div>
              </div>
              <div className="space-y-3">
                <Skeleton className="h-4 w-48" />
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-4 w-36" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (stations.length === 0) {
    return (
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-md">
        <CardContent className="p-12 text-center">
          <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Radio className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No stations found</h3>
          <p className="text-gray-500">Try adjusting your search or filter criteria</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-6">
      {stations.map((station, index) => (
        <StationCard
          key={station.id}
          station={station}
          isSelected={selectedStation?.id === station.id}
          onSelect={onSelectStation}
          delay={index * 0.1}
        />
      ))}
    </div>
  );
}