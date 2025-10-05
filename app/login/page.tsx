import Image from 'next/image';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden">
      {/* Background for medium and below - login-background.png */}
      <div className="absolute inset-0 z-0 lg:hidden">
        <Image 
          src="/login-background.png" 
          alt="Login Background" 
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
      
      {/* Login Card */}
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md relative z-10">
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
          <h1 className="text-2xl font-semibold text-gray-800 mb-2">
            Login to your account
          </h1>
          <p className="text-gray-600">
            Don't have an account?{' '}
            <Link href="/signup" className="text-gray-800 font-medium hover:text-tertiary-500">
              Create Account
            </Link>
          </p>
        </div>

        {/* Google Login Button */}
        <button className="w-full flex items-center justify-center gap-3 bg-white border border-gray-300 rounded-lg py-3 px-4 mb-6 hover:bg-gray-50 transition-colors">
          <Image 
            src="/google_logo.svg" 
            alt="Google" 
            width={20} 
            height={20}
            className="w-5 h-7"
          />
          <span className="text-gray-700 font-medium">Google</span>
        </button>

        {/* Divider */}
        <div className="flex items-center mb-6">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="px-3 text-gray-500 text-sm">Or login with</span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>

        {/* Login Form */}
        <form className="space-y-4">
          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
            />
          </div>

          {/* Password Field */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors"
            />
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input 
                type="checkbox" 
                className="w-4 h-4 text-primary-500 border-gray-300 rounded focus:ring-primary-500"
              />
              <span className="text-gray-600">Remember me</span>
            </label>
            <Link href="/forgot-password" className="text-secondary-500 hover:text-tertiary-500 font-medium">
              Forgot Password?
            </Link>
          </div>

          {/* Continue Button */}
          <button
            type="submit"
            className="w-full bg-primary-500 text-white py-3 px-4 rounded-lg font-medium hover:bg-primary-700 transition-colors mt-6"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}
