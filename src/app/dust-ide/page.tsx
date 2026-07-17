"use client";

import { useState, useEffect, useRef, KeyboardEvent } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { 
  Code2, 
  FolderTree, 
  Search, 
  Terminal, 
  GitBranch, 
  Settings, 
  Zap,
  BookOpen, 
  User,
  Command,
  PanelLeft,
  Plus,
  Network,
  Save,
  GripHorizontal,
  CheckCircle,
  X
} from "lucide-react";

// Add keyframes for shimmer animation
const shimmerAnimation = `
  @keyframes shimmer {
    0% {
      background-position: 0% center;
    }
    50% {
      background-position: 100% center;
    }
    100% {
      background-position: 0% center;
    }
  }
  
  .gradient-text {
    background: linear-gradient(90deg, #ffffff 0%,rgb(240, 87, 60) 25%,rgb(255, 255, 255) 50%, #9d7aff 75%, #ffffff 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-fill-color: transparent;
    animation: shimmer 8s linear infinite;
  }
`;

// API endpoints - update to use window.location.hostname to work in all environments
const API_URL = "https://engine.ondust.com/api";
const TERMINAL_API = {
  EXECUTE: `${API_URL}/terminal/execute`,
  SSH_CONNECT: `${API_URL}/terminal/ssh/connect`,
  SSH_EXECUTE: `${API_URL}/terminal/ssh/execute`,
  SSH_DISCONNECT: `${API_URL}/terminal/ssh/disconnect`,
  SSH_SAVE_FILE: `${API_URL}/terminal/ssh/save-file`,
};

console.log("Using API endpoints:", TERMINAL_API);

// SSH Terminal Header Component
interface SSHTerminalHeaderProps {
  activeSSH: string | null;
  sshConnections: {
    id: string;
    hostname?: string;
    host: string;
    currentDirectory?: string;
  }[];
  isConnecting: boolean;
  terminalHeaderBlur: boolean;
}

const SSHTerminalHeader = ({ 
  activeSSH, 
  sshConnections, 
  isConnecting, 
  terminalHeaderBlur 
}: SSHTerminalHeaderProps) => {
  // Find active connection
  const activeConnection = activeSSH 
    ? sshConnections.find(c => c.id === activeSSH) 
    : null;
  
  return (
    <div 
      className={`mb-4 pb-3 border-b border-[#9d7aff]/20 flex justify-between items-center sticky top-0 z-20 transition-all duration-200 ${
        terminalHeaderBlur ? 'bg-black/80 backdrop-blur-md shadow-md' : 'bg-black/30'
      }`} 
      style={{ 
        padding: '12px 24px', 
        width: '100%', 
        top: 0,
        margin: 0
      }}
    >
      <div>
        <div className="font-semibold flex items-center mb-2">
          <Network size={16} className="mr-2 text-white" />
          <span className="gradient-text">Engine Terminal</span>
        </div>
        <div className="text-white/70 text-sm mt-1">
          {activeConnection 
            ? `Connected to ${activeConnection.hostname || activeConnection.host} - ${activeConnection.currentDirectory || '~'}`
            : 'Not connected - Use ssh username@hostname'}
        </div>
      </div>
      
      {activeSSH && (
        <div className="flex items-center text-xs">
          <div className="w-2 h-2 rounded-full bg-[#9d7aff] mr-1.5 animate-pulse"></div>
          <span className="text-[#9d7aff]">Connected</span>
        </div>
      )}
      {isConnecting && (
        <div className="flex items-center text-xs">
          <div className="w-2 h-2 rounded-full bg-yellow-500 mr-1.5 animate-pulse"></div>
          <span className="text-yellow-400">Connecting...</span>
        </div>
      )}
    </div>
  );
};

