"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";

const FingerprintIcon = () => (
  <svg width="64" height="64" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 13.9722C2.21908 9.55169 2.87446 6.79562 4.83504 4.83504C6.79562 2.87446 9.55169 2.21908 13.9721 2M42 13.9722C41.7809 9.55169 41.1255 6.79562 39.165 4.83504C37.2044 2.87446 34.4483 2.21908 30.0278 2M30.0278 42C34.4483 41.7809 37.2044 41.1255 39.165 39.165C41.1255 37.2044 41.7809 34.4483 42 30.0278M13.9721 42C9.55168 41.7809 6.79562 41.1255 4.83504 39.165C2.87446 37.2044 2.21908 34.4483 2 30.0278" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M31.0293 15.8848C31.6634 17.0358 32.0001 18.3032 32 19.5982V25.3612C32 27.6301 30.9282 29.8654 29.0711 31.4698C27.2139 33.0741 24.6264 34 22 34M12 20.5566V25.3617C11.999 27.8787 13.3074 30.3538 15.602 32.004M27.0001 11.1574C24.7033 10.0118 21.9738 9.70141 19.4121 10.2944C16.8503 10.8873 14.6662 12.3351 13.3401 14.3192M25.3331 20.9565V19.1823C25.3529 17.9093 24.2666 16.7633 22.7902 16.4615M18.6671 21.7134V24.7609C18.6563 25.3221 18.853 25.8727 19.2311 26.3389C20.4113 27.794 23.0515 27.9604 24.4799 26.6453" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const styles = `
@keyframes glow {
  0% {
    box-shadow: 0 0 5px rgba(255, 255, 255, 0.3),
                0 0 10px rgba(255, 255, 255, 0.2),
                0 0 15px rgba(255, 255, 255, 0.1);
  }
  50% {
    box-shadow: 0 0 10px rgba(255, 255, 255, 0.4),
                0 0 20px rgba(255, 255, 255, 0.3),
                0 0 30px rgba(255, 255, 255, 0.2);
  }
  100% {
    box-shadow: 0 0 5px rgba(255, 255, 255, 0.3),
                0 0 10px rgba(255, 255, 255, 0.2),
                0 0 15px rgba(255, 255, 255, 0.1);
  }
}
`;

export default function Home() {
  const router = useRouter();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isEngineLoading, setIsEngineLoading] = useState(false);
  const [isSpsLoading, setIsSpsLoading] = useState(false);
  const [dialogMode, setDialogMode] = useState<'fingerprint' | 'dustkey'>('fingerprint');
  const [isScanning, setIsScanning] = useState(false);

  const handleInitiateProtocol = () => {
    setIsLoading(true);
    // Simulate loading for 2 seconds
    setTimeout(() => {
      setIsLoading(false);
      setIsDialogOpen(true);
      setDialogMode('fingerprint');
    }, 2000);
  };

  const handleDustKeyClick = () => {
    setDialogMode('dustkey');
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setDialogMode('fingerprint');
  };

  const handleOndustEngineClick = () => {
    setIsEngineLoading(true);
    // Add a small delay for visual feedback before navigation
    setTimeout(() => {
      router.push('/boot');
    }, 800);
  };

  const handleScanKey = () => {
    setIsScanning(true);
    setTimeout(() => {
      router.push('/dust-ide');
    }, 1500);
  };

  const handleSpsCheck = () => {
    setIsSpsLoading(true);
    setTimeout(() => {
      setIsSpsLoading(false);
      router.push('/sps');
    }, 1200);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="relative grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)] overflow-hidden">
        <Image
          src="/fintech-space.png"
          alt="Fintech background"
          fill
          style={{ objectFit: 'cover' }}
          quality={100}
          className={`z-[-1] transition-all duration-300 ${isDialogOpen ? 'blur-md' : ''}`}
        />
        {/* <Navbar /> */}
        <main className="flex flex-col gap-[32px] row-start-2 items-center justify-center w-full h-full text-center">
          <div className="flex items-center gap-3">
            <a 
              href="#" 
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-sm font-medium transition-all duration-300 border border-white/20 hover:border-white/30"
            >
              Get your DustKey™ Security Key
            </a>
            <span className="px-4 py-2 bg-white/10 text-white/80 rounded-full text-sm font-medium border border-white/20">
              Built by <a href="https://intellaris.co" target="_blank" rel="noopener noreferrer" className="text-white font-bold hover:text-white/90 transition-colors duration-300">intellaris.co</a>, trusted by every transaction
            </span>
          </div>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase text-white leading-tight gradient-text">
            The Network Protocol<br/>Behind The System Layer
          </h1>
          <div className="flex items-center gap-4 mt-8">
            <button 
              onClick={handleInitiateProtocol}
              disabled={isLoading}
              className="px-6 py-3 bg-white text-black font-semibold rounded-full shadow-lg hover:bg-gray-200 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                  <span>Initializing Protocol...</span>
                </div>
              ) : (
                'Initialize Protocol'
              )}
            </button>
            <button 
              onClick={handleOndustEngineClick}
              disabled={isEngineLoading}
              className="px-6 py-3 text-white font-semibold rounded-full border border-white/20 hover:border-white/30 transition-all duration-300 relative group hover:animate-[glow_2s_ease-in-out_infinite] backdrop-blur-md bg-white/5 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isEngineLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span className="relative z-10">Loading Engine...</span>
                </div>
              ) : (
                <>
                  <span className="relative z-10">Ondust Engine™</span>
                  <div className="absolute inset-0 rounded-full bg-white/0 group-hover:bg-white/5 transition-all duration-300"></div>
                </>
              )}
            </button>
            <button 
              onClick={handleSpsCheck}
              disabled={isSpsLoading}
              className="px-6 py-3 text-white font-semibold rounded-full border border-white/20 hover:border-white/30 transition-all duration-300 relative group hover:animate-[glow_2s_ease-in-out_infinite] backdrop-blur-md bg-white/5 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSpsLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span className="relative z-10">Optimizing...</span>
                </div>
              ) : (
                <>
                  <span className="relative z-10">SPS Check</span>
                  <div className="absolute inset-0 rounded-full bg-white/0 group-hover:bg-white/5 transition-all duration-300"></div>
                </>
              )}
            </button>
          </div>
        </main>

        {/* Dialog Box */}
        {isDialogOpen && (
          <div className="fixed inset-0 flex items-center justify-center z-50">
            <div className="fixed inset-0 bg-black/40 backdrop-blur-[20px] flex flex-col items-center justify-center z-10">
              <div className="relative w-full max-w-sm mx-auto flex flex-col items-center justify-center p-8 animate-[fade-in_0.3s_ease-out_forwards]">
                <div className="bg-white/10 backdrop-blur-[30px] rounded-[20px] p-8 w-full border border-white/20 shadow-2xl">
                  <h2 className="text-[28px] font-medium mb-6 text-white text-center tracking-tight">Touch-Access Protocol</h2>
                  <div className="flex flex-col items-center gap-6">
                    {dialogMode === 'fingerprint' ? (
                      <>
                        <div className="relative transform transition-transform duration-300 hover:scale-105">
                          <div className="animate-[pulse_2s_ease-in-out_infinite]">
                            <FingerprintIcon />
                          </div>
                        </div>
                        <p className="text-white/80 text-center text-[17px] leading-relaxed font-light">
                          Place your finger on the sensor to verify your identity
                        </p>
                      </>
                    ) : (
                      <p className="text-white/80 text-center text-[17px] leading-relaxed font-light">
                        Please Insert your DustKey™ Security Token
                      </p>
                    )}
                    <div className="flex items-center gap-4 mt-2">
                      <button
                        onClick={handleCloseDialog}
                        className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all duration-300 text-[15px] font-medium tracking-wide border border-white/20 hover:border-white/30"
                      >
                        Cancel
                      </button>
                      {dialogMode === 'fingerprint' ? (
                        <>
                          <span className="text-white/40 text-[15px]">or</span>
                          <button
                            onClick={handleDustKeyClick}
                            className="px-6 py-2.5 bg-white hover:bg-white/90 text-black rounded-full transition-all duration-300 text-[15px] font-medium tracking-wide"
                          >
                            DustKey™
                          </button>
                        </>
                      ) : (
                        <>
                          <span className="text-white/40 text-[15px]">or</span>
                          <button
                            onClick={handleScanKey}
                            disabled={isScanning}
                            className="px-6 py-2.5 bg-white hover:bg-white/90 text-black rounded-full transition-all duration-300 text-[15px] font-medium tracking-wide disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {isScanning ? (
                              <div className="flex items-center gap-2">
                                <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                                <span>Scanning...</span>
                              </div>
                            ) : (
                              'ScanKey'
                            )}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
