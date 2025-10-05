import Link from 'next/link';
import Image from 'next/image';

export default function UserTypePage() {
  return (
    <>
      {/* Header */}
      <div className="text-left mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Who are you?
        </h1>
        <p className="text-gray-600">
          Before we begin we need some small details.
        </p>
      </div>

      {/* User Type Options */}
      <div className="space-y-4 mb-8">
        <Link 
          href="/account-creation?type=buyer"
          className="w-full block p-6 border-2 border-gray-200 rounded-xl hover:border-primary-500 hover:bg-primary-50 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-tertiary-100 rounded-full flex items-center justify-center group-hover:bg-primary-200 transition-colors">
              <Image 
                src="/user-type-icon1.svg" 
                alt="Property Icon" 
                width={24} 
                height={24}
                className="w-6 h-6"
              />
            </div>
            <div className="text-left">
              <h3 className="text-lg font-semibold text-gray-800 group-hover:text-primary-700">
                I'm looking for property
              </h3>
              <p className="text-gray-600 text-sm">
                Browse, search homes, apartments, and lands you love.
              </p>
            </div>
          </div>
        </Link>

        <Link 
          href="/account-creation?type=seller"
          className="w-full block p-6 border-2 border-gray-200 rounded-xl hover:border-secondary-500 hover:bg-secondary-50 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center group-hover:bg-secondary-200 transition-colors">
              <span className="text-2xl">🏘️</span>
            </div>
            <div className="text-left">
              <h3 className="text-lg font-semibold text-gray-800 group-hover:text-secondary-700">
                Property Seller
              </h3>
              <p className="text-gray-600 text-sm">
                Ready to sell your property
              </p>
            </div>
          </div>
        </Link>

        <Link 
          href="/account-creation?type=agent"
          className="w-full block p-6 border-2 border-gray-200 rounded-xl hover:border-tertiary-500 hover:bg-tertiary-50 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-tertiary-100 rounded-lg flex items-center justify-center group-hover:bg-tertiary-200 transition-colors">
              <span className="text-2xl">👔</span>
            </div>
            <div className="text-left">
              <h3 className="text-lg font-semibold text-gray-800 group-hover:text-tertiary-700">
                Real Estate Agent
              </h3>
              <p className="text-gray-600 text-sm">
                Professional real estate services
              </p>
            </div>
          </div>
        </Link>
      </div>

      {/* Footer */}
      <div className="text-center">
        <p className="text-gray-600">
          Already have an account?{' '}
          <Link href="/login" className="text-primary-500 font-medium hover:text-primary-700">
            Sign in
          </Link>
        </p>
      </div>
    </>
  );
}
