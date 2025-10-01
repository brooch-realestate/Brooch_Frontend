import React from 'react';
import { BroochButton } from '../../components/ui/BroochComponents';
import Link from 'next/link';

export default function ComponentsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-100 via-background to-secondary-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-primary-300 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-primary-500">Brooch</Link>
            <nav className="flex gap-6">
              <Link href="/colors" className="text-secondary-700 hover:text-secondary-500 font-medium">
                Colors
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary-500 mb-4">
            Brooch Buttons
          </h1>
          <p className="text-xl text-secondary-700">
            Simple, themed button components
          </p>
        </div>

        {/* Button Demo */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-primary-500 mb-6">Button Variants</h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <BroochButton variant="primary">Primary Button</BroochButton>
            <BroochButton variant="secondary">Secondary Button</BroochButton>
            <BroochButton variant="tertiary">Tertiary Button</BroochButton>
            <BroochButton variant="accent">Accent Button</BroochButton>
          </div>
        </div>

        {/* Usage Example */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-xl font-semibold text-secondary-700 mb-4">Usage</h3>
          <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm">
            <pre>{`import { BroochButton } from '@/components/ui/BroochComponents';

<BroochButton variant="primary">
  Click Me
</BroochButton>`}</pre>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-12 text-center">
          <Link 
            href="/colors"
            className="text-primary-500 hover:text-primary-700 font-medium"
          >
            ← Back to Colors
          </Link>
        </div>
      </main>
    </div>
  );
}
