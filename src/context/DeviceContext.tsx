"use client";

import React, { createContext, useContext, ReactNode } from 'react';
import { useDeviceDetection } from '@/hooks/useDeviceDetection';

interface DeviceContextType {
  isMobile: boolean;
  isLoaded: boolean;
}

const DeviceContext = createContext<DeviceContextType | undefined>(undefined);

export function DeviceProvider({ children }: { children: ReactNode }) {
  const deviceData = useDeviceDetection();
  
  return (
    <DeviceContext.Provider value={deviceData}>
      {children}
    </DeviceContext.Provider>
  );
}

export function useDevice(): DeviceContextType {
  const context = useContext(DeviceContext);
  
  if (context === undefined) {
    throw new Error('useDevice must be used within a DeviceProvider');
  }
  
  return context;
} 