"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  BookText, 
  Code, 
  Copy, 
  ExternalLink, 
  FileJson, 
  Search, 
  Terminal,
  Download,
  ChevronRight
} from "lucide-react";

type Documentation = {
  id: string;
  title: string;
  category: string;
  description: string;
  link: string;
};

type Schema = {
  id: string;
  name: string;
  description: string;
  modelDefinition: string;
};

type Tool = {
  id: string;
  name: string;
  command: string;
  description: string;
  installCommand: string;
};

interface DevelopersPanelProps {
  section?: string;
  onSectionChange?: (section: string) => void;
}

export function DevelopersPanel({ section, onSectionChange }: DevelopersPanelProps) {
  const [activeTab, setActiveTab] = useState(section || "documentation");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSchema, setSelectedSchema] = useState<Schema | null>(null);

  // Update active tab when section prop changes
  useEffect(() => {
    if (section) {
      // Map section names to tab values if needed
      if (section === "tools") {
        setActiveTab("cli");
      } else {
        setActiveTab(section);
      }
    }
  }, [section]);

  // Handle tab change
  const handleTabChange = (value: string) => {
    setActiveTab(value);
    
    // Notify parent component about the section change
    if (onSectionChange) {
      // Map tab values to section names if needed
      if (value === "cli") {
        onSectionChange("cli");
      } else {
        onSectionChange(value);
      }
    }
  };

  // Sample data
  const documentation: Documentation[] = [
    { id: "doc-1", title: "Getting Started Guide", category: "Basics", description: "Learn how to set up your first API integration", link: "#getting-started" },
    { id: "doc-2", title: "Authentication", category: "Security", description: "Understand OAuth2 and API key authentication", link: "#authentication" },
    { id: "doc-3", title: "Error Handling", category: "Integration", description: "Best practices for handling API errors", link: "#error-handling" },
    { id: "doc-4", title: "Webhooks", category: "Integration", description: "Setting up and receiving webhook events", link: "#webhooks" },
    { id: "doc-5", title: "Rate Limiting", category: "Integration", description: "Understanding API rate limits and quotas", link: "#rate-limiting" },
    { id: "doc-6", title: "SDK Overview", category: "Development", description: "Using our client SDKs for different languages", link: "#sdk-overview" },
    { id: "doc-7", title: "API Versioning", category: "Integration", description: "How we handle API versioning and breaking changes", link: "#versioning" },
    { id: "doc-8", title: "Testing Sandbox", category: "Development", description: "Using the sandbox environment for testing", link: "#testing" },
  ];

  const schemas: Schema[] = [
    { 
      id: "schema-1", 
      name: "User", 
      description: "User account details and preferences", 
      modelDefinition: `{
  "type": "object",
  "required": ["id", "email"],
  "properties": {
    "id": {
      "type": "string",
      "description": "Unique identifier for the user"
    },
    "email": {
      "type": "string",
      "format": "email",
      "description": "User's email address"
    },
    "name": {
      "type": "string",
      "description": "User's full name"
    },
    "created_at": {
      "type": "string",
      "format": "date-time",
      "description": "When the user was created"
    },
    "preferences": {
      "type": "object",
      "properties": {
        "marketing_emails": {
          "type": "boolean",
          "default": true
        },
        "theme": {
          "type": "string",
          "enum": ["light", "dark", "system"],
          "default": "system"
        }
      }
    }
  }
}`
    },
    { 
      id: "schema-2", 
      name: "Payment", 
      description: "Payment transaction details", 
      modelDefinition: `{
  "type": "object",
  "required": ["id", "amount", "currency", "status"],
  "properties": {
    "id": {
      "type": "string",
      "description": "Unique identifier for the payment"
    },
    "amount": {
      "type": "number",
      "description": "Payment amount in smallest currency unit"
    },
    "currency": {
      "type": "string",
      "description": "Three-letter ISO currency code"
    },
    "status": {
      "type": "string",
      "enum": ["pending", "succeeded", "failed", "refunded"],
      "description": "Current status of the payment"
    },
    "description": {
      "type": "string",
      "description": "Optional description for the payment"
    },
    "created_at": {
      "type": "string",
      "format": "date-time",
      "description": "When the payment was created"
    }
  }
}`
    },
    { 
      id: "schema-3", 
      name: "Account", 
      description: "Financial account information", 
      modelDefinition: `{
  "type": "object",
  "required": ["id", "user_id", "balance", "currency"],
  "properties": {
    "id": {
      "type": "string",
      "description": "Unique identifier for the account"
    },
    "user_id": {
      "type": "string",
      "description": "ID of the user who owns this account"
    },
    "balance": {
      "type": "number",
      "description": "Current balance in smallest currency unit"
    },
    "currency": {
      "type": "string",
      "description": "Three-letter ISO currency code"
    },
    "type": {
      "type": "string",
      "enum": ["checking", "savings", "credit"],
      "description": "Account type"
    },
    "created_at": {
      "type": "string",
      "format": "date-time",
      "description": "When the account was created"
    }
  }
}`
    },
  ];

  const tools: Tool[] = [
    {
      id: "tool-1",
      name: "CLI Tool",
      command: "ondust",
      description: "Command-line interface for interacting with Ondust Engine API",
      installCommand: "npm install -g @ondust/cli"
    },
    {
      id: "tool-2",
      name: "Data Migration Tool",
      command: "ondust-migrate",
      description: "Tool for migrating data between Ondust environments",
      installCommand: "npm install -g @ondust/migrate"
    },
    {
      id: "tool-3",
      name: "Log Analyzer",
      command: "ondust-logs",
      description: "Analyze and filter logs from Ondust Engine",
      installCommand: "npm install -g @ondust/logs"
    }
  ];

  const filteredDocs = documentation.filter(doc => 
    doc.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    doc.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredSchemas = schemas.filter(schema => 
    schema.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    schema.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredTools = tools.filter(tool => 
    tool.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    tool.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCopyCommand = (command: string) => {
    navigator.clipboard.writeText(command);
  };

  return (
    <Card className="backdrop-blur-md bg-black/30 border border-white/10 text-white shadow-glow h-full flex flex-col overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between pb-2 flex-shrink-0">
        <CardTitle>Developer Resources</CardTitle>
        <div className="relative w-48">
          <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3.5 w-3.5 text-white/40" />
          <Input
            type="text"
            placeholder="Search resources..."
            className="pl-8 h-8 bg-black/30 border-white/10 text-white text-xs"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </CardHeader>
      <CardContent className="p-0 flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full h-full flex flex-col">
          <TabsList className="w-full bg-black/40 border-b border-white/10 rounded-none flex-shrink-0">
            <TabsTrigger 
              value="documentation" 
              className="data-[state=active]:bg-white/10 data-[state=active]:text-white rounded-none flex items-center gap-2"
            >
              <BookText className="h-4 w-4" />
              <span>Documentation</span>
            </TabsTrigger>
            <TabsTrigger 
              value="schemas" 
              className="data-[state=active]:bg-white/10 data-[state=active]:text-white rounded-none flex items-center gap-2"
            >
              <FileJson className="h-4 w-4" />
              <span>Schemas</span>
            </TabsTrigger>
            <TabsTrigger 
              value="cli" 
              className="data-[state=active]:bg-white/10 data-[state=active]:text-white rounded-none flex items-center gap-2"
            >
              <Terminal className="h-4 w-4" />
              <span>CLI Tools</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="documentation" className="p-4 m-0 flex-1 overflow-auto">
            <div className="space-y-4">
              <p className="text-sm text-white/60">
                Browse our developer documentation to get started with Ondust Engine.
              </p>
              
              <div className="grid grid-cols-1 gap-3">
                {filteredDocs.map((doc) => (
                  <div 
                    key={doc.id} 
                    className="border border-white/10 rounded-md p-3 hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-sm font-medium">{doc.title}</h3>
                        <p className="text-xs text-white/60 mt-1">{doc.description}</p>
                      </div>
                      <span className="px-2 py-0.5 text-xs bg-blue-900/30 text-blue-400 rounded-full">
                        {doc.category}
                      </span>
                    </div>
                    <div className="mt-3 flex justify-end">
                      <a 
                        href={doc.link} 
                        className="text-xs text-blue-400 hover:text-blue-300 flex items-center"
                      >
                        Read Documentation
                        <ExternalLink className="h-3 w-3 ml-1" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 flex justify-between items-center">
                <span className="text-xs text-white/60">Showing {filteredDocs.length} of {documentation.length} guides</span>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="h-8 bg-black/20 border-white/10 text-white hover:bg-white/10 hover:text-white"
                >
                  View All Docs
                  <ExternalLink className="h-3 w-3 ml-2" />
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="schemas" className="p-0 m-0 flex-1 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3 h-full">
              <div className="col-span-1 border-r border-white/10 overflow-auto h-full">
                <div className="p-3">
                  <h3 className="text-sm font-medium mb-2">Data Models</h3>
                  <div className="space-y-1">
                    {filteredSchemas.map((schema) => (
                      <div 
                        key={schema.id}
                        className={`p-2 rounded cursor-pointer flex items-center justify-between ${
                          selectedSchema?.id === schema.id ? "bg-white/10" : "hover:bg-white/5"
                        }`}
                        onClick={() => setSelectedSchema(schema)}
                      >
                        <div className="flex items-center">
                          <FileJson className="h-4 w-4 text-blue-400 mr-2" />
                          <span className="text-sm">{schema.name}</span>
                        </div>
                        <ChevronRight className="h-3 w-3 text-white/40" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="col-span-2 overflow-auto h-full">
                {selectedSchema ? (
                  <div className="p-4">
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <h3 className="text-lg font-medium">{selectedSchema.name}</h3>
                        <p className="text-sm text-white/60">{selectedSchema.description}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-8 px-2 text-white/70 hover:text-white hover:bg-white/5"
                          onClick={() => handleCopyCommand(selectedSchema.modelDefinition)}
                        >
                          <Copy className="h-3.5 w-3.5 mr-1" />
                          <span className="text-xs">Copy</span>
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-8 px-2 text-white/70 hover:text-white hover:bg-white/5"
                        >
                          <Download className="h-3.5 w-3.5 mr-1" />
                          <span className="text-xs">Download</span>
                        </Button>
                      </div>
                    </div>
                    <div className="bg-black/40 rounded-md p-3 font-mono text-xs overflow-auto max-h-[calc(100%-80px)]">
                      <pre className="text-green-300 whitespace-pre">{selectedSchema.modelDefinition}</pre>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-white/40">
                    <div className="text-center">
                      <FileJson className="h-8 w-8 mx-auto mb-2" />
                      <p>Select a schema to view details</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="cli" className="p-4 m-0 flex-1 overflow-auto">
            <div className="space-y-4">
              <p className="text-sm text-white/60">
                Command-line tools for working with Ondust Engine.
              </p>
              
              <div className="space-y-4">
                {filteredTools.map((tool) => (
                  <div key={tool.id} className="border border-white/10 rounded-md p-4 bg-black/20">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-sm font-medium flex items-center">
                          <Terminal className="h-4 w-4 text-green-400 mr-2" />
                          {tool.name}
                        </h3>
                        <p className="text-xs text-white/60 mt-1">{tool.description}</p>
                      </div>
                      <code className="px-2 py-1 bg-black/30 rounded text-xs text-green-300 font-mono">
                        {tool.command}
                      </code>
                    </div>
                    
                    <div className="mt-4">
                      <h4 className="text-xs font-medium text-white/80 mb-1">Installation</h4>
                      <div className="flex items-center justify-between bg-black/40 rounded-md p-2">
                        <code className="text-xs text-green-300 font-mono">{tool.installCommand}</code>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-6 px-2 text-white/70 hover:text-white hover:bg-white/10"
                          onClick={() => handleCopyCommand(tool.installCommand)}
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="mt-3 flex justify-end">
                      <a 
                        href="#" 
                        className="text-xs text-blue-400 hover:text-blue-300 flex items-center"
                      >
                        View Documentation
                        <ExternalLink className="h-3 w-3 ml-1" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="p-3 border border-white/10 rounded-md bg-blue-900/20">
                <div className="flex items-start">
                  <Code className="h-5 w-5 text-blue-400 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="text-sm font-medium">SDKs Available</h3>
                    <p className="text-xs text-white/70 mt-1">
                      We provide client libraries for several programming languages to make integration easier.
                    </p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <span className="px-2 py-0.5 bg-black/30 rounded-full text-xs">JavaScript</span>
                      <span className="px-2 py-0.5 bg-black/30 rounded-full text-xs">Python</span>
                      <span className="px-2 py-0.5 bg-black/30 rounded-full text-xs">Ruby</span>
                      <span className="px-2 py-0.5 bg-black/30 rounded-full text-xs">Java</span>
                      <span className="px-2 py-0.5 bg-black/30 rounded-full text-xs">Go</span>
                      <span className="px-2 py-0.5 bg-black/30 rounded-full text-xs">PHP</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
} 