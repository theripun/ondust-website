import React from 'react';

interface MobileRestrictionProps {
  message?: string;
}

export function MobileRestriction({ 
  message = "This website is optimized for desktop viewing. Please visit us on a desktop computer for the best experience."
}: MobileRestrictionProps) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gray-50 text-gray-900 p-6">
      <div className="max-w-md w-full mx-auto bg-white shadow-sm rounded-lg p-8 border border-gray-100">
        
        <div className="w-16 h-1 bg-gray-200 mx-auto mb-6"></div>
        
        <div className="mb-6 flex justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-700">
            <rect x="2" y="3" width="20" height="14" rx="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
          </svg>
        </div>
        
        <h2 className="text-xl font-semibold mb-5 text-center text-gray-800">Desktop Access Required</h2>
        
        <div className="mb-6 text-center">
          <p className="text-gray-600 text-sm leading-relaxed">{message}</p>
        </div>
        
        <div className="text-xs text-gray-500 text-center pt-4 border-t border-gray-100">
          <p>Ondust Engine requires a desktop environment for optimal functionality.</p>
        </div>
      </div>
    </div>
  );
} 