"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Terminal, Play, Copy, Download, Save, FileJson } from "lucide-react";

const mockCode = `// Payment API Example
const apiKey = "sk_test_123456789";

async function createPayment() {
  const response = await fetch("https://api.fintech.com/v1/payments", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": \`Bearer \${apiKey}\`
    },
    body: JSON.stringify({
      amount: 2500,
      currency: "USD",
      description: "Payment for invoice #12345",
      customer_id: "cus_9s8df79s8d7f"
    })
  });
  
  const data = await response.json();
  return data;
}

// Call the function
createPayment()
  .then(result => console.log(result))
  .catch(error => console.error(error));
`;

export function CodeEditor() {
  // const [code, setCode] = useState(mockCode);
  // const [language, setLanguage] = useState("javascript");
  const [isRunning, setIsRunning] = useState(false);
  const [output, setOutput] = useState("");

  const handleRunCode = () => {
    setIsRunning(true);
    setOutput("");
    
    // Simulate code execution with a delay
    setTimeout(() => {
      setOutput(`> Running payment API example...
> Request sent to https://api.fintech.com/v1/payments
> Response received in 213ms

{
  "id": "pay_1J8dc7f98s7df",
  "object": "payment",
  "amount": 2500,
  "currency": "USD",
  "status": "succeeded",
  "description": "Payment for invoice #12345",
  "customer_id": "cus_9s8df79s8d7f",
  "created": ${Math.floor(Date.now() / 1000)},
  "metadata": {}
}

> Payment processing complete.`);
      setIsRunning(false);
    }, 1500);
  };

  // Create line numbers for the editor
  const lines = mockCode.split("\n");
  const lineNumbers = Array.from({ length: lines.length }, (_, i) => i + 1);

  return (
    <div className="flex flex-col h-full bg-black/40 backdrop-blur-md border border-white/10 rounded-md overflow-hidden">
      <div className="flex items-center justify-between py-2 px-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <FileJson className="h-4 w-4 text-blue-400" />
          <span className="text-sm text-white">payment-api-example.js</span>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-7 px-2 text-white/70 hover:text-white hover:bg-white/5"
            onClick={() => {}}
          >
            <Copy className="h-3.5 w-3.5 mr-1" />
            <span className="text-xs">Copy</span>
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-7 px-2 text-white/70 hover:text-white hover:bg-white/5"
            onClick={() => {}}
          >
            <Save className="h-3.5 w-3.5 mr-1" />
            <span className="text-xs">Save</span>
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
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-7 px-2 bg-blue-900/30 text-blue-400 hover:bg-blue-900/50"
            onClick={handleRunCode}
            disabled={isRunning}
          >
            {isRunning ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin mr-1"></div>
                <span className="text-xs">Running</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 mr-1" />
                <span className="text-xs">Run</span>
              </>
            )}
          </Button>
        </div>
      </div>
      
      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 overflow-auto">
          <div className="flex min-h-full">
            {/* Line numbers */}
            <div className="px-2 py-2 text-right select-none bg-black/50 text-white/30 font-mono text-xs border-r border-white/10">
              {lineNumbers.map(num => (
                <div key={num} className="leading-5">{num}</div>
              ))}
            </div>
            
            {/* Code content */}
            <pre className="flex-1 p-2 overflow-auto font-mono text-xs leading-5 text-white/90">
              <code>{mockCode}</code>
            </pre>
          </div>
        </div>
      </div>
      
      {/* Console output */}
      {output && (
        <div className="border-t border-white/10">
          <div className="flex items-center py-1 px-3 bg-black/60 text-white/80">
            <Terminal className="h-3.5 w-3.5 mr-2" />
            <span className="text-xs font-medium">Console</span>
          </div>
          <div className="bg-black/60 p-3 max-h-40 overflow-auto">
            <pre className="font-mono text-xs text-green-400 whitespace-pre-wrap">{output}</pre>
          </div>
        </div>
      )}
    </div>
  );
} 