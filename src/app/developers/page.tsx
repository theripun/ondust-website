"use client";

import Image from "next/image";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function DevelopersPage() {
  return (
    <div className="relative min-h-screen bg-black text-white">
      <Image
        src="/fintech-space.png"
        alt="Fintech background"
        fill
        style={{ objectFit: 'cover' }}
        quality={100}
        className="z-[-1] opacity-50"
      />
      <Navbar />
      
      <main className="container mx-auto pt-32 px-6 pb-20">
        <h1 className="text-5xl font-extrabold mb-8 gradient-text">Developer Resources</h1>
        <p className="text-xl text-white/80 max-w-2xl mb-12">
          Build on the Ondust protocol with our comprehensive developer tools and documentation.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300">
            <h3 className="text-xl font-bold mb-4">API Documentation</h3>
            <p className="text-white/70 mb-6">
              Comprehensive API references and integration guides for the Ondust protocol.
            </p>
            <Link href="#" className="text-white font-medium hover:underline inline-flex items-center">
              View Docs
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-1">
                <path d="M6 12L10 8L6 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
          
          {/* Card 2 */}
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300">
            <h3 className="text-xl font-bold mb-4">SDK Downloads</h3>
            <p className="text-white/70 mb-6">
              Download our SDKs for multiple languages including JavaScript, Python, and Java.
            </p>
            <Link href="#" className="text-white font-medium hover:underline inline-flex items-center">
              Get SDKs
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-1">
                <path d="M6 12L10 8L6 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
          
          {/* Card 3 */}
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300">
            <h3 className="text-xl font-bold mb-4">Code Samples</h3>
            <p className="text-white/70 mb-6">
              Example implementations and best practices for common use cases.
            </p>
            <Link href="#" className="text-white font-medium hover:underline inline-flex items-center">
              View Examples
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-1">
                <path d="M6 12L10 8L6 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </div>
        
        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-6">Get Started</h2>
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center text-center">
                <div className="bg-white/10 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <span className="text-xl font-bold">1</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Register</h3>
                <p className="text-white/70">Create a developer account to access our tools</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="bg-white/10 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <span className="text-xl font-bold">2</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Download</h3>
                <p className="text-white/70">Get the SDK for your preferred language</p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="bg-white/10 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <span className="text-xl font-bold">3</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Integrate</h3>
                <p className="text-white/70">Follow our guides to implement Ondust in your app</p>
              </div>
            </div>
            <div className="mt-8 text-center">
              <Link 
                href="/sign-up" 
                className="px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-all duration-300 inline-block"
              >
                Register as a Developer
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
} 