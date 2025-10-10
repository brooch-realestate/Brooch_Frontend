'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

export default function EmailVerificationPage() {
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
    <>
      {/* Header */}
      <div className="text-left mb-8">
        <div className="flex items-center mb-4">
          <Image
            src="/email-verification.svg"
            alt="Email Verification"
            width={70}
            height={74}
          />
        </div>
        <h1 className="text-3xl font-bold mb-4">
          Verify Your Email Address
        </h1>
        <p className="text-gray-600 mb-2">
          We've sent an OTP to <span className='font-bold text-gray-900'>forsterIhemezue@gmail</span>. Enter it below to continue
        </p>
      </div>

      {/* Verification Form */}
      <form className="space-y-6">
        {/* Verification Code Input */}
        <div>
          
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
                className="w-full h-20 text-center text-2xl font-semibold border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-200"
              />
            ))}
          </div>
        </div>

        <div className='text-black'>
          Resend Available: <Link href="#" className='text-primary-500 font-bold'>Resend OTP</Link>
        </div>

        {/* Verify Button */}
        <Link
          href="/verification-success"
          className="w-full bg-primary-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-primary-700 transition-colors block text-center"
        >
          Verify Email
        </Link>
      </form>

      {/* Change mail address */}
      <div className="text-center mt-2">
        <p className="text-black mb-4">
          Wrong Mail address ? <span className='text-primary-500 font-bold'>Change mail address </span>
        </p>
        {/* <button className="text-primary-500 font-medium hover:text-primary-700 transition-colors">
          Resend verification code
        </button>
        <p className="text-sm text-gray-500 mt-2">
          You can request a new code in 59 seconds
        </p> */}
      </div>

      {/* Footer */}
      {/* <div className="text-center mt-8">
        <Link href="/account-creation" className="text-gray-500 hover:text-gray-700 font-medium">
          ← Back to account creation
        </Link>
      </div> */}
    </>
  );
}
