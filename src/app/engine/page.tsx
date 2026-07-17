"use client";

import { useEffect, useState } from "react";
import { Background } from "@/components/engine/background";
import { Sidebar } from "@/components/engine/sidebar";
import { DashboardStats } from "@/components/engine/dashboard-stats";
import { ApiEndpoints } from "@/components/engine/api-endpoints";
import { ConsoleTerminal } from "@/components/engine/console-terminal";
import { MonitoringPanel } from "@/components/engine/monitoring-panel";
import { DevelopersPanel } from "@/components/engine/developers-panel";
import { SettingsPanel } from "@/components/engine/settings-panel";
import { Button } from "@/components/ui/button";
import { 
  ArrowLeftRight, 
  Terminal, 
  Zap,
  Settings,
  LayoutDashboard,
} from "lucide-react";
import "./engine.css";

export default function EnginePage() {
  const [activeView, setActiveView] = useState("dashboard");
  const [activeSubView, setActiveSubView] = useState<string | undefined>(undefined);
  const [username, setUsername] = useState("User");

  // Set dark mode when component mounts and listen to hash changes
  useEffect(() => {
    document.documentElement.classList.add('dark');
    
    // Set initial view based on hash or default to dashboard
    const hash = window.location.hash.replace('#', '');
    
    // Handle format like #apis/users for subviews
    if (hash.includes('/')) {
      const [main, sub] = hash.split('/');
      setActiveView(main);
      setActiveSubView(`${main}-${sub}`);
    } else {
      setActiveView(hash || 'dashboard');
      setActiveSubView(undefined);
    }
    
    // Listen for hash changes
    const handleHashChange = () => {
      const newHash = window.location.hash.replace('#', '');
      
      // Handle format like #apis/users for subviews
      if (newHash.includes('/')) {
        const [main, sub] = newHash.split('/');
        setActiveView(main);
        setActiveSubView(`${main}-${sub}`);
      } else {
        setActiveView(newHash || 'dashboard');
        setActiveSubView(undefined);
      }
    };
    
    window.addEventListener('hashchange', handleHashChange);
    
    // Try to get username from localStorage
    try {
      const storedUsername = localStorage.getItem('dustkey_username');
      if (storedUsername) {
        setUsername(storedUsername);
      }
    } catch (error) {
      console.error('Error accessing localStorage:', error);
    }
    
    return () => {
      document.documentElement.classList.remove('dark');
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Handle navigation from sidebar
  const handleNavigation = (view: string, subView?: string) => {
    setActiveView(view);
    setActiveSubView(subView);
    
    // Update URL hash
    if (subView) {
      const [parentView, childView] = subView.split('-');
      window.location.hash = `${parentView}/${childView}`;
    } else {
      window.location.hash = view;
    }
  };

  // Function to render the correct content based on activeView and activeSubView
  const renderContent = () => {
    // Handle main views
    switch(activeView) {
      case 'dashboard':
        return <DashboardStats />;
      
      case 'apis':
        // Handle APIs subviews if available
        if (activeSubView?.startsWith('apis-')) {
          switch (activeSubView) {
            case 'apis-payments':
              return <ApiEndpoints 
                endpointType="payments" 
                onEndpointTypeChange={(type) => handleNavigation('apis', `apis-${type}`)}
              />;
            case 'apis-users':
              return <ApiEndpoints 
                endpointType="users" 
                onEndpointTypeChange={(type) => handleNavigation('apis', `apis-${type}`)}
              />;
            case 'apis-accounts':
              return <ApiEndpoints 
                endpointType="accounts" 
                onEndpointTypeChange={(type) => handleNavigation('apis', `apis-${type}`)}
              />;
            case 'apis-workflows':
              return <ApiEndpoints 
                endpointType="workflows" 
                onEndpointTypeChange={(type) => handleNavigation('apis', `apis-${type}`)}
              />;
            case 'apis-auth':
              return <ApiEndpoints 
                endpointType="auth" 
                onEndpointTypeChange={(type) => handleNavigation('apis', `apis-${type}`)}
              />;
            default:
              return <ApiEndpoints 
                onEndpointTypeChange={(type) => handleNavigation('apis', `apis-${type}`)}
              />;
          }
        }
        return <ApiEndpoints 
          onEndpointTypeChange={(type) => handleNavigation('apis', `apis-${type}`)}
        />;
      
      case 'monitoring':
        // Handle monitoring subviews
        if (activeSubView?.startsWith('monitoring-')) {
          switch (activeSubView) {
            case 'monitoring-alerts':
              return <MonitoringPanel 
                view="alerts" 
                onViewChange={(view) => handleNavigation('monitoring', `monitoring-${view}`)}
              />;
            case 'monitoring-logs':
              return <MonitoringPanel 
                view="logs" 
                onViewChange={(view) => handleNavigation('monitoring', `monitoring-${view}`)}
              />;
            case 'monitoring-metrics':
              return <MonitoringPanel 
                view="metrics" 
                onViewChange={(view) => handleNavigation('monitoring', `monitoring-${view}`)}
              />;
            default:
              return <MonitoringPanel 
                onViewChange={(view) => handleNavigation('monitoring', `monitoring-${view}`)}
              />;
          }
        }
        return <MonitoringPanel 
          onViewChange={(view) => handleNavigation('monitoring', `monitoring-${view}`)}
        />;
      
      case 'console':
        return <ConsoleTerminal />;
      
      case 'developers':
        // Handle developers subviews
        if (activeSubView?.startsWith('developers-')) {
          switch (activeSubView) {
            case 'developers-docs':
              return <DevelopersPanel 
                section="documentation" 
                onSectionChange={(section) => {
                  // Map section names if needed
                  const sectionId = section === "documentation" ? "docs" : 
                                    section === "cli" ? "cli" : section;
                  handleNavigation('developers', `developers-${sectionId}`);
                }}
              />;
            case 'developers-schemas':
              return <DevelopersPanel 
                section="schemas" 
                onSectionChange={(section) => {
                  // Map section names if needed
                  const sectionId = section === "documentation" ? "docs" : 
                                    section === "cli" ? "cli" : section;
                  handleNavigation('developers', `developers-${sectionId}`);
                }}
              />;
            case 'developers-cli':
              return <DevelopersPanel 
                section="cli" 
                onSectionChange={(section) => {
                  // Map section names if needed
                  const sectionId = section === "documentation" ? "docs" : 
                                    section === "cli" ? "cli" : section;
                  handleNavigation('developers', `developers-${sectionId}`);
                }}
              />;
            default:
              return <DevelopersPanel 
                onSectionChange={(section) => {
                  // Map section names if needed
                  const sectionId = section === "documentation" ? "docs" : 
                                    section === "cli" ? "cli" : section;
                  handleNavigation('developers', `developers-${sectionId}`);
                }}
              />;
          }
        }
        return <DevelopersPanel 
          onSectionChange={(section) => {
            // Map section names if needed
            const sectionId = section === "documentation" ? "docs" : 
                              section === "cli" ? "cli" : section;
            handleNavigation('developers', `developers-${sectionId}`);
          }}
        />;
      
      case 'settings':
        return <SettingsPanel 
          firstName={username.split(' ')[0]} 
          lastName={username.split(' ').slice(1).join(' ')} 
        />;
      
      default:
        return <DashboardStats />;
    }
  };

  return (
    <div className="min-h-screen text-white overflow-hidden">
      <Background />
      <div className="relative z-10 flex min-h-screen h-screen overflow-hidden">
        {/* Sidebar */}
        <div className="hidden md:block relative z-10">
          <Sidebar 
            activeView={activeView} 
            activeSubView={activeSubView}
            onNavigate={handleNavigation}
            username={username}
          />
        </div>
        
        {/* Main content */}
        <div className="flex-1 flex flex-col h-screen overflow-hidden">
          {/* Top navigation (visible on mobile) */}
          <div className="md:hidden border-b border-white/10 p-3 backdrop-blur-md bg-black/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-blue-600 rounded-md flex items-center justify-center">
                  <ArrowLeftRight className="h-4 w-4 text-white" />
                </div>
                <span className="font-bold text-white">Ondust Engine™</span>
              </div>
              {/* Mobile navigation buttons */}
              <div className="flex items-center gap-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className={`text-white/70 hover:text-white ${activeView === 'dashboard' ? 'bg-white/10' : ''}`}
                  onClick={() => handleNavigation('dashboard')}
                >
                  <LayoutDashboard className="h-5 w-5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className={`text-white/70 hover:text-white ${activeView === 'apis' ? 'bg-white/10' : ''}`}
                  onClick={() => handleNavigation('apis')}
                >
                  <Zap className="h-5 w-5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className={`text-white/70 hover:text-white ${activeView === 'console' ? 'bg-white/10' : ''}`}
                  onClick={() => handleNavigation('console')}
                >
                  <Terminal className="h-5 w-5" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className={`text-white/70 hover:text-white ${activeView === 'settings' ? 'bg-white/10' : ''}`}
                  onClick={() => handleNavigation('settings')}
                >
                  <Settings className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
          
          {/* Content container with fixed height and scrolling */}
          <div className="flex-1 overflow-hidden">
            <div className="h-full p-6 md:p-10 overflow-auto">
              {/* Content area - dynamically rendered based on activeView */}
              <div className="h-full overflow-hidden">
                {renderContent()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
