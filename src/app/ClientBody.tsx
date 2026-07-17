"use client";

import { useDeviceDetection } from '@/hooks/useDeviceDetection';
import { MobileRestriction } from '@/components/ui/mobile-restriction';

interface ClientBodyProps {
  children: React.ReactNode;
  geistSansVariable: string;
  geistMonoVariable: string;
}

export default function ClientBody({ 
  children, 
  geistSansVariable, 
  geistMonoVariable 
}: ClientBodyProps) {
  const { isMobile, isLoaded } = useDeviceDetection();

  return (
    <body
      className={`${geistSansVariable} ${geistMonoVariable} antialiased`}
      suppressHydrationWarning
    >
      {isLoaded && isMobile ? (
        <MobileRestriction message="Ondust Engine is designed for desktop use. Please access our platform from a desktop device for the full experience." />
      ) : (
        children
      )}
    </body>
  );
} 