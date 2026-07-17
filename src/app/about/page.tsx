"use client";

import Image from "next/image";
import Navbar from "@/components/Navbar";
import Link from "next/link";

export default function AboutPage() {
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
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-extrabold mb-8 gradient-text">About Ondust</h1>
          <p className="text-xl text-white/80 mb-12">
            Revolutionizing financial transactions with advanced biometric security and distributed systems.
          </p>
          
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-lg text-white/80 mb-6">
              At Ondust, we're building the next generation of financial infrastructure that combines unparalleled security with frictionless user experience. Our mission is to create a world where financial transactions are secure, instant, and accessible to everyone.
            </p>
            <p className="text-lg text-white/80">
              Founded by a team of experts in cryptography, distributed systems, and financial technology, Ondust is redefining what's possible in the realm of digital transactions.
            </p>
          </div>
          
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6">Our Technology</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-bold mb-4">Biometric Authentication</h3>
                <p className="text-white/70">
                  Our patented biometric authentication system provides military-grade security while maintaining a seamless user experience.
                </p>
              </div>
              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-bold mb-4">Distributed Architecture</h3>
                <p className="text-white/70">
                  Built on a fully distributed architecture ensuring 99.999% uptime and sub-second transaction processing.
                </p>
              </div>
              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-bold mb-4">End-to-End Encryption</h3>
                <p className="text-white/70">
                  Every transaction is protected with state-of-the-art encryption, making data breaches virtually impossible.
                </p>
              </div>
              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-bold mb-4">Global Compliance</h3>
                <p className="text-white/70">
                  Our system is designed to meet regulatory requirements across different jurisdictions worldwide.
                </p>
              </div>
            </div>
          </div>
          
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-6">Leadership Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-32 h-32 rounded-full bg-white/10 mx-auto mb-4 overflow-hidden relative">
                  <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold">JD</div>
                </div>
                <h3 className="text-xl font-bold">Dr. Jane Doe</h3>
                <p className="text-white/70">CEO & Co-Founder</p>
              </div>
              <div className="text-center">
                <div className="w-32 h-32 rounded-full bg-white/10 mx-auto mb-4 overflow-hidden relative">
                  <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold">JS</div>
                </div>
                <h3 className="text-xl font-bold">John Smith</h3>
                <p className="text-white/70">CTO & Co-Founder</p>
              </div>
              <div className="text-center">
                <div className="w-32 h-32 rounded-full bg-white/10 mx-auto mb-4 overflow-hidden relative">
                  <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold">SK</div>
                </div>
                <h3 className="text-xl font-bold">Sarah Kim</h3>
                <p className="text-white/70">Chief Security Officer</p>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-6">Join Our Team</h2>
            <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
              We're always looking for talented individuals who are passionate about building the future of financial technology.
            </p>
            <Link 
              href="#" 
              className="px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-all duration-300 inline-block"
            >
              View Careers
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
} 