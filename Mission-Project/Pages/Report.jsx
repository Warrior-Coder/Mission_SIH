import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { DWLRStation, WaterLevelReading } from "@/entities/all";
import { 
  FileText, 
  Download, 
  Calendar,
  Filter,
  FileSpreadsheet,
  FileImage,
  Settings,
  Clock,
  MapPin
} from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";

// Sample report templates
const reportTemplates = [
  {
    id: 'daily_summary',
    name: 'Daily Summary Report',
    description: 'Comprehensive daily overview of all station readings and alerts',
    format: 'PDF',
    estimatedSize: '2.3 MB',
    lastGenerated: '2 hours ago'
  },
  {
    id: 'monthly_analysis',
    name: 'Monthly Trend Analysis',
    description: 'Detailed monthly analysis with charts and statistical insights',
    format: 'PDF',
    estimatedSize: '8.7 MB',
    lastGenerated: '1 day ago'
  },
  {
    id: 'critical_alerts',
    name: 'Critical Alerts Report',
    description: 'Emergency report focusing on critical groundwater conditions',
    format: 'PDF',
    estimatedSize: '1.8 MB',
    lastGenerated: '30 minutes ago'
  },
  {
    id: 'station_inventory',
    name: 'Station Inventory',
    description: 'Complete list of all stations with metadata and current status',
    format: 'CSV',
    estimatedSize: '456 KB',
    lastGenerated: '6 hours ago'
  },
  {
    id: 'raw_data_export',
    name: 'Raw Sensor Data Export',
    description: 'Complete dataset export for research and analysis',
    format: 'CSV',
    estimatedSize: '125 MB',
    lastGenerated: '1 day ago'
  }
];

const scheduledReports = [
  {
    id: 'auto_daily',
    name: 'Automated Daily Report',
    schedule: 'Daily at 6:00 AM',
    recipients: ['admin@groundwater.gov.in', 'field@groundwater.gov.in'],
    lastSent: '2024-01-20T06:00:00Z',
    status: 'Active'
  },
  {
    id: 'weekly_summary',
    name: 'Weekly Summary',
    schedule: 'Monday at 9:00 AM',
    recipients: ['research@groundwater.gov.in'],
    lastSent: '2024-01-15T09:00:00Z',
    status: 'Active'
  }
];

