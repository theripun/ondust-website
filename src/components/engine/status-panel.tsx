"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, AlertTriangle, XCircle, Clock } from "lucide-react";

type StatusItemProps = {
  name: string;
  status: "operational" | "degraded" | "outage" | "maintenance";
  latency?: string;
  lastUpdated: string;
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "operational":
      return <CheckCircle2 className="h-5 w-5 text-green-400" />;
    case "degraded":
      return <AlertTriangle className="h-5 w-5 text-yellow-400" />;
    case "outage":
      return <XCircle className="h-5 w-5 text-red-400" />;
    case "maintenance":
      return <Clock className="h-5 w-5 text-blue-400" />;
    default:
      return null;
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case "operational":
      return "Operational";
    case "degraded":
      return "Degraded Performance";
    case "outage":
      return "Major Outage";
    case "maintenance":
      return "Scheduled Maintenance";
    default:
      return "";
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "operational":
      return "bg-green-900/20 border-green-800/30";
    case "degraded":
      return "bg-yellow-900/20 border-yellow-800/30";
    case "outage":
      return "bg-red-900/20 border-red-800/30";
    case "maintenance":
      return "bg-blue-900/20 border-blue-800/30";
    default:
      return "";
  }
};

const StatusItem = ({ name, status, latency, lastUpdated }: StatusItemProps) => (
  <div className={`p-4 rounded-md border ${getStatusColor(status)}`}>
    <div className="flex justify-between items-start">
      <div>
        <div className="flex items-center gap-2 mb-1">
          {getStatusIcon(status)}
          <h3 className="font-medium">{name}</h3>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-xs text-white/60">
          <span>{getStatusText(status)}</span>
          {latency && (
            <>
              <span className="hidden sm:inline">•</span>
              <span>{latency} avg latency</span>
            </>
          )}
        </div>
      </div>
      <div className="text-xs text-white/40">
        Updated {lastUpdated}
      </div>
    </div>
  </div>
);

export function StatusPanel() {
  // Current system status mock data
  const services: StatusItemProps[] = [
    {
      name: "Payment Processing API",
      status: "operational",
      latency: "89ms",
      lastUpdated: "2 min ago"
    },
    {
      name: "Authentication Service",
      status: "operational",
      latency: "112ms",
      lastUpdated: "5 min ago"
    },
    {
      name: "Real-time Transactions",
      status: "degraded",
      latency: "347ms",
      lastUpdated: "1 min ago"
    },
    {
      name: "Database Cluster",
      status: "operational",
      latency: "18ms",
      lastUpdated: "3 min ago"
    },
    {
      name: "Analytics Pipeline",
      status: "maintenance",
      lastUpdated: "15 min ago"
    }
  ];

  const getOverallStatus = () => {
    if (services.some(s => s.status === "outage")) return "outage";
    if (services.some(s => s.status === "degraded")) return "degraded";
    if (services.some(s => s.status === "maintenance")) return "maintenance";
    return "operational";
  };

  const overallStatus = getOverallStatus();

  return (
    <Card className="backdrop-blur-md bg-black/30 border border-white/10 text-white shadow-glow h-full flex flex-col overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-2 flex-shrink-0">
        <div>
          <CardTitle>System Status</CardTitle>
          <CardDescription className="text-white/60">
            Current operational status of all systems
          </CardDescription>
        </div>
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${getStatusColor(overallStatus)}`}>
          {getStatusIcon(overallStatus)}
          <span className="text-sm font-medium">{getStatusText(overallStatus)}</span>
        </div>
      </CardHeader>
      <CardContent className="flex-1 overflow-auto">
        <div className="space-y-3">
          {services.map((service, index) => (
            <StatusItem
              key={index}
              name={service.name}
              status={service.status}
              latency={service.latency}
              lastUpdated={service.lastUpdated}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
} 