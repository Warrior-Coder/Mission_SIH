import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import { MapPin, Radio, Droplets, AlertTriangle, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import 'leaflet/dist/leaflet.css';

const MapControls = () => {
  const map = useMap();
  
  return (
    <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
      <Button
        size="sm"
        variant="outline"
        className="bg-white/90 backdrop-blur-sm border-gray-200 hover:bg-white"
        onClick={() => map.zoomIn()}
      >
        <ZoomIn className="w-4 h-4" />
      </Button>
      <Button
        size="sm"
        variant="outline"
        className="bg-white/90 backdrop-blur-sm border-gray-200 hover:bg-white"
        onClick={() => map.zoomOut()}
      >
        <ZoomOut className="w-4 h-4" />
      </Button>
      <Button
        size="sm"
        variant="outline"
        className="bg-white/90 backdrop-blur-sm border-gray-200 hover:bg-white"
        onClick={() => map.setView([20.5937, 78.9629], 5)}
      >
        <RotateCcw className="w-4 h-4" />
      </Button>
    </div>
  );
};

const getMarkerColor = (station) => {
  if (station.status !== 'active') return '#6B7280'; // Gray
  switch (station.risk_level) {
    case 'safe': return '#10B981'; // Green
    case 'moderate': return '#F59E0B'; // Yellow
    case 'critical': return '#EF4444'; // Red
    default: return '#6B7280';
  }
};

const getMarkerSize = (station) => {
  switch (station.risk_level) {
    case 'critical': return 12;
    case 'moderate': return 10;
    default: return 8;
  }
};

export default function InteractiveMap({ stations, isLoading }) {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filteredStations = stations.filter(station => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'critical') return station.risk_level === 'critical';
    if (selectedFilter === 'moderate') return station.risk_level === 'moderate';
    if (selectedFilter === 'safe') return station.risk_level === 'safe';
    if (selectedFilter === 'inactive') return station.status !== 'active';
    return true;
  });

  if (isLoading) {
    return (
      <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader>
          <Skeleton className="h-6 w-48" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-96 w-full rounded-lg" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg overflow-hidden">
      <CardHeader className="pb-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-600" />
            <CardTitle className="text-xl">Station Locations</CardTitle>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button
              size="sm"
              variant={selectedFilter === 'all' ? 'default' : 'outline'}
              onClick={() => setSelectedFilter('all')}
              className="text-xs"
            >
              All ({stations.length})
            </Button>
            <Button
              size="sm"
              variant={selectedFilter === 'safe' ? 'default' : 'outline'}
              onClick={() => setSelectedFilter('safe')}
              className="text-xs bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
            >
              Safe ({stations.filter(s => s.risk_level === 'safe').length})
            </Button>
            <Button
              size="sm"
              variant={selectedFilter === 'moderate' ? 'default' : 'outline'}
              onClick={() => setSelectedFilter('moderate')}
              className="text-xs bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-100"
            >
              Moderate ({stations.filter(s => s.risk_level === 'moderate').length})
            </Button>
            <Button
              size="sm"
              variant={selectedFilter === 'critical' ? 'default' : 'outline'}
              onClick={() => setSelectedFilter('critical')}
              className="text-xs bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
            >
              Critical ({stations.filter(s => s.risk_level === 'critical').length})
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative h-96 w-full">
          <MapContainer
            center={[20.5937, 78.9629]}
            zoom={5}
            className="h-full w-full rounded-b-lg"
            zoomControl={false}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MapControls />
            {filteredStations.map((station) => (
              <CircleMarker
                key={station.id}
                center={[station.latitude, station.longitude]}
                radius={getMarkerSize(station)}
                pathOptions={{
                  color: getMarkerColor(station),
                  fillColor: getMarkerColor(station),
                  fillOpacity: 0.7,
                  weight: 2
                }}
              >
                <Popup className="custom-popup">
                  <div className="p-2 min-w-48">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-900">{station.station_name}</h3>
                      <Badge 
                        className={`text-xs ${
                          station.risk_level === 'safe' ? 'bg-green-100 text-green-800' :
                          station.risk_level === 'moderate' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}
                      >
                        {station.risk_level}
                      </Badge>
                    </div>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Radio className="w-3 h-3" />
                        <span>ID: {station.station_id}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Droplets className="w-3 h-3" />
                        <span>Water Level: {station.current_water_level?.toFixed(2) || 'N/A'}m</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3 h-3" />
                        <span>{station.district}, {station.state}</span>
                      </div>
                      {station.risk_level === 'critical' && (
                        <div className="flex items-center gap-2 text-red-600">
                          <AlertTriangle className="w-3 h-3" />
                          <span>Critical depletion detected</span>
                        </div>
                      )}
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        </div>
      </CardContent>
    </Card>
  );
}