export default function DustIDE() {
  const [activeSection, setActiveSection] = useState<'terminal' | 'projects' | 'deployments'>('terminal');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [terminalHeight, setTerminalHeight] = useState(300);
  const [isResizing, setIsResizing] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState<string[]>([]);
  const [terminalCommand, setTerminalCommand] = useState("");
  const [terminalHistory, setTerminalHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [password, setPassword] = useState(process.env.NEXT_PUBLIC_SSH_PASSWORD || ""); // Use environment variable
  const [osType, setOsType] = useState<'windows' | 'linux' | 'unknown'>('unknown');
  
  // Add installation status tracking
  const [installationStatus, setInstallationStatus] = useState<{
    isInstalling: boolean;
    type: 'nodejs' | 'pm2' | 'other' | 'build' | null;
    progress: string[];
    completed: boolean;
    error: string | null;
  }>({
    isInstalling: false,
    type: null,
    progress: [],
    completed: false,
    error: null
  });
  
  // Add command status tracking for all commands
  const [commandStatus, setCommandStatus] = useState<{
    isRunning: boolean;
    command: string;
    startTime: number | null;
    duration: number | null;
    exitCode: number | null;
  }>({
    isRunning: false,
    command: '',
    startTime: null,
    duration: null,
    exitCode: null
  });
  
  // Add API state
  const [isExecuting, setIsExecuting] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  
  // File editor state
  const [isEditing, setIsEditing] = useState(false);
  const [editFile, setEditFile] = useState<{
    fileId: string;
    filePath: string;
    content: string;
    editor: string;
  } | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  
  // SSH Terminal states
  const [sshConnections, setSSHConnections] = useState<{
    id: string;
    name: string;
    host: string;
    username: string;
    status: 'connected' | 'disconnected' | 'connecting';
    lastConnected?: string;
    sessionId?: string;
    currentDirectory?: string;
    hostname?: string;
  }[]>([
    {
      id: "ssh1",
      name: "Production Server",
      host: "69.62.77.29",
      username: "root",
      status: 'disconnected'
    },
    {
      id: "ssh2",
      name: "Staging Server",
      host: "staging.example.com",
      username: "admin",
      status: 'disconnected'
    },
    {
      id: "ssh3",
      name: "Development Server",
      host: "dev.example.com",
      username: "developer",
      status: 'disconnected'
    }
  ]);
  const [sshOutput, setSSHOutput] = useState<string[]>([]);
  const [sshCommand, setSSHCommand] = useState("");
  const [sshHistory, setSSHHistory] = useState<string[]>([]);
  const [sshHistoryIndex, setSSHHistoryIndex] = useState(-1);
  const [activeSSH, setActiveSSH] = useState<string | null>(null);
  const [terminalHeaderBlur, setTerminalHeaderBlur] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  const terminalRef = useRef<HTMLDivElement>(null);
  const terminalInputRef = useRef<HTMLInputElement>(null);
  const sshTerminalRef = useRef<HTMLDivElement>(null);
  const sshInputRef = useRef<HTMLInputElement>(null);
  const minTerminalHeight = 40;
  const maxTerminalHeight = 600;

  // Remove the dynamic gradient and use solid color
  const solidBackground = {
    background: "#111",
  };
  
  // Terminal functions
  const addTerminalOutput = (text: string) => {
    setTerminalOutput(prev => [...prev, text]);
  };
  
  // Track current working directory for local terminal
  const [currentWorkingDirectory, setCurrentWorkingDirectory] = useState<string | null>(null);
  
  const executeCommand = async (command: string) => {
    if (!command.trim()) return;
    
    // Add command to history
    setTerminalHistory(prev => [command, ...prev]);
    setHistoryIndex(-1);
    
    // Add to output with current directory if available
    const promptPrefix = `Linux/Unix Shell ➤ ${currentWorkingDirectory || ''}`;
    addTerminalOutput(`${promptPrefix} ${command}`);
    
    // Handle clear command locally
    if (command.trim().toLowerCase() === 'clear') {
      setTerminalOutput([]);
      setTerminalCommand("");
      return;
    }
    
    try {
      setIsExecuting(true);
      
      // Call the API to execute the command
      const response = await fetch(TERMINAL_API.EXECUTE, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          command,
          workingDirectory: currentWorkingDirectory || undefined
        }),
      });
      
      const result = await response.json();
      
      if (result.success) {
        // Display stdout
        if (result.data.stdout) {
          const outputLines = result.data.stdout.split('\n');
          outputLines.forEach((line: string) => {
            if (line.trim()) addTerminalOutput(line);
          });
        }
        
        // Display stderr
        if (result.data.stderr) {
          const errorLines = result.data.stderr.split('\n');
          errorLines.forEach((line: string) => {
            if (line.trim()) addTerminalOutput(`Error: ${line}`);
          });
        }
        
        // Update working directory if returned by the server
        if (result.data.workingDirectory) {
          setCurrentWorkingDirectory(result.data.workingDirectory);
        }
        
        // Handle special case for 'cd' command - it will update currentDirectory
        if (result.data.currentDirectory) {
          setCurrentWorkingDirectory(result.data.currentDirectory);
        }
      } else {
        addTerminalOutput(`Error: ${result.error || 'Command execution failed'}`);
      }
    } catch (error) {
      console.error('Command execution error:', error);
      addTerminalOutput(`Error: Failed to execute command. Please try again.`);
    } finally {
      setIsExecuting(false);
      setTerminalCommand("");
    }
  };

  // Function to add SSH output
  const addSSHOutput = (text: string, clientOnly: boolean = false) => {
    // If it's a client-only message (like installation status),
    // prefix it with a special marker that won't be sent to the server
    const formattedText = clientOnly ? `[CLIENT_ONLY] ${text}` : text;
    setSSHOutput(prev => [...prev, formattedText]);
  };
  
  // Function to execute SSH command
  const executeSSHCommand = async (command: string) => {
    if (!command.trim()) return;
    
    // Add command to history
    setSSHHistory(prev => [command, ...prev]);
    setSSHHistoryIndex(-1);
    
    // Get the active connection
    const activeConnection = sshConnections.find(c => c.id === activeSSH);
    
    // Display command with prompt in the output
    const cmdPrompt = activeConnection 
      ? `${activeConnection.username}@${activeConnection.hostname || activeConnection.host}:${activeConnection.currentDirectory || '~'}$ `
      : '$ ';
    
    addSSHOutput(`${cmdPrompt}${command}`);
    
    // Set command status tracking
    setCommandStatus({
      isRunning: true,
      command: command,
      startTime: Date.now(),
      duration: null,
      exitCode: null
    });
    
    // Track npm run build commands
    const isNpmBuild = command.includes('npm run build') || command.includes('yarn build');
    if (isNpmBuild) {
      setInstallationStatus({
        isInstalling: true,
        type: 'build',
        progress: ['Starting build process...'],
        completed: false,
        error: null
      });
      
      // Add build start message (client-only)
      addSSHOutput(`[Build] Running: ${command}`, true);
    }
    
    // Handle clear command locally
    if (command.trim().toLowerCase() === 'clear') {
      setSSHOutput([]);
      setSSHCommand("");
      
      // Reset status trackers
      setCommandStatus(prev => ({...prev, isRunning: false}));
      setInstallationStatus(prev => ({...prev, isInstalling: false}));
      return;
    }
    
    // Handle ssh connection command
    if (command.trim().toLowerCase().startsWith('ssh ')) {
      const cmdParts = command.split(' ');
      if (cmdParts.length < 2) {
        addSSHOutput("Error: Missing connection string. Usage: ssh username@hostname");
        setSSHCommand("");
        
        // Reset status trackers
        setCommandStatus(prev => ({...prev, isRunning: false, exitCode: 1}));
        return;
      }
      
      const connectionString = cmdParts[1];
      const [username, host] = connectionString.split('@');
      
      if (!username || !host) {
        addSSHOutput("Error: Invalid connection string. Format should be username@hostname");
        setSSHCommand("");
        
        // Reset status trackers
        setCommandStatus(prev => ({...prev, isRunning: false, exitCode: 1}));
        return;
      }
      
      // Connect to SSH server
      await connectSSH(username, host, password);
      setSSHCommand("");
      
      // Update command status
      setCommandStatus(prev => ({
        ...prev, 
        isRunning: false,
        duration: Date.now() - (prev.startTime || Date.now()),
        exitCode: 0
      }));
      return;
    }
    
    // Handle exit command
    if (command.trim().toLowerCase() === 'exit' && activeSSH) {
      try {
        // Get the connection
        const connection = sshConnections.find(c => c.id === activeSSH);
        if (!connection || !connection.sessionId) {
          addSSHOutput("Error: No active SSH session to disconnect.");
          setSSHCommand("");
          
          // Reset status trackers
          setCommandStatus(prev => ({...prev, isRunning: false, exitCode: 1}));
          return;
        }
        
        // Call the API to disconnect
        const response = await fetch(TERMINAL_API.SSH_DISCONNECT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            sessionId: connection.sessionId
          }),
        });
        
        const result = await response.json();
        
        if (result.success) {
          addSSHOutput("Connection closed.");
          
          // Update connection status
          setSSHConnections(prev => 
            prev.map(c => 
              c.id === activeSSH 
                ? { ...c, status: 'disconnected', sessionId: undefined } 
                : c
            )
          );
          setActiveSSH(null);
          
          // Update command status
          setCommandStatus(prev => ({
            ...prev, 
            isRunning: false,
            duration: Date.now() - (prev.startTime || Date.now()),
            exitCode: 0
          }));
        } else {
          addSSHOutput(`Error: ${result.error || 'Failed to disconnect'}`);
          
          // Update command status with error
          setCommandStatus(prev => ({
            ...prev, 
            isRunning: false,
            duration: Date.now() - (prev.startTime || Date.now()),
            exitCode: 1
          }));
        }
      } catch (error) {
        console.error('SSH disconnect error:', error);
        addSSHOutput("Error: Failed to disconnect. Connection may be unstable.");
        
        // Update command status with error
        setCommandStatus(prev => ({
          ...prev, 
          isRunning: false,
          duration: Date.now() - (prev.startTime || Date.now()),
          exitCode: 1
        }));
      }
      
      setSSHCommand("");
      return;
    }
    
    // If we have an active SSH connection, execute the command
    if (activeSSH) {
      try {
        // Get the connection
        const connection = sshConnections.find(c => c.id === activeSSH);
        if (!connection || !connection.sessionId) {
          addSSHOutput("Error: No active SSH session. Please reconnect.");
          setSSHCommand("");
          
          // Reset status trackers
          setCommandStatus(prev => ({...prev, isRunning: false, exitCode: 1}));
          return;
        }
        
        // Call the API to execute the command
        const response = await fetch(TERMINAL_API.SSH_EXECUTE, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            sessionId: connection.sessionId,
            command
          }),
        });
        
        const result = await response.json();
        
        // Update command status
        setCommandStatus(prev => ({
          ...prev, 
          isRunning: false,
          duration: Date.now() - (prev.startTime || Date.now()),
          exitCode: result.success ? 0 : 1
        }));
        
        // Handle npm build completion
        if (isNpmBuild) {
          if (result.success) {
            setInstallationStatus(prev => ({
              ...prev,
              progress: [...prev.progress, 'Build completed successfully.'],
              completed: true
            }));
            
            // Add build completion message (client-only)
            addSSHOutput(`[Build] Completed in ${((Date.now() - (commandStatus.startTime || Date.now())) / 1000).toFixed(1)}s`, true);
          } else {
            setInstallationStatus(prev => ({
              ...prev,
              progress: [...prev.progress, 'Build failed.'],
              completed: true,
              error: 'Build process failed. Check logs for details.'
            }));
            
            // Add build failure message (client-only)
            addSSHOutput(`[Build] Failed with errors`, true);
          }
          
          // Clear build status after 5 seconds
          setTimeout(() => {
            setInstallationStatus(prev => ({
              ...prev,
              isInstalling: false
            }));
          }, 5000);
        }
        
        if (result.success) {
          // Check for special actions (like file editing)
          if (result.data.action === "edit_file") {
            // Open the file editor
            setEditFile({
              fileId: result.data.fileId,
              filePath: result.data.filePath,
              content: result.data.content,
              editor: result.data.editor
            });
            setIsEditing(true);
            
            // Display the message in the terminal
            if (result.data.stdout) {
              addSSHOutput(result.data.stdout);
            }
            
            // Update the current directory and hostname in the connection
            if (result.data.currentDirectory || result.data.hostname) {
              // Update connection with current directory and hostname
              setSSHConnections(prev => 
                prev.map(c => 
                  c.id === activeSSH 
                    ? { 
                        ...c, 
                        currentDirectory: result.data.currentDirectory || c.currentDirectory,
                        hostname: result.data.hostname || c.hostname
                      } 
                    : c
                )
              );
            }
            
            setSSHCommand("");
            return;
          }
          
          // Display stdout
          if (result.data.stdout) {
            const outputLines = result.data.stdout.split('\n');
            outputLines.forEach((line: string) => {
              if (line.trim() !== '') addSSHOutput(line);
            });
          }
          
          // Display stderr
          if (result.data.stderr) {
            const errorLines = result.data.stderr.split('\n');
            errorLines.forEach((line: string) => {
              if (line.trim() !== '') addSSHOutput(line);
            });
          }
          
          // Update the current directory and hostname in the connection
          if (result.data.currentDirectory || result.data.hostname) {
            // Update connection with current directory and hostname
            setSSHConnections(prev => 
              prev.map(c => 
                c.id === activeSSH 
                  ? { 
                      ...c, 
                      currentDirectory: result.data.currentDirectory || c.currentDirectory,
                      hostname: result.data.hostname || c.hostname
                    } 
                  : c
              )
            );
          }
        } else {
          addSSHOutput(`Error: ${result.error || 'Command execution failed'}`);
        }
      } catch (error) {
        console.error('SSH command execution error:', error);
        addSSHOutput("Error: Failed to execute command. SSH connection may be unstable.");
        
        // Update command status with error
        setCommandStatus(prev => ({
          ...prev, 
          isRunning: false,
          duration: Date.now() - (prev.startTime || Date.now()),
          exitCode: 1
        }));
        
        // Clear build status if this was a build command
        if (isNpmBuild) {
          setInstallationStatus(prev => ({
            ...prev,
            isInstalling: false,
            error: 'Connection error during build process.'
          }));
        }
      }
    } else {
      addSSHOutput("Not connected to any server. Use 'ssh username@hostname' to connect.");
      
      // Reset status trackers
      setCommandStatus(prev => ({...prev, isRunning: false, exitCode: 1}));
    }
    
    setSSHCommand("");
  };

  // Connect to SSH server
  const connectSSH = async (username: string, host: string, password: string) => {
    // Check if already connecting
    if (isConnecting) {
      addSSHOutput("Already attempting to connect. Please wait...");
      return;
    }
    
    try {
      setIsConnecting(true);
      
      // Find if this connection exists in our list
      const connection = sshConnections.find(c => c.host === host && c.username === username);
      
      // Update connection status to connecting
      if (connection) {
        setSSHConnections(prev => 
          prev.map(c => 
            c.id === connection.id 
              ? { ...c, status: 'connecting' } 
              : c
          )
        );
      }
      
      // Clear any previous output before connecting
      setSSHOutput([]);
      
      // Show connection attempt
      addSSHOutput(`SSH connection to ${username}@${host}`);
      addSSHOutput(`${username}@${host}'s password: ********`);
      
      try {
        // Call the API to connect
        const response = await fetch(TERMINAL_API.SSH_CONNECT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            host,
            username,
            password,
            port: 22
          }),
        });
        
        if (!response.ok) {
          // Check if it's a 404 error (endpoint not found)
          if (response.status === 404) {
            throw new Error(`${response.status} ${response.statusText}: ${response.url} not found`);
          }
          
          // For other HTTP errors
          throw new Error(`${response.status} ${response.statusText}`);
        }
        
        const result = await response.json();
        
        if (result.success) {
          // Extract the session ID and current directory from the result
          const { sessionId, currentDirectory, hostname, welcomeMessage } = result.data;
          
          // Display welcome message if available
          if (welcomeMessage) {
            // Split the welcome message into lines and add each line
            welcomeMessage.split('\n').forEach((line: string) => {
              if (line.trim()) addSSHOutput(line);
            });
          }
          
          // Update connection status
          if (connection) {
            setSSHConnections(prev => 
              prev.map(c => 
                c.id === connection.id 
                  ? { 
                      ...c, 
                      status: 'connected', 
                      lastConnected: new Date().toISOString(), 
                      sessionId,
                      currentDirectory: currentDirectory || '/root',
                      hostname: hostname || host
                    } 
                  : c
              )
            );
            setActiveSSH(connection.id);
          } else {
            // Add as new connection
            const newConnection = {
              id: `ssh${Date.now()}`,
              name: host,
              host,
              username,
              status: 'connected' as const,
              lastConnected: new Date().toISOString(),
              sessionId,
              currentDirectory: currentDirectory || '/root',
              hostname: hostname || host
            };
            setSSHConnections(prev => [...prev, newConnection]);
            setActiveSSH(newConnection.id);
          }
        } else {
          addSSHOutput(`Error: ${result.error || 'Authentication failed. Permission denied.'}`);
          
          // Update connection status to disconnected
          if (connection) {
            setSSHConnections(prev => 
              prev.map(c => 
                c.id === connection.id 
                  ? { ...c, status: 'disconnected' } 
                  : c
              )
            );
          }
        }
      } catch (apiError: any) {
        console.error('API error:', apiError);
        addSSHOutput(`Error: ${apiError.message}`);
        
        // Provide troubleshooting suggestions
        addSSHOutput("Troubleshooting tips:");
        addSSHOutput("1. Make sure the server API is running (npm start in server directory)");
        addSSHOutput("2. Ensure the server has been built (npm run build in server directory)");
        addSSHOutput("3. Check if node-ssh is installed correctly (npm install node-ssh @types/node-ssh)");
        addSSHOutput("4. Verify that CORS is enabled in the API");
      }
    } catch (error: any) {
      console.error('SSH connection error:', error);
      addSSHOutput(`Error: ${error.message || 'Failed to establish SSH connection. Please try again.'}`);
      
      // Find if this connection exists in our list
      const connection = sshConnections.find(c => c.host === host && c.username === username);
      
      // Update connection status to disconnected
      if (connection) {
        setSSHConnections(prev => 
          prev.map(c => 
            c.id === connection.id 
              ? { ...c, status: 'disconnected' } 
              : c
          )
        );
      }
    } finally {
      setIsConnecting(false);
    }
  };

  // Connect to server button handler
  const connectToServer = () => {
    const command = "ssh root@69.62.77.29";
    setSSHCommand(command);
    executeSSHCommand(command);
  };

  // Styles for clickable commands
  const commandStyle = {
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    padding: '8px 10px',
    margin: '4px 0',
    borderRadius: '6px',
    backgroundColor: 'rgba(157, 122, 255, 0.15)',
    border: '1px solid rgba(157, 122, 255, 0.3)',
    transition: 'all 0.2s ease',
    maxWidth: '100%',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    lineHeight: '1.5',
    fontSize: '0.9rem',
    fontFamily: 'monospace',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
    color: '#e2e2e2'
  };

  // Track mouse position for dynamic lighting effects
  useEffect(() => {
    const handleMouseMove = (e: { clientX: number; clientY: number; }) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      // Handle terminal resize if resizing is active
      if (isResizing) {
        const containerRect = document.body.getBoundingClientRect();
        const newHeight = containerRect.bottom - e.clientY;
        
        if (newHeight >= minTerminalHeight && newHeight <= maxTerminalHeight) {
          setTerminalHeight(newHeight);
        }
      }
    };
    
    const handleMouseUp = () => {
      if (isResizing) {
        setIsResizing(false);
        document.body.style.cursor = 'default';
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  // Auto-scroll terminal output
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [terminalOutput]);
  
  // Detect OS type when component loads
  useEffect(() => {
    const detectOsType = async () => {
      try {
        // Try a Windows-specific command first
        let response = await fetch(TERMINAL_API.EXECUTE, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ command: '$PSVersionTable' }),
        });
        
        let result = await response.json();
        
        // Check if PowerShell command succeeded - indicates Windows
        if (result.success && !result.data.stderr) {
          setOsType('windows');
          
          // Set initial directory using PowerShell
          const dirResponse = await fetch(TERMINAL_API.EXECUTE, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ command: 'Get-Location' }),
          });
          const dirResult = await dirResponse.json();
          if (dirResult.success && dirResult.data.stdout) {
            setCurrentWorkingDirectory(dirResult.data.stdout.trim());
          }
        } else {
          // Try a Linux-specific command
          response = await fetch(TERMINAL_API.EXECUTE, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ command: 'uname -a' }),
          });
          
          result = await response.json();
          
          if (result.success && !result.data.stderr) {
            setOsType('linux');
            
            // Set initial directory using bash
            const dirResponse = await fetch(TERMINAL_API.EXECUTE, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ command: 'pwd' }),
            });
            const dirResult = await dirResponse.json();
            if (dirResult.success && dirResult.data.stdout) {
              setCurrentWorkingDirectory(dirResult.data.stdout.trim());
            }
          } else {
            // Default case
            setOsType('unknown');
          }
        }
      } catch (error) {
        console.error('Error detecting OS type:', error);
        // Default to generic message
      }
    };
    
    detectOsType();
  }, []);

  // Start resizing process
  const startResizing = (e: { preventDefault: () => void; }) => {
    setIsResizing(true);
    document.body.style.cursor = 'ns-resize';
    e.preventDefault(); // Prevent text selection during drag
  };
  
  // Handle terminal keyboard events
  const handleTerminalKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(terminalCommand);
    } else if (e.key === 'ArrowUp') {
      // Navigate history upward
      if (historyIndex < terminalHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setTerminalCommand(terminalHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      // Navigate history downward
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setTerminalCommand(terminalHistory[newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setTerminalCommand('');
      }
    }
  };

  // Handle SSH terminal keyboard events
  const handleSSHKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeSSHCommand(sshCommand);
    } else if (e.key === 'ArrowUp') {
      // Navigate history upward
      if (sshHistoryIndex < sshHistory.length - 1) {
        const newIndex = sshHistoryIndex + 1;
        setSSHHistoryIndex(newIndex);
        setSSHCommand(sshHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      // Navigate history downward
      if (sshHistoryIndex > 0) {
        const newIndex = sshHistoryIndex - 1;
        setSSHHistoryIndex(newIndex);
        setSSHCommand(sshHistory[newIndex]);
      } else if (sshHistoryIndex === 0) {
        setSSHHistoryIndex(-1);
        setSSHCommand('');
      }
    }
  };

  // Function to handle installation commands with visual feedback
  const executeInstallCommand = async (command: string, type: 'nodejs' | 'pm2' | 'other') => {
    if (!activeSSH) return;
    
    // Reset installation status
    setInstallationStatus({
      isInstalling: true,
      type,
      progress: [`Starting ${type} installation...`],
      completed: false,
      error: null
    });
    
    // Show installation started in terminal output (client-side only)
    const progressIndicator = `[Installation] Running: ${command}`;
    addSSHOutput(progressIndicator, true);
    
    // Execute the actual command
    await executeSSHCommand(command);
    
    // After command execution, update progress
    if (type === 'nodejs') {
      setInstallationStatus(prev => ({
        ...prev,
        progress: [...prev.progress, 'Node.js installation completed.', 'You can now install PM2.'],
        completed: true
      }));
      
      // Add helpful next step message (client-side only)
      addSSHOutput('[Installation] Node.js installation finished. You can now install PM2 with: sudo npm install -g pm2', true);
    } else if (type === 'pm2') {
      setInstallationStatus(prev => ({
        ...prev,
        progress: [...prev.progress, 'PM2 installation completed.', 'You can now use PM2 commands.'],
        completed: true
      }));
      
      // Add helpful next step message (client-side only)
      addSSHOutput('[Installation] PM2 installation finished. Try running: pm2 list', true);
    } else {
      setInstallationStatus(prev => ({
        ...prev,
        progress: [...prev.progress, 'Installation completed.'],
        completed: true
      }));
    }
    
    // Clear installation status after some time
    setTimeout(() => {
      setInstallationStatus({
        isInstalling: false,
        type: null,
        progress: [],
        completed: false,
        error: null
      });
    }, 5000);
  };

  // Enhanced handleCommandClick with installation tracking
  const handleCommandClick = (command: string) => {
    // Check if this is an installation command
    const isNodeInstall = command.includes('install nodejs') || command.includes('install -y nodejs');
    const isPM2Install = command.includes('npm install -g pm2');
    
    if (isNodeInstall) {
      executeInstallCommand(command, 'nodejs');
    } else if (isPM2Install) {
      executeInstallCommand(command, 'pm2');
    } else {
      // Regular command handling
      setSSHCommand(command);
      sshInputRef.current?.focus();
    }
  };
  
  // Auto-scroll SSH terminal output
  useEffect(() => {
    if (sshTerminalRef.current) {
      sshTerminalRef.current.scrollTop = sshTerminalRef.current.scrollHeight;
    }
  }, [sshOutput]);
  
  // Add scroll effect for terminal header
  useEffect(() => {
    const handleScroll = () => {
      if (sshTerminalRef.current) {
        setTerminalHeaderBlur(sshTerminalRef.current.scrollTop > 10);
      }
    };
    
    const terminalElement = sshTerminalRef.current;
    if (terminalElement) {
      terminalElement.addEventListener('scroll', handleScroll);
    }
    
    return () => {
      if (terminalElement) {
        terminalElement.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  // Function to save an edited file
  const saveFile = async () => {
    if (!editFile || !activeSSH) return;
    
    // Get the connection
    const connection = sshConnections.find(c => c.id === activeSSH);
    if (!connection || !connection.sessionId) {
      addSSHOutput("Error: No active SSH session. Please reconnect.");
      setIsEditing(false);
      return;
    }
    
    try {
      setIsSaving(true);
      
      // Call the API to save the file
      const response = await fetch(TERMINAL_API.SSH_SAVE_FILE, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sessionId: connection.sessionId,
          fileId: editFile.fileId,
          content: editFile.content
        }),
      });
      
      const result = await response.json();
      
      if (result.success) {
        // Show success indicator
        setSaveSuccess(true);
        
        // Hide success indicator after 3 seconds
        setTimeout(() => {
          setSaveSuccess(false);
        }, 3000);
        
        // Display success message in the terminal
        addSSHOutput(`File saved: ${editFile.filePath}`);
      } else {
        addSSHOutput(`Error: ${result.error || 'Failed to save file'}`);
      }
    } catch (error) {
      console.error('File save error:', error);
      addSSHOutput("Error: Failed to save file. SSH connection may be unstable.");
    } finally {
      setIsSaving(false);
    }
  };
  
  // Function to close the editor
  const closeEditor = () => {
    // If there are unsaved changes, confirm before closing
    if (editFile && isSaving) {
      const confirmClose = window.confirm('File is still saving. Are you sure you want to close the editor?');
      if (!confirmClose) return;
    }
    
    // Close the editor
    setIsEditing(false);
    setEditFile(null);
  };

  return (
    <div className="flex flex-col h-screen bg-black overflow-hidden relative text-white" style={solidBackground}>
      {/* Add the shimmer animation keyframes */}
      <style dangerouslySetInnerHTML={{ __html: shimmerAnimation }} />
      
      {/* File Editor Modal */}
      {isEditing && editFile && (
        <div className="fixed inset-0 bg-black/80 backdrop-filter backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="w-full max-w-5xl h-[80vh] bg-black/90 rounded-lg shadow-2xl overflow-hidden flex flex-col">
            <div className="p-3 flex justify-between items-center border-b border-[#9d7aff]/20 bg-black/80">
              <div className="flex items-center">
                <Code2 size={18} className="text-[#9d7aff] mr-2" />
                <span className="font-mono text-white/90 truncate">{editFile.filePath}</span>
              </div>
              
              <div className="flex items-center gap-2">
                {saveSuccess && (
                  <div className="flex items-center text-green-400 px-2 py-1 rounded bg-green-500/10 text-xs">
                    <CheckCircle size={14} className="mr-1" />
                    Saved
                  </div>
                )}
                
                <div className="text-xs text-white/60 mr-2">
                  <span className="text-[#9d7aff]">Ctrl+S</span> to save, <span className="text-[#9d7aff]">Esc</span> to close
                </div>
                
                <Button 
                  className="bg-[#9d7aff]/20 hover:bg-[#9d7aff]/30 text-[#9d7aff] border border-[#9d7aff]/30 flex items-center gap-1 text-xs px-3 py-1 h-8"
                  onClick={saveFile}
                  disabled={isSaving}
                >
                  <Save size={14} />
                  {isSaving ? 'Saving...' : 'Save'}
                </Button>
                
                <Button 
                  className="bg-black/40 hover:bg-black/60 text-white/80 border border-white/10 flex items-center gap-1 text-xs px-3 py-1 h-8"
                  onClick={closeEditor}
                >
                  <X size={14} />
                  Close
                </Button>
              </div>
            </div>
            
            <div className="flex-1 overflow-auto p-3 bg-black/30">
              <textarea
                className="w-full h-full bg-black/30 text-white/90 font-mono text-sm p-3 border border-white/10 rounded resize-none focus:outline-none focus:border-[#9d7aff]/50"
                value={editFile.content}
                onChange={(e) => setEditFile({...editFile, content: e.target.value})}
                spellCheck={false}
                autoFocus
                onKeyDown={(e) => {
                  // Save with Ctrl+S
                  if (e.ctrlKey && e.key === 's') {
                    e.preventDefault();
                    saveFile();
                  }
                  
                  // Close with Escape
                  if (e.key === 'Escape') {
                    e.preventDefault();
                    closeEditor();
                  }
                }}
              />
            </div>
            
            <div className="bg-black/50 p-2 text-xs text-white/60 border-t border-white/10">
              <div className="flex justify-between">
                <div>Editor: {editFile.editor} - File: {editFile.filePath.split('/').pop()}</div>
                <div className="flex items-center gap-4">
                  <div>Line endings: LF</div>
                  <div>Encoding: UTF-8</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <div className="flex flex-1 overflow-hidden relative">
        
        {/* Side Bar */}
        <div className="w-64 backdrop-blur-xl bg-black/20 border-r border-white/5 flex flex-col relative z-10">
          <div className="absolute inset-0 bg-black pointer-events-none"></div>
          <div className="p-5 border-b border-white/5 flex items-center z-10 text-white">
            <div>
              <div className="text-2xl font-extrabold bg-white bg-clip-text text-transparent">
                Ondust Engine™
              </div>

            </div>
          </div>
          <div className="p-2 flex flex-col gap-1 overflow-y-auto z-10">
            <div className="text-xs uppercase text-white/70 px-2 py-1 mt-2 font-semibold tracking-wider">SSH CONNECTIONS</div>
            
            <div className="p-2 text-sm text-white/80">
              <p>Tap the button below to securely connect to your production server via SSH.</p>
              <div className="mt-3 flex items-center gap-2">
                <Button 
                  className="w-full bg-black/40 hover:bg-white/10 text-white border border-white/10"
                  onClick={connectToServer}
                  disabled={isConnecting}
                >
                  <Network size={14} className="mr-2" /> 
                  {isConnecting ? "Connecting..." : "Connect"}
                </Button>
              </div>
              
              <div className="mt-5 bg-black/30 p-3 rounded-lg border border-[#9d7aff]/20">
                <div className="text-xs uppercase text-[#9d7aff] mb-3 font-bold tracking-wider flex items-center">
                  <Code2 size={14} className="mr-2" />
                  COMMANDS
                </div>
                <div className="space-y-2">
                  <div 
                    style={commandStyle as React.CSSProperties} 
                    className="hover:bg-[#9d7aff]/20 hover:border-[#9d7aff]/50 hover:translate-y-[-1px] w-full group"
                    onClick={() => handleCommandClick("git pull")}
                  >
                    <Terminal size={14} className="mr-2 text-[#9d7aff] flex-shrink-0" />
                    git pull
                  </div>
                  
                  {osType === 'windows' ? (
                    <>
                      <div 
                        style={commandStyle as React.CSSProperties} 
                        className="hover:bg-[#9d7aff]/20 hover:border-[#9d7aff]/50 hover:translate-y-[-1px] w-full group"
                        onClick={() => handleCommandClick("npm run build")}
                      >
                        <Terminal size={14} className="mr-2 text-[#9d7aff] flex-shrink-0" />
                        npm run build
                      </div>
                      <div 
                        style={commandStyle as React.CSSProperties} 
                        className="hover:bg-[#9d7aff]/20 hover:border-[#9d7aff]/50 hover:translate-y-[-1px] w-full group"
                        onClick={() => handleCommandClick("pm2 reload 0")}
                      >
                        <Terminal size={14} className="mr-2 text-[#9d7aff] flex-shrink-0" />
                        pm2 reload 0
                      </div>
                      <div 
                        style={commandStyle as React.CSSProperties} 
                        className="hover:bg-[#9d7aff]/20 hover:border-[#9d7aff]/50 hover:translate-y-[-1px] w-full group"
                        onClick={() => handleCommandClick("pm2 status")}
                      >
                        <Terminal size={14} className="mr-2 text-[#9d7aff] flex-shrink-0" />
                        pm2 status
                      </div>
                      <div 
                        style={commandStyle as React.CSSProperties} 
                        className="hover:bg-[#9d7aff]/20 hover:border-[#9d7aff]/50 hover:translate-y-[-1px] w-full group"
                        onClick={() => handleCommandClick("pm2 list")}
                      >
                        <Terminal size={14} className="mr-2 text-[#9d7aff] flex-shrink-0" />
                        pm2 list
                      </div>
                      <div 
                        style={commandStyle as React.CSSProperties} 
                        className="hover:bg-[#9d7aff]/20 hover:border-[#9d7aff]/50 hover:translate-y-[-1px] w-full group"
                        onClick={() => handleCommandClick("cd production/ondust")}
                      >
                        <Terminal size={14} className="mr-2 text-[#9d7aff] flex-shrink-0" />
                        cd production/ondust
                      </div>
                      <div 
                        style={commandStyle as React.CSSProperties} 
                        className="hover:bg-[#9d7aff]/20 hover:border-[#9d7aff]/50 hover:translate-y-[-1px] w-full group"
                        onClick={() => handleCommandClick("clear")}
                      >
                        <Terminal size={14} className="mr-2 text-[#9d7aff] flex-shrink-0" />
                        clear
                      </div>
                    </>
                  ) : (
                    <>
                      <div 
                        style={commandStyle as React.CSSProperties} 
                        className="hover:bg-[#9d7aff]/20 hover:border-[#9d7aff]/50 hover:translate-y-[-1px] w-full group"
                        onClick={() => handleCommandClick("ls -la")}
                      >
                        <FolderTree size={14} className="mr-2 text-[#9d7aff] flex-shrink-0" />
                        ls -la
                      </div>
                      <div 
                        style={commandStyle as React.CSSProperties} 
                        className="hover:bg-[#9d7aff]/20 hover:border-[#9d7aff]/50 hover:translate-y-[-1px] w-full group"
                        onClick={() => handleCommandClick("cd /var/www")}
                      >
                        <FolderTree size={14} className="mr-2 text-[#9d7aff] flex-shrink-0" />
                        cd /var/www
                      </div>
                      <div 
                        style={commandStyle as React.CSSProperties} 
                        className="hover:bg-[#9d7aff]/20 hover:border-[#9d7aff]/50 hover:translate-y-[-1px] w-full group"
                        onClick={() => handleCommandClick("ps aux | grep node")}
                      >
                        <Search size={14} className="mr-2 text-[#9d7aff] flex-shrink-0" />
                        ps aux | grep node
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Main Editor Area */}
        <div className="flex-1 flex flex-col backdrop-blur-md bg-black/30 relative">
          <div className="absolute inset-0 bg-black pointer-events-none opacity-80"></div>
          
          <div className="flex-1 flex items-start justify-start z-10 relative w-full h-full">
            <div 
              ref={sshTerminalRef}
              className="font-mono text-sm p-0 w-full h-full overflow-auto text-white flex flex-col bg-black/20"
            >
              <SSHTerminalHeader 
                activeSSH={activeSSH}
                sshConnections={sshConnections}
                isConnecting={isConnecting}
                terminalHeaderBlur={terminalHeaderBlur}
              />
              
              <div className="flex-1 px-6 py-3" onClick={() => activeSSH ? sshInputRef.current?.focus() : terminalInputRef.current?.focus()}>
                {/* Display local terminal output if no SSH connection */}
                {!activeSSH && terminalOutput.length > 0 && (
                  <div>
                    {terminalOutput.map((line, i) => (
                      <div key={i} className={`whitespace-pre-wrap mb-1 text-base ${
                        line.startsWith('>') ? 'text-[#9d7aff] font-bold' :
                        line.startsWith('Error:') ? 'text-red-400' :
                        'text-white/90'
                      }`}>
                        {line}
                      </div>
                    ))}
                  </div>
                )}

                {/* Display SSH terminal output */}
                {activeSSH && sshOutput.map((line, i) => {
                  // Check if this is a client-only message
                  const isClientOnly = line.startsWith('[CLIENT_ONLY]');
                  // Remove the client-only prefix if present
                  const displayLine = isClientOnly ? line.substring('[CLIENT_ONLY] '.length) : line;
                  
                  return (
                  <div key={i} className={`whitespace-pre-wrap mb-1 text-base ${
                    isClientOnly ? 'text-green-400 italic opacity-80' :
                    line.includes('@') && line.includes('$') ? 'text-[#9d7aff] font-bold' : 
                    line.startsWith('$ ') ? 'text-[#9d7aff] font-bold' :
                    line.startsWith('Error:') ? 'text-red-400' :
                    line.includes('Connected to') ? 'text-green-400' :
                    line.includes('Connecting') || line.includes('password:') ? 'text-yellow-300' :
                    'text-white/90'
                  }`}>
                    {displayLine}
                    {(line.includes('@') && line.includes('$')) || line.startsWith('$ ') ? (
                      <button 
                        className="ml-2 text-xs bg-white/10 hover:bg-white/20 px-1 py-0.5 rounded text-white/80"
                        onClick={() => {
                          const command = line.includes('@') && line.includes('$')
                            ? line.substring(line.indexOf('$ ') + 2)
                            : line.startsWith('$ ') 
                              ? line.substring(2)
                              : line;
                          
                          navigator.clipboard.writeText(command);
                        }}
                      >
                        Copy
                      </button>
                    ) : null}
                    
                    {/* Show quick-action buttons for common errors */}
                    {line.includes('npm: command not found') && !installationStatus.isInstalling && (
                      <div className="mt-1 mb-3 bg-black/30 p-2 rounded border border-[#9d7aff]/20">
                        <div className="text-yellow-300 text-sm mb-1">Node.js/npm not installed. Try installing:</div>
                        <div className="flex flex-wrap gap-2">
                          <button 
                            className="text-xs bg-[#9d7aff]/20 hover:bg-[#9d7aff]/30 text-white p-1 rounded border border-[#9d7aff]/30 flex items-center"
                            onClick={() => executeInstallCommand("sudo apt update && sudo apt install nodejs npm -y", "nodejs")}
                          >
                            <svg className="w-3 h-3 mr-1 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                            </svg>
                            Install with apt
                          </button>
                          <button 
                            className="text-xs bg-[#9d7aff]/20 hover:bg-[#9d7aff]/30 text-white p-1 rounded border border-[#9d7aff]/30 flex items-center"
                            onClick={() => executeInstallCommand("curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash - && sudo apt-get install -y nodejs", "nodejs")}
                          >
                            <svg className="w-3 h-3 mr-1 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                            </svg>
                            Install latest Node.js
                          </button>
                        </div>
                      </div>
                    )}
                    
                    {/* Show PM2 installation suggestion */}
                    {(line.includes('PM2 is not installed') || line.includes('command not found: pm2')) && !installationStatus.isInstalling && (
                      <div className="mt-1 mb-3 bg-black/30 p-2 rounded border border-[#9d7aff]/20">
                        <div className="text-yellow-300 text-sm mb-1">PM2 not installed. First install Node.js, then PM2:</div>
                        <div className="flex flex-wrap gap-2">
                          <button 
                            className="text-xs bg-[#9d7aff]/20 hover:bg-[#9d7aff]/30 text-white p-1 rounded border border-[#9d7aff]/30 flex items-center"
                            onClick={() => executeInstallCommand("sudo apt update && sudo apt install nodejs npm -y", "nodejs")}
                          >
                            <span className="bg-[#9d7aff]/40 text-white w-4 h-4 inline-flex items-center justify-center rounded-full mr-1 text-[10px]">1</span>
                            Install Node.js
                          </button>
                          <button 
                            className="text-xs bg-[#9d7aff]/20 hover:bg-[#9d7aff]/30 text-white p-1 rounded border border-[#9d7aff]/30 flex items-center"
                            onClick={() => executeInstallCommand("sudo npm install -g pm2", "pm2")}
                          >
                            <span className="bg-[#9d7aff]/40 text-white w-4 h-4 inline-flex items-center justify-center rounded-full mr-1 text-[10px]">2</span>
                            Install PM2
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                  );
                })}
                
                {/* Installation Status Display */}
                {installationStatus.isInstalling && (
                  <div className="mx-6 mb-4 bg-black/40 border border-[#9d7aff]/30 rounded-lg overflow-hidden" onClick={(e) => {e.stopPropagation(); activeSSH ? sshInputRef.current?.focus() : terminalInputRef.current?.focus()}}>
                    <div className="bg-[#9d7aff]/20 px-4 py-2 flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="animate-spin mr-2">
                          <svg className="w-4 h-4 text-[#9d7aff]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                        </div>
                        <span className="font-semibold text-[#9d7aff]">
                          {installationStatus.type === 'nodejs' ? 'Installing Node.js' : 
                           installationStatus.type === 'pm2' ? 'Installing PM2' :
                           installationStatus.type === 'build' ? 'Building Project' :
                           'Installation in Progress'}
                        </span>
                      </div>
                      {installationStatus.completed && (
                        <div className="text-green-400 flex items-center text-sm">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                          </svg>
                          Completed
                        </div>
                      )}
                    </div>
                    <div className="p-3 text-sm">
                      {installationStatus.progress.map((line, i) => (
                        <div key={i} className="mb-1 font-mono text-white/80">
                          {i === 0 ? '→ ' : '✓ '}{line}
                        </div>
                      ))}
                      
                      {/* Progress bar */}
                      <div className="w-full bg-black/30 rounded-full h-1.5 mt-3">
                        <div 
                          className="bg-[#9d7aff] h-1.5 rounded-full transition-all duration-300"
                          style={{ 
                            width: installationStatus.completed ? '100%' : '60%',
                            animation: installationStatus.completed ? 'none' : 'progress 2s ease-in-out infinite'
                          }}
                        ></div>
                      </div>
                      
                      {/* Add progress animation */}
                      <style jsx>{`
                        @keyframes progress {
                          0% { width: 20%; }
                          50% { width: 60%; }
                          100% { width: 20%; }
                        }
                      `}</style>
                    </div>
                  </div>
                )}
                
                {/* Command Status Indicator */}
                {commandStatus.isRunning && !installationStatus.isInstalling && (
                  <div className="mx-6 mb-4 bg-black/40 border border-[#9d7aff]/20 rounded p-2 flex items-center" onClick={(e) => {e.stopPropagation(); activeSSH ? sshInputRef.current?.focus() : terminalInputRef.current?.focus()}}>
                    <div className="animate-spin mr-2">
                      <svg className="w-3 h-3 text-[#9d7aff]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    </div>
                    <span className="text-xs text-white/80">
                      Running command: <span className="text-[#9d7aff] font-mono">{commandStatus.command}</span>
                    </span>
                    <div className="ml-auto text-xs text-white/60">
                      {commandStatus.startTime && (
                        <span>{Math.floor((Date.now() - commandStatus.startTime) / 1000)}s</span>
                      )}
                    </div>
                  </div>
                )}
                
                {/* Command Result Indicator (briefly shows after command completes) */}
                {!commandStatus.isRunning && commandStatus.exitCode !== null && commandStatus.duration && (
                  <div className={`mx-6 mb-4 bg-black/40 border ${commandStatus.exitCode === 0 ? 'border-green-500/30' : 'border-red-500/30'} rounded p-2 flex items-center command-result-fade`} onClick={(e) => {e.stopPropagation(); activeSSH ? sshInputRef.current?.focus() : terminalInputRef.current?.focus()}}>
                    {commandStatus.exitCode === 0 ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-2 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-2 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                    <span className="text-xs text-white/80">
                      Command {commandStatus.exitCode === 0 ? 'completed' : 'failed'}: <span className="font-mono text-white/60">{commandStatus.command}</span>
                    </span>
                    <div className="ml-auto text-xs text-white/60">
                      {commandStatus.duration && (
                        <span>{(commandStatus.duration / 1000).toFixed(1)}s</span>
                      )}
                    </div>
                    
                    {/* Add fade-out animation */}
                    <style jsx>{`
                      .command-result-fade {
                        animation: fadeOut 3s forwards;
                        animation-delay: 2s;
                      }
                      @keyframes fadeOut {
                        from { opacity: 1; }
                        to { opacity: 0; visibility: hidden; }
                      }
                    `}</style>
                  </div>
                )}
                
                <div className="flex items-center mt-2 bg-black/30 p-2 rounded mx-6 mb-6">
                  {activeSSH && sshConnections.find(c => c.id === activeSSH) ? (
                    <span className="mr-2 text-[#9d7aff] font-bold whitespace-nowrap">
                      {sshConnections.find(c => c.id === activeSSH)?.username}@{sshConnections.find(c => c.id === activeSSH)?.hostname || sshConnections.find(c => c.id === activeSSH)?.host}:{sshConnections.find(c => c.id === activeSSH)?.currentDirectory || '/root'}<span className="blink-cursor">$</span>
                    </span>
                  ) : (
                    <span className="mr-2 text-[#9d7aff] font-bold whitespace-nowrap">
                      Linux/Unix Shell <span className="blink-cursor">➤</span> 
                    </span>
                  )}
                  <input
                    ref={activeSSH ? sshInputRef : terminalInputRef}
                    type="text"
                    value={activeSSH ? sshCommand : terminalCommand}
                    onChange={(e) => activeSSH ? setSSHCommand(e.target.value) : setTerminalCommand(e.target.value)}
                    onKeyDown={activeSSH ? handleSSHKeyDown : handleTerminalKeyDown}
                    className="flex-1 bg-transparent border-none outline-none text-white font-mono text-base"
                    placeholder={activeSSH ? "" : `Execute commands here ...`}
                    autoFocus
                    disabled={activeSSH ? isConnecting : isExecuting}
                  />
                  
                  {/* Add blinking cursor animation */}
                  <style jsx>{`
                    .blink-cursor {
                      animation: blink 1.2s infinite;
                      opacity: 1;
                    }
                    @keyframes blink {
                      0%, 49% { opacity: 1; }
                      50%, 100% { opacity: 0.4; }
                    }
                  `}</style>
                </div>
              </div>
            </div>
          </div>
          
          {/* Status Bar */}
          <div className="h-6 backdrop-blur-xl bg-black/40 text-white flex items-center px-3 justify-between text-xs border-t border-white/5 z-10 relative">
            <div className="absolute inset-0 bg-black pointer-events-none"></div>
            <div className="flex items-center gap-3 z-10">
              <div className="flex items-center gap-1">
                <GitBranch size={12} className="text-[#9d7aff]" />
                <span>main</span>
              </div>
            </div>
            <div className="flex items-center gap-4 z-10">
              <div>UTF-8</div>
              <div>LF</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
