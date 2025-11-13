'use client';

interface FaqFiltersProps {
  selected?: string;
  onChange?: (tab: string) => void;
}

export default function FaqFilters({ selected = 'All', onChange }: FaqFiltersProps) {
  const tabs = ['All', 'Overview'];

  return (
    <div className="bg-white rounded-2xl p-3 md:p-4 mb-6">
      <div className="flex items-center gap-3">
        {tabs.map((tab) => {
          const active = tab === selected;
          return (
            <button
              key={tab}
              onClick={() => onChange?.(tab)}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                active
                  ? 'bg-primary-500 text-white'
                  : 'bg-white border border-gray-200 text-gray-700'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>
    </div>
  );
}
