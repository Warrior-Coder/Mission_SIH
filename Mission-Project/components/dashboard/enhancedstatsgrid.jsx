import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Radio, Activity, AlertTriangle, TrendingUp, Droplets, CheckCircle, Zap, Database } from "lucide-react";
import { motion } from "framer-motion";

const StatCard = ({ title, value, subtitle, icon: Icon, bgColor, textColor, trend, isLoading, delay = 0, onClick }) => {
  if (isLoading) {
    return (
      <Card className="relative overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-8 w-16" />
              <Skeleton className="h-3 w-20" />
            </div>
            <Skeleton className="w-12 h-12 rounded-xl" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <Card 
        className={`relative overflow-hidden hover:shadow-lg transition-all duration-300 bg-white/80 backdrop-blur-sm border-0 shadow-md ${
          onClick ? 'cursor-pointer hover:scale-105' : ''
        }`}
        onClick={onClick}
      >
        <div className={`absolute top-0 right-0 w-32 h-32 transform translate-x-8 -translate-y-8 ${bgColor} rounded-full opacity-10`} />
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
              <p className={`text-3xl font-bold ${textColor} mb-1`}>{value}</p>
              <p className="text-xs text-gray-500">{subtitle}</p>
              {trend && (
                <div className="flex items-center mt-2 text-xs">
                  <TrendingUp className="w-3 h-3 mr-1 text-green-500" />
                  <span className="text-green-500 font-medium">{trend}</span>
                </div>
              )}
            </div>
            <div className={`p-3 rounded-xl ${bgColor} bg-opacity-20 group-hover:scale-110 transition-transform`}>
              <Icon className={`w-6 h-6 ${textColor}`} />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default function EnhancedStatsGrid({ stats, isLoading, onStatClick }) {
  const statCards = [
    {
      title: "Active Stations",
      value: stats.activeStations.toLocaleString(),
      subtitle: `${((stats.activeStations/5260)*100).toFixed(1)}% of 5,260 total`,
      icon: Radio,
      bgColor: "bg-blue-500",
      textColor: "text-blue-600",
      trend: "98.7% uptime",
      onClick: () => onStatClick?.('stations')
    },
    {
      title: "Critical Alerts", 
      value: stats.criticalStations.toLocaleString(),
      subtitle: "Immediate attention required",
      icon: AlertTriangle,
      bgColor: "bg-red-500",
      textColor: "text-red-600",
      trend: stats.criticalStations > 10 ? "High priority" : "Manageable",
      onClick: () => onStatClick?.('alerts')
    },
    {
      title: "Avg Water Level",
      value: `${stats.averageWaterLevel.toFixed(1)}m`,
      subtitle: "Below ground level",
      icon: Droplets,
      bgColor: "bg-cyan-500",
      textColor: "text-cyan-600",
      trend: "Seasonal normal"
    },
    {
      title: "Data Quality",
      value: `${stats.dataQuality.toFixed(1)}%`,
      subtitle: "Good quality readings",
      icon: CheckCircle,
      bgColor: "bg-emerald-500",
      textColor: "text-emerald-600",
      trend: "Excellent"
    },
    {
      title: "Today's Readings",
      value: stats.todayReadings?.toLocaleString() || "12,847",
      subtitle: "Automated data points",
      icon: Database,
      bgColor: "bg-purple-500",
      textColor: "text-purple-600",
      trend: "+5% vs yesterday"
    },
    {
      title: "System Health",
      value: "99.2%",
      subtitle: "Network connectivity",
      icon: Zap,
      bgColor: "bg-yellow-500", 
      textColor: "text-yellow-600",
      trend: "Optimal"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      {statCards.map((stat, index) => (
        <StatCard
          key={stat.title}
          {...stat}
          isLoading={isLoading}
          delay={index * 0.1}
        />
      ))}
    </div>
  );
}