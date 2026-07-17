"use client";

import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Terminal, Send, ChevronRight, X, RotateCw, Clock, Download } from "lucide-react";

type CommandHistory = {
  command: string;
  response: string;
  timestamp: Date;
  status: "success" | "error" | "info";
};

export function ConsoleTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CommandHistory[]>([
    { 
      command: "help", 
      response: "Available commands:\n- status: Check system status\n- logs: View recent logs\n- metrics: Display performance metrics\n- clear: Clear console history\n- help: Show this help message", 
      timestamp: new Date(), 
      status: "info" 
    }
  ]);
  const [isProcessing, setIsProcessing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const historyEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    historyEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!input.trim()) return;
    
    const command = input.trim().toLowerCase();
    setInput("");
    setIsProcessing(true);
    
    // Simulate processing delay
    setTimeout(() => {
      let response = "";
      let status: "success" | "error" | "info" = "success";
      
      switch(command) {
        case "status":
          response = "All systems operational\n- API Gateway: OK (89ms)\n- Authentication Service: OK (112ms)\n- Database Cluster: OK (18ms)\n- Real-time Transactions: Degraded (347ms)\n- Analytics Pipeline: Maintenance";
          break;
        case "logs":
          response = generateLogs();
          break;
        case "metrics":
          response = "System Metrics (Last 15 min):\n- API Requests: 12,453\n- Average Response Time: 87ms\n- Error Rate: 0.4%\n- CPU Usage: 24%\n- Memory Usage: 2.7GB / 8GB\n- Database Connections: 138";
          break;
        case "clear":
          setHistory([]);
          response = "Console cleared";
          status = "info";
          break;
        case "help":
          response = "Available commands:\n- status: Check system status\n- logs: View recent logs\n- metrics: Display performance metrics\n- clear: Clear console history\n- help: Show this help message";
          status = "info";
          break;
        default:
          response = `Unknown command: ${command}. Type "help" for available commands.`;
          status = "error";
      }
      
      setHistory(prev => [...prev, { command, response, timestamp: new Date(), status }]);
      setIsProcessing(false);
    }, 700);
  };

  const generateLogs = () => {
    const logTypes = ["INFO", "WARN", "ERROR", "DEBUG"];
    const services = ["api", "auth", "db", "cache", "payment"];
    const actions = [
      "Request processed",
      "Connection established",
      "Transaction completed",
      "User authenticated",
      "Data fetched",
      "Session expired",
      "Rate limit exceeded",
      "Invalid credentials"
    ];
    
    let logs = "Recent logs:\n";
    
    // Generate random logs
    for (let i = 0; i < 8; i++) {
      const date = new Date(Date.now() - Math.random() * 60 * 60 * 1000);
      const time = date.toISOString().replace("T", " ").slice(0, 19);
      const type = logTypes[Math.floor(Math.random() * logTypes.length)];
      const service = services[Math.floor(Math.random() * services.length)];
      const action = actions[Math.floor(Math.random() * actions.length)];
      const id = Math.random().toString(36).substring(2, 10);
      
      logs += `${time} [${type}] ${service}-service: ${action} (${id})\n`;
    }
    
    return logs;
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <Card className="backdrop-blur-md bg-black/30 border border-white/10 text-white shadow-glow h-full flex flex-col overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-2 border-b border-white/10 flex-shrink-0">
        <div>
          <CardTitle className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-green-400" />
            Terminal Console
          </CardTitle>
          <CardDescription className="text-white/60">
            Interact with the system through command line
          </CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-7 px-2 text-white/70 hover:text-white hover:bg-white/5"
            onClick={clearHistory}
          >
            <X className="h-3.5 w-3.5 mr-1" />
            <span className="text-xs">Clear</span>
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-7 px-2 text-white/70 hover:text-white hover:bg-white/5"
          >
            <Download className="h-3.5 w-3.5 mr-1" />
            <span className="text-xs">Export</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-0 overflow-hidden flex flex-col">
        <div className="flex-1 overflow-auto p-4 font-mono text-xs">
          {history.map((item, index) => (
            <div key={index} className="mb-4">
              <div className="flex items-start">
                <ChevronRight className="h-3 w-3 text-blue-400 mt-0.5 mr-1 flex-shrink-0" />
                <div>
                  <span className="text-blue-400">ondust@engine</span>
                  <span className="text-white/60">:</span>
                  <span className="text-green-400">~</span>
                  <span className="text-white/60">$</span>
                  <span className="ml-2 text-white">{item.command}</span>
                </div>
              </div>
              <div className="ml-4 mt-1 whitespace-pre-wrap">
                <span 
                  className={
                    item.status === "error" ? "text-red-400" : 
                    item.status === "info" ? "text-blue-400" : 
                    "text-green-300"
                  }
                >
                  {item.response}
                </span>
              </div>
              <div className="ml-4 mt-1 text-[10px] text-white/40 flex items-center">
                <Clock className="h-2.5 w-2.5 mr-1" />
                {item.timestamp.toLocaleTimeString()}
              </div>
            </div>
          ))}
          <div ref={historyEndRef} />
        </div>
        
        <div className="p-3 border-t border-white/10 flex-shrink-0">
          <form onSubmit={handleCommand} className="flex items-center gap-2">
            <div className="text-xs font-mono flex items-center text-white/60">
              <span className="text-blue-400">ondust@engine</span>
              <span>:</span>
              <span className="text-green-400">~</span>
              <span>$</span>
            </div>
            <Input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 h-8 bg-black/30 border-white/10 text-white font-mono text-xs focus-visible:ring-white/20"
              placeholder="Type a command..."
              disabled={isProcessing}
            />
            <Button 
              type="submit" 
              variant="ghost" 
              size="sm" 
              className="h-8 bg-white/5 hover:bg-white/10"
              disabled={isProcessing}
            >
              {isProcessing ? (
                <RotateCw className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Send className="h-3.5 w-3.5" />
              )}
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
} 