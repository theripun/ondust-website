"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Save,
  Play,
  Copy,
  Download,
  FileCode,
  Terminal,
  RefreshCw,
  Share,
  GitBranch,
  Braces,
  CheckSquare,
  FileJson,
  FileText,
  FileImage,
  AlertCircle,
  PanelLeftClose,
  PanelLeftOpen,
  X
} from "lucide-react";

interface FileContent {
  name: string;
  path: string;
  content: string;
  language: string;
  saved: boolean;
  lastModified?: Date;
}

interface RealEditorProps {
  file?: {
    name: string;
    path: string;
    type: string;
    extension?: string;
  };
  onSave?: (file: FileContent) => void;
  onRun?: (file: FileContent) => void;
  fullWidth?: boolean;
}

export function RealEditor({ file, onSave, onRun, fullWidth = false }: RealEditorProps) {
  const [content, setContent] = useState<string>("");
  const [language, setLanguage] = useState<string>("javascript");
  const [saved, setSaved] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState<string>("");
  const [showTerminal, setShowTerminal] = useState<boolean>(false);
  const [terminalHeight, setTerminalHeight] = useState<number>(200);
  const [isResizing, setIsResizing] = useState<boolean>(false);
  const [showMinimap, setShowMinimap] = useState<boolean>(true);
  const [cursorPosition, setCursorPosition] = useState({ line: 1, column: 1 });
  
  const editorRef = useRef<HTMLDivElement>(null);
  const editorContainerRef = useRef<HTMLDivElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const resizeRef = useRef<HTMLDivElement>(null);

  // Load file content when file changes
  useEffect(() => {
    if (file) {
      loadFileContent(file);
    }
  }, [file]);

  // Handle terminal resize
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;
      
      const containerHeight = editorContainerRef.current?.clientHeight || 0;
      const mouseYRelative = e.clientY - (editorContainerRef.current?.getBoundingClientRect().top || 0);
      const newTerminalHeight = containerHeight - mouseYRelative;
      
      if (newTerminalHeight >= 100 && newTerminalHeight <= containerHeight - 200) {
        setTerminalHeight(newTerminalHeight);
      }
    };
    
    const handleMouseUp = () => {
      setIsResizing(false);
    };
    
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  const loadFileContent = async (file: { name: string; path: string; type: string; extension?: string }) => {
    setLoading(true);
    setError(null);
    
    try {
      // In a real app, this would load from the file system
      // For demo, we'll use mock content
      await simulateFileLoad(file);
    } catch (err) {
      setError(`Failed to load file: ${file.name}`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const simulateFileLoad = async (file: { name: string; path: string; type: string; extension?: string }) => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Set language based on file extension
    let newLanguage = "plaintext";
    let mockContent = "";
    
    switch (file.extension) {
      case "js":
        newLanguage = "javascript";
        mockContent = `// ${file.name}\n\n// This is a JavaScript file loaded from ${file.path}\n\nfunction main() {\n  console.log("Hello from ${file.name}");\n  \n  // Your code here\n  const data = fetchData();\n  processData(data);\n  \n  return "Operation completed";\n}\n\nfunction fetchData() {\n  // Simulate API call\n  return { status: "success", items: [1, 2, 3] };\n}\n\nfunction processData(data) {\n  console.log("Processing:", data);\n}\n\n// Execute main function\nmain();`;
        break;
      case "jsx":
      case "tsx":
        newLanguage = "javascript";
        mockContent = `// ${file.name}\nimport React, { useState, useEffect } from 'react';\n\nfunction ExampleComponent() {\n  const [data, setData] = useState([]);\n  const [loading, setLoading] = useState(false);\n  \n  useEffect(() => {\n    fetchData();\n  }, []);\n  \n  const fetchData = async () => {\n    setLoading(true);\n    try {\n      const response = await fetch('https://api.example.com/data');\n      const result = await response.json();\n      setData(result);\n    } catch (error) {\n      console.error('Error fetching data:', error);\n    } finally {\n      setLoading(false);\n    }\n  };\n  \n  return (\n    <div className="container">\n      <h1>Example Component</h1>\n      {loading ? (\n        <p>Loading...</p>\n      ) : (\n        <ul>\n          {data.map(item => (\n            <li key={item.id}>{item.name}</li>\n          ))}\n        </ul>\n      )}\n    </div>\n  );\n}\n\nexport default ExampleComponent;`;
        break;
      case "css":
        newLanguage = "css";
        mockContent = `/* ${file.name} */\n\n/* Main styles for the application */\n\n:root {\n  --primary-color: #3d5afe;\n  --secondary-color: #00b0ff;\n  --background-color: #121212;\n  --text-color: #ffffff;\n  --error-color: #ff5252;\n}\n\nbody {\n  font-family: 'Inter', sans-serif;\n  background-color: var(--background-color);\n  color: var(--text-color);\n  margin: 0;\n  padding: 0;\n  line-height: 1.6;\n}\n\n.container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 2rem;\n}\n\n/* Button styles */\n.button {\n  background-color: var(--primary-color);\n  color: white;\n  border: none;\n  padding: 0.5rem 1rem;\n  border-radius: 4px;\n  cursor: pointer;\n  transition: background-color 0.2s;\n}\n\n.button:hover {\n  background-color: #5e72e4;\n}\n\n/* Form elements */\ninput, textarea {\n  background-color: #1e1e1e;\n  border: 1px solid #333;\n  color: var(--text-color);\n  padding: 0.5rem;\n  border-radius: 4px;\n  width: 100%;\n}\n`;
        break;
      case "html":
        newLanguage = "html";
        mockContent = `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Document</title>\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n  <div class="container">\n    <header>\n      <h1>Welcome to My Project</h1>\n      <nav>\n        <ul>\n          <li><a href="#home">Home</a></li>\n          <li><a href="#about">About</a></li>\n          <li><a href="#contact">Contact</a></li>\n        </ul>\n      </nav>\n    </header>\n    \n    <main>\n      <section id="home">\n        <h2>Home Section</h2>\n        <p>This is the main content of the page.</p>\n      </section>\n      \n      <section id="about">\n        <h2>About Section</h2>\n        <p>Learn more about our project.</p>\n      </section>\n      \n      <section id="contact">\n        <h2>Contact Section</h2>\n        <form>\n          <div>\n            <label for="name">Name:</label>\n            <input type="text" id="name" name="name">\n          </div>\n          <div>\n            <label for="email">Email:</label>\n            <input type="email" id="email" name="email">\n          </div>\n          <div>\n            <label for="message">Message:</label>\n            <textarea id="message" name="message" rows="4"></textarea>\n          </div>\n          <button type="submit">Send</button>\n        </form>\n      </section>\n    </main>\n    \n    <footer>\n      <p>&copy; 2023 My Project. All rights reserved.</p>\n    </footer>\n  </div>\n\n  <script src="app.js"></script>\n</body>\n</html>`;
        break;
      case "json":
        newLanguage = "json";
        mockContent = `{\n  "name": "project-name",\n  "version": "1.0.0",\n  "description": "Project description goes here",\n  "main": "index.js",\n  "scripts": {\n    "start": "node index.js",\n    "dev": "nodemon index.js",\n    "test": "jest",\n    "build": "webpack --config webpack.config.js"\n  },\n  "dependencies": {\n    "express": "^4.17.1",\n    "react": "^17.0.2",\n    "react-dom": "^17.0.2"\n  },\n  "devDependencies": {\n    "jest": "^27.0.6",\n    "nodemon": "^2.0.12",\n    "webpack": "^5.52.0",\n    "webpack-cli": "^4.8.0"\n  },\n  "author": "Your Name",\n  "license": "MIT"\n}`;
        break;
      case "md":
        newLanguage = "markdown";
        mockContent = `# Project Title\n\n## Overview\n\nThis is a sample markdown file for demonstration purposes. Markdown is a lightweight markup language with plain-text formatting syntax.\n\n## Features\n\n- Feature 1\n- Feature 2\n- Feature 3\n\n## Installation\n\n\`\`\`bash\nnpm install project-name\n\`\`\`\n\n## Usage\n\n\`\`\`javascript\nimport { something } from 'project-name';\n\nsomething.doSomething();\n\`\`\`\n\n## API Documentation\n\n### function1(param1, param2)\n\nDescription of function1.\n\n**Parameters:**\n- param1: string - Description of param1\n- param2: number - Description of param2\n\n**Returns:**\n- boolean - Description of return value\n\n## Contributing\n\nContributions are welcome! Please feel free to submit a Pull Request.\n\n## License\n\nThis project is licensed under the MIT License - see the LICENSE.md file for details.\n`;
        break;
      default:
        newLanguage = "plaintext";
        mockContent = `Content of ${file.name}\n\nThis is a simple text file at path: ${file.path}\n\nEdit this content as needed.`;
    }
    
    setContent(mockContent);
    setLanguage(newLanguage);
    setSaved(true);
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    setSaved(false);
  };

  const handleSave = async () => {
    if (!file) return;
    
    setLoading(true);
    
    try {
      // In a real app, this would save to the file system
      // For demo, we'll just simulate saving
      await new Promise(resolve => setTimeout(resolve, 300));
      
      setSaved(true);
      
      if (onSave) {
        onSave({
          name: file.name,
          path: file.path,
          content,
          language,
          saved: true,
          lastModified: new Date()
        });
      }
      
      // Show temporary save message in output
      setOutput("File saved successfully");
      setShowTerminal(true);
      setTimeout(() => {
        setOutput("");
      }, 3000);
      
    } catch (err) {
      setError("Failed to save file");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRunCode = async () => {
    if (!file) return;
    
    setLoading(true);
    setOutput("");
    setShowTerminal(true);
    
    try {
      // In a real app, this would run the code
      // For demo, we'll simulate execution
      await new Promise(resolve => setTimeout(resolve, 800));
      
      if (language === "javascript") {
        setOutput(`> Running ${file.name}...\n> Node.js v16.14.0\n\nHello from ${file.name}\nProcessing: { status: 'success', items: [ 1, 2, 3 ] }\n\nOperation completed successfully in 0.23s`);
      } else {
        setOutput(`> Executed ${file.name}\n> Output: Operation completed successfully`);
      }
      
      if (onRun) {
        onRun({
          name: file.name,
          path: file.path,
          content,
          language,
          saved,
          lastModified: new Date()
        });
      }
      
    } catch (err) {
      setOutput(`> Error executing ${file.name}\n> ${err}`);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(content);
    setOutput("Code copied to clipboard");
    setShowTerminal(true);
    setTimeout(() => {
      setOutput("");
    }, 3000);
  };

  const getFileIcon = () => {
    if (!file) return <FileText size={16} />;
    
    switch(file.extension) {
      case 'js':
      case 'jsx':
      case 'ts':
      case 'tsx':
        return <FileCode size={16} className="text-yellow-400" />;
      case 'json':
        return <FileJson size={16} className="text-green-400" />;
      case 'css':
      case 'scss':
        return <FileCode size={16} className="text-blue-400" />;
      case 'html':
        return <FileCode size={16} className="text-orange-400" />;
      case 'md':
        return <FileText size={16} className="text-blue-300" />;
      case 'png':
      case 'jpg':
      case 'jpeg':
      case 'gif':
      case 'svg':
        return <FileImage size={16} className="text-purple-400" />;
      default:
        return <FileText size={16} className="text-gray-400" />;
    }
  };

  // Create line numbers for the editor
  const lines = content.split("\n");
  const lineNumbers = Array.from({ length: lines.length }, (_, i) => i + 1);

  // Handle resize terminal
  const startResizing = () => {
    setIsResizing(true);
  };

  // Get line count for gutter width
  const lineCount = content.split("\n").length;
  const gutterWidth = lineCount > 999 ? 48 : lineCount > 99 ? 40 : 32;

  return (
    <div className="h-full flex flex-col backdrop-blur-md bg-black/30 border border-white/10 rounded-md overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between py-2 px-4 border-b border-white/10 bg-black/40">
        <div className="flex items-center gap-2">
          {getFileIcon()}
          <span className="text-sm text-white">
            {file ? file.name : "No file selected"}
            {!saved && "*"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-7 px-2 text-white/70 hover:text-white hover:bg-white/5"
            onClick={handleCopyToClipboard}
          >
            <Copy className="h-3.5 w-3.5 mr-1" />
            <span className="text-xs">Copy</span>
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-7 px-2 text-white/70 hover:text-white hover:bg-white/5"
            onClick={handleSave}
            disabled={loading || saved}
          >
            <Save className="h-3.5 w-3.5 mr-1" />
            <span className="text-xs">{saved ? "Saved" : "Save"}</span>
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-7 px-2 text-white/70 hover:text-white hover:bg-white/5"
            onClick={() => {}}
          >
            <Download className="h-3.5 w-3.5 mr-1" />
            <span className="text-xs">Export</span>
          </Button>
          {(language === "javascript" || language === "typescript") && (
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-7 px-2 bg-blue-900/30 text-blue-400 hover:bg-blue-900/50"
              onClick={handleRunCode}
              disabled={loading}
            >
              {loading ? (
                <>
                  <RefreshCw className="h-3.5 w-3.5 mr-1 animate-spin" />
                  <span className="text-xs">Running</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 mr-1" />
                  <span className="text-xs">Run</span>
                </>
              )}
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            className="h-7 w-7 text-white/70 hover:text-white hover:bg-white/5"
            onClick={() => setShowMinimap(!showMinimap)}
          >
            {showMinimap ? <PanelLeftClose className="h-3.5 w-3.5" /> : <PanelLeftOpen className="h-3.5 w-3.5" />}
          </Button>
        </div>
      </div>
      
      {/* Status messages */}
      {error && (
        <div className="bg-red-900/20 text-red-400 px-4 py-2 text-sm flex items-center">
          <AlertCircle className="h-4 w-4 mr-2" />
          {error}
        </div>
      )}
      
      {/* Editor area */}
      <div 
        ref={editorContainerRef}
        className="flex-1 flex flex-col overflow-hidden relative"
      >
        <div className="flex-1 overflow-auto">
          <div className="flex min-h-full">
            {/* Line numbers */}
            <div 
              className="select-none bg-black/50 text-white/30 font-mono text-xs border-r border-white/10 py-2 text-right" 
              style={{ width: gutterWidth }}
            >
              {lineNumbers.map(num => (
                <div key={num} className="px-2 leading-6">{num}</div>
              ))}
            </div>
            
            {/* Code content */}
            <div className="relative flex-1 min-w-0">
              <textarea
                value={content}
                onChange={handleContentChange}
                className="absolute inset-0 bg-transparent border-none outline-none resize-none p-2 font-mono text-sm leading-6 text-white/90 w-full h-full"
                spellCheck={false}
                onKeyDown={(e) => {
                  // Handle tab key to insert spaces instead of changing focus
                  if (e.key === 'Tab') {
                    e.preventDefault();
                    const start = e.currentTarget.selectionStart;
                    const end = e.currentTarget.selectionEnd;
                    
                    // Insert 2 spaces at cursor position
                    const newText = content.substring(0, start) + '  ' + content.substring(end);
                    setContent(newText);
                    
                    // Move cursor after the inserted spaces
                    setTimeout(() => {
                      e.currentTarget.selectionStart = e.currentTarget.selectionEnd = start + 2;
                    }, 0);
                  }
                }}
                onScroll={(e) => {
                  // Keep line numbers in sync with textarea scroll
                  const lineNumbers = document.querySelector('.line-numbers');
                  if (lineNumbers) {
                    lineNumbers.scrollTop = e.currentTarget.scrollTop;
                  }
                }}
              />
            </div>
            
            {/* Code minimap */}
            {showMinimap && (
              <div className="w-[100px] border-l border-white/10 bg-black/30 overflow-hidden">
                <pre className="text-[4px] leading-[4px] opacity-50 p-1 whitespace-pre-wrap">
                  {content}
                </pre>
              </div>
            )}
          </div>
        </div>
        
        {/* Resize handle */}
        {showTerminal && (
          <div 
            ref={resizeRef}
            className="h-1 bg-white/10 cursor-ns-resize flex items-center justify-center"
            onMouseDown={startResizing}
          >
            <div className="w-16 h-[2px] rounded-full bg-white/20"></div>
          </div>
        )}
        
        {/* Terminal output */}
        {showTerminal && (
          <div style={{ height: `${terminalHeight}px` }} className="bg-black/60 overflow-auto">
            <div className="flex items-center justify-between py-1 px-3 bg-black/60 text-white/80 border-b border-white/10">
              <div className="flex items-center">
                <Terminal className="h-3.5 w-3.5 mr-2 text-green-400" />
                <span className="text-xs font-medium">Console</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0 text-white/50 hover:text-white hover:bg-white/10"
                onClick={() => setShowTerminal(false)}
              >
                <X className="h-3.5 w-3.5" />
              </Button>
            </div>
            <div 
              ref={terminalRef}
              className="p-3 font-mono text-xs text-green-400 whitespace-pre-wrap overflow-auto"
              style={{ height: `calc(${terminalHeight}px - 28px)` }}
            >
              {output || "Console output will appear here after running code."}
            </div>
          </div>
        )}
      </div>
      
      {/* Status bar */}
      <div className="h-6 bg-black/40 border-t border-white/10 text-white/60 text-xs flex items-center px-3 justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Braces className="h-3.5 w-3.5 text-blue-400" />
            <span>{language}</span>
          </div>
          <div className="flex items-center gap-1">
            <GitBranch className="h-3.5 w-3.5" />
            <span>main</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div>
            Ln {cursorPosition.line}, Col {cursorPosition.column}
          </div>
          <div>UTF-8</div>
          <div>LF</div>
        </div>
      </div>
    </div>
  );
} 