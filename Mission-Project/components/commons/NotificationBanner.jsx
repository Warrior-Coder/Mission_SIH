import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, X, Radio } from "lucide-react";
import { SystemNotification } from "@/entities/SystemNotification";

const NotificationIcon = ({ type }) => {
  switch (type) {
    case 'error':
      return <AlertTriangle className="w-5 h-5 text-red-500" />;
    case 'warning':
      return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
    default:
      return <Radio className="w-5 h-5 text-blue-500" />;
  }
};

const PriorityBadge = ({ priority }) => {
  const colors = {
    low: 'bg-blue-100 text-blue-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-orange-100 text-orange-800',
    critical: 'bg-red-100 text-red-800'
  };
  
  return (
    <Badge className={`text-xs ${colors[priority] || colors.medium}`}>
      {priority}
    </Badge>
  );
};

// Simulated notifications for demo
const simulateNotifications = () => [
  {
    id: 'notif_1',
    title: 'Critical Water Depletion Detected',
    message: 'Station DWLR_RJ_001 in Rajasthan has reached critical groundwater levels',
    type: 'error',
    priority: 'critical',
    station_id: 'DWLR_RJ_001',
    created_date: new Date().toISOString()
  },
  {
    id: 'notif_2', 
    title: 'Sensor Battery Low',
    message: 'Station DWLR_HR_001 battery voltage below threshold - maintenance required',
    type: 'warning',
    priority: 'high',
    station_id: 'DWLR_HR_001',
    created_date: new Date(Date.now() - 300000).toISOString()
  },
  {
    id: 'notif_3',
    title: 'Recharge Event Detected',
    message: 'Positive recharge detected at Station DWLR_KA_001 following recent rainfall',
    type: 'success',
    priority: 'medium',
    station_id: 'DWLR_KA_001',
    created_date: new Date(Date.now() - 600000).toISOString()
  }
];

export default function NotificationBanner() {
  const [notifications, setNotifications] = useState([]);
  const [currentNotification, setCurrentNotification] = useState(null);

  useEffect(() => {
    // Load initial simulated notifications
    setNotifications(simulateNotifications());
    
    // Simulate random notifications every 30 seconds for demo
    const interval = setInterval(() => {
      const newNotifications = [
        {
          id: `notif_${Date.now()}`,
          title: 'Anomaly Detection Alert',
          message: `Unusual water level pattern detected at Station DWLR_MH_${Math.floor(Math.random() * 10).toString().padStart(3, '0')}`,
          type: 'warning',
          priority: 'medium',
          station_id: `DWLR_MH_${Math.floor(Math.random() * 10).toString().padStart(3, '0')}`,
          created_date: new Date().toISOString()
        }
      ];
      
      setNotifications(prev => [...newNotifications, ...prev].slice(0, 50));
      setCurrentNotification(newNotifications[0]);
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const dismissNotification = () => {
    setCurrentNotification(null);
  };

  return (
    <div className="fixed top-4 right-4 z-50 max-w-md">
      <AnimatePresence>
        {currentNotification && (
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <Card className="bg-white border-0 shadow-lg">
              <div className="p-4">
                <div className="flex items-start gap-3">
                  <NotificationIcon type={currentNotification.type} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-sm text-gray-900 truncate">
                          {currentNotification.title}
                        </h4>
                        <PriorityBadge priority={currentNotification.priority} />
                      </div>
                      <Button size="sm" variant="ghost" onClick={dismissNotification}>
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {currentNotification.message}
                    </p>
                    {currentNotification.station_id && (
                      <p className="text-xs text-gray-500 mt-2">
                        Station: {currentNotification.station_id}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}