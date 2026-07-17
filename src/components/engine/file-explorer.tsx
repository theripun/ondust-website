"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { 
  Folder, 
  File, 
  ChevronRight, 
  ChevronDown, 
  RefreshCw, 
  Plus, 
  Trash2, 
  FileCode, 
  FileJson, 
  FileText,
  FolderOpen,
  Upload,
  Download,
  Search
} from "lucide-react";
import { Input } from "@/components/ui/input";

interface FileSystemItem {
  name: string;
  path: string;
  type: 'file' | 'directory';
  size?: number;
  lastModified?: Date;
  extension?: string;
  expanded?: boolean;
  children?: FileSystemItem[];
}

interface FileExplorerProps {
  onFileSelect: (file: FileSystemItem) => void;
}

export function FileExplorer({ onFileSelect }: FileExplorerProps) {
  const [fileSystem, setFileSystem] = useState<FileSystemItem[]>([]);
  const [currentPath, setCurrentPath] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // On component mount, show initial file system
    refreshFileSystem();
  }, []);

  const refreshFileSystem = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // In a real implementation, this would call a backend API
      // For demo purposes, we'll use mock data
      await simulateLoadFileSystem();
    } catch (err) {
      setError("Failed to load file system");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const simulateLoadFileSystem = async () => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Mock file system data
    const mockFileSystem: FileSystemItem[] = [
      {
        name: "project",
        path: "/project",
        type: "directory",
        expanded: true,
        children: [
          {
            name: "src",
            path: "/project/src",
            type: "directory",
            expanded: false,
            children: [
              {
                name: "app.js",
                path: "/project/src/app.js",
                type: "file",
                extension: "js",
                size: 2048,
                lastModified: new Date()
              },
              {
                name: "styles.css",
                path: "/project/src/styles.css",
                type: "file",
                extension: "css",
                size: 1024,
                lastModified: new Date()
              }
            ]
          },
          {
            name: "package.json",
            path: "/project/package.json",
            type: "file",
            extension: "json",
            size: 512,
            lastModified: new Date()
          },
          {
            name: "README.md",
            path: "/project/README.md",
            type: "file",
            extension: "md",
            size: 1024,
            lastModified: new Date()
          }
        ]
      }
    ];
    
    setFileSystem(mockFileSystem);
    setCurrentPath("/project");
  };

  const toggleFolder = (path: string) => {
    setFileSystem(prevFileSystem => {
      // Create a deep copy to avoid mutating state directly
      const newFileSystem = JSON.parse(JSON.stringify(prevFileSystem));
      
      // Find and toggle the folder
      const toggleItemExpansion = (items: FileSystemItem[]) => {
        for (let i = 0; i < items.length; i++) {
          if (items[i].path === path) {
            items[i].expanded = !items[i].expanded;
            return true;
          }
          
          const children = items[i].children;
          if (children && children.length > 0) {
            if (toggleItemExpansion(children)) {
              return true;
            }
          }
        }
        return false;
      };
      
      toggleItemExpansion(newFileSystem);
      return newFileSystem;
    });
  };

  const openFile = (file: FileSystemItem) => {
    onFileSelect(file);
  };

  const getFileIcon = (file: FileSystemItem) => {
    if (file.type === 'directory') {
      return file.expanded ? <FolderOpen size={16} className="text-yellow-400" /> : <Folder size={16} className="text-yellow-400" />;
    }
    
    switch(file.extension) {
      case 'js':
      case 'jsx':
      case 'ts':
      case 'tsx':
        return <FileCode size={16} className="text-blue-400" />;
      case 'json':
        return <FileJson size={16} className="text-green-400" />;
      case 'md':
      case 'txt':
        return <FileText size={16} className="text-gray-400" />;
      case 'css':
      case 'scss':
        return <FileCode size={16} className="text-purple-400" />;
      default:
        return <File size={16} className="text-white/70" />;
    }
  };

  const formatFileSize = (bytes?: number) => {
    if (bytes === undefined) return '';
    
    if (bytes < 1024) {
      return `${bytes} B`;
    } else if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    } else {
      return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    }
  };

  const renderFileSystemItem = (item: FileSystemItem, depth = 0) => {
    // Filter items if search is active
    if (searchQuery && !item.name.toLowerCase().includes(searchQuery.toLowerCase())) {
      if (item.type === 'directory' && item.children) {
        const filteredChildren = item.children
          .map(child => renderFileSystemItem(child, depth + 1))
          .filter(Boolean);
        
        if (filteredChildren.length === 0) {
          return null;
        }
      } else {
        return null;
      }
    }
    
    return (
      <div key={item.path} className="text-sm">
        <div 
          className={`flex items-center py-1 px-2 hover:bg-white/10 rounded-md cursor-pointer transition-colors ${
            depth > 0 ? 'ml-' + (depth * 4) : ''
          }`}
          onClick={() => item.type === 'directory' ? toggleFolder(item.path) : openFile(item)}
        >
          {item.type === 'directory' && (
            item.expanded ? 
              <ChevronDown size={14} className="text-white/70 mr-1" /> : 
              <ChevronRight size={14} className="text-white/70 mr-1" />
          )}
          <div className="mr-1.5">{getFileIcon(item)}</div>
          <span className="text-white/90 hover:text-white transition-colors flex-1">{item.name}</span>
          {item.type === 'file' && (
            <span className="text-white/50 text-xs">{formatFileSize(item.size)}</span>
          )}
        </div>
        
        {item.type === 'directory' && item.expanded && item.children && (
          <div>
            {item.children.map(child => renderFileSystemItem(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  const handleOpenFolder = async () => {
    // In a real app, this would open a folder dialog
    // For demo purposes, we'll just refresh the current mock data
    refreshFileSystem();
  };

  const handleCreateNew = () => {
    // Implementation for creating new file/folder would go here
    console.log("Create new file/folder");
  };

  return (
    <div className="h-full flex flex-col backdrop-blur-md bg-black/30 border border-white/10 rounded-md overflow-hidden">
      <div className="p-3 border-b border-white/10 flex items-center justify-between">
        <div className="text-sm font-medium text-white flex items-center">
          <Folder size={16} className="mr-2 text-yellow-400" />
          File Explorer
        </div>
        <div className="flex items-center gap-1">
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-7 w-7 bg-white/5 hover:bg-white/10"
            onClick={handleOpenFolder}
          >
            <FolderOpen size={14} />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-7 w-7 bg-white/5 hover:bg-white/10"
            onClick={refreshFileSystem}
            disabled={isLoading}
          >
            <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-7 w-7 bg-white/5 hover:bg-white/10"
            onClick={handleCreateNew}
          >
            <Plus size={14} />
          </Button>
        </div>
      </div>
      
      <div className="p-2 border-b border-white/10">
        <div className="relative">
          <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3.5 w-3.5 text-white/50" />
          <Input
            type="text"
            placeholder="Search files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-7 pl-8 bg-black/40 border-white/10 text-white text-xs focus-visible:ring-white/20"
          />
        </div>
      </div>
      
      <div className="flex-1 overflow-auto p-2">
        {error && (
          <div className="p-2 text-sm text-red-400">
            {error}
          </div>
        )}
        
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <RefreshCw size={20} className="animate-spin text-white/50" />
          </div>
        ) : (
          fileSystem.map(item => renderFileSystemItem(item))
        )}
      </div>
      
      <div className="p-2 border-t border-white/10 text-xs text-white/50">
        Current path: {currentPath}
      </div>
    </div>
  );
} 