export default function Reports() {
  const [selectedFormat, setSelectedFormat] = useState('pdf');
  const [selectedStations, setSelectedStations] = useState([]);
  const [dateRange, setDateRange] = useState({
    start: format(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), 'yyyy-MM-dd'),
    end: format(new Date(), 'yyyy-MM-dd')
  });
  const [isGenerating, setIsGenerating] = useState({});

  const handleGenerateReport = async (reportId) => {
    setIsGenerating(prev => ({ ...prev, [reportId]: true }));
    
    // Simulate report generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Create and download a sample file
    const template = reportTemplates.find(r => r.id === reportId);
    const filename = `${template.name}_${format(new Date(), 'yyyy-MM-dd')}.${template.format.toLowerCase()}`;
    
    if (template.format === 'CSV') {
      // Generate sample CSV data
      const csvContent = [
        'Station ID,Station Name,Date,Water Level,Status,Risk Level',
        'DWLR_MH_001,Mumbai Central Station,2024-01-20,15.8,Active,Moderate',
        'DWLR_DL_001,New Delhi Monitoring Point,2024-01-20,22.1,Active,Critical',
        'DWLR_KA_001,Bangalore Tech Hub Station,2024-01-20,19.5,Active,Safe',
        'DWLR_TN_001,Chennai Coastal Monitor,2024-01-20,8.2,Active,Safe',
        'DWLR_GJ_001,Ahmedabad Industrial Zone,2024-01-20,35.2,Active,Critical'
      ].join('\n');
      
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } else {
      // For PDF, show a success message (in real implementation, would generate actual PDF)
      alert(`${template.name} has been generated and downloaded successfully!`);
    }
    
    setIsGenerating(prev => ({ ...prev, [reportId]: false }));
  };

  const handleCustomReportGenerate = async () => {
    setIsGenerating(prev => ({ ...prev, custom: true }));
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const filename = `Custom_Report_${format(new Date(), 'yyyy-MM-dd-HH-mm')}.${selectedFormat}`;
    alert(`Custom report "${filename}" has been generated successfully!`);
    
    setIsGenerating(prev => ({ ...prev, custom: false }));
  };

  return (
    <div className="p-4 md:p-8 space-y-8 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Reports & Data Export</h1>
              <p className="text-gray-600">Generate comprehensive reports and export data for analysis</p>
            </div>
          </div>
          <div className="h-1 w-full bg-gradient-to-r from-green-500 via-teal-500 to-cyan-500 rounded-full opacity-30"></div>
        </div>

        <Tabs defaultValue="templates" className="space-y-6">
          <TabsList className="bg-white/80 backdrop-blur-sm border-0 shadow-md">
            <TabsTrigger value="templates">Report Templates</TabsTrigger>
            <TabsTrigger value="custom">Custom Reports</TabsTrigger>
            <TabsTrigger value="scheduled">Scheduled Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="templates">
            <div className="grid gap-6">
              {reportTemplates.map((template, index) => (
                <motion.div
                  key={template.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                            {template.format === 'CSV' ? (
                              <FileSpreadsheet className="w-6 h-6 text-blue-600" />
                            ) : (
                              <FileText className="w-6 h-6 text-blue-600" />
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-lg font-semibold text-gray-900">{template.name}</h3>
                              <Badge variant="outline">{template.format}</Badge>
                            </div>
                            <p className="text-gray-600 mb-3">{template.description}</p>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <span>Size: {template.estimatedSize}</span>
                              <span>•</span>
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                Last: {template.lastGenerated}
                              </span>
                            </div>
                          </div>
                        </div>
                        <Button
                          onClick={() => handleGenerateReport(template.id)}
                          disabled={isGenerating[template.id]}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          {isGenerating[template.id] ? (
                            <>
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                              Generating...
                            </>
                          ) : (
                            <>
                              <Download className="w-4 h-4 mr-2" />
                              Generate
                            </>
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="custom">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Custom Report Builder
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="report-name">Report Name</Label>
                      <Input id="report-name" placeholder="Enter report name" />
                    </div>
                    
                    <div>
                      <Label>Date Range</Label>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label htmlFor="start-date" className="text-xs">From</Label>
                          <Input
                            id="start-date"
                            type="date"
                            value={dateRange.start}
                            onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                          />
                        </div>
                        <div>
                          <Label htmlFor="end-date" className="text-xs">To</Label>
                          <Input
                            id="end-date"
                            type="date"
                            value={dateRange.end}
                            onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label>Export Format</Label>
                      <Select value={selectedFormat} onValueChange={setSelectedFormat}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pdf">PDF Report</SelectItem>
                          <SelectItem value="csv">CSV Data</SelectItem>
                          <SelectItem value="xlsx">Excel Spreadsheet</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label>Include Data Points</Label>
                      <div className="space-y-3 mt-2">
                        {[
                          'Water level readings',
                          'Station metadata',
                          'Alert history',
                          'Quality flags',
                          'Weather data',
                          'Maintenance logs'
                        ].map((item) => (
                          <div key={item} className="flex items-center space-x-2">
                            <Checkbox id={item} defaultChecked />
                            <Label htmlFor={item} className="text-sm">{item}</Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t">
                  <Button
                    onClick={handleCustomReportGenerate}
                    disabled={isGenerating.custom}
                    size="lg"
                    className="bg-green-600 hover:bg-green-700"
                  >
                    {isGenerating.custom ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Generating Report...
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4 mr-2" />
                        Generate Custom Report
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="scheduled">
            <div className="space-y-6">
              {scheduledReports.map((report, index) => (
                <motion.div
                  key={report.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                            <Calendar className="w-6 h-6 text-purple-600" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-lg font-semibold text-gray-900">{report.name}</h3>
                              <Badge 
                                className={report.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}
                              >
                                {report.status}
                              </Badge>
                            </div>
                            <p className="text-gray-600 mb-2">Schedule: {report.schedule}</p>
                            <div className="text-sm text-gray-500">
                              <p>Recipients: {report.recipients.join(', ')}</p>
                              <p>Last sent: {format(new Date(report.lastSent), 'MMM d, yyyy HH:mm')}</p>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">Edit</Button>
                          <Button variant="outline" size="sm">Pause</Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}

              <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg border-2 border-dashed border-gray-300">
                <CardContent className="p-8 text-center">
                  <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Schedule New Report</h3>
                  <p className="text-gray-600 mb-4">Automate report generation and delivery</p>
                  <Button className="bg-purple-600 hover:bg-purple-700">
                    <Calendar className="w-4 h-4 mr-2" />
                    Create Scheduled Report
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}