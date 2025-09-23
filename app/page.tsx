import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-100 via-secondary-100 to-tertiary-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-primary-300 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-primary-500">Brooch</h1>
            <nav className="flex gap-6">
              <Link href="/colors" className="text-secondary-700 hover:text-secondary-500 font-medium">
                Colors
              </Link>
              <Link href="/components" className="text-secondary-700 hover:text-secondary-500 font-medium">
                Components
              </Link>
              <a href="#features" className="text-secondary-700 hover:text-secondary-500 font-medium">
                Features
              </a>
              <a href="#about" className="text-secondary-700 hover:text-secondary-500 font-medium">
                About
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-primary-500 mb-6">
            Welcome to Brooch
          </h2>
          <p className="text-xl text-secondary-700 mb-8 max-w-2xl mx-auto">
            Experience our beautiful color system in action. This project showcases 
            the complete Brooch color palette with royal purple, teal, sun gold, and blush pink.
          </p>
          <div className="flex gap-4 justify-center">
            <Link 
              href="/colors"
              className="bg-primary-500 text-white px-8 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-lg"
            >
              Explore Colors
            </Link>
            <Link
              href="/components"
              className="bg-tertiary-500 text-black px-8 py-3 rounded-lg font-medium hover:bg-tertiary-700 transition-colors shadow-lg"
            >
              View Components
            </Link>
          </div>
        </div>

        {/* Color Preview Cards */}
        <section id="features" className="mb-16">
          <h3 className="text-3xl font-bold text-primary-500 text-center mb-12">Color Palette</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border-l-4 border-primary-500">
              <div className="bg-primary-500 h-32"></div>
              <div className="p-6">
                <h4 className="text-xl font-semibold text-primary-500 mb-2">Royal Purple</h4>
                <p className="text-gray-600">#74006F</p>
                <p className="text-sm text-gray-500 mt-2">Primary brand color representing elegance and luxury</p>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border-l-4 border-secondary-500">
              <div className="bg-secondary-500 h-32"></div>
              <div className="p-6">
                <h4 className="text-xl font-semibold text-secondary-500 mb-2">Teal</h4>
                <p className="text-gray-600">#1b7979</p>
                <p className="text-sm text-gray-500 mt-2">Secondary color providing calm and balance</p>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border-l-4 border-tertiary-500">
              <div className="bg-tertiary-500 h-32"></div>
              <div className="p-6">
                <h4 className="text-xl font-semibold text-tertiary-700 mb-2">Sun Gold</h4>
                <p className="text-gray-600">#f2c75b</p>
                <p className="text-sm text-gray-500 mt-2">Tertiary color adding warmth and energy</p>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border-l-4 border-accent-500">
              <div className="bg-accent-500 h-32"></div>
              <div className="p-6">
                <h4 className="text-xl font-semibold text-accent-700 mb-2">Blush Pink</h4>
                <p className="text-gray-600">#fcdf3</p>
                <p className="text-sm text-gray-500 mt-2">Accent color for highlights and special elements</p>
              </div>
            </div>
          </div>
        </section>

        {/* Usage Instructions */}
        <section id="about" className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-primary-500 mb-6">How to Use</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-semibold text-secondary-700 mb-3">Tailwind Classes</h4>
              <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm">
                <div className="mb-2">bg-primary-500</div>
                <div className="mb-2">text-secondary-700</div>
                <div className="mb-2">border-tertiary-500</div>
                <div>hover:bg-accent-300</div>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-secondary-700 mb-3">CSS Variables</h4>
              <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm">
                <div className="mb-2">var(--royal-purple-primary-500)</div>
                <div className="mb-2">var(--teal-secondary-60)</div>
                <div className="mb-2">var(--sun-gold-tertiary-80)</div>
                <div>var(--blush-pink-accent-80)</div>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <Link 
              href="/colors" 
              className="inline-flex items-center text-primary-500 hover:text-primary-700 font-medium"
            >
              View complete color palette →
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-primary-500 text-white py-8 mt-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="mb-4">&copy; 2025 Brooch. Built with Next.js and Tailwind CSS.</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="hover:text-tertiary-500 transition-colors">GitHub</a>
            <a href="#" className="hover:text-tertiary-500 transition-colors">Documentation</a>
            <a href="#" className="hover:text-tertiary-500 transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
