"use client";

import Image from "next/image";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function SolutionsPage() {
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
        <h1 className="text-5xl font-extrabold mb-8 gradient-text">Our Solutions</h1>
        <p className="text-xl text-white/80 max-w-2xl mb-12">
          Transforming businesses with cutting-edge fintech solutions built on the Ondust protocol.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Solution 1 */}
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300">
            <h3 className="text-2xl font-bold mb-4">Enterprise Security</h3>
            <p className="text-white/70 mb-6">
              Military-grade security solutions for enterprise clients requiring the highest standards of protection for financial transactions and data.
            </p>
            <Link href="#" className="text-white font-medium hover:underline inline-flex items-center">
              Learn more
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-1">
                <path d="M6 12L10 8L6 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
          
          {/* Solution 2 */}
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300">
            <h3 className="text-2xl font-bold mb-4">Financial Integration</h3>
            <p className="text-white/70 mb-6">
              Seamless integration with existing financial systems, allowing institutions to adopt next-generation technology without disruption.
            </p>
            <Link href="#" className="text-white font-medium hover:underline inline-flex items-center">
              Learn more
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-1">
                <path d="M6 12L10 8L6 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
          
          {/* Solution 3 */}
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300">
            <h3 className="text-2xl font-bold mb-4">Regulatory Compliance</h3>
            <p className="text-white/70 mb-6">
              Stay compliant with global financial regulations with our adaptable compliance solutions built into the Ondust protocol.
            </p>
            <Link href="#" className="text-white font-medium hover:underline inline-flex items-center">
              Learn more
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-1">
                <path d="M6 12L10 8L6 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
          
          {/* Solution 4 */}
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300">
            <h3 className="text-2xl font-bold mb-4">Real-Time Processing</h3>
            <p className="text-white/70 mb-6">
              Instant transaction processing with unparalleled speed and reliability, even at massive scale.
            </p>
            <Link href="#" className="text-white font-medium hover:underline inline-flex items-center">
              Learn more
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-1">
                <path d="M6 12L10 8L6 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
} 