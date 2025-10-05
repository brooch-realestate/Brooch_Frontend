import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-100 via-background to-secondary-100">
      <main className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-primary-500 mb-6">
            Welcome to Brooch
          </h1>
          <p className="text-xl text-secondary-700 mb-8">
            Real Estate Platform
          </p>
          <div className="flex gap-4 justify-center">
            <Link 
              href="/login"
              className="bg-primary-500 text-white px-8 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors"
            >
              Login to Your Account
            </Link>
            <Link 
              href="/user-type"
              className="bg-secondary-500 text-white px-8 py-3 rounded-lg font-medium hover:bg-secondary-700 transition-colors"
            >
              Create Account
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
