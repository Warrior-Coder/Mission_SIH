
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { WaterLevelReading } from "@/entities/all";
import { 
  Radio, 
  MapPin, 
  Droplets, 
  Activity, 
  Calendar,
  TrendingUp,
  Battery,
  Signal,
  X
} from "lucide-react";
import { format } from "date-fns";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function StationDetails({ station, onClose }) {
  const [readings, setReadings] = useState([]);
  const [isLoadingReadings, setIsLoadingReadings] = useState(false);

  useEffect(() => {
    const loadStationReadings = async () => {
      if (!station) return;
      
      setIsLoadingReadings(true);
      try {
        const data = await WaterLevelReading.filter(
          { station_id: station.station_id },
          '-timestamp',
          20
        );
        setReadings(data);
      } catch (error) {
        console.error('Error loading readings:', error);
      }
      setIsLoadingReadings(false);
    };

    if (station) {
      loadStationReadings();
    }
  }, [station]);

  if (!station) {
    return (
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg sticky top-8">
        <CardContent className="p-12 text-center">
          <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <Radio className="w-8 h-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Select a Station</h3>
          <p className="text-gray-500">Choose a station from the list to view detailed information</p>
        </CardContent>
      </Card>
    );
  }

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'safe': return 'text-green-600 bg-green-100 border-green-200';
      case 'moderate': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'critical': return 'text-red-600 bg-red-100 border-red-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100 border-green-200';
      case 'inactive': return 'text-red-600 bg-red-100 border-red-200';
      case 'maintenance': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg sticky top-8 max-h-[calc(100vh-4rem)] overflow-y-auto">
      <CardHeader className="flex flex-row items-start justify-between pb-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
            <Radio className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <CardTitle className="text-xl">{station.station_name}</CardTitle>
            <p className="text-sm text-gray-500">ID: {station.station_id}</p>
          </div>
        </div>
        <Button size="sm" variant="ghost" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Status Badges */}
        <div className="flex gap-2">
          <Badge className={`border ${getStatusColor(station.status)}`}>
            {station.status}
          </Badge>
          <Badge className={`border ${getRiskColor(station.risk_level)}`}>
            {station.risk_level} risk
          </Badge>
        </div>

        {/* Location Information */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Location Details
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">State:</span>
              <span className="font-medium">{station.state}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">District:</span>
              <span className="font-medium">{station.district}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Block:</span>
              <span className="font-medium">{station.block || 'N/A'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Coordinates:</span>
              <span className="font-medium">{station.latitude.toFixed(4)}, {station.longitude.toFixed(4)}</span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Water Level Information */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Droplets className="w-4 h-4" />
            Water Level Data
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Current Level:</span>
              <span className="font-medium">{station.current_water_level?.toFixed(2) || 'N/A'}m</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Static Level:</span>
              <span className="font-medium">{station.static_water_level?.toFixed(2) || 'N/A'}m</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Well Depth:</span>
              <span className="font-medium">{station.well_depth || 'N/A'}m</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Last Updated:</span>
              <span className="font-medium">
                {station.last_updated ? format(new Date(station.last_updated), 'MMM d, HH:mm') : 'N/A'}
              </span>
            </div>
          </div>
        </div>

        <Separator />

        {/* Recent Readings Chart */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Recent Readings
          </h3>
          {isLoadingReadings ? (
            <div className="h-32 bg-gray-50 rounded-lg animate-pulse" />
          ) : readings.length > 0 ? (
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={readings.reverse()}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="timestamp"
                    tickFormatter={(value) => format(new Date(value), 'HH:mm')}
                    fontSize={10}
                  />
                  <YAxis fontSize={10} />
                  <Tooltip
                    labelFormatter={(value) => format(new Date(value), 'MMM d, HH:mm')}
                    formatter={(value) => [value.toFixed(2) + 'm', 'Water Level']}
                  />
                  <Line 
                    type="monotone"
                    dataKey="water_level"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-32 bg-gray-50 rounded-lg flex items-center justify-center">
              <p className="text-gray-500 text-sm">No recent readings available</p>
            </div>
          )}
        </div>

        <Separator />

        {/* System Information */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Activity className="w-4 h-4" />
            System Information
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Installation Date:</span>
              <span className="font-medium">
                {station.installation_date ? format(new Date(station.installation_date), 'MMM d, yyyy') : 'N/A'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Data Quality:</span>
              <span className="font-medium text-green-600">Good</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-4">
          <Button size="sm" className="flex-1">
            View Full History
          </Button>
          <Button size="sm" variant="outline" className="flex-1">
            Generate Report
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
