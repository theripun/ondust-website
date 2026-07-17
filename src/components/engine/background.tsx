"use client";

import React, { useEffect, useRef, useState } from "react";

export function Background() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [dimensions, setDimensions] = useState({
    width: 0,
    height: 0
  });

  // Only run after component is mounted on client side
  useEffect(() => {
    setIsMounted(true);
    
    // Set initial dimensions
    setDimensions({
      width: document.documentElement.clientWidth || window.innerWidth,
      height: document.documentElement.clientHeight || window.innerHeight
    });
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    let animationFrameId: number;
    
    // Set canvas size to match window dimensions
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = document.documentElement.clientWidth || window.innerWidth;
      const height = document.documentElement.clientHeight || window.innerHeight;
      
      setDimensions({ width, height });
      
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      
      // Force redraw after resize
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      draw();
    };
    
    // Draw minimalistic background
    const draw = () => {
      const width = document.documentElement.clientWidth || window.innerWidth;
      const height = document.documentElement.clientHeight || window.innerHeight;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw subtle grid lines
      const gridSize = 200; // Larger grid size for minimalism
      
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)'; // White lines with low opacity
      ctx.lineWidth = 1;
      ctx.setLineDash([5, 15]); // Create dashed lines with 5px dash and 15px gap
      
      // Draw fewer horizontal lines
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      
      // Draw fewer vertical lines
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      
      // Reset line dash to avoid affecting other drawings
      ctx.setLineDash([]);
      
      // Add subtle glow in corners
      const addGlow = (x: number, y: number, radius: number) => {
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.03)'); // White glow
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      };
      
      // Add subtle glows in corners
      addGlow(0, 0, width * 0.4);
      addGlow(width, 0, width * 0.4);
      addGlow(0, height, width * 0.4);
      addGlow(width, height, width * 0.4);
      
      animationFrameId = requestAnimationFrame(draw);
    };
    
    // Handle window resize
    const handleResize = () => {
      resizeCanvas();
    };
    
    // Initial setup with delay to ensure DOM is ready
    const initTimer = setTimeout(() => {
      resizeCanvas();
    }, 100);
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(initTimer);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);
  
  return (
    <div className="fixed inset-0 z-[-1] w-full h-full bg-black">
      {isMounted && (
        <canvas 
          ref={canvasRef} 
          width={dimensions.width || undefined}
          height={dimensions.height || undefined}
          style={{
            width: '100%',
            height: '100%',
            position: 'absolute',
            top: 0,
            left: 0
          }}
        />
      )}
    </div>
  );
}