'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function VerifyOTPPage() {
  const [code, setCode] = useState(['', '', '', '', '', '']);

  const handleCodeChange = (index: number, value: string) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);

      // Auto-focus next input
      if (value && index < 5) {
        const nextInput = document.getElementById(`code-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 6);
    if (/^\d+$/.test(pastedData)) {
      const newCode = pastedData.split('').concat(Array(6 - pastedData.length).fill(''));
      setCode(newCode.slice(0, 6));
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden">
      {/* Background for medium and below - login-background.png */}
      <div className="absolute inset-0 z-0 lg:hidden">
        <Image 
          src="/login-background.png" 
          alt="Background" 
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Background for large screens and up - accent color with shapes */}
      <div className="hidden lg:block absolute inset-0 z-0 bg-accent-100"></div>
      
      {/* Decorative shapes - only on large screens */}
      {/* Top-left purple triangle */}
      <div className="hidden lg:block absolute top-0 left-0">
        <div className="w-0 h-0 border-l-[120px] border-l-tertiary-100 border-b-[120px] border-b-transparent"></div>
      </div>
      
      {/* Bottom-right yellow triangle */}
      <div className="hidden lg:block absolute bottom-8 right-0">
        <div className="w-0 h-0 border-r-[150px] border-r-tertiary-500 border-t-[75px] border-t-transparent border-b-[75px] border-b-transparent"></div>
      </div>
      
      {/* Bottom-left pink triangle */}
      <div className="hidden lg:block absolute bottom-40 left-0">
        <div className="w-0 h-0 border-l-[50px] border-l-primary-500 border-t-[30px] border-t-transparent border-b-[30px] border-b-transparent"></div>
      </div>
      
      {/* OTP Verification Card */}
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-xl relative z-10">
        {/* Logo */}
        <div className="text-left mb-8">
          <div className="flex items-center justify-start mb-2">
            <Image 
              src="/Brooch logo.png" 
              alt="Brooch Logo" 
              width={120} 
              height={40}
              className="h-15 w-auto"
            />
          </div>
        </div>

        {/* Header */}
        <div className="text-left mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Verify OTP
          </h1>
          <p className="text-gray-600">
            We sent an OTP to <span className="font-bold text-gray-900">ihaveaemail@email.com</span>. Enter it below to continue
          </p>
        </div>

        {/* OTP Form */}
        <form className="space-y-6">
          {/* OTP Input Boxes */}
          <div className="flex gap-3 justify-between" onPaste={handlePaste}>
            {code.map((digit, index) => (
              <input
                key={index}
                id={`code-${index}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleCodeChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-full h-16 text-center text-2xl font-semibold border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-200"
              />
            ))}
          </div>

          {/* Resend OTP */}
          <div className="text-left text-sm">
            <span className="text-gray-600">Resend Available: </span>
            <Link href="#" className="text-primary-500 font-bold hover:text-primary-700">
              Resend OTP
            </Link>
          </div>

          {/* Verify Button */}
          <button
            type="submit"
            className="w-full bg-primary-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-primary-700 transition-colors"
          >
            Verify
          </button>

          {/* Wrong Email Address */}
          <div className="text-center text-sm">
            <span className="text-gray-600">Wrong email address? </span>
            <Link href="#" className="text-primary-500 font-bold hover:text-primary-700">
              Change Email Address
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
