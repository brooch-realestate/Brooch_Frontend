'use client';

interface PropertyTypePillsProps {
  selectedTypes: string[];
  onToggle: (type: string) => void;
}

const propertyTypes = ['Studio', '1RK', '1BHK', '2BHK', '3BHK', '4BHK', '4BHK+'];

export default function PropertyTypePills({
  selectedTypes,
  onToggle,
}: PropertyTypePillsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {propertyTypes.map((type) => {
        const isSelected = selectedTypes.includes(type);
        return (
          <button
            key={type}
            onClick={() => onToggle(type)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              isSelected
                ? 'bg-primary-500 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:border-primary-500 hover:text-primary-500'
            }`}
          >
            {type}
          </button>
        );
      })}
    </div>
  );
}
