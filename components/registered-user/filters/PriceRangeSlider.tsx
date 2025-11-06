'use client';

import { Slider } from '@/components/ui/slider';

interface PriceRangeSliderProps {
  value: [number, number];
  onValueChange: (value: [number, number]) => void;
  min?: number;
  max?: number;
  step?: number;
}

export default function PriceRangeSlider({
  value,
  onValueChange,
  min = 0,
  max = 100000000,
  step = 100000,
}: PriceRangeSliderProps) {
  return (
    <div className="relative">
      {/* City Skyline Background */}
      <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none">
        <svg
          viewBox="0 0 400 60"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          {/* Light gray buildings in background */}
          <g fill="#E5E7EB">
            <rect x="0" y="35" width="30" height="25" />
            <rect x="35" y="25" width="25" height="35" />
            <rect x="65" y="40" width="20" height="20" />
            <rect x="90" y="30" width="28" height="30" />
            <rect x="123" y="38" width="22" height="22" />
            <rect x="150" y="20" width="30" height="40" />
            <rect x="185" y="35" width="25" height="25" />
            <rect x="215" y="28" width="32" height="32" />
            <rect x="252" y="40" width="20" height="20" />
            <rect x="277" y="32" width="26" height="28" />
            <rect x="308" y="38" width="24" height="22" />
            <rect x="337" y="30" width="28" height="30" />
            <rect x="370" y="42" width="30" height="18" />
          </g>

          {/* Purple/Primary buildings in foreground */}
          <g fill="#74006F" opacity="0.9">
            <rect x="45" y="15" width="18" height="45" />
            <rect x="68" y="20" width="15" height="40" />
            <rect x="88" y="10" width="20" height="50" />
            <rect x="113" y="18" width="16" height="42" />
            <rect x="134" y="8" width="22" height="52" />
            <rect x="161" y="15" width="18" height="45" />
            <rect x="184" y="5" width="24" height="55" />
            <rect x="213" y="12" width="20" height="48" />
            <rect x="238" y="18" width="17" height="42" />
            <rect x="260" y="8" width="21" height="52" />
            <rect x="286" y="15" width="19" height="45" />
            <rect x="310" y="20" width="16" height="40" />
            <rect x="331" y="10" width="23" height="50" />
          </g>
        </svg>
      </div>

      {/* Slider */}
      <div className="relative pt-4 pb-2 px-2">
        <Slider
          value={value}
          onValueChange={onValueChange}
          min={min}
          max={max}
          step={step}
          minStepsBetweenThumbs={1}
          className="relative z-10"
        />
      </div>
    </div>
  );
}
