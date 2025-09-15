import React, { useState, useEffect } from "react";
import { DWLRStation, WaterLevelReading } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Radio, 
  Search, 
  Filter, 
  MapPin, 
  Activity, 
  Droplets,
  TrendingDown,
  TrendingUp,
  Minus
} from "lucide-react";

import StationGrid from "../components/stations/StationGrid";
import StationDetails from "../components/stations/StationDetails";
import StationFilters from "../components/stations/StationFilters";

export default function Stations() {
  const [stations, setStations] = useState([]);
  const [selectedStation, setSelectedStation] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState({
    state: "all",
    status: "all", 
    riskLevel: "all"
  });

  useEffect(() => {
    loadStations();
  }, []);

  const loadStations = async () => {
    setIsLoading(true);
    try {
      const data = await DWLRStation.list('-last_updated', 100);
      setStations(data);
    } catch (error) {
      console.error('Error loading stations:', error);
    }
    setIsLoading(false);
  };

  const filteredStations = stations.filter(station => {
    const matchesSearch = station.station_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         station.station_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         station.district.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTab = activeTab === "all" ||
                      (activeTab === "active" && station.status === "active") ||
                      (activeTab === "critical" && station.risk_level === "critical") ||
                      (activeTab === "inactive" && station.status !== "active");

    const matchesFilters = (filters.state === "all" || station.state === filters.state) &&
                          (filters.status === "all" || station.status === filters.status) &&
                          (filters.riskLevel === "all" || station.risk_level === filters.riskLevel);

    return matchesSearch && matchesTab && matchesFilters;
  });

  return (
    <div className="p-4 md:p-8 space-y-8 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
              <Radio className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">DWLR Station Management</h1>
              <p className="text-gray-600">Monitor and manage groundwater monitoring stations</p>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search stations by name, ID, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white/80 backdrop-blur-sm border-0 shadow-md"
              />
            </div>
            <StationFilters filters={filters} onFiltersChange={setFilters} stations={stations} />
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-6">
            <TabsList className="bg-white/80 backdrop-blur-sm border-0 shadow-md">
              <TabsTrigger value="all" className="flex items-center gap-2">
                <Activity className="w-4 h-4" />
                All ({stations.length})
              </TabsTrigger>
              <TabsTrigger value="active" className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Active ({stations.filter(s => s.status === 'active').length})
              </TabsTrigger>
              <TabsTrigger value="critical" className="flex items-center gap-2">
                <TrendingDown className="w-4 h-4" />
                Critical ({stations.filter(s => s.risk_level === 'critical').length})
              </TabsTrigger>
              <TabsTrigger value="inactive" className="flex items-center gap-2">
                <Minus className="w-4 h-4" />
                Inactive ({stations.filter(s => s.status !== 'active').length})
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Station Grid */}
          <div className="lg:col-span-2">
            <StationGrid 
              stations={filteredStations}
              onSelectStation={setSelectedStation}
              selectedStation={selectedStation}
              isLoading={isLoading}
            />
          </div>

          {/* Station Details */}
          <div>
            <StationDetails 
              station={selectedStation}
              onClose={() => setSelectedStation(null)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}