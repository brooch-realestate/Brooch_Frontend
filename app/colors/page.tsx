import React from 'react';

export default function ColorsPage() {
  const colorGroups = [
    {
      name: 'Primary - Royal Purple',
      colors: [
        { name: 'primary-100', value: '#EBCDEE', class: 'bg-primary-100' },
        { name: 'primary-300', value: '#9B3696', class: 'bg-primary-300' },
        { name: 'primary-500', value: '#74006F', class: 'bg-primary-500' },
        { name: 'primary-700', value: '#5E005A', class: 'bg-primary-700' },
        { name: 'primary-900', value: '#4A0046', class: 'bg-primary-900' },
      ]
    },
    {
      name: 'Secondary - Teal',
      colors: [
        { name: 'secondary-100', value: '#d5f0f0', class: 'bg-secondary-100' },
        { name: 'secondary-300', value: '#5Bafaf', class: 'bg-secondary-300' },
        { name: 'secondary-500', value: '#1b7979', class: 'bg-secondary-500' },
        { name: 'secondary-700', value: '#166060', class: 'bg-secondary-700' },
        { name: 'secondary-900', value: '#0f4c4c', class: 'bg-secondary-900' },
      ]
    },
    {
      name: 'Tertiary - Sun Gold',
      colors: [
        { name: 'tertiary-100', value: '#FFF5DD', class: 'bg-tertiary-100' },
        { name: 'tertiary-300', value: '#F8DC95', class: 'bg-tertiary-300' },
        { name: 'tertiary-500', value: '#f2c75b', class: 'bg-tertiary-500' },
        { name: 'tertiary-700', value: '#D2A84A', class: 'bg-tertiary-700' },
        { name: 'tertiary-900', value: '#B5913F', class: 'bg-tertiary-900' },
      ]
    },
    {
      name: 'Accent - Blush Pink',
      colors: [
        { name: 'accent-100', value: '#FFF4FB', class: 'bg-accent-100' },
        { name: 'accent-300', value: '#FFE0F7', class: 'bg-accent-300' },
        { name: 'accent-500', value: '#fcdf3', class: 'bg-accent-500' },
        { name: 'accent-700', value: '#E5ADD8', class: 'bg-accent-700' },
        { name: 'accent-900', value: '#D39DCB', class: 'bg-accent-900' },
      ]
    }
  ];

  const mainColors = [
    { name: 'Royal Purple', value: '#74006F', class: 'bg-primary-500' },
    { name: 'Teal', value: '#1b7979', class: 'bg-secondary-500' },
    { name: 'Sun Gold', value: '#f2c75b', class: 'bg-tertiary-500' },
    { name: 'Blush Pink', value: '#fcdf3', class: 'bg-accent-500' },
  ];

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-foreground mb-8 text-center">
          Brooch Color System
        </h1>
        
        {/* Main Colors */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-6">Main Colors</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mainColors.map((color) => (
              <div key={color.name} className="bg-white rounded-lg shadow-md overflow-hidden border">
                <div className={`${color.class} h-32 w-full`}></div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800">{color.name}</h3>
                  <p className="text-sm text-gray-600 font-mono">{color.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{color.class}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Color Groups */}
        {colorGroups.map((group) => (
          <section key={group.name} className="mb-12">
            <h2 className="text-2xl font-semibold text-foreground mb-6">{group.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {group.colors.map((color) => (
                <div key={color.name} className="bg-white rounded-lg shadow-md overflow-hidden border">
                  <div className={`${color.class} h-24 w-full`}></div>
                  <div className="p-3">
                    <h4 className="font-medium text-gray-800 text-sm">{color.name}</h4>
                    <p className="text-xs text-gray-600 font-mono">{color.value}</p>
                    <p className="text-xs text-gray-500 mt-1">{color.class}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Usage Examples */}
        <section className="mt-16">
          <h2 className="text-2xl font-semibold text-foreground mb-6">Usage Examples</h2>
          <div className="grid gap-6">
            
            {/* Button Examples */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold mb-4">Buttons</h3>
              <div className="flex flex-wrap gap-4">
                <button className="bg-primary-500 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                  Primary Button
                </button>
                <button className="bg-secondary-500 text-white px-6 py-2 rounded-lg hover:bg-secondary-700 transition-colors">
                  Secondary Button
                </button>
                <button className="bg-tertiary-500 text-black px-6 py-2 rounded-lg hover:bg-tertiary-700 transition-colors">
                  Tertiary Button
                </button>
                <button className="bg-accent-500 text-black px-6 py-2 rounded-lg hover:bg-accent-700 transition-colors">
                  Accent Button
                </button>
              </div>
            </div>

            {/* Card Examples */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold mb-4">Cards</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-primary-100 border-l-4 border-primary-500 p-4 rounded-lg">
                  <h4 className="font-semibold text-primary-900">Primary Card</h4>
                  <p className="text-primary-700 text-sm">Using primary color scheme</p>
                </div>
                <div className="bg-secondary-100 border-l-4 border-secondary-500 p-4 rounded-lg">
                  <h4 className="font-semibold text-secondary-900">Secondary Card</h4>
                  <p className="text-secondary-700 text-sm">Using secondary color scheme</p>
                </div>
                <div className="bg-tertiary-100 border-l-4 border-tertiary-500 p-4 rounded-lg">
                  <h4 className="font-semibold text-tertiary-900">Tertiary Card</h4>
                  <p className="text-tertiary-700 text-sm">Using tertiary color scheme</p>
                </div>
                <div className="bg-accent-100 border-l-4 border-accent-500 p-4 rounded-lg">
                  <h4 className="font-semibold text-accent-900">Accent Card</h4>
                  <p className="text-accent-700 text-sm">Using accent color scheme</p>
                </div>
              </div>
            </div>
            
          </div>
        </section>
      </div>
    </div>
  );
}
