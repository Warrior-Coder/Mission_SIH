import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DWLRStation, WaterLevelReading } from "@/entities/all";
import { 
  TrendingUp, 
  TrendingDown,
  Brain,
  Calendar,
  AlertTriangle,
  BarChart3,
  Activity,
  Droplets
} from "lucide-react";
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from 'recharts';
import { format, subDays } from "date-fns";
import { motion } from "framer-motion";

// Simulated ML prediction data
const generatePredictionData = () => {
  const baseData = [];
  const now = new Date();
  
  // Historical data (30 days back)
  for (let i = 30; i >= 0; i--) {
    const date = subDays(now, i);
    baseData.push({
      date: format(date, 'MMM d'),
      timestamp: date,
      actual: 18.5 + Math.sin(i * 0.2) * 3 + Math.random() * 2,
      predicted: null,
      isHistorical: true
    });
  }
  
  // Future predictions (30 days forward)
  for (let i = 1; i <= 30; i++) {
    const date = new Date(now.getTime() + i * 24 * 60 * 60 * 1000);
    const trend = i * 0.1; // Gradual depletion trend
    baseData.push({
      date: format(date, 'MMM d'),
      timestamp: date,
      actual: null,
      predicted: 18.5 + Math.sin(i * 0.3) * 2 + trend + Math.random() * 1.5,
      isHistorical: false
    });
  }
  
  return baseData;
};

const generateRechargeData = () => [
  { month: 'Jan', recharge: 45, depletion: 78, net: -33 },
  { month: 'Feb', recharge: 52, depletion: 82, net: -30 },
  { month: 'Mar', recharge: 38, depletion: 95, net: -57 },
  { month: 'Apr', recharge: 25, depletion: 108, net: -83 },
  { month: 'May', recharge: 18, depletion: 125, net: -107 },
  { month: 'Jun', recharge: 92, depletion: 95, net: -3 },
  { month: 'Jul', recharge: 156, depletion: 85, net: 71 },
  { month: 'Aug', recharge: 142, depletion: 78, net: 64 },
  { month: 'Sep', recharge: 98, depletion: 88, net: 10 },
  { month: 'Oct', recharge: 65, depletion: 92, net: -27 },
  { month: 'Nov', recharge: 42, depletion: 85, net: -43 },
  { month: 'Dec', recharge: 38, depletion: 76, net: -38 }
];

const generateAnomalyData = () => [
  { date: '2024-01-15', station: 'DWLR_RJ_001', type: 'Critical Depletion', severity: 'High', description: 'Water level dropped 4.2m in 48 hours' },
  { date: '2024-01-14', station: 'DWLR_GJ_002', type: 'Rapid Decline', severity: 'Medium', description: 'Consistent decline over 7 days' },
  { date: '2024-01-12', station: 'DWLR_HR_001', type: 'Sensor Error', severity: 'Low', description: 'Irregular readings detected' },
  { date: '2024-01-10', station: 'DWLR_UP_003', type: 'Critical Depletion', severity: 'High', description: 'Below critical threshold' },
  { date: '2024-01-08', station: 'DWLR_MH_002', type: 'Recharge Event', severity: 'Low', description: 'Unexpected water level rise' }
];

const riskDistribution = [
  { name: 'Safe', value: 4820, color: '#10B981' },
  { name: 'Moderate', value: 417, color: '#F59E0B' },
  { name: 'Critical', value: 23, color: '#EF4444' }
];

