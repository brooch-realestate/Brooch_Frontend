'use client';

interface PriceInputFieldsProps {
  fromValue: number;
  toValue: number;
  onFromChange: (value: number) => void;
  onToChange: (value: number) => void;
}

export default function PriceInputFields({
  fromValue,
  toValue,
  onFromChange,
  onToChange,
}: PriceInputFieldsProps) {
  const formatNumberWithCommas = (num: number): string => {
    return num.toLocaleString('en-US');
  };

  const parseNumberFromInput = (value: string): number => {
    const numStr = value.replace(/,/g, '');
    const parsed = parseInt(numStr, 10);
    return isNaN(parsed) ? 0 : parsed;
  };

  return (
    <div className="grid grid-cols-2 gap-3">
      <div>
        <label className="block text-xs text-gray-600 mb-1.5">From</label>
        <input
          type="text"
          value={formatNumberWithCommas(fromValue)}
          onChange={(e) => onFromChange(parseNumberFromInput(e.target.value))}
          placeholder="1,000,000"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
        />
      </div>
      <div>
        <label className="block text-xs text-gray-600 mb-1.5">To</label>
        <input
          type="text"
          value={formatNumberWithCommas(toValue)}
          onChange={(e) => onToChange(parseNumberFromInput(e.target.value))}
          placeholder="5,000,000"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
        />
      </div>
    </div>
  );
}
