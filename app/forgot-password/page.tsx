import Image from 'next/image';
import Link from 'next/link';

export default function ForgotPasswordPage() {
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
      
      {/* Forgot Password Card */}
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
            Forgot Password?
          </h1>
          <p className="text-gray-600">
            No worries! Enter your email address below and we'll send you a link to reset your password
          </p>
        </div>

        {/* Forgot Password Form */}
        <form className="space-y-6">
          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
            />
          </div>

          {/* Continue Button */}
          <button
            type="submit"
            className="w-full bg-primary-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-primary-700 transition-colors"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}
