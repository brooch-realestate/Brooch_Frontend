import Image from 'next/image';

export default function AuthFlowLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Side - Form Container */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Brooch Logo */}
          <div className="text-left mb-8">
            <Image 
              src="/Brooch logo.png" 
              alt="Brooch Logo" 
              width={120} 
              height={40}
              className="h-10 w-auto mx-auto"
            />
          </div>
          
          {/* Form Content (children) */}
          <div className="bg-white">
            {children}
          </div>
        </div>
      </div>

      {/* Right Side - Background Image */}
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center ">
        <div className="w-full h-full max-h-[800px] relative">
          <Image 
            src="/login-background.png" 
            alt="Brooch Background" 
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>
    </div>
  );
}
