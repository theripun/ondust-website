"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { 
  Bell, 
  Check, 
  Key, 
  Lock, 
  Mail, 
  Moon, 
  PanelLeft, 
  Save, 
  Shield, 
  Sun, 
  User
} from "lucide-react";

type SettingsPanelProps = {
  firstName?: string;
  lastName?: string;
  email?: string;
  company?: string;
};

export function SettingsPanel({
  firstName = "User",
  lastName = "",
  email = "admin@ondust.com",
  company = "Ondust"
}: SettingsPanelProps) {
  const [activeTab, setActiveTab] = useState("profile");
  const [darkMode, setDarkMode] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [apiNotifications, setApiNotifications] = useState(true);
  const [securityNotifications, setSecurityNotifications] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = () => {
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSaveSuccess(true);
      
      // Reset success message after 3 seconds
      setTimeout(() => {
        setSaveSuccess(false);
      }, 3000);
    }, 1000);
  };

  return (
    <Card className="backdrop-blur-md bg-black/30 border border-white/10 text-white shadow-glow h-full flex flex-col overflow-hidden">
      <CardHeader className="flex-shrink-0">
        <CardTitle>Settings</CardTitle>
        <CardDescription className="text-white/60">
          Configure your profile, notifications, and application preferences
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 overflow-auto">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full bg-black/40 border border-white/10 mb-6 sticky top-0 z-10">
            <TabsTrigger value="profile" className="data-[state=active]:bg-white/10 data-[state=active]:text-white flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>Profile</span>
            </TabsTrigger>
            <TabsTrigger value="security" className="data-[state=active]:bg-white/10 data-[state=active]:text-white flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span>Security</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="data-[state=active]:bg-white/10 data-[state=active]:text-white flex items-center gap-2">
              <Bell className="h-4 w-4" />
              <span>Notifications</span>
            </TabsTrigger>
            <TabsTrigger value="appearance" className="data-[state=active]:bg-white/10 data-[state=active]:text-white flex items-center gap-2">
              <PanelLeft className="h-4 w-4" />
              <span>Appearance</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-0 space-y-6">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">First Name</label>
                  <Input 
                    defaultValue={firstName}
                    className="bg-black/30 border-white/10 text-white focus-visible:ring-white/20" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/80">Last Name</label>
                  <Input 
                    defaultValue={lastName}
                    className="bg-black/30 border-white/10 text-white focus-visible:ring-white/20" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Email</label>
                <Input 
                  defaultValue={email}
                  className="bg-black/30 border-white/10 text-white focus-visible:ring-white/20" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Company</label>
                <Input 
                  defaultValue={company}
                  className="bg-black/30 border-white/10 text-white focus-visible:ring-white/20" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80">Role</label>
                <Input 
                  defaultValue="Administrator" 
                  className="bg-black/30 border-white/10 text-white focus-visible:ring-white/20" 
                  disabled
                />
                <p className="text-xs text-white/40">Contact support to change role permissions</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="security" className="mt-0 space-y-6">
            <div className="space-y-4">
              <div className="border border-white/10 rounded-lg p-4 bg-black/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Key className="h-4 w-4 text-blue-400" />
                    <h3 className="font-medium">API Keys</h3>
                  </div>
                  <Button variant="outline" size="sm" className="h-8 bg-black/20 border-white/10 text-white hover:bg-white/10 hover:text-white">
                    Manage Keys
                  </Button>
                </div>
                <p className="mt-2 text-sm text-white/60">You have 3 active API keys</p>
              </div>
              
              <div className="border border-white/10 rounded-lg p-4 bg-black/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Lock className="h-4 w-4 text-blue-400" />
                    <h3 className="font-medium">Password</h3>
                  </div>
                  <Button variant="outline" size="sm" className="h-8 bg-black/20 border-white/10 text-white hover:bg-white/10 hover:text-white">
                    Change
                  </Button>
                </div>
                <p className="mt-2 text-sm text-white/60">Last changed 30 days ago</p>
              </div>
              
              <div className="border border-white/10 rounded-lg p-4 bg-black/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4 text-blue-400" />
                    <h3 className="font-medium">Two-Factor Authentication</h3>
                  </div>
                  <Switch checked={true} />
                </div>
                <p className="mt-2 text-sm text-white/60">Enabled via Authenticator App</p>
              </div>
              
              <div className="border border-white/10 rounded-lg p-4 bg-black/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-blue-400" />
                    <h3 className="font-medium">Active Sessions</h3>
                  </div>
                  <Button variant="outline" size="sm" className="h-8 bg-black/20 border-white/10 text-white hover:bg-white/10 hover:text-white">
                    View All
                  </Button>
                </div>
                <p className="mt-2 text-sm text-white/60">3 active sessions across 2 devices</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="notifications" className="mt-0 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium flex items-center gap-2">
                    <Mail className="h-4 w-4 text-blue-400" />
                    Email Notifications
                  </h3>
                  <p className="text-xs text-white/60 mt-1">Receive system notifications via email</p>
                </div>
                <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
              </div>
              
              <div className="border-t border-white/10 pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium flex items-center gap-2">
                      <Key className="h-4 w-4 text-blue-400" />
                      API Notifications
                    </h3>
                    <p className="text-xs text-white/60 mt-1">Receive notifications about API usage and changes</p>
                  </div>
                  <Switch checked={apiNotifications} onCheckedChange={setApiNotifications} />
                </div>
              </div>
              
              <div className="border-t border-white/10 pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium flex items-center gap-2">
                      <Shield className="h-4 w-4 text-blue-400" />
                      Security Alerts
                    </h3>
                    <p className="text-xs text-white/60 mt-1">Get notified about security-related events</p>
                  </div>
                  <Switch checked={securityNotifications} onCheckedChange={setSecurityNotifications} />
                </div>
              </div>
              
              <div className="border-t border-white/10 pt-4">
                <div>
                  <h3 className="text-sm font-medium">Notification Email</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <Input 
                      value="admin@ondust.com"
                      className="bg-black/30 border-white/10 text-white focus-visible:ring-white/20" 
                    />
                    <Button variant="outline" size="sm" className="h-10 bg-black/20 border-white/10 text-white hover:bg-white/10 hover:text-white">
                      Update
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="appearance" className="mt-0 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium flex items-center gap-2">
                    {darkMode ? (
                      <Moon className="h-4 w-4 text-blue-400" />
                    ) : (
                      <Sun className="h-4 w-4 text-yellow-400" />
                    )}
                    {darkMode ? "Dark Mode" : "Light Mode"}
                  </h3>
                  <p className="text-xs text-white/60 mt-1">Set your preferred color theme</p>
                </div>
                <Switch checked={darkMode} onCheckedChange={setDarkMode} />
              </div>
              
              <div className="border-t border-white/10 pt-4">
                <h3 className="text-sm font-medium">Sidebar Position</h3>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button className="flex flex-col items-center justify-center p-3 bg-black/20 border border-white/20 rounded-md hover:bg-white/5">
                    <PanelLeft className="h-5 w-5 mb-2" />
                    <span className="text-xs">Left</span>
                  </button>
                  <button className="flex flex-col items-center justify-center p-3 bg-black/20 border border-white/10 rounded-md hover:bg-white/5 opacity-50">
                    <PanelLeft className="h-5 w-5 mb-2 transform rotate-180" />
                    <span className="text-xs">Right</span>
                  </button>
                </div>
              </div>
              
              <div className="border-t border-white/10 pt-4">
                <h3 className="text-sm font-medium">Dashboard Layout</h3>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button className="flex flex-col items-center justify-center p-3 bg-white/10 border border-blue-500/50 rounded-md hover:bg-white/5">
                    <div className="w-full h-8 mb-2 bg-white/20 rounded grid grid-cols-2 gap-1 p-1">
                      <div className="bg-white/30 rounded"></div>
                      <div className="bg-white/30 rounded"></div>
                    </div>
                    <span className="text-xs">Grid</span>
                  </button>
                  <button className="flex flex-col items-center justify-center p-3 bg-black/20 border border-white/10 rounded-md hover:bg-white/5 opacity-50">
                    <div className="w-full h-8 mb-2 bg-white/20 rounded flex flex-col gap-1 p-1">
                      <div className="bg-white/30 h-2 rounded"></div>
                      <div className="bg-white/30 h-2 rounded"></div>
                    </div>
                    <span className="text-xs">List</span>
                  </button>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Save Button */}
        <div className="mt-6 flex items-center justify-between sticky bottom-0 bg-black/50 backdrop-blur-sm py-3 -mx-6 px-6 border-t border-white/10">
          <p className="text-xs text-white/60">Last updated: Today at 10:24 AM</p>
          <div className="flex items-center gap-3">
            {saveSuccess && (
              <span className="text-xs text-green-400 flex items-center">
                <Check className="h-3 w-3 mr-1" />
                Settings saved
              </span>
            )}
            <Button 
              onClick={handleSave}
              disabled={isSubmitting}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
} 