"use client";

import { useState } from "react";
import {
  Activity,
  AlertCircle,
  ArrowRightLeft,
  BookText,
  ChevronDown,
  Code,
  Database,
  FileJson,
  Layers,
  LayoutDashboard,
  Lock,
  Settings,
  Terminal,
  Users,
  Workflow,
  Zap
} from "lucide-react";

export type NavItem = {
  id: string;
  icon: React.ReactNode;
  label: string;
  href?: string;
  isActive?: boolean;
  badge?: string | number;
  children?: NavItem[];
};

type SidebarProps = {
  activeView?: string;
  activeSubView?: string;
  onNavigate?: (view: string, subView?: string) => void;
  username?: string;
};

export function Sidebar({ 
  activeView = "dashboard", 
  activeSubView,
  onNavigate,
  username = "User"
}: SidebarProps) {
  const [expanded, setExpanded] = useState<string[]>(["apis"]);

  const toggleExpand = (key: string) => {
    setExpanded(prev => 
      prev.includes(key) 
        ? prev.filter(item => item !== key)
        : [...prev, key]
    );
  };

  const navItems: NavItem[] = [
    {
      id: "dashboard",
      icon: <LayoutDashboard className="h-4 w-4" />,
      label: "Dashboard",
      href: "#dashboard",
      isActive: activeView === "dashboard"
    },
    {
      id: "apis",
      icon: <Zap className="h-4 w-4" />,
      label: "APIs",
      badge: "12",
      href: "#apis",
      isActive: activeView === "apis" || activeSubView?.startsWith("apis-"),
      children: [
        { id: "apis-payments", icon: <ArrowRightLeft className="h-4 w-4" />, label: "Payments", href: "#apis/payments", isActive: activeSubView === "apis-payments" },
        { id: "apis-users", icon: <Users className="h-4 w-4" />, label: "Users", href: "#apis/users", isActive: activeSubView === "apis-users" },
        { id: "apis-accounts", icon: <Database className="h-4 w-4" />, label: "Accounts", href: "#apis/accounts", isActive: activeSubView === "apis-accounts" },
        { id: "apis-workflows", icon: <Workflow className="h-4 w-4" />, label: "Workflows", href: "#apis/workflows", isActive: activeSubView === "apis-workflows" },
        { id: "apis-auth", icon: <Lock className="h-4 w-4" />, label: "Authentication", href: "#apis/auth", isActive: activeSubView === "apis-auth" }
      ]
    },
    {
      id: "monitoring",
      icon: <Activity className="h-4 w-4" />,
      label: "Monitoring",
      href: "#monitoring",
      isActive: activeView === "monitoring" || activeSubView?.startsWith("monitoring-"),
      children: [
        { id: "monitoring-alerts", icon: <AlertCircle className="h-4 w-4" />, label: "Alerts", href: "#monitoring/alerts", isActive: activeSubView === "monitoring-alerts" },
        { id: "monitoring-logs", icon: <Activity className="h-4 w-4" />, label: "Logs", href: "#monitoring/logs", isActive: activeSubView === "monitoring-logs" },
        { id: "monitoring-metrics", icon: <Layers className="h-4 w-4" />, label: "Metrics", href: "#monitoring/metrics", isActive: activeSubView === "monitoring-metrics" }
      ]
    },
    {
      id: "console",
      icon: <Terminal className="h-4 w-4" />,
      label: "Console",
      href: "#console",
      isActive: activeView === "console"
    },
    {
      id: "developers",
      icon: <Code className="h-4 w-4" />,
      label: "Developers",
      href: "#developers",
      isActive: activeView === "developers" || activeSubView?.startsWith("developers-"),
      children: [
        { id: "developers-docs", icon: <BookText className="h-4 w-4" />, label: "Documentation", href: "#developers/docs", isActive: activeSubView === "developers-docs" },
        { id: "developers-schemas", icon: <FileJson className="h-4 w-4" />, label: "Schemas", href: "#developers/schemas", isActive: activeSubView === "developers-schemas" },
        { id: "developers-cli", icon: <Terminal className="h-4 w-4" />, label: "CLI Tools", href: "#developers/cli", isActive: activeSubView === "developers-cli" }
      ]
    },
    {
      id: "settings",
      icon: <Settings className="h-4 w-4" />,
      label: "Settings",
      href: "#settings",
      isActive: activeView === "settings"
    }
  ];

  const handleNavigation = (item: NavItem) => {
    // If item has children, toggle expansion
    if (item.children && item.children.length > 0) {
      toggleExpand(item.id);
      // If parent is not already active, make it active
      if (!item.isActive && onNavigate) {
        onNavigate(item.id);
      }
    } else if (onNavigate) {
      // If it's a parent item without children
      if (!item.id.includes('-')) {
        onNavigate(item.id);
      } 
      // If it's a child item
      else {
        const [parentId] = item.id.split('-');
        onNavigate(parentId, item.id);
      }
    }
  };

  const renderNavItems = (items: NavItem[], level = 0) => {
    return items.map((item, index) => (
      <div key={index}>
        <a
          href={item.href || "#"}
          className={`
            flex items-center justify-between py-2 px-3 rounded-md text-sm
            ${level > 0 ? "ml-4" : ""}
            ${item.isActive ? "bg-white/10 text-white" : "text-white/70 hover:text-white hover:bg-white/5"}
            transition-colors
          `}
          onClick={(e) => {
            e.preventDefault();
            handleNavigation(item);
          }}
        >
          <div className="flex items-center gap-2">
            <span className="text-white/60">{item.icon}</span>
            <span>{item.label}</span>
          </div>
          <div className="flex items-center">
            {item.badge && (
              <span className="bg-blue-900/50 text-blue-400 rounded-full text-xs px-2 py-0.5 mr-1">
                {item.badge}
              </span>
            )}
            {item.children && (
              <ChevronDown 
                className={`h-3 w-3 text-white/40 transition-transform ${
                  expanded.includes(item.id) ? "transform rotate-180" : ""
                }`} 
              />
            )}
          </div>
        </a>
        {item.children && expanded.includes(item.id) && (
          <div className="mt-1 mb-1">
            {renderNavItems(item.children, level + 1)}
          </div>
        )}
      </div>
    ));
  };

  return (
    <div className="w-64 h-full bg-black/40 backdrop-blur-md border-r border-white/10 overflow-y-auto">
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center mt-1 gap-4">
          <div>
            <h2 className="font-bold text-white text-2xl">Ondust Engine™</h2>
            <p className="text-xs text-white/60">v1.0.0</p>
          </div>
        </div>
      </div>
      
      <div className="p-2 mt-2 space-y-1">
        {renderNavItems(navItems)}
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10 bg-black/30 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gray-800 flex items-center justify-center">
            <span className="text-xs text-white font-medium">{username.split(' ').map(n => n[0]).join('').substring(0, 2)}</span>
          </div>
          <div className="flex-1">
            <div className="text-sm text-white">{username}</div>
            <div className="text-xs text-white/60">admin@ondust.com</div>
          </div>
          <Settings className="h-4 w-4 text-white/40 hover:text-white/80 cursor-pointer" />
        </div>
      </div>
    </div>
  );
}
