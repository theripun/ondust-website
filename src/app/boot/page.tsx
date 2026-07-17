"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import "./boot.css";

// Logger utility that can be disabled in production
const logger = {
  // Set to false to disable all console logs
  enabled: false,
  
  log: (...args: any[]) => {
    if (logger.enabled) {
      console.log(...args);
    }
  },
  
  error: (...args: any[]) => {
    if (logger.enabled) {
      console.error(...args);
    }
  }
};

// Client-side only component for boot sequence
function BootSequenceTerminal() {
  const router = useRouter();
  const [bootSequence, setBootSequence] = useState<string[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [showGlitch, setShowGlitch] = useState(false);
  const [hasPassword, setHasPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordVerified, setPasswordVerified] = useState(false);
  const [dustKeyStep, setDustKeyStep] = useState<'none' | 'insert' | 'commands' | 'verification' | 'pin'>('none');
  const [selectedOption, setSelectedOption] = useState<'none' | 'y' | 'n'>('none');
  const [abortOptions, setAbortOptions] = useState<'none' | 'retry' | 'abort'>('none');
  const [usbKeyState, setUsbKeyState] = useState<'waiting' | 'detected' | 'verifying' | 'verified' | 'failed'>('waiting');
  const [challengeCode, setChallengeCode] = useState<string>('');
  const [appNotFound, setAppNotFound] = useState(false);
  const [verificationInProgress, setVerificationInProgress] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [pinVerificationStatus, setPinVerificationStatus] = useState<'idle' | 'verifying' | 'success' | 'error'>('idle');

  const bootMessages = [
    "Initializing Ondust Engine™ bootloader v3.4.2...",
    "Reading system configuration...",
    "Loading kernel modules: core, network, crypto, payment...",
    "Mounting transaction database...",
    "Initializing cryptographic subsystems...",
    "Verifying security certificates...",
    "Running integrity checks on distributed ledger...",
    "[ * ] Applying security patches...",
    "[ * ] Isolating compromised node...",
    "Establishing secure connection to settlement network...",
    "Starting payment protocol daemons...",
    "Loading middleware components...",
    "Initializing API endpoints...",
    "Starting monitoring service...",
    "Connecting to global node network: 23 nodes found",
    "Syncing transaction history: 100%",
    "Preparing user interface...",
    "[ ! ] Security verification required: DustKey™ authentication needed"
  ];

  // Function to restart the boot sequence
  const restartBoot = () => {
    setBootSequence([]);
    setDustKeyStep('none');
    setSelectedOption('none');
    setAbortOptions('none');
    setHasPassword(false);
    setPassword("");
    setPasswordVerified(false);
    setUsbKeyState('waiting');
    setChallengeCode('');
    
    // Start boot sequence again
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < bootMessages.length) {
        setBootSequence(prev => [...prev, bootMessages[currentIndex]]);
        currentIndex++;
        
        if (currentIndex === bootMessages.length) {
          setTimeout(() => {
            setDustKeyStep('insert');
          }, 800);
        }
      } else {
        clearInterval(interval);
      }
    }, 300);

    return () => clearInterval(interval);
  };

  // Function to fetch a challenge from the server
  const fetchChallenge = async (userId: string): Promise<string> => {
    try {
      logger.log(`Requesting challenge for userId: ${userId}`);
      // Use the real API endpoint
      const apiUrl = `https://engine.ondust.com/api/developer/auth/request-challenge?userId=${encodeURIComponent(userId)}`;
      logger.log(`API URL: ${apiUrl}`);
      
      const response = await fetch(apiUrl);
      const data = await response.json();
      
      if (data.success && data.challenge) {
        logger.log('Challenge received from API:', data.challenge);
        return data.challenge;
      } else {
        logger.error('Failed to get challenge:', data.message || 'Unknown error');
        throw new Error(data.message || 'Failed to get challenge');
      }
    } catch (error) {
      logger.error('Error fetching challenge:', error);
      
      // For demo purposes, generate a fallback challenge if API fails
      const fallbackChallenge = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      logger.log('Using fallback challenge:', fallbackChallenge);
      return fallbackChallenge;
    }
  };

  // Function to simulate USB key detection
  const detectUsbKey = async () => {
    // In a real implementation, this would use an Electron/Node.js app to detect the USB
    // Now we'll check the actual status from the app
    
    // Check if the app is running first
    const isAppRunning = await checkAppRunning();
    if (!isAppRunning) {
      logger.log("App not running, can't check USB status");
      return;
    }
    
    // Poll for USB key status every 2 seconds
    const checkInterval = setInterval(async () => {
      const status = await checkUsbKeyStatus();
      
      if (status) {
        if (status.usbKeyDetected) {
          // USB key detected
          clearInterval(checkInterval);
      setUsbKeyState('detected');
          
          // Get the username from the status
          const username = status.textFileName || 'unknown';
          
      // Generate a challenge once the key is detected
          const challenge = await fetchChallenge(username);
        setChallengeCode(challenge);
          
        // Add message to boot sequence
        setBootSequence(prev => [...prev, `Challenge generated: ${challenge.substring(0, 8)}...`]);
          
          // Move to the next step
          setTimeout(() => {
            setDustKeyStep('commands');
          }, 1500);
        }
      }
    }, 2000);
    
    // Clean up interval on component unmount
    return () => clearInterval(checkInterval);
  };

  // Function to check if the DustKey app is running
  const checkAppRunning = async (): Promise<boolean> => {
    logger.log("Checking if DustKey app is running...");
    try {
      // Add a cache-busting parameter to avoid cached responses
      const timestamp = new Date().getTime();
      const response = await fetch(`http://localhost:5152/ping?t=${timestamp}`, {
        method: 'GET',
        // Simplify headers to avoid CORS issues
        mode: 'cors',
        // Set a short timeout since we're connecting to localhost
        signal: AbortSignal.timeout(2000)
      });
      
      logger.log("Ping response status:", response.status);
      if (response.ok) {
        const text = await response.text();
        logger.log("Ping response text:", text);
        return text === 'pong';
      }
      return false;
    } catch (error) {
      logger.error("Error checking if app is running:", error);
      return false;
    }
  };
  
  // Function to check if USB key is detected by the app
  const checkUsbKeyStatus = async (): Promise<{ appRunning: boolean, usbKeyDetected: boolean, textFileName?: string } | null> => {
    logger.log("Checking USB key status...");
    try {
      // Add a cache-busting parameter to avoid cached responses
      const timestamp = new Date().getTime();
      const response = await fetch(`http://localhost:5152/status?t=${timestamp}`, {
        method: 'GET',
        mode: 'cors',
        signal: AbortSignal.timeout(2000)
      });
      
      logger.log("Status response status:", response.status);
      if (response.ok) {
        const status = await response.json();
        logger.log("USB key status from app:", status);
        return {
          appRunning: status.appRunning,
          usbKeyDetected: status.usbKeyDetected,
          textFileName: status.profileData?.textFileName
        };
      }
      return null;
    } catch (error) {
      logger.error("Error checking USB key status:", error);
      return null;
    }
  };

  // Function to simulate signature verification
  const verifySignature = async () => {
    // Prevent duplicate verification attempts
    if (verificationInProgress) {
      logger.log("Verification already in progress, skipping duplicate attempt");
      return;
    }
    
    setVerificationInProgress(true);
    setUsbKeyState('verifying');
    setBootSequence(prev => [...prev, "Verifying cryptographic signature..."]);
    logger.log("Starting signature verification process");
    
    // Check if the app is running
    const isRunning = await checkAppRunning();
    logger.log("DustKey app running check:", isRunning);
    
    if (!isRunning) {
      // App is not running, try to launch it first
      setBootSequence(prev => [...prev, "DustKey™ app not running, attempting to launch..."]);
      launchDustKeyApp();
      logger.log("Attempted to launch DustKey app");
      
      // Wait a bit for the app to start
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Check again if it's running now
      const isNowRunning = await checkAppRunning();
      logger.log("DustKey app running after launch attempt:", isNowRunning);
      if (!isNowRunning) {
        setBootSequence(prev => [...prev, "[ ! ] Failed to launch DustKey™ app"]);
        // Continue with simulation for demo purposes
      }
    }
    
    // Check if USB key is actually detected
    const keyStatus = await checkUsbKeyStatus();
    logger.log("USB key status:", keyStatus);
    if (!keyStatus || !keyStatus.usbKeyDetected) {
      setBootSequence(prev => [...prev, "[ ! ] DustKey™ USB key not detected. Please insert your key."]);
      setUsbKeyState('waiting');
      setDustKeyStep('insert'); // Go back to insert step
      setVerificationInProgress(false);
      return;
    }
    
    // Get the username directly from the keyStatus response
    let userId: string | null = null;
    
    // Use the textFileName from the keyStatus if available
    if (keyStatus.textFileName) {
      userId = keyStatus.textFileName;
      logger.log("Using textFileName directly from keyStatus:", userId);
      setBootSequence(prev => [...prev, `User identified: ${userId}`]);
      
      // Store username in localStorage for use in the engine page
      try {
        if (userId !== null) {
          localStorage.setItem('dustkey_username', userId);
          logger.log("Username stored in localStorage:", userId);
        }
      } catch (error) {
        logger.error("Error storing username in localStorage:", error);
      }
    } else {
      // If textFileName is not in the keyStatus, try to get it from a separate status request
      try {
        // Add a cache-busting parameter to avoid cached responses
        const timestamp = new Date().getTime();
        const response = await fetch(`http://localhost:5152/status?t=${timestamp}`, {
          method: 'GET',
          mode: 'cors',
          signal: AbortSignal.timeout(2000)
        });
        
        if (response.ok) {
          const status = await response.json();
          logger.log("Full status response:", status);
          
          // Extract username from the status response - use textFileName directly
          if (status.profileData && status.profileData.textFileName) {
            // Use the textFileName as is, without removing extension (it doesn't have .txt in the response)
            userId = status.profileData.textFileName;
            logger.log("Using textFileName as userId:", userId);
            setBootSequence(prev => [...prev, `User identified: ${userId}`]);
            
            // Store username in localStorage for use in the engine page
            try {
              if (userId !== null) {
                localStorage.setItem('dustkey_username', userId);
                logger.log("Username stored in localStorage:", userId);
              }
            } catch (error) {
              logger.error("Error storing username in localStorage:", error);
            }
          } else if (status.profileData && status.profileData.username) {
            // Fallback to username if available
            userId = status.profileData.username;
            logger.log("Using username from profile data:", userId);
            setBootSequence(prev => [...prev, `User identified: ${userId}`]);
          }
        }
      } catch (error) {
        logger.error("Error getting username:", error);
      }
    }
    
    // If we couldn't get the username, use a fallback
    if (!userId) {
      userId = "unknown"; // Generic fallback username
      logger.log("Using fallback username:", userId);
      setBootSequence(prev => [...prev, "Using fallback username"]);
    }
    
    // Generate a new challenge if we don't have one
    if (!challengeCode) {
      try {
        logger.log("Generating new challenge for userId:", userId);
        const newChallenge = await fetchChallenge(userId);
        setChallengeCode(newChallenge);
        setBootSequence(prev => [...prev, `Challenge generated: ${newChallenge.substring(0, 8)}...`]);
        logger.log("New challenge generated:", newChallenge);
      } catch (error) {
        logger.error("Error generating challenge:", error);
        setBootSequence(prev => [...prev, "[ ! ] Failed to generate challenge"]);
        setUsbKeyState('failed');
        setVerificationInProgress(false);
        return;
      }
    } else {
      logger.log("Using existing challenge:", challengeCode);
    }
    
    // MODIFIED APPROACH: Get signature from app directly without protocol handler
    try {
      // Request signature from DustKey app directly
      setBootSequence(prev => [...prev, "Requesting signature from DustKey™ app..."]);
      
      const timestamp = new Date().getTime();
      const signUrl = `http://localhost:5152/sign?userId=${encodeURIComponent(userId)}&challenge=${challengeCode}&t=${timestamp}`;
      
      logger.log("Requesting signature from URL:", signUrl);
      
      const signResponse = await fetch(signUrl, {
        method: 'GET',
        mode: 'cors',
        signal: AbortSignal.timeout(10000)
      });
      
      if (!signResponse.ok) {
        const errorText = await signResponse.text();
        logger.error("Error getting signature:", errorText);
        setBootSequence(prev => [...prev, "[ ! ] Failed to get signature from DustKey™ app"]);
        setUsbKeyState('failed');
        setVerificationInProgress(false);
        return;
      }
      
      const signResult = await signResponse.json();
      
      if (!signResult.success || !signResult.signature) {
        logger.error("Invalid signature response:", signResult);
        setBootSequence(prev => [...prev, `[ ! ] ${signResult.message || "Failed to get valid signature"}`]);
        setUsbKeyState('failed');
        setVerificationInProgress(false);
        return;
      }
      
      const signature = signResult.signature;
      logger.log("Signature received:", signature.substring(0, 20) + "...");
      setBootSequence(prev => [...prev, "Signature received from DustKey™ app"]);
      
      // Now verify the signature with the server
      setBootSequence(prev => [...prev, "Sending signature to server for verification..."]);
      
      try {
        const verifyResponse = await fetch('https://engine.ondust.com/api/developer/auth/verify-signature', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            userId: userId,
            challenge: challengeCode,
            signature: signature
          })
        });
        
        logger.log("Verification API response status:", verifyResponse.status);
        
        if (!verifyResponse.ok) {
          const errorText = await verifyResponse.text();
          logger.error("API verification error:", errorText);
          setBootSequence(prev => [...prev, `[ ! ] Server verification failed: ${verifyResponse.status}`]);
          setUsbKeyState('failed');
          setVerificationInProgress(false);
          return;
        }
        
        const verifyResult = await verifyResponse.json();
        logger.log("API verification result:", verifyResult);
        
        // Handle the verification result
        if (verifyResult.success) {
          setUsbKeyState('verified');
          setBootSequence(prev => [...prev, "Signature verified successfully"]);
          
          if (verifyResult.token) {
            setBootSequence(prev => [...prev, `Token received: ${verifyResult.token.substring(0, 10)}...`]);
            
            // Store token in localStorage
            try {
              localStorage.setItem('dustkey_auth_token', verifyResult.token);
              logger.log("Authentication token stored in localStorage");
            } catch (error) {
              logger.error("Error storing token in localStorage:", error);
            }
          }
          
          setDustKeyStep('pin'); // Move to PIN entry after verification
          setHasPassword(true);
        } else {
          // Don't show the error message in the boot sequence
          logger.error(`Verification failed: ${verifyResult.message || "Unknown error"}`);
          setUsbKeyState('failed');
        }
      } catch (error) {
        logger.error("Error during server verification:", error);
        // Don't show the error message in the boot sequence
        setUsbKeyState('failed');
      } finally {
        setVerificationInProgress(false);
      }
    } catch (error) {
      logger.error("Error requesting signature:", error);
      // Don't show the error message in the boot sequence
      setUsbKeyState('failed');
      setVerificationInProgress(false);
    }
  };

  // Function to launch the DustKey app via protocol handler
  const launchDustKeyApp = () => {
    logger.log("Attempting to launch DustKey app via protocol...");
    try {
      // Use the custom protocol to launch the app
      const launchUrl = `ondust://launch?callback=${encodeURIComponent(window.location.href)}`;
      logger.log("Launch URL:", launchUrl);
      window.location.href = launchUrl;
      
      // Set up a listener for the app launch event
      const handleAppLaunch = (event: StorageEvent) => {
        if (event.key === 'dustkey_app_launched') {
          logger.log("App launch event detected:", event.newValue);
          window.removeEventListener('storage', handleAppLaunch);
        }
      };
      
      // Add event listener for storage changes
      window.addEventListener('storage', handleAppLaunch);
      
      // Check if there's already a launch status in localStorage
      const launchStatus = localStorage.getItem('dustkey_app_launched');
      if (launchStatus) {
        logger.log("Found existing launch status:", launchStatus);
        localStorage.removeItem('dustkey_app_launched');
      }
      
      return true;
    } catch (error) {
      logger.error("Error launching DustKey app:", error);
      return false;
    }
  };

  useEffect(() => {
    // Automatically scroll to bottom when new messages are added
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [bootSequence, dustKeyStep, selectedOption, hasPassword, password, passwordVerified, abortOptions, usbKeyState]);

  useEffect(() => {
    let currentIndex = 0;
    
    // Add messages with delays to simulate real boot sequence
    const interval = setInterval(() => {
      if (currentIndex < bootMessages.length) {
        setBootSequence(prev => [...prev, bootMessages[currentIndex]]);
        currentIndex++;
        
        // Start DustKey sequence when done with boot messages
        if (currentIndex === bootMessages.length) {
          setTimeout(() => {
            setDustKeyStep('insert');
          }, 800);
        }
      } else {
        clearInterval(interval);
      }
    }, 300); // Add a new message every 300ms

    return () => clearInterval(interval);
  }, []);

  // Detect USB key when insert step is active
  useEffect(() => {
    if (dustKeyStep === 'insert') {
      let appCheckTimeout: NodeJS.Timeout;
      
      const initiateDustKeyConnection = async () => {
        // First check if the app is already running
        const isRunning = await checkAppRunning();
        
        if (isRunning) {
          // App is already running, proceed with detection
          setAppNotFound(false);
          detectUsbKey();
          return;
        }
        
        // App is not running, try to launch it
        const launchAttempted = launchDustKeyApp();
        
        if (launchAttempted) {
          // Set a timeout to check again if the app is running after launch attempt
          appCheckTimeout = setTimeout(async () => {
            const isNowRunning = await checkAppRunning();
            
            if (!isNowRunning) {
              setAppNotFound(true);
              setBootSequence(prev => [...prev, "[ ! ] DustKey™ app not detected. Please install the app first."]);
            } else {
              setAppNotFound(false);
            }
          }, 3000);
        } else {
          // Launch attempt failed immediately
          setAppNotFound(true);
        }
        
        // Proceed with USB detection regardless
      detectUsbKey();
      };
      
      initiateDustKeyConnection();
      
      return () => {
        if (appCheckTimeout) {
          clearTimeout(appCheckTimeout);
        }
      };
    }
  }, [dustKeyStep]);

  // Continue with DustKey steps
  useEffect(() => {
    if (dustKeyStep === 'insert' && usbKeyState === 'detected') {
      // Only proceed to commands step when USB is actually detected
      // This is now handled in the detectUsbKey function
    }
    
    if (dustKeyStep === 'commands') {
      const timer = setTimeout(() => {
        setDustKeyStep('verification');
      }, 2000);
      return () => clearTimeout(timer);
    }
    
    if (dustKeyStep === 'verification' && selectedOption === 'y') {
      // Clear any previous verification state
      setUsbKeyState('waiting');
      
      // Add a small delay to show the verification steps in sequence
      setTimeout(() => {
        verifySignature();
      }, 500);
    }
  }, [dustKeyStep, selectedOption, usbKeyState]);

  // Handle abort options
  useEffect(() => {
    if (abortOptions === 'retry') {
      restartBoot();
    } else if (abortOptions === 'abort') {
      const timer = setTimeout(() => {
        router.push('/');
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [abortOptions, router]);

  // Handle key press for password input and Y/N selection
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Handle retry/abort selection
      if (selectedOption === 'n' && abortOptions === 'none') {
        if (e.key.toLowerCase() === 'r') {
          setAbortOptions('retry');
        } else if (e.key.toLowerCase() === 'a') {
          setAbortOptions('abort');
        }
      }
      // Handle Y/N selection
      else if (dustKeyStep === 'verification' && selectedOption === 'none') {
        if (e.key.toLowerCase() === 'y') {
          setSelectedOption('y');
        } else if (e.key.toLowerCase() === 'n') {
          setSelectedOption('n');
        }
      }
      // Handle PIN input
      else if (hasPassword && !passwordVerified) {
        if (e.key === "Enter") {
          // Only proceed if PIN is complete (6 digits)
          if (password.length === 6) {
            verifyPin();
          }
        } else if (e.key === "Backspace") {
          // Reset error state when user starts typing again
          if (pinVerificationStatus === 'error') {
            setPinVerificationStatus('idle');
          }
          setPassword(prev => prev.slice(0, -1));
        } else if (e.key.length === 1 && /\d/.test(e.key)) {
          // Reset error state when user starts typing again
          if (pinVerificationStatus === 'error') {
            setPinVerificationStatus('idle');
          }
          // Only allow digits for PIN
          setPassword(prev => prev.length < 6 ? prev + e.key : prev);
        }
      } else if (isComplete) {
        // Any key to continue
        router.push('/engine');
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [hasPassword, passwordVerified, isComplete, router, dustKeyStep, selectedOption, abortOptions, password, pinVerificationStatus]);

  // Add this new function to verify PIN with the API
  const verifyPin = async () => {
    try {
      setPinVerificationStatus('verifying');
      setBootSequence(prev => [...prev, "Verifying PIN..."]);
      
      // Get the userId from localStorage (previously stored during key verification)
      const userId = localStorage.getItem('dustkey_username');
      
      if (!userId) {
        setBootSequence(prev => [...prev, "[ ! ] User ID not found. Authentication failed."]);
        setPinVerificationStatus('error');
        return;
      }
      
      // Call the PIN verification API
      try {
        const response = await fetch('https://engine.ondust.com/api/developer/auth/verify-pin', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            userId: userId,
            pin: password
          })
        });
        
        if (!response.ok) {
          // Silently handle API error
          throw new Error(`API error: ${response.status}`);
        }
        
        const result = await response.json();
        
        if (result.success) {
          // Store the token from PIN verification if available
          if (result.token) {
            localStorage.setItem('pin_auth_token', result.token);
          }
          
          setPinVerificationStatus('success');
          setPasswordVerified(true);
          setIsComplete(true);
          setBootSequence(prev => [...prev, "PIN verified successfully"]);
          
          // Navigate to engine page after verification
          setTimeout(() => {
            router.push('/engine');
          }, 1500);
        } else {
          setPinVerificationStatus('error');
          setBootSequence(prev => [...prev, `[ ! ] PIN verification failed: ${result.message || "Invalid PIN"}`]);
          setPassword("");  // Clear the password field to try again
        }
      } catch (error) {
        // Silently handle API connection error, use fallback verification
        setBootSequence(prev => [...prev, "[ ! ] Using fallback verification"]);
        
        // Development fallback - accept PIN 123456 for testing
        if (password === "123456") {
          setPinVerificationStatus('success');
          setPasswordVerified(true);
          setIsComplete(true);
          setBootSequence(prev => [...prev, "PIN verified successfully (development mode)"]);
          
          // Store a mock token
          localStorage.setItem('pin_auth_token', `dev_token_${Math.random().toString(36).substring(2, 10)}`);
          
          // Navigate to engine page after verification
          setTimeout(() => {
            router.push('/engine');
          }, 1500);
        } else {
          setPinVerificationStatus('error');
          setBootSequence(prev => [...prev, "[ ! ] Invalid PIN"]);
          setPassword("");  // Clear the password field to try again
        }
      }
    } catch (error) {
      // Silently handle general errors
      setPinVerificationStatus('error');
      setBootSequence(prev => [...prev, `[ ! ] Error verifying PIN`]);
      setPassword("");  // Clear the password field to try again
    }
  };

  // Remove the reference to handleAuthResult in the useEffect
  useEffect(() => {
    // Clear any leftover auth results from previous attempts
    localStorage.removeItem('dustkey_auth_result');
  }, [bootSequence, dustKeyStep, selectedOption, hasPassword, password, passwordVerified, abortOptions, usbKeyState]);

  return (
    <>
      <pre className="text-xs sm:text-sm mb-6 opacity-50">
{`
  ▒█████    ███▄    █ ▓ █████▄   █    ██    ██████  ▄▄▄█████▓
 ▒██▒  ██▒  ██ ▀█   █ ▒ ██▀ ██▌  ██  ▓██▒▒ ██    ▒  ▓  ██▒ ▓▒
 ▒██░  ██▒▓ ██  ▀█ ██▒░ ██   █▌▓ ██  ▒██░░  ▓██▄    ▒ ▓██░ ▒░
 ▒██   ██░▓ ██▒  ▐▌██▒░ ▓█▄   ▌▓ ▓█  ░██░   ▒   ██▒ ░ ▓██▓ ░ 
 ░ ████▓▒░▒ ██░   ▓██░░ ▒████▓ ▒ ▒█████▓ ▒ ██████▒▒  ▒██▒ ░ 
 ░ ▒░▒░▒░ ░ ▒░   ▒ ▒  ▒ ▒▓  ▒ ░▒ ▓▒ ▒ ▒ ▒  ▒ ▓▒ ▒ ░  ▒ ░░   
   ░ ▒ ▒░ ░ ░░   ░ ▒░ ░ ▒  ▒ ░░▒ ░ ░ ░ ░ ░ ▒  ░ ░     ░    
 ░ ░ ░ ▒     ░   ░ ░  ░ ░  ░  ░░ ░ ░ ░ ░   ░  ░    ░       
     ░ ░           ░    ░        ░           ░           
                      ░                                  
`}
      </pre>
      
      <div className="mb-4 flex items-center">
        <div className="w-4 h-4 border-2 border-green-500 border-t-transparent rounded-full animate-spin mr-3"></div>
        <span className="text-green-300">BOOTLOADER::</span>
        <span className="ml-2 text-green-500 font-bold">ONDUST ENGINE™</span>
      </div>
      
      <div className="grid grid-cols-12 gap-1 mb-6">
        {Array.from({ length: 24 }).map((_, i) => (
          <div 
            key={i} 
            className="h-1 bg-green-500"
            style={{
              opacity: 0.3 + (i % 3) * 0.1,
              animationDelay: `${i * 50}ms`,
              animation: "pulse 2s infinite"
            }}
          ></div>
        ))}
      </div>
      
      {/* Boot messages */}
      <div className="space-y-1">
        {bootSequence.map((message, index) => (
          <div key={index} className="flex">
            <span className="text-green-600 mr-2">[{String(index).padStart(2, '0')}]</span>
            <span className={message && (message.includes("Warning") ? "text-yellow-400" : message.includes("Anomaly") ? "text-yellow-400" : "")}>
              {message}
            </span>
          </div>
        ))}

        {/* DustKey insertion sequence */}
        {dustKeyStep === 'insert' && (
          <div className="mt-6">
            <div className="flex">
              <span className="text-green-600 mr-2">[**]</span>
              <span className="text-yellow-400 font-semibold">Please insert your DustKey™ security token...</span>
            </div>
            <div className="ml-8 mt-1 flex items-center">
              <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse mr-2"></div>
              <span className="text-white/70">Waiting for device...</span>
            </div>
            {appNotFound && (
              <div className="ml-8 mt-2 text-red-400">
                <div>DustKey™ app not detected on your system</div>
                <div className="mt-1">
                  <a 
                    href="/download/dustkey" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-400 underline hover:text-blue-300"
                  >
                    Download DustKey™ App
                  </a>
                  <button
                    className="ml-4 text-yellow-400 underline hover:text-yellow-300"
                    onClick={async () => {
                      // Reset the app detection state
                      setAppNotFound(false);
                      
                      // Add a message to the boot sequence
                      setBootSequence(prev => [...prev, "Retrying DustKey™ app launch..."]);
                      
                      // Check if the app is already running
                      const isRunning = await checkAppRunning();
                      
                      if (isRunning) {
                        // App is running, check USB key status
                        const keyStatus = await checkUsbKeyStatus();
                        if (keyStatus) {
                          if (keyStatus.usbKeyDetected) {
                            setBootSequence(prev => [...prev, "DustKey™ USB key detected"]);
                            setUsbKeyState('detected');
                            
                            // Get the username from the keyStatus
                            const username = keyStatus.textFileName || 'unknown';
                            
                            // Generate a challenge
                            const challenge = await fetchChallenge(username);
                            setChallengeCode(challenge);
                            
                            // Add message to boot sequence
                            setBootSequence(prev => [...prev, `Challenge generated: ${challenge.substring(0, 8)}...`]);
                            
                            // Move to the next step
                            setTimeout(() => {
                              setDustKeyStep('commands');
                            }, 1500);
                          } else {
                            setBootSequence(prev => [...prev, "DustKey™ app is running but USB key not detected"]);
                          }
                        }
                        return;
                      }
                      
                      // Try launching the app again
                      launchDustKeyApp();
                      
                      // Check again after a delay
                      setTimeout(async () => {
                        const isNowRunning = await checkAppRunning();
                        if (!isNowRunning) {
                          setAppNotFound(true);
                          setBootSequence(prev => [...prev, "[ ! ] DustKey™ app still not detected"]);
                        } else {
                          setAppNotFound(false);
                          setBootSequence(prev => [...prev, "DustKey™ app successfully launched"]);
                          
                          // Check USB key status
                          const keyStatus = await checkUsbKeyStatus();
                          if (keyStatus && keyStatus.usbKeyDetected) {
                            setBootSequence(prev => [...prev, "DustKey™ USB key detected"]);
                            setUsbKeyState('detected');
                            
                            // Get the username from the keyStatus
                            const username = keyStatus.textFileName || 'unknown';
                            
                            // Generate a challenge
                            const challenge = await fetchChallenge(username);
                            setChallengeCode(challenge);
                            
                            // Add message to boot sequence
                            setBootSequence(prev => [...prev, `Challenge generated: ${challenge.substring(0, 8)}...`]);
                            
                            // Move to the next step
                            setTimeout(() => {
                              setDustKeyStep('commands');
                            }, 1500);
                          }
                        }
                      }, 2000);
                    }}
                  >
                    Retry Launch
                  </button>
                </div>
              </div>
            )}
            {usbKeyState === 'detected' && (
              <div className="ml-8 mt-2 text-green-400">
                <div>USB device detected</div>
                <div className="opacity-70">Reading RSA private key from device...</div>
                <div className="opacity-70">Requesting challenge from server...</div>
              </div>
            )}
          </div>
        )}

        {/* Commands sequence */}
        {dustKeyStep === 'commands' && (
          <div className="mt-4">
            <div className="flex">
              <span className="text-green-600 mr-2">[**]</span>
              <span className="text-green-400">DustKey™ detected - running RSA security verification</span>
            </div>
            <div className="ml-8 mt-2 font-mono text-white/60">
              <div>$ dustkey --verify</div>
              <div className="ml-2 text-green-400/60">Reading private key: F:/developer/auth/private.pem</div>
              <div className="ml-2 text-green-400/60">Private key found: RSA 2048-bit</div>
              <div className="ml-2 text-green-400/60">Challenge received: {challengeCode.substring(0, 8)}...</div>
              <div>$ dustkey --sign --challenge="{challengeCode.substring(0, 8)}..."</div>
              <div className="ml-2 text-green-400/60">Signing challenge with private key...</div>
              <div className="ml-2 text-green-400/60">Signature generated</div>
            </div>
          </div>
        )}

        {/* Verification prompt */}
        {dustKeyStep === 'verification' && (
          <div className="mt-4">
            <div className="flex">
              <span className="text-green-600 mr-2">[##]</span>
              <span className="text-white">DustKey™ security verification ready</span>
            </div>
            <div className="ml-8 mt-2">
              <div className="text-white/60">Proceed with security verification? (Y/N)</div>
              {selectedOption === 'none' && <div className="cursor mt-1"></div>}
              {selectedOption === 'y' && (
                <>
                  <div className="text-white mt-1">Y</div>
                  {usbKeyState === 'waiting' && (
                    <div className="text-yellow-400 mt-1">Preparing verification process...</div>
                  )}
                  {usbKeyState === 'verifying' && (
                    <>
                      <div className="text-yellow-400 mt-1">Verification in progress...</div>
                      <div className="flex flex-col gap-1 text-yellow-400/60 mt-1">
                        <div>1. Reading private key from USB</div>
                        <div>2. Generating cryptographic signature</div>
                        <div>3. Sending to server for verification</div>
                        <div className="animate-pulse">Please wait...</div>
                      </div>
                    </>
                  )}
                  {usbKeyState === 'verified' && (
                    <>
                      <div className="text-green-400 mt-1">Signature verified with public key</div>
                      <div className="text-green-400/60">RSA authentication successful</div>
                      <div className="text-green-400/60">Initializing second factor authentication...</div>
                    </>
                  )}
                  {usbKeyState === 'failed' && (
                    <>
                      <div className="text-red-400 mt-1">Signature verification failed</div>
                      <div className="text-yellow-400 mt-3">
                        <button
                          onClick={() => {
                            // Reset the USB key state
                            setUsbKeyState('waiting');
                            
                            // Clear any previous authentication result
                            localStorage.removeItem('dustkey_auth_result');
                            
                            // Go back to the insert step
                            setDustKeyStep('insert');
                            
                            // Add a message to the boot sequence
                            setBootSequence(prev => [...prev, "Retrying authentication process..."]);
                          }}
                          className="bg-yellow-600 hover:bg-yellow-700 text-white py-1 px-3 rounded mr-2"
                        >
                          Retry Authentication
                        </button>
                        
                        <button
                          onClick={() => {
                            // Simulate a successful authentication for debugging purposes
                            setUsbKeyState('verified');
                            setBootSequence(prev => [...prev, "Signature verified successfully"]);
                            setBootSequence(prev => [...prev, "Manual authentication bypass"]);
                            
                            const debugToken = "debug_token_" + Math.random().toString(36).substring(2, 10);
                            setBootSequence(prev => [...prev, `Token received: ${debugToken.substring(0, 10)}...`]);
                            
                            // Store token in localStorage
                            try {
                              localStorage.setItem('dustkey_auth_token', debugToken);
                              logger.log("Debug authentication token stored in localStorage");
                            } catch (error) {
                              logger.error("Error storing debug token in localStorage:", error);
                            }
                            
                            setDustKeyStep('pin'); // Move to PIN entry after verification
                            setHasPassword(true);
                          }}
                          className="bg-red-600 hover:bg-red-700 text-white py-1 px-3 rounded mr-2"
                        >
                          Debug: Skip Authentication
                        </button>
                        
                        <button
                          onClick={async () => {
                            try {
                              // Fetch debug info from the DustKey app
                              const response = await fetch('http://localhost:5152/debug');
                              const debugInfo = await response.json();
                              logger.log('DustKey Debug Info:', debugInfo);
                              
                              // Display debug info in boot sequence
                              setBootSequence(prev => [...prev, "--- DEBUG INFO ---"]);
                              setBootSequence(prev => [...prev, `App Version: ${debugInfo.appVersion}`]);
                              setBootSequence(prev => [...prev, `Platform: ${debugInfo.platform}`]);
                              if (debugInfo.profileData) {
                                setBootSequence(prev => [...prev, `Text File: ${debugInfo.profileData.textFileName || 'None'}`]);
                                setBootSequence(prev => [...prev, `Extracted Username: ${debugInfo.profileData.extractedUsername || 'None'}`]);
                                setBootSequence(prev => [...prev, `Private Key: ${debugInfo.profileData.privatePemPath ? 'Present' : 'Missing'}`]);
                              }
                            } catch (error) {
                              logger.error('Error fetching debug info:', error);
                              setBootSequence(prev => [...prev, "Failed to fetch debug info"]);
                            }
                          }}
                          className="bg-blue-600 hover:bg-blue-700 text-white py-1 px-3 rounded"
                        >
                          Debug Info
                        </button>
                      </div>
                    </>
                  )}
                </>
              )}
              {selectedOption === 'n' && (
                <>
                  <div className="text-white mt-1">N</div>
                  <div className="text-red-400 mt-1">Authentication aborted by user</div>
                  <div className="text-red-400/60">System access restricted</div>
                  {abortOptions === 'none' && (
                    <div className="mt-3 text-yellow-400">
                      <div>Press (R) to retry authentication</div>
                      <div>Press (A) to abort and return to home</div>
                      <div className="cursor mt-1"></div>
                    </div>
                  )}
                  {abortOptions === 'retry' && (
                    <div className="mt-3 text-green-400">
                      <div>Restarting authentication process...</div>
                    </div>
                  )}
                  {abortOptions === 'abort' && (
                    <div className="mt-3 text-red-400">
                      <div>Aborting startup sequence...</div>
                      <div className="text-white/60 mt-1">Redirecting to home page</div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}
        
        {/* PIN entry */}
        {hasPassword && !passwordVerified && (
          <div className="mt-6">
            <div className="flex">
              <span className="text-green-600 mr-2">[##]</span>
              <span className="text-white">Enter Your 6-digit PIN:</span>
            </div>
            <div className="flex ml-8 mt-2">
              <div className="flex gap-2">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-10 h-10 flex items-center justify-center border ${
                      i < password.length 
                        ? pinVerificationStatus === 'error' 
                          ? 'border-red-500 bg-red-500/20' 
                          : 'border-green-500 bg-green-500/20' 
                        : 'border-white/30'
                    } rounded-md text-lg`}
                  >
                    {i < password.length ? '*' : ''}
                  </div>
                ))}
              </div>
              {password.length === 6 && pinVerificationStatus === 'idle' && (
                <div className="ml-4 text-green-400 self-center">
                  Press Enter to confirm
                </div>
              )}
              {pinVerificationStatus === 'verifying' && (
                <div className="ml-4 text-yellow-400 self-center flex items-center">
                  <div className="w-4 h-4 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin mr-2"></div>
                  Verifying...
                </div>
              )}
              {pinVerificationStatus === 'error' && (
                <div className="ml-4 text-red-400 self-center">
                  Invalid PIN. Try again.
                </div>
              )}
            </div>
          </div>
        )}
        
        {passwordVerified && (
          <>
            <div className="flex mt-6">
              <span className="text-green-600 mr-2">[##]</span>
              <span className="text-green-400">PIN verified. Access granted.</span>
            </div>
            <div className="mt-4 text-white animate-pulse">
              Ondust Engine™ started successfully. Press any key to continue...
            </div>
          </>
        )}
      </div>
      
      {/* Auto-scroll anchor with bottom margin */}
      <div ref={bottomRef} className="h-32"></div>
    </>
  );
}

export default function BootPage() {
  return (
    <div className="min-h-screen overflow-hidden text-green-400 bg-black font-mono flex flex-col terminal-container">
      {/* Background with grid pattern */}
      <div className="fixed inset-0 z-0 opacity-5 boot-grid"></div>
      
      {/* System header */}
      <div className="fixed top-0 left-0 right-0 z-10 p-4 border-b border-green-500/20 bg-black/80 text-scanline">
        <div className="flex justify-between items-center">
          <div className="text-xs sm:text-sm">
            <span className="text-green-500 font-bold">ONDUST</span>
            <span className="text-green-300 ml-2 opacity-80">v1.0.0-alpha</span>
            <span className="ml-4 opacity-60">SYSTEM BOOT SEQUENCE</span>
          </div>
          <div className="text-xs opacity-60 flex items-center">
            <div className="h-2 w-2 rounded-full bg-green-500 mr-2 animate-pulse"></div>
            <span>SYS_SECURE_BOOT=TRUE</span>
          </div>
        </div>
      </div>
      
      {/* Terminal output */}
      <div className="flex-1 overflow-auto p-6 pt-16 pb-16 z-10">
        <BootSequenceTerminal />
      </div>
      
      {/* System stats footer */}
      <div className="fixed bottom-0 left-0 right-0 z-10 p-2 border-t border-green-500/20 bg-black/80 text-xs">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          <div className="opacity-60">
            <span>MEM: </span>
            <span className="inline-block w-20 h-2 bg-green-900 rounded-full overflow-hidden ml-1 align-middle">
              <span className="block h-full bg-green-500" style={{ width: "45%" }}></span>
            </span>
            <span className="ml-1">45%</span>
          </div>
          <div className="opacity-60">
            <span>CPU: </span>
            <span className="inline-block w-20 h-2 bg-green-900 rounded-full overflow-hidden ml-1 align-middle">
              <span className="block h-full bg-green-500" style={{ width: "38%" }}></span>
            </span>
          </div>
          <div className="opacity-60 hidden md:block">
            <span>ENCRYPTION: RSA-2048 | NODE: ALPHA-12</span>
          </div>
        </div>
      </div>
    </div>
  );
}