import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Radio, Activity, AlertTriangle, TrendingUp, Droplets, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const StatCard = ({ title, value, subtitle, icon: Icon, bgColor, textColor, trend, isLoading, delay = 0 }) => {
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
      <Card className="relative overflow-hidden hover:shadow-lg transition-all duration-300 bg-white/80 backdrop-blur-sm border-0 shadow-md">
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

export default function StatsGrid({ stats, isLoading }) {
  const statCards = [
    {
      title: "Total Stations",
      value: stats.totalStations.toLocaleString(),
      subtitle: "DWLR monitoring points",
      icon: Radio,
      bgColor: "bg-blue-500",
      textColor: "text-blue-600",
      trend: "+12 this month"
    },
    {
      title: "Active Stations", 
      value: stats.activeStations.toLocaleString(),
      subtitle: `${((stats.activeStations/stats.totalStations)*100).toFixed(1)}% operational`,
      icon: Activity,
      bgColor: "bg-green-500", 
      textColor: "text-green-600",
      trend: "98.3% uptime"
    },
    {
      title: "Critical Alerts",
      value: stats.criticalStations.toLocaleString(),
      subtitle: "Stations need attention",
      icon: AlertTriangle,
      bgColor: "bg-red-500",
      textColor: "text-red-600",
      trend: stats.criticalStations > 0 ? "High priority" : "All clear"
    },
    {
      title: "Avg Water Level",
      value: `${stats.averageWaterLevel.toFixed(1)}m`,
      subtitle: "Below ground level",
      icon: Droplets,
      bgColor: "bg-cyan-500",
      textColor: "text-cyan-600",
      trend: "±0.2m this week"
    },
    {
      title: "Active Alerts",
      value: stats.activeAlerts.toLocaleString(),
      subtitle: "Unresolved notifications",
      icon: AlertTriangle,
      bgColor: "bg-orange-500",
      textColor: "text-orange-600"
    },
    {
      title: "Data Quality",
      value: `${stats.dataQuality.toFixed(1)}%`,
      subtitle: "Good quality readings",
      icon: CheckCircle,
      bgColor: "bg-emerald-500",
      textColor: "text-emerald-600",
      trend: "Excellent"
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