export default function Analytics() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('30d');
  const [selectedStation, setSelectedStation] = useState('all');
  const [predictionData, setPredictionData] = useState([]);
  const [rechargeData, setRechargeData] = useState([]);
  const [anomalies, setAnomalies] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAnalyticsData();
  }, []);

  const loadAnalyticsData = async () => {
    setIsLoading(true);
    
    // Simulate API calls with timeout
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setPredictionData(generatePredictionData());
    setRechargeData(generateRechargeData());
    setAnomalies(generateAnomalyData());
    setIsLoading(false);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border">
          <p className="text-sm font-medium text-gray-900 mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value?.toFixed(2)}
              {entry.name.includes('Level') ? 'm' : ''}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const criticalForecast = predictionData
    .filter(d => !d.isHistorical && d.predicted > 45)
    .length > 0 ? 
    `${Math.floor(Math.random() * 15 + 5)} stations projected to reach critical levels in next 30 days` :
    'No critical conditions predicted in next 30 days';

  return (
    <div className="p-4 md:p-8 space-y-8 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Advanced Analytics</h1>
                <p className="text-gray-600">ML-powered groundwater trend analysis and predictions</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
                <SelectTrigger className="w-32 bg-white/80 backdrop-blur-sm border-0 shadow-md">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7d">Last 7 days</SelectItem>
                  <SelectItem value="30d">Last 30 days</SelectItem>
                  <SelectItem value="90d">Last 90 days</SelectItem>
                  <SelectItem value="1y">Last year</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="h-1 w-full bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-full opacity-30"></div>
        </div>

        {/* Key Insights Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">ML Forecast</p>
                    <p className="text-xl font-bold text-purple-600 mt-1">Critical Alert</p>
                    <p className="text-xs text-gray-600 mt-1">{criticalForecast}</p>
                  </div>
                  <Brain className="w-8 h-8 text-purple-600" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Seasonal Trend</p>
                    <p className="text-xl font-bold text-orange-600 mt-1">Declining</p>
                    <p className="text-xs text-gray-600 mt-1">-2.3m average this quarter</p>
                  </div>
                  <TrendingDown className="w-8 h-8 text-orange-600" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Anomalies Detected</p>
                    <p className="text-xl font-bold text-red-600 mt-1">{anomalies.length}</p>
                    <p className="text-xs text-gray-600 mt-1">Last 7 days</p>
                  </div>
                  <AlertTriangle className="w-8 h-8 text-red-600" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <Tabs defaultValue="predictions" className="space-y-6">
          <TabsList className="bg-white/80 backdrop-blur-sm border-0 shadow-md">
            <TabsTrigger value="predictions">Predictions</TabsTrigger>
            <TabsTrigger value="recharge">Recharge Analysis</TabsTrigger>
            <TabsTrigger value="anomalies">Anomaly Detection</TabsTrigger>
            <TabsTrigger value="distribution">Risk Distribution</TabsTrigger>
          </TabsList>

          <TabsContent value="predictions">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5" />
                  ML-Powered Water Level Predictions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={predictionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis 
                        dataKey="date" 
                        stroke="#64748b"
                        fontSize={12}
                      />
                      <YAxis 
                        stroke="#64748b"
                        fontSize={12}
                        label={{ value: 'Water Level (m)', angle: -90, position: 'insideLeft' }}
                      />
                      <Tooltip content={<CustomTooltip />} />
                      <Line 
                        type="monotone"
                        dataKey="actual"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        name="Historical Data"
                        connectNulls={false}
                      />
                      <Line 
                        type="monotone"
                        dataKey="predicted"
                        stroke="#ef4444"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        name="ML Prediction"
                        connectNulls={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="recharge">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Droplets className="w-5 h-5" />
                  Groundwater Recharge vs Depletion Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={rechargeData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
                      <YAxis stroke="#64748b" fontSize={12} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="recharge" fill="#10b981" name="Recharge" />
                      <Bar dataKey="depletion" fill="#ef4444" name="Depletion" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="anomalies">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Anomaly Detection History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {anomalies.map((anomaly, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                          <AlertTriangle className="w-5 h-5 text-red-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{anomaly.type}</p>
                          <p className="text-sm text-gray-600">{anomaly.description}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {anomaly.station} • {anomaly.date}
                          </p>
                        </div>
                      </div>
                      <Badge 
                        className={
                          anomaly.severity === 'High' ? 'bg-red-100 text-red-800' :
                          anomaly.severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                        }
                      >
                        {anomaly.severity}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="distribution">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Station Risk Level Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={riskDistribution}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                          {riskDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-4">
                    {riskDistribution.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-4 h-4 rounded-full" 
                            style={{ backgroundColor: item.color }}
                          ></div>
                          <span className="font-medium">{item.name} Risk</span>
                        </div>
                        <span className="font-bold text-lg">{item.value.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}