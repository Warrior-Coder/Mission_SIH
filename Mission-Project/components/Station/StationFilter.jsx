import React from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Filter, RotateCcw } from "lucide-react";

export default function StationFilters({ filters, onFiltersChange, stations }) {
  const states = [...new Set(stations.map(s => s.state))].sort();
  const statuses = ['active', 'inactive', 'maintenance'];
  const riskLevels = ['safe', 'moderate', 'critical'];

  const handleFilterChange = (key, value) => {
    onFiltersChange(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const resetFilters = () => {
    onFiltersChange({
      state: "all",
      status: "all",
      riskLevel: "all"
    });
  };

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4 text-gray-500" />
        <Select value={filters.state} onValueChange={(value) => handleFilterChange('state', value)}>
          <SelectTrigger className="w-32 bg-white/80 backdrop-blur-sm border-0 shadow-md">
            <SelectValue placeholder="State" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All States</SelectItem>
            {states.map(state => (
              <SelectItem key={state} value={state}>{state}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Select value={filters.status} onValueChange={(value) => handleFilterChange('status', value)}>
        <SelectTrigger className="w-32 bg-white/80 backdrop-blur-sm border-0 shadow-md">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          {statuses.map(status => (
            <SelectItem key={status} value={status}>{status}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={filters.riskLevel} onValueChange={(value) => handleFilterChange('riskLevel', value)}>
        <SelectTrigger className="w-32 bg-white/80 backdrop-blur-sm border-0 shadow-md">
          <SelectValue placeholder="Risk" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Risk</SelectItem>
          {riskLevels.map(risk => (
            <SelectItem key={risk} value={risk}>{risk}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button 
        size="sm" 
        variant="outline" 
        onClick={resetFilters}
        className="bg-white/80 backdrop-blur-sm border-0 shadow-md"
      >
        <RotateCcw className="w-4 h-4 mr-2" />
        Reset
      </Button>
    </div>
  );
}