"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Activity, 
  AlertCircle, 
  Bell, 
  CheckCircle2, 
  Clock, 
  Download, 
  Filter, 
  RefreshCw, 
  Search, 
  XCircle 
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { StatusPanel } from "./status-panel";

type LogEntry = {
  id: string;
  timestamp: Date;
  level: "info" | "warning" | "error" | "debug";
  service: string;
  message: string;
};

type AlertEntry = {
  id: string;
  timestamp: Date;
  severity: "critical" | "high" | "medium" | "low";
  service: string;
  message: string;
  status: "active" | "acknowledged" | "resolved";
};

type MetricEntry = {
  id: string;
  name: string;
  value: number;
  unit: string;
  change: number;
  status: "normal" | "warning" | "critical";
};

interface MonitoringPanelProps {
  view?: string;
  onViewChange?: (view: string) => void;
}

export function MonitoringPanel({ view, onViewChange }: MonitoringPanelProps) {
  const [activeTab, setActiveTab] = useState(view || "alerts");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Update active tab when view prop changes
  useEffect(() => {
    if (view) {
      setActiveTab(view);
    }
  }, [view]);

  // Handle tab change
  const handleTabChange = (value: string) => {
    setActiveTab(value);
    
    // Notify parent component about the view change
    if (onViewChange) {
      onViewChange(value);
    }
  };

  // Sample data
  const logs: LogEntry[] = [
    { id: "log-1", timestamp: new Date(Date.now() - 120000), level: "error", service: "payment-service", message: "Transaction failed: Invalid card details" },
    { id: "log-2", timestamp: new Date(Date.now() - 180000), level: "warning", service: "auth-service", message: "Rate limit approaching threshold for client_id: 78fd9" },
    { id: "log-3", timestamp: new Date(Date.now() - 240000), level: "info", service: "api-gateway", message: "API version v2.3 deployed successfully" },
    { id: "log-4", timestamp: new Date(Date.now() - 300000), level: "debug", service: "database", message: "Connection pool optimized: +15% throughput" },
    { id: "log-5", timestamp: new Date(Date.now() - 360000), level: "info", service: "scheduler", message: "Batch job completed: user_metrics_daily" },
    { id: "log-6", timestamp: new Date(Date.now() - 420000), level: "error", service: "storage-service", message: "Failed to upload file: permission denied" },
    { id: "log-7", timestamp: new Date(Date.now() - 480000), level: "warning", service: "cache-service", message: "Cache hit rate dropped below 80%" },
    { id: "log-8", timestamp: new Date(Date.now() - 540000), level: "info", service: "notification-service", message: "Sent 2,450 push notifications" },
  ];

  const alerts: AlertEntry[] = [
    { id: "alert-1", timestamp: new Date(Date.now() - 900000), severity: "critical", service: "database", message: "High database CPU usage (92%)", status: "active" },
    { id: "alert-2", timestamp: new Date(Date.now() - 1800000), severity: "high", service: "api-gateway", message: "Increased API error rate (5.2%)", status: "acknowledged" },
    { id: "alert-3", timestamp: new Date(Date.now() - 3600000), severity: "medium", service: "auth-service", message: "Unusual login patterns detected", status: "active" },
    { id: "alert-4", timestamp: new Date(Date.now() - 7200000), severity: "low", service: "cdn", message: "CDN cache miss rate increased", status: "resolved" },
    { id: "alert-5", timestamp: new Date(Date.now() - 10800000), severity: "high", service: "payment-service", message: "Payment processor connectivity issues", status: "resolved" },
  ];

  const metrics: MetricEntry[] = [
    { id: "metric-1", name: "API Requests", value: 12453, unit: "req/min", change: 5.2, status: "normal" },
    { id: "metric-2", name: "Response Time", value: 87, unit: "ms", change: -3.1, status: "normal" },
    { id: "metric-3", name: "Error Rate", value: 0.4, unit: "%", change: 0.1, status: "normal" },
    { id: "metric-4", name: "CPU Usage", value: 24, unit: "%", change: 2.8, status: "normal" },
    { id: "metric-5", name: "Memory Usage", value: 2.7, unit: "GB", change: 0.3, status: "normal" },
    { id: "metric-6", name: "Database Connections", value: 138, unit: "", change: 12, status: "warning" },
    { id: "metric-7", name: "Active Users", value: 1285, unit: "", change: 42, status: "normal" },
    { id: "metric-8", name: "Disk I/O", value: 34, unit: "MB/s", change: 5, status: "normal" },
  ];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 800);
  };

  const getLogLevelIcon = (level: string) => {
    switch (level) {
      case "error":
        return <XCircle className="h-4 w-4 text-red-400" />;
      case "warning":
        return <AlertCircle className="h-4 w-4 text-yellow-400" />;
      case "info":
        return <CheckCircle2 className="h-4 w-4 text-blue-400" />;
      case "debug":
        return <Activity className="h-4 w-4 text-green-400" />;
      default:
        return null;
    }
  };

  const getAlertSeverityIcon = (severity: string) => {
    switch (severity) {
      case "critical":
        return <XCircle className="h-4 w-4 text-red-400" />;
      case "high":
        return <AlertCircle className="h-4 w-4 text-orange-400" />;
      case "medium":
        return <AlertCircle className="h-4 w-4 text-yellow-400" />;
      case "low":
        return <Bell className="h-4 w-4 text-blue-400" />;
      default:
        return null;
    }
  };

  const getAlertStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <span className="px-2 py-0.5 text-xs rounded-full bg-red-900/50 text-red-400">Active</span>;
      case "acknowledged":
        return <span className="px-2 py-0.5 text-xs rounded-full bg-yellow-900/50 text-yellow-400">Acknowledged</span>;
      case "resolved":
        return <span className="px-2 py-0.5 text-xs rounded-full bg-green-900/50 text-green-400">Resolved</span>;
      default:
        return null;
    }
  };

  const getMetricStatusIcon = (status: string) => {
    switch (status) {
      case "normal":
        return <CheckCircle2 className="h-4 w-4 text-green-400" />;
      case "warning":
        return <AlertCircle className="h-4 w-4 text-yellow-400" />;
      case "critical":
        return <XCircle className="h-4 w-4 text-red-400" />;
      default:
        return null;
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const filteredLogs = logs.filter(log => 
    log.message.toLowerCase().includes(searchTerm.toLowerCase()) || 
    log.service.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredAlerts = alerts.filter(alert => 
    alert.message.toLowerCase().includes(searchTerm.toLowerCase()) || 
    alert.service.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredMetrics = metrics.filter(metric => 
    metric.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      <div className="lg:col-span-2 h-full flex flex-col">
        <Card className="backdrop-blur-md bg-black/30 border border-white/10 text-white shadow-glow h-full flex flex-col overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-2 flex-shrink-0">
            <CardTitle>Monitoring</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative w-48">
                <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3.5 w-3.5 text-white/40" />
                <Input
                  type="text"
                  placeholder="Search..."
                  className="pl-8 h-8 bg-black/30 border-white/10 text-white text-xs"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 px-2 text-white/70 hover:text-white hover:bg-white/5"
                onClick={handleRefresh}
                disabled={isRefreshing}
              >
                <RefreshCw className={`h-3.5 w-3.5 mr-1 ${isRefreshing ? 'animate-spin' : ''}`} />
                <span className="text-xs">Refresh</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 px-2 text-white/70 hover:text-white hover:bg-white/5"
              >
                <Filter className="h-3.5 w-3.5 mr-1" />
                <span className="text-xs">Filter</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 px-2 text-white/70 hover:text-white hover:bg-white/5"
              >
                <Download className="h-3.5 w-3.5 mr-1" />
                <span className="text-xs">Export</span>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0 flex-1 overflow-hidden">
            <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full h-full flex flex-col">
              <TabsList className="w-full bg-black/40 border-b border-white/10 rounded-none flex-shrink-0">
                <TabsTrigger value="alerts" className="data-[state=active]:bg-white/10 data-[state=active]:text-white rounded-none">
                  Alerts
                </TabsTrigger>
                <TabsTrigger value="logs" className="data-[state=active]:bg-white/10 data-[state=active]:text-white rounded-none">
                  Logs
                </TabsTrigger>
                <TabsTrigger value="metrics" className="data-[state=active]:bg-white/10 data-[state=active]:text-white rounded-none">
                  Metrics
                </TabsTrigger>
              </TabsList>

              <TabsContent value="alerts" className="p-0 m-0 flex-1 overflow-hidden">
                <div className="h-full overflow-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-black/50">
                      <tr className="border-b border-white/10">
                        <th className="py-2 px-4 text-left font-medium text-white/80">Time</th>
                        <th className="py-2 px-4 text-left font-medium text-white/80">Severity</th>
                        <th className="py-2 px-4 text-left font-medium text-white/80">Service</th>
                        <th className="py-2 px-4 text-left font-medium text-white/80">Message</th>
                        <th className="py-2 px-4 text-left font-medium text-white/80">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredAlerts.map((alert) => (
                        <tr key={alert.id} className="border-b border-white/5 hover:bg-white/5">
                          <td className="py-2 px-4 flex items-center gap-2">
                            <Clock className="h-3 w-3 text-white/40" />
                            <span>{formatTime(alert.timestamp)}</span>
                          </td>
                          <td className="py-2 px-4">
                            <div className="flex items-center gap-2">
                              {getAlertSeverityIcon(alert.severity)}
                              <span className="capitalize">{alert.severity}</span>
                            </div>
                          </td>
                          <td className="py-2 px-4">{alert.service}</td>
                          <td className="py-2 px-4">{alert.message}</td>
                          <td className="py-2 px-4">{getAlertStatusBadge(alert.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>

              <TabsContent value="logs" className="p-0 m-0 flex-1 overflow-hidden">
                <div className="h-full overflow-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-black/50">
                      <tr className="border-b border-white/10">
                        <th className="py-2 px-4 text-left font-medium text-white/80">Time</th>
                        <th className="py-2 px-4 text-left font-medium text-white/80">Level</th>
                        <th className="py-2 px-4 text-left font-medium text-white/80">Service</th>
                        <th className="py-2 px-4 text-left font-medium text-white/80">Message</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredLogs.map((log) => (
                        <tr key={log.id} className="border-b border-white/5 hover:bg-white/5">
                          <td className="py-2 px-4 flex items-center gap-2">
                            <Clock className="h-3 w-3 text-white/40" />
                            <span>{formatTime(log.timestamp)}</span>
                          </td>
                          <td className="py-2 px-4">
                            <div className="flex items-center gap-2">
                              {getLogLevelIcon(log.level)}
                              <span className="capitalize">{log.level}</span>
                            </div>
                          </td>
                          <td className="py-2 px-4">{log.service}</td>
                          <td className="py-2 px-4">{log.message}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>

              <TabsContent value="metrics" className="p-0 m-0 flex-1 overflow-hidden">
                <div className="h-full overflow-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-black/50">
                      <tr className="border-b border-white/10">
                        <th className="py-2 px-4 text-left font-medium text-white/80">Metric</th>
                        <th className="py-2 px-4 text-left font-medium text-white/80">Value</th>
                        <th className="py-2 px-4 text-left font-medium text-white/80">Change</th>
                        <th className="py-2 px-4 text-left font-medium text-white/80">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredMetrics.map((metric) => (
                        <tr key={metric.id} className="border-b border-white/5 hover:bg-white/5">
                          <td className="py-2 px-4">{metric.name}</td>
                          <td className="py-2 px-4 font-mono">
                            {metric.value.toLocaleString()}{metric.unit && ` ${metric.unit}`}
                          </td>
                          <td className="py-2 px-4">
                            <span className={metric.change > 0 ? "text-green-400" : metric.change < 0 ? "text-blue-400" : "text-white/60"}>
                              {metric.change > 0 ? "+" : ""}{metric.change}%
                            </span>
                          </td>
                          <td className="py-2 px-4">
                            <div className="flex items-center gap-2">
                              {getMetricStatusIcon(metric.status)}
                              <span className="capitalize">{metric.status}</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
      
      <div className="lg:col-span-1 h-full">
        <StatusPanel />
      </div>
    </div>
  );
} 