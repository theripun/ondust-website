"use client";

import React from 'react';
import Image from 'next/image';
import { ArrowDownToLine } from 'lucide-react';
import Link from 'next/link';

export default function DustKeyDownloadPage() {
  const handleDownload = () => {
    // In a production environment, you might want to track downloads
    console.log('Download initiated');
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="container mx-auto px-6 py-12 max-w-5xl">
        <div className="flex flex-col items-center">
          
          {/* Main Content */}
          <div className="bg-gray-50 rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="flex flex-col md:flex-row">
              {/* Left Content */}
              <div className="md:w-3/5 p-8 md:p-12">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  DustKey™ Security Token Utility
                </h1>
                <p className="text-lg text-gray-600 mb-8">
                  Secure your Ondust Engine access with hardware-level authentication.
                </p>
                
                {/* Download Button */}
                <div className="mb-8">
                  <a 
                    href="/dustkey/app/DustKey.exe" 
                    onClick={handleDownload}
                    className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md transition-all shadow-md hover:shadow-lg w-full md:w-auto md:inline-flex"
                  >
                    <ArrowDownToLine className="mr-2" size={18} />
                    <span>Download for Windows</span>
                  </a>
                  <div className="mt-3 text-sm text-gray-500">
                    Version 1.0.2 • Windows 10/11 64-bit • 87 MB
                  </div>
                </div>
                
                {/* System Requirements */}
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-900 mb-2 text-lg">System Requirements</h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Windows 10/11 (64-bit)</li>
                    <li>• 4 GB RAM minimum</li>
                    <li>• USB 2.0 port or newer</li>
                    <li>• Internet connection</li>
                  </ul>
                </div>
              </div>
              
              {/* Right Content - Image */}
              <div className="md:w-2/5 bg-white flex items-center justify-center p-6">
                <div className="relative w-full max-w-[240px] aspect-square">
                  <Image 
                    src="/key.png" 
                    alt="DustKey USB Token" 
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 240px"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 