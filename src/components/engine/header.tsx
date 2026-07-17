"use client";

import { Button } from "@/components/ui/button";
import { Activity, Bell, Search, User } from "lucide-react";
import { Input } from "@/components/ui/input";

export function Header() {
  return (
    <header className="border-b border-white/10 py-4 px-6 backdrop-blur-md bg-black/30">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-blue-400" />
            <h1 className="text-xl font-semibold text-white">Ondust Engine™</h1>
          </div>
          <nav className="hidden md:flex items-center space-x-4 ml-10">
            <a href="#" className="text-white/90 hover:text-white text-sm font-medium">Dashboard</a>
            <a href="#" className="text-white/60 hover:text-white text-sm font-medium">API Docs</a>
            <a href="#" className="text-white/60 hover:text-white text-sm font-medium">Logs</a>
            <a href="#" className="text-white/60 hover:text-white text-sm font-medium">Analytics</a>
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-white/40" />
            <Input
              type="search"
              placeholder="Search APIs..."
              className="pl-9 bg-white/5 border-white/10 text-white w-64 focus:bg-white/10"
            />
          </div>
          
          <Button variant="outline" size="icon" className="relative bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20">
            <Bell className="h-4 w-4 text-white/70" />
            <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
              3
            </span>
          </Button>
          
          <div className="flex items-center border border-white/10 rounded-full p-1 pl-3 bg-white/5 hover:bg-white/10 transition-colors">
            <span className="text-sm font-medium text-white/80 mr-2">Admin</span>
            <div className="h-8 w-8 rounded-full flex items-center justify-center bg-gray-800">
              <User className="h-4 w-4 text-white/70" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
} 