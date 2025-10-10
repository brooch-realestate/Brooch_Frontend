import Image from 'next/image';
import AuthRightSideContent from '@/components/auth/AuthRightSideContent';

export default function AuthFlowLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Side - Form Container */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-xl">
          {/* Brooch Logo */}
          <div className="text-left mb-8 w-full">
            <Image 
              src="/Brooch logo.png" 
              alt="Brooch Logo" 
              width={120} 
              height={40}
              className="h-15 w-auto" 
            />
          </div>
          
          {/* Form Content (children) */}
          <div className="bg-white">
            {children}
          </div>
        </div>
      </div>

      {/* Right Side - Background Image with Overlay Content */}
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center relative">
        <div className="w-full h-full max-h-[600px] lg:max-h-[700px] xl:max-h-[800px] 2xl:max-h-[850px] relative">
          <Image 
            src="/login-background.png" 
            alt="Brooch Background" 
            fill
            className="object-contain"
            priority
          />
          
          {/* Overlay Content */}
          <div className="absolute inset-0 z-10">
            <AuthRightSideContent />
          </div>
        </div>
      </div>
    </div>
  );
}
