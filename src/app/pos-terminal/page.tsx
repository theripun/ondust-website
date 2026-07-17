"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function POSTerminalRegistration() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
  });
  const [errors, setErrors] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    profilePhoto: "",
  });
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const phoneInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    if (name === "phoneNumber") {
      // Handle phone number input specially
      const phoneValue = value.replace(/^\+91\s*/, ""); // Remove +91 prefix if user tries to type it
      const numericValue = phoneValue.replace(/\D/g, ""); // Keep only digits
      
      // Limit to 10 digits
      const truncatedValue = numericValue.slice(0, 10);
      
      // Format with +91 prefix
      setFormData(prev => ({ ...prev, [name]: truncatedValue }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
    
    // Clear error when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, profilePhoto: "Image size should be less than 5MB" }));
        return;
      }
      
      // Validate file type
      if (!['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
        setErrors(prev => ({ ...prev, profilePhoto: "Only JPG, JPEG or PNG images are allowed" }));
        return;
      }
      
      setErrors(prev => ({ ...prev, profilePhoto: "" }));
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfileImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors = { ...errors };
    
    // Validate full name
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
      isValid = false;
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = "Full name must be at least 3 characters";
      isValid = false;
    } else {
      newErrors.fullName = "";
    }
    
    // Validate phone number
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required";
      isValid = false;
    } else if (formData.phoneNumber.length !== 10) {
      newErrors.phoneNumber = "Phone number must be 10 digits after +91";
      isValid = false;
    } else if (!/^[6-9]\d{9}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Enter a valid Indian phone number";
      isValid = false;
    } else {
      newErrors.phoneNumber = "";
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
      isValid = false;
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
      isValid = false;
    } else {
      newErrors.email = "";
    }
    
    // Validate profile photo
    if (!profileImage) {
      newErrors.profilePhoto = "Profile photo is required";
      isValid = false;
    } else {
      newErrors.profilePhoto = "";
    }
    
    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      // Format the phone number with +91 prefix for submission
      const formattedData = {
        ...formData,
        phoneNumber: `+91 ${formData.phoneNumber}`,
        profileImage
      };
      console.log(formattedData);
      alert("Registration submitted successfully!");
      
      // Reset form after successful submission
      setFormData({
        fullName: "",
        phoneNumber: "",
        email: "",
      });
      setProfileImage(null);
    } catch (error) {
      console.error("Registration failed:", error);
      alert("Registration failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle phone input focus to place cursor after +91 prefix
  const handlePhoneFocus = () => {
    if (phoneInputRef.current) {
      // Use setTimeout to ensure this runs after the input has focused
      setTimeout(() => {
        phoneInputRef.current?.setSelectionRange(
          phoneInputRef.current.value.length,
          phoneInputRef.current.value.length
        );
      }, 0);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-white p-2 sm:p-4">
      <div className="w-full max-w-4xl flex flex-col lg:flex-row rounded-2xl overflow-hidden shadow-xl border border-gray-100">
        {/* Left side - Product Image */}
        <div className="w-full lg:w-1/2 relative bg-white p-4 sm:p-6 flex items-center justify-center">
          <div className="relative w-full h-[250px] sm:h-[300px] md:h-[350px] lg:h-[600px]">
            <Image
              src="/pos-terminal.png"
              alt="POS Terminal"
              fill
              style={{ objectFit: "contain" }}
              priority
              className="drop-shadow-lg"
            />
          </div>
        </div>

        {/* Right side - Registration Form */}
        <div className="w-full lg:w-1/2 bg-black/80 backdrop-blur-lg p-4 sm:p-6 lg:p-8 flex flex-col justify-center">
          <div className="mb-4 sm:mb-6 lg:mb-8 text-center">
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">Register for POS Terminal</h1>
            <p className="text-gray-300 text-sm sm:text-base">Development Program</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
            <div className="space-y-1 sm:space-y-2">
              <label htmlFor="fullName" className="text-sm font-medium text-gray-200">
                Full Name
              </label>
              <Input
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                required
                className={cn(
                  "bg-white/10 border-white/20 text-white placeholder:text-gray-400 h-10 sm:h-11",
                  errors.fullName && "border-red-500"
                )}
                aria-invalid={!!errors.fullName}
              />
              {errors.fullName && (
                <p className="text-xs text-red-400 mt-1">{errors.fullName}</p>
              )}
            </div>

            <div className="space-y-1 sm:space-y-2">
              <label htmlFor="phoneNumber" className="text-sm font-medium text-gray-200">
                Phone Number
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white pointer-events-none text-sm sm:text-base">
                  +91{" "}
                </span>
                <Input
                  id="phoneNumber"
                  name="phoneNumber"
                  ref={phoneInputRef}
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  onFocus={handlePhoneFocus}
                  placeholder="0000000000"
                  required
                  className={cn(
                    "bg-white/10 border-white/20 text-white placeholder:text-gray-400 pl-12 h-10 sm:h-11",
                    errors.phoneNumber && "border-red-500"
                  )}
                  aria-invalid={!!errors.phoneNumber}
                  maxLength={10}
                  inputMode="numeric"
                  pattern="[0-9]*"
                />
              </div>
              {errors.phoneNumber && (
                <p className="text-xs text-red-400 mt-1">{errors.phoneNumber}</p>
              )}
            </div>

            <div className="space-y-1 sm:space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-gray-200">
                Email Address
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="your.email@example.com"
                required
                className={cn(
                  "bg-white/10 border-white/20 text-white placeholder:text-gray-400 h-10 sm:h-11",
                  errors.email && "border-red-500"
                )}
                aria-invalid={!!errors.email}
              />
              {errors.email && (
                <p className="text-xs text-red-400 mt-1">{errors.email}</p>
              )}
            </div>

            <div className="space-y-1 sm:space-y-2">
              <label className="text-sm font-medium text-gray-200">Profile Photo</label>
              <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
                <div
                  className={cn(
                    "w-20 h-20 rounded-full flex items-center justify-center overflow-hidden border-2 shrink-0",
                    profileImage ? "border-white/20" : "border-dashed border-white/30 bg-white/10",
                    errors.profilePhoto && "border-red-500"
                  )}
                >
                  {profileImage ? (
                    <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="w-8 h-8 text-gray-300"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                      />
                    </svg>
                  )}
                </div>
                <div className="flex flex-col mt-2 sm:mt-0 w-full sm:w-auto">
                  <input
                    type="file"
                    accept="image/png, image/jpeg, image/jpg"
                    onChange={handleImageUpload}
                    ref={fileInputRef}
                    className="hidden"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => fileInputRef.current?.click()}
                    className="bg-white/10 border-white/20 text-white hover:bg-white/20 w-full sm:w-auto"
                  >
                    Upload Photo
                  </Button>
                  {errors.profilePhoto && (
                    <p className="text-xs text-red-400 mt-1 text-center sm:text-left">{errors.profilePhoto}</p>
                  )}
                </div>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-white text-black hover:bg-gray-100 mt-4 h-11"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Processing..." : "Register Now"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
