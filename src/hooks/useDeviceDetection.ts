import { useState, useEffect } from 'react';
import { isMobileDevice, isMobileInDesktopMode } from '@/utils/deviceDetector';

export function useDeviceDetection() {
  // Default to false during server-side rendering
  const [isMobile, setIsMobile] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Check if device is mobile or mobile in desktop mode
    const checkDevice = () => {
      const mobileDetected = isMobileDevice() || isMobileInDesktopMode();
      setIsMobile(mobileDetected);
      setIsLoaded(true);
    };
    
    // Initial check
    checkDevice();
    
    // Check on resize
    window.addEventListener('resize', checkDevice);
    
    // Cleanup
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  return { isMobile, isLoaded };
} 