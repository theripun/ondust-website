"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AuthPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Handle authentication logic here
    setTimeout(() => setIsLoading(false), 1000);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative">
      <Button
        variant="ghost"
        className="absolute top-6 left-6 text-white/70 hover:text-white hover:bg-white/10"
        onClick={() => router.back()}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mr-2"
        >
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        Back
      </Button>

      <div className="w-full max-w-2xl space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-6xl font-bold text-white tracking-tight">
            WELCOME TO
          </h1>
          <h2 className="text-7xl font-bold text-white tracking-tight">
            Ondust Engine™
          </h2>
        </div>

        <Card className="bg-black/40 border border-white/10 backdrop-blur-sm">
          <CardContent className="p-8">
            <div className="space-y-8 text-center">
              <div className="p-8 border-2 border-dashed border-white/20 rounded-lg">
                <div className="flex flex-col items-center gap-6">
                  <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center">
                    <svg width="48" height="48" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                      <path d="M2 13.9722C2.21908 9.55169 2.87446 6.79562 4.83504 4.83504C6.79562 2.87446 9.55169 2.21908 13.9721 2M42 13.9722C41.7809 9.55169 41.1255 6.79562 39.165 4.83504C37.2044 2.87446 34.4483 2.21908 30.0278 2M30.0278 42C34.4483 41.7809 37.2044 41.1255 39.165 39.165C41.1255 37.2044 41.7809 34.4483 42 30.0278M13.9721 42C9.55168 41.7809 6.79562 41.1255 4.83504 39.165C2.87446 37.2044 2.21908 34.4483 2 30.0278" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M31.0293 15.8848C31.6634 17.0358 32.0001 18.3032 32 19.5982V25.3612C32 27.6301 30.9282 29.8654 29.0711 31.4698C27.2139 33.0741 24.6264 34 22 34M12 20.5566V25.3617C11.999 27.8787 13.3074 30.3538 15.602 32.004M27.0001 11.1574C24.7033 10.0118 21.9738 9.70141 19.4121 10.2944C16.8503 10.8873 14.6662 12.3351 13.3401 14.3192M25.3331 20.9565V19.1823C25.3529 17.9093 24.2666 16.7633 22.7902 16.4615M18.6671 21.7134V24.7609C18.6563 25.3221 18.853 25.8727 19.2311 26.3389C20.4113 27.794 23.0515 27.9604 24.4799 26.6453" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-medium text-white">Insert Your DustKey™ Nano Token</h3>
                  </div>
                </div>
              </div>
              <Button 
                type="button" 
                className="w-full h-14 bg-white text-black hover:bg-white/90 text-lg font-medium"
                disabled={isLoading}
                onClick={handleSubmit}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                    <span>Verifying...</span>
                  </div>
                ) : (
                  'Verify DustKey™'
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
} 