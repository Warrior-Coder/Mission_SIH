import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Droplets } from "lucide-react";
import { format } from "date-fns";

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border">
        <p className="text-sm font-medium text-gray-900">
          {format(new Date(label), 'MMM d, HH:mm')}
        </p>
        <p className="text-sm text-blue-600">
          Water Level: {payload[0].value.toFixed(2)}m below ground
        </p>
      </div>
    );
  }
  return null;
};

export default function WaterLevelChart({ readings, isLoading }) {
  if (isLoading) {
    return (
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
          <Skeleton className="h-6 w-48" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-64 w-full" />
        </CardContent>
      </Card>
    );
  }

  // Process data for chart - group by hour and average
  const processedData = readings
    .filter(reading => reading.quality_flag === 'good')
    .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
    .slice(0, 50) // Limit to recent 50 readings
    .map(reading => ({
      timestamp: reading.timestamp,
      waterLevel: reading.water_level,
      station: reading.station_id
    }));

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-blue-600" />
          <CardTitle className="text-xl">Water Level Trends</CardTitle>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Droplets className="w-4 h-4" />
          <span>Real-time data</span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={processedData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis 
                dataKey="timestamp"
                tickFormatter={(value) => format(new Date(value), 'HH:mm')}
                stroke="#64748b"
                fontSize={12}
              />
              <YAxis 
                stroke="#64748b"
                fontSize={12}
                label={{ value: 'Depth (m)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone"
                dataKey="waterLevel"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, stroke: '#3b82f6', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
          <span>Showing last {processedData.length} quality readings</span>
          <span>Updates every 15 minutes</span>
        </div>
      </CardContent>
    </Card>
  );
}