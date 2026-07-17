"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";

export default function EventPage() {
  const router = useRouter();
  const [isRegistering, setIsRegistering] = useState(false);
  const [isContinuing, setIsContinuing] = useState(false);
  const [spsGroup1, setSpsGroup1] = useState(['', '', '']);
  const [spsGroup2, setSpsGroup2] = useState(['', '']);
  const [spsGroup3, setSpsGroup3] = useState(['', '', '', '', '', '']);
  const [isFormValid, setIsFormValid] = useState(false);
  
  // SPS Code Number state
  const [showCodeNumber, setShowCodeNumber] = useState(false);
  const [spsCodeNumber, setSpsCodeNumber] = useState(['', '', '', '']);
  const [isCodeNumberValid, setIsCodeNumberValid] = useState(false);
  
  // Create refs for all input fields
  const inputRefs = {
    group1: [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)],
    group2: [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)],
    group3: [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), 
             useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)],
    codeNumber: [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)]
  };

  const handleRegister = () => {
    setIsRegistering(true);
    // Simulate registration process
    setTimeout(() => {
      setIsRegistering(false);
      // Show success message or redirect
      alert("Registration successful!");
    }, 2000);
  };
  
  // Validate form when inputs change
  useEffect(() => {
    const group1Valid = spsGroup1.every(val => /^[A-Z]$/.test(val));
    const group2Valid = spsGroup2.every(val => /^[A-Z]$/.test(val));
    const group3Valid = spsGroup3.every(val => /^[0-9]$/.test(val));
    
    setIsFormValid(group1Valid && group2Valid && group3Valid);
  }, [spsGroup1, spsGroup2, spsGroup3]);
  
  // Validate code number when inputs change
  useEffect(() => {
    const codeNumberValid = spsCodeNumber.every(val => /^[0-9]$/.test(val));
    setIsCodeNumberValid(codeNumberValid);
  }, [spsCodeNumber]);
  
  const handleContinue = () => {
    if (!isFormValid) return;
    
    setIsContinuing(true);
    // Simulate processing
    setTimeout(() => {
      setIsContinuing(false);
      setShowCodeNumber(true);
      // Focus on first code number input after showing
      setTimeout(() => {
        inputRefs.codeNumber[0].current?.focus();
      }, 100);
    }, 1500);
  };
  
  const handleSubmitCodeNumber = () => {
    if (!isCodeNumberValid) return;
    
    setIsContinuing(true);
    // Simulate processing
    setTimeout(() => {
      setIsContinuing(false);
      router.push('/transactions');
    }, 1500);
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <Image
        src="/event.png"
        alt="Event background"
        fill
        style={{ objectFit: 'cover' }}
        quality={100}
        className="z-[-1]"
      />
      
      <Navbar />
      
      <main className="flex-1 flex flex-col items-center justify-center p-4 text-white">
        <div className="max-w-2xl w-full backdrop-blur-md bg-black/40 p-10 rounded-xl border border-white/10 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold mb-6 gradient-text">
            {showCodeNumber ? 'Enter SPS Code Number' : 'Enter Security Paper Series'}
          </h1>
          
          <div className="mb-8">
            {!showCodeNumber ? (
              <div className="flex justify-center items-center gap-2 mb-6">
                {/* First group - letters */}
                <div className="flex gap-1">
                  {spsGroup1.map((value, index) => (
                    <input
                      key={`group1-${index}`}
                      type="text"
                      maxLength={1}
                      value={value}
                      ref={inputRefs.group1[index]}
                      onKeyDown={(e) => {
                        // Handle backspace
                        if (e.key === 'Backspace' && !spsGroup1[index] && index > 0) {
                          inputRefs.group1[index - 1].current?.focus();
                        }
                      }}
                      onChange={(e) => {
                        const newValue = e.target.value.toUpperCase().replace(/[^A-Z]/g, '');
                        const newGroup = [...spsGroup1];
                        newGroup[index] = newValue;
                        setSpsGroup1(newGroup);
                        
                        // Auto-focus next input when a character is entered
                        if (newValue && index < spsGroup1.length - 1) {
                          inputRefs.group1[index + 1].current?.focus();
                        } else if (newValue && index === spsGroup1.length - 1) {
                          // Move to first input of next group
                          inputRefs.group2[0].current?.focus();
                        }
                      }}
                      className="w-10 h-12 bg-black/30 border border-white/30 rounded text-center text-white font-mono focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent text-lg"
                    />
                  ))}
                </div>
                
                {/* Gap with dash */}
                <div className="flex items-center">
                  <div className="w-2"></div>
                  <span className="text-white text-xl">-</span>
                  <div className="w-2"></div>
                </div>
                
                {/* Second group - letters */}
                <div className="flex gap-1">
                  {spsGroup2.map((value, index) => (
                    <input
                      key={`group2-${index}`}
                      type="text"
                      maxLength={1}
                      value={value}
                      ref={inputRefs.group2[index]}
                      onKeyDown={(e) => {
                        // Handle backspace
                        if (e.key === 'Backspace' && !spsGroup2[index]) {
                          if (index > 0) {
                            inputRefs.group2[index - 1].current?.focus();
                          } else {
                            // Move to last input of previous group
                            inputRefs.group1[spsGroup1.length - 1].current?.focus();
                          }
                        }
                      }}
                      onChange={(e) => {
                        const newValue = e.target.value.toUpperCase().replace(/[^A-Z]/g, '');
                        const newGroup = [...spsGroup2];
                        newGroup[index] = newValue;
                        setSpsGroup2(newGroup);
                        
                        // Auto-focus next input when a character is entered
                        if (newValue && index < spsGroup2.length - 1) {
                          inputRefs.group2[index + 1].current?.focus();
                        } else if (newValue && index === spsGroup2.length - 1) {
                          // Move to first input of next group
                          inputRefs.group3[0].current?.focus();
                        }
                      }}
                      className="w-10 h-12 bg-black/30 border border-white/30 rounded text-center text-white font-mono focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent text-lg"
                    />
                  ))}
                </div>
                
                {/* Gap with dash */}
                <div className="flex items-center">
                  <div className="w-2"></div>
                  <span className="text-white text-xl">-</span>
                  <div className="w-2"></div>
                </div>
                
                {/* Third group - numbers */}
                <div className="flex gap-1">
                  {spsGroup3.map((value, index) => (
                    <input
                      key={`group3-${index}`}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={1}
                      value={value}
                      ref={inputRefs.group3[index]}
                      onKeyDown={(e) => {
                        // Handle backspace
                        if (e.key === 'Backspace' && !spsGroup3[index]) {
                          if (index > 0) {
                            inputRefs.group3[index - 1].current?.focus();
                          } else {
                            // Move to last input of previous group
                            inputRefs.group2[spsGroup2.length - 1].current?.focus();
                          }
                        }
                      }}
                      onChange={(e) => {
                        const newValue = e.target.value.replace(/[^0-9]/g, '');
                        const newGroup = [...spsGroup3];
                        newGroup[index] = newValue;
                        setSpsGroup3(newGroup);
                        
                        // Auto-focus next input when a character is entered
                        if (newValue && index < spsGroup3.length - 1) {
                          inputRefs.group3[index + 1].current?.focus();
                        } else if (newValue && index === spsGroup3.length - 1) {
                          // Last input - blur focus
                          inputRefs.group3[index].current?.blur();
                        }
                      }}
                      className="w-10 h-12 bg-black/30 border border-white/30 rounded text-center text-white font-mono focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent text-lg"
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex justify-center items-center gap-2 mb-6">
                {/* SPS Code Number inputs */}
                <div className="flex gap-3">
                  {spsCodeNumber.map((value, index) => (
                    <input
                      key={`codeNumber-${index}`}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={1}
                      value={value}
                      ref={inputRefs.codeNumber[index]}
                      onKeyDown={(e) => {
                        // Handle backspace
                        if (e.key === 'Backspace' && !spsCodeNumber[index] && index > 0) {
                          inputRefs.codeNumber[index - 1].current?.focus();
                        }
                      }}
                      onChange={(e) => {
                        const newValue = e.target.value.replace(/[^0-9]/g, '');
                        const newGroup = [...spsCodeNumber];
                        newGroup[index] = newValue;
                        setSpsCodeNumber(newGroup);
                        
                        // Auto-focus next input when a character is entered
                        if (newValue && index < spsCodeNumber.length - 1) {
                          inputRefs.codeNumber[index + 1].current?.focus();
                        } else if (newValue && index === spsCodeNumber.length - 1) {
                          // Last input - blur focus
                          inputRefs.codeNumber[index].current?.blur();
                        }
                      }}
                      className="w-12 h-14 bg-black/30 border border-white/30 rounded text-center text-white font-mono focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent text-xl"
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
          
          <div className="flex justify-center">
            {!showCodeNumber ? (
              <button 
                onClick={handleContinue}
                disabled={isContinuing || !isFormValid}
                className="px-10 py-3 bg-white text-black font-medium text-sm rounded-full shadow-lg hover:bg-gray-200 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isContinuing ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                    <span>Processing...</span>
                  </div>
                ) : (
                  'Continue'
                )}
              </button>
            ) : (
              <button 
                onClick={handleSubmitCodeNumber}
                disabled={isContinuing || !isCodeNumberValid}
                className="px-10 py-3 bg-white text-black font-medium text-sm rounded-full shadow-lg hover:bg-gray-200 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isContinuing ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                    <span>Processing...</span>
                  </div>
                ) : (
                  'Submit'
                )}
              </button>
            )}
          </div>
        </div>
      </main>
      
      <footer className="py-4 text-center text-white/60 text-xs backdrop-blur-sm bg-black/30">
        <p>© 2025 Ondust - Built by Intellaris Private Limited. All rights reserved.</p>
      </footer>
    </div>
  );
} 