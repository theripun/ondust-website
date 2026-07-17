"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, ChevronRight, Clock, Check, AlertCircle, ChevronDown } from "lucide-react";

type ApiEndpoint = {
  id: string;
  name: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  endpoint: string;
  description: string;
  parameters?: {
    name: string;
    type: string;
    required: boolean;
    description: string;
  }[];
};

const endpoints: Record<string, ApiEndpoint[]> = {
  payments: [
    {
      id: "create-payment",
      name: "Create Payment",
      method: "POST",
      endpoint: "/api/v1/payments",
      description: "Create a new payment transaction",
      parameters: [
        { name: "amount", type: "number", required: true, description: "Payment amount" },
        { name: "currency", type: "string", required: true, description: "Currency code (e.g., USD)" },
        { name: "description", type: "string", required: false, description: "Payment description" },
      ],
    },
    {
      id: "get-payment",
      name: "Get Payment",
      method: "GET",
      endpoint: "/api/v1/payments/{id}",
      description: "Retrieve payment details by ID",
      parameters: [
        { name: "id", type: "string", required: true, description: "Payment ID" },
      ],
    },
  ],
  accounts: [
    {
      id: "get-balance",
      name: "Get Balance",
      method: "GET",
      endpoint: "/api/v1/accounts/{id}/balance",
      description: "Get account balance",
      parameters: [
        { name: "id", type: "string", required: true, description: "Account ID" },
      ],
    },
    {
      id: "create-account",
      name: "Create Account",
      method: "POST",
      endpoint: "/api/v1/accounts",
      description: "Create a new account",
      parameters: [
        { name: "customer_id", type: "string", required: true, description: "Customer ID" },
        { name: "type", type: "string", required: true, description: "Account type" },
      ],
    },
  ],
  transactions: [
    {
      id: "list-transactions",
      name: "List Transactions",
      method: "GET",
      endpoint: "/api/v1/transactions",
      description: "List all transactions",
      parameters: [
        { name: "limit", type: "number", required: false, description: "Number of records to return" },
        { name: "offset", type: "number", required: false, description: "Offset for pagination" },
      ],
    },
    {
      id: "create-transfer",
      name: "Create Transfer",
      method: "POST",
      endpoint: "/api/v1/transactions/transfer",
      description: "Create a transfer between accounts",
      parameters: [
        { name: "from_account", type: "string", required: true, description: "Source account ID" },
        { name: "to_account", type: "string", required: true, description: "Destination account ID" },
        { name: "amount", type: "number", required: true, description: "Transfer amount" },
      ],
    },
  ],
  users: [
    {
      id: "get-user",
      name: "Get User",
      method: "GET",
      endpoint: "/api/v1/users/{id}",
      description: "Retrieve user details by ID",
      parameters: [
        { name: "id", type: "string", required: true, description: "User ID" },
      ],
    },
    {
      id: "create-user",
      name: "Create User",
      method: "POST",
      endpoint: "/api/v1/users",
      description: "Create a new user",
      parameters: [
        { name: "email", type: "string", required: true, description: "User email" },
        { name: "name", type: "string", required: true, description: "User name" },
      ],
    },
  ],
  workflows: [
    {
      id: "list-workflows",
      name: "List Workflows",
      method: "GET",
      endpoint: "/api/v1/workflows",
      description: "List all workflows",
      parameters: [
        { name: "limit", type: "number", required: false, description: "Number of records to return" },
        { name: "offset", type: "number", required: false, description: "Offset for pagination" },
      ],
    },
    {
      id: "create-workflow",
      name: "Create Workflow",
      method: "POST",
      endpoint: "/api/v1/workflows",
      description: "Create a new workflow",
      parameters: [
        { name: "name", type: "string", required: true, description: "Workflow name" },
        { name: "steps", type: "array", required: true, description: "Workflow steps" },
      ],
    },
  ],
  auth: [
    {
      id: "authenticate",
      name: "Authenticate",
      method: "POST",
      endpoint: "/api/v1/auth/login",
      description: "Authenticate a user and get access token",
      parameters: [
        { name: "email", type: "string", required: true, description: "User email" },
        { name: "password", type: "string", required: true, description: "User password" },
      ],
    },
    {
      id: "refresh-token",
      name: "Refresh Token",
      method: "POST",
      endpoint: "/api/v1/auth/refresh",
      description: "Refresh an expired access token",
      parameters: [
        { name: "refresh_token", type: "string", required: true, description: "Refresh token" },
      ],
    },
  ],
};

type ApiResponse = {
  status: "success" | "error";
  time: string;
  data: Record<string, unknown>;
};

type ApiCategory = {
  id: string;
  title: string;
  description: string;
  isExpanded: boolean;
};

interface ApiEndpointsProps {
  endpointType?: string;
  onEndpointTypeChange?: (type: string) => void;
}

export function ApiEndpoints({ endpointType, onEndpointTypeChange }: ApiEndpointsProps) {
  const [activeEndpoint, setActiveEndpoint] = useState<ApiEndpoint | null>(null);
  const [inputValues, setInputValues] = useState<Record<string, string>>({});
  const [response, setResponse] = useState<ApiResponse | null>(null);
  const [categories, setCategories] = useState<ApiCategory[]>([
    { id: "payments", title: "Payment APIs", description: "Endpoints for processing payments and refunds", isExpanded: endpointType === "payments" || !endpointType },
    { id: "users", title: "User APIs", description: "Endpoints for managing users", isExpanded: endpointType === "users" },
    { id: "accounts", title: "Account APIs", description: "Endpoints for managing user accounts and balances", isExpanded: endpointType === "accounts" },
    { id: "workflows", title: "Workflow APIs", description: "Endpoints for managing workflows", isExpanded: endpointType === "workflows" },
    { id: "auth", title: "Authentication APIs", description: "Endpoints for authentication and authorization", isExpanded: endpointType === "auth" },
    { id: "transactions", title: "Transaction APIs", description: "Endpoints for listing and managing transactions", isExpanded: endpointType === "transactions" },
  ]);

  useEffect(() => {
    if (endpointType && endpoints[endpointType]?.length > 0) {
      setActiveEndpoint(endpoints[endpointType][0]);
      setInputValues({});
      setResponse(null);
    }
  }, [endpointType]);

  const handleEndpointClick = (endpoint: ApiEndpoint) => {
    setActiveEndpoint(endpoint);
    setInputValues({});
    setResponse(null);
  };

  const handleInputChange = (param: string, value: string) => {
    setInputValues((prev) => ({ ...prev, [param]: value }));
  };

  const handleTest = () => {
    // Simulate API call
    setResponse({
      status: Math.random() > 0.2 ? "success" : "error",
      time: `${(Math.random() * 500).toFixed(0)}ms`,
      data: activeEndpoint?.method === "GET" 
        ? { id: "sample-id", status: "completed", created_at: new Date().toISOString() }
        : { id: "new-id", success: true }
    });
  };

  const toggleCategory = (categoryId: string) => {
    // First, collapse all categories except the clicked one
    setCategories(prev => 
      prev.map(cat => ({
        ...cat,
        isExpanded: cat.id === categoryId ? !cat.isExpanded : false
      }))
    );
    
    // Notify parent component about the category change if the category is being expanded
    if (onEndpointTypeChange && categoryId !== endpointType) {
      // Only notify if we're expanding the category
      const currentCategory = categories.find(cat => cat.id === categoryId);
      if (currentCategory && !currentCategory.isExpanded) {
        onEndpointTypeChange(categoryId);
      }
    }
  };

  const renderEndpointList = (category: string, endpoints: ApiEndpoint[]) => (
    <div className="space-y-2">
      {endpoints.map((endpoint) => (
        <div 
          key={endpoint.id}
          className={`p-3 rounded-md cursor-pointer flex items-center justify-between
            ${activeEndpoint?.id === endpoint.id 
              ? "bg-white/10 border border-white/20" 
              : "hover:bg-white/5 border border-transparent"
            }`}
          onClick={() => handleEndpointClick(endpoint)}
        >
          <div className="flex items-center space-x-3">
            <span className={`
              px-2 py-0.5 rounded text-xs font-bold
              ${endpoint.method === "GET" ? "bg-blue-900/50 text-blue-400" : ""}
              ${endpoint.method === "POST" ? "bg-green-900/50 text-green-400" : ""}
              ${endpoint.method === "PUT" ? "bg-yellow-900/50 text-yellow-400" : ""}
              ${endpoint.method === "DELETE" ? "bg-red-900/50 text-red-400" : ""}
            `}>
              {endpoint.method}
            </span>
            <span className="font-medium text-sm">{endpoint.name}</span>
          </div>
          <ChevronRight className="h-4 w-4 text-white/50" />
        </div>
      ))}
    </div>
  );

  return (
    <Card className="backdrop-blur-md bg-black/30 border border-white/10 text-white shadow-glow h-full flex flex-col overflow-hidden">
      <CardHeader className="flex-shrink-0">
        <CardTitle>API Endpoints</CardTitle>
        <CardDescription className="text-white/60">
          Browse and test our fintech API endpoints
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
          <div className="lg:col-span-1 overflow-auto h-full pr-2">
            <div className="space-y-4">
              {categories.map(category => (
                <div key={category.id} className="border border-white/10 rounded-md overflow-hidden">
                  <div 
                    className="flex items-center justify-between p-3 bg-black/40 cursor-pointer"
                    onClick={() => toggleCategory(category.id)}
                  >
                    <div>
                      <h3 className="font-medium text-white">{category.title}</h3>
                      <p className="text-xs text-white/60">{category.description}</p>
                    </div>
                    <ChevronDown 
                      className={`h-4 w-4 text-white/60 transition-transform duration-200 ${
                        category.isExpanded ? "transform rotate-180" : ""
                      }`} 
                    />
                  </div>
                  
                  {category.isExpanded && (
                    <div className="p-3 border-t border-white/10 bg-black/20">
                      {renderEndpointList(category.id, endpoints[category.id as keyof typeof endpoints])}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 border-l border-white/10 pl-6 overflow-auto h-full">
            {activeEndpoint ? (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-medium flex items-center gap-2">
                    <span className={`
                      px-2 py-0.5 rounded text-xs font-bold
                      ${activeEndpoint.method === "GET" ? "bg-blue-900/50 text-blue-400" : ""}
                      ${activeEndpoint.method === "POST" ? "bg-green-900/50 text-green-400" : ""}
                      ${activeEndpoint.method === "PUT" ? "bg-yellow-900/50 text-yellow-400" : ""}
                      ${activeEndpoint.method === "DELETE" ? "bg-red-900/50 text-red-400" : ""}
                    `}>
                      {activeEndpoint.method}
                    </span>
                    {activeEndpoint.endpoint}
                  </h3>
                  <p className="mt-1 text-sm text-white/60">{activeEndpoint.description}</p>
                </div>

                {activeEndpoint.parameters && activeEndpoint.parameters.length > 0 && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-medium text-white/80">Parameters</h4>
                    <div className="space-y-3">
                      {activeEndpoint.parameters.map((param) => (
                        <div key={param.name} className="space-y-1">
                          <div className="flex items-center gap-2">
                            <label className="text-sm font-medium">
                              {param.name}
                              {param.required && <span className="text-red-400 ml-1">*</span>}
                            </label>
                            <span className="text-xs px-1.5 py-0.5 rounded bg-white/10 text-white/60">
                              {param.type}
                            </span>
                          </div>
                          <Input
                            value={inputValues[param.name] || ""}
                            onChange={(e) => handleInputChange(param.name, e.target.value)}
                            placeholder={param.description}
                            className="bg-black/20 border-white/10 text-white placeholder:text-white/40"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-4">
                  <Button 
                    onClick={handleTest}
                    className="bg-blue-600 hover:bg-blue-700 text-white w-full"
                  >
                    Test Endpoint <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>

                {response && (
                  <div className={`mt-6 p-4 rounded-md border ${
                    response.status === "success" 
                      ? "bg-green-950/30 border-green-800/50" 
                      : "bg-red-950/30 border-red-800/50"
                  }`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        {response.status === "success" ? (
                          <Check className="h-5 w-5 text-green-400" />
                        ) : (
                          <AlertCircle className="h-5 w-5 text-red-400" />
                        )}
                        <span className="font-medium">
                          {response.status === "success" ? "Success" : "Error"}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-white/60 text-sm">
                        <Clock className="h-4 w-4" />
                        <span>{response.time}</span>
                      </div>
                    </div>
                    <pre className="bg-black/30 p-3 rounded overflow-auto text-sm">
                      {JSON.stringify(response.data, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-white/40">
                <div className="text-center">
                  <ArrowRight className="h-8 w-8 mx-auto mb-2" />
                  <p>Select an API endpoint to view details</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
} 