"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, ChevronDown, ChevronRight, Copy, ExternalLink } from "lucide-react";

type Endpoint = {
  id: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  path: string;
  title: string;
  description: string;
  parameters?: {
    name: string;
    type: string;
    required: boolean;
    description: string;
  }[];
  responses: {
    code: string;
    description: string;
    example: string;
  }[];
};

type ApiSection = {
  id: string;
  title: string;
  description: string;
  endpoints: Endpoint[];
};

export function ApiDocs() {
  const [expandedSection, setExpandedSection] = useState<string>("payments");
  const [expandedEndpoint, setExpandedEndpoint] = useState<string>("create-payment");

  const toggleSection = (id: string) => {
    setExpandedSection(expandedSection === id ? "" : id);
  };

  const toggleEndpoint = (id: string) => {
    setExpandedEndpoint(expandedEndpoint === id ? "" : id);
  };

  const apiDocs: ApiSection[] = [
    {
      id: "payments",
      title: "Payments",
      description: "API endpoints for processing payments and retrieving payment information.",
      endpoints: [
        {
          id: "create-payment",
          method: "POST",
          path: "/api/v1/payments",
          title: "Create Payment",
          description: "Create a new payment for a customer.",
          parameters: [
            { name: "amount", type: "number", required: true, description: "Amount to charge in smallest currency unit (e.g., cents for USD)" },
            { name: "currency", type: "string", required: true, description: "Three-letter ISO currency code (e.g., USD, EUR)" },
            { name: "customer_id", type: "string", required: true, description: "The ID of the customer" },
            { name: "description", type: "string", required: false, description: "Description of the payment" },
            { name: "metadata", type: "object", required: false, description: "Set of key-value pairs for storing additional information" }
          ],
          responses: [
            {
              code: "200",
              description: "Payment created successfully",
              example: `{
  "id": "pay_1Np9BcLkdIwHu7hLO8MYP3zR",
  "object": "payment",
  "amount": 2000,
  "currency": "usd",
  "status": "succeeded",
  "description": "Subscription payment",
  "customer_id": "cus_9s8df79s8d7f",
  "created": 1633027467,
  "metadata": {}
}`
            },
            {
              code: "400",
              description: "Invalid parameters",
              example: `{
  "error": {
    "type": "invalid_request_error",
    "message": "Missing required parameter: amount"
  }
}`
            }
          ]
        },
        {
          id: "get-payment",
          method: "GET",
          path: "/api/v1/payments/{id}",
          title: "Retrieve Payment",
          description: "Retrieve details of a specific payment by ID.",
          parameters: [
            { name: "id", type: "string", required: true, description: "The ID of the payment to retrieve" }
          ],
          responses: [
            {
              code: "200",
              description: "Payment retrieved successfully",
              example: `{
  "id": "pay_1Np9BcLkdIwHu7hLO8MYP3zR",
  "object": "payment",
  "amount": 2000,
  "currency": "usd",
  "status": "succeeded",
  "description": "Subscription payment",
  "customer_id": "cus_9s8df79s8d7f",
  "created": 1633027467,
  "metadata": {}
}`
            },
            {
              code: "404",
              description: "Payment not found",
              example: `{
  "error": {
    "type": "resource_not_found",
    "message": "Payment with ID 'pay_1Np9BcLkdIwHu7hLO8MYP3zR' not found"
  }
}`
            }
          ]
        }
      ]
    },
    {
      id: "customers",
      title: "Customers",
      description: "API endpoints for managing customer accounts and information.",
      endpoints: [
        {
          id: "create-customer",
          method: "POST",
          path: "/api/v1/customers",
          title: "Create Customer",
          description: "Create a new customer account.",
          parameters: [
            { name: "email", type: "string", required: true, description: "Customer's email address" },
            { name: "name", type: "string", required: false, description: "Customer's full name" },
            { name: "phone", type: "string", required: false, description: "Customer's phone number" }
          ],
          responses: [
            {
              code: "200",
              description: "Customer created successfully",
              example: `{
  "id": "cus_9s8df79s8d7f",
  "object": "customer",
  "email": "jane.doe@example.com",
  "name": "Jane Doe",
  "phone": "+1234567890",
  "created": 1633027467
}`
            }
          ]
        }
      ]
    }
  ];

  const renderMethodBadge = (method: string) => {
    let className = "px-2 py-0.5 rounded text-xs font-bold ";
    
    switch (method) {
      case "GET":
        className += "bg-blue-900/50 text-blue-400";
        break;
      case "POST":
        className += "bg-green-900/50 text-green-400";
        break;
      case "PUT":
        className += "bg-yellow-900/50 text-yellow-400";
        break;
      case "DELETE":
        className += "bg-red-900/50 text-red-400";
        break;
    }
    
    return <span className={className}>{method}</span>;
  };

  return (
    <Card className="bg-black/40 backdrop-blur-md border-white/10 text-white h-full overflow-auto">
      <CardContent className="p-0">
        <div className="p-4 border-b border-white/10">
          <h2 className="text-xl font-bold mb-1">API Documentation</h2>
          <p className="text-white/60 text-sm">
            Explore our API endpoints and learn how to integrate with our platform.
          </p>
        </div>
        
        <div className="divide-y divide-white/10">
          {apiDocs.map((section) => (
            <div key={section.id} className="p-0">
              <div 
                className="p-4 cursor-pointer flex items-center justify-between hover:bg-white/5"
                onClick={() => toggleSection(section.id)}
              >
                <div>
                  <h3 className="text-lg font-medium">{section.title}</h3>
                  <p className="text-white/60 text-sm">{section.description}</p>
                </div>
                {expandedSection === section.id ? 
                  <ChevronDown className="h-5 w-5 text-white/60" /> : 
                  <ChevronRight className="h-5 w-5 text-white/60" />
                }
              </div>
              
              {expandedSection === section.id && (
                <div className="border-t border-white/10">
                  {section.endpoints.map((endpoint) => (
                    <div key={endpoint.id} className="border-b border-white/5 last:border-b-0">
                      <div 
                        className="p-4 pl-6 cursor-pointer hover:bg-white/5 flex items-center justify-between"
                        onClick={() => toggleEndpoint(endpoint.id)}
                      >
                        <div className="flex items-center gap-3">
                          {renderMethodBadge(endpoint.method)}
                          <span className="font-mono text-sm text-white/80">{endpoint.path}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-white/60">{endpoint.title}</span>
                          {expandedEndpoint === endpoint.id ? 
                            <ChevronDown className="h-4 w-4 text-white/60" /> : 
                            <ChevronRight className="h-4 w-4 text-white/60" />
                          }
                        </div>
                      </div>
                      
                      {expandedEndpoint === endpoint.id && (
                        <div className="bg-black/20 p-4 pl-6 border-t border-white/5">
                          <p className="text-white/80 text-sm mb-4">{endpoint.description}</p>
                          
                          {/* Parameters */}
                          {endpoint.parameters && endpoint.parameters.length > 0 && (
                            <div className="mb-6">
                              <h4 className="text-sm font-medium mb-2 text-white/80">Parameters</h4>
                              <div className="bg-black/30 rounded-md overflow-hidden">
                                <table className="w-full text-sm">
                                  <thead>
                                    <tr className="border-b border-white/10 bg-white/5">
                                      <th className="p-2 text-left font-medium text-white/80">Name</th>
                                      <th className="p-2 text-left font-medium text-white/80">Type</th>
                                      <th className="p-2 text-left font-medium text-white/80">Required</th>
                                      <th className="p-2 text-left font-medium text-white/80">Description</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {endpoint.parameters.map((param, index) => (
                                      <tr key={index} className="border-b border-white/5 last:border-b-0">
                                        <td className="p-2 font-mono text-white/90">{param.name}</td>
                                        <td className="p-2 text-white/70">{param.type}</td>
                                        <td className="p-2 text-white/70">{param.required ? "Yes" : "No"}</td>
                                        <td className="p-2 text-white/70">{param.description}</td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>
                            </div>
                          )}
                          
                          {/* Responses */}
                          <div>
                            <h4 className="text-sm font-medium mb-2 text-white/80">Responses</h4>
                            <div className="space-y-4">
                              {endpoint.responses.map((response, index) => (
                                <div key={index} className="bg-black/30 rounded-md overflow-hidden">
                                  <div className="flex items-center justify-between p-2 bg-white/5 border-b border-white/10">
                                    <div className="flex items-center gap-2">
                                      <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${
                                        response.code.startsWith("2") ? "bg-green-900/30 text-green-400" : 
                                        response.code.startsWith("4") ? "bg-red-900/30 text-red-400" : 
                                        "bg-yellow-900/30 text-yellow-400"
                                      }`}>
                                        {response.code}
                                      </span>
                                      <span className="text-sm text-white/80">{response.description}</span>
                                    </div>
                                    <button className="text-white/40 hover:text-white/80">
                                      <Copy className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                  <pre className="p-3 text-xs font-mono overflow-auto text-white/80 max-h-60">
                                    {response.example}
                                  </pre>
                                </div>
                              ))}
                            </div>
                          </div>
                          
                          <div className="mt-4 flex justify-end">
                            <a href="#" className="flex items-center text-xs text-blue-400 hover:text-blue-300">
                              Try it in the API Console <ArrowRight className="h-3 w-3 ml-1" />
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div className="p-4 border-t border-white/10 flex justify-between items-center">
          <p className="text-sm text-white/60">Need help? Check our developer guides.</p>
          <a href="#" className="flex items-center text-sm text-blue-400 hover:text-blue-300">
            Full API Reference <ExternalLink className="h-3 w-3 ml-1" />
          </a>
        </div>
      </CardContent>
    </Card>
  );
} 