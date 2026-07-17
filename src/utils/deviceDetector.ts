export const isMobileDevice = (): boolean => {
  // Check if window is defined (client-side)
  if (typeof window === 'undefined') return false;
  
  // Regular expression to detect mobile devices
  const mobileRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i;
  
  // Check user agent
  const userAgent = navigator.userAgent;
  
  // Check screen width (common mobile breakpoint)
  const isMobileWidth = window.innerWidth <= 768;
  
  // Return true if either test passes
  return mobileRegex.test(userAgent) || isMobileWidth;
};

// Desktop mode on mobile devices often have a modified user agent
// but maintain the device identifier (iPhone, Android, etc.)
export const isMobileInDesktopMode = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  // Check if it's a mobile device
  const isMobile = isMobileDevice();
  
  // Check if the screen width is larger than typical mobile width
  // but still has mobile identifiers in the user agent
  const userAgent = navigator.userAgent;
  const mobileIdentifiers = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i;
  const hasWideScreen = window.innerWidth > 768;
  
  return isMobile && hasWideScreen && mobileIdentifiers.test(userAgent);
}; 