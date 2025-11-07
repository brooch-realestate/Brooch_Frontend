'use client';

import { useState, useRef, useEffect } from 'react';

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
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState<'min' | 'max' | null>(null);

  // Generate random tower heights for skyline effect
  const towerCount = 60;
  const towerHeights = useRef<number[]>(
    Array.from({ length: towerCount }, () => Math.random() * 40 + 20)
  ).current;

  // Calculate positions as percentages
  const minPercent = ((value[0] - min) / (max - min)) * 100;
  const maxPercent = ((value[1] - min) / (max - min)) * 100;

  const handleMouseDown = (thumb: 'min' | 'max') => (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(thumb);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    const newValue = min + (percent / 100) * (max - min);
    const steppedValue = Math.round(newValue / step) * step;

    if (isDragging === 'min') {
      const clampedValue = Math.min(steppedValue, value[1] - step);
      onValueChange([Math.max(min, clampedValue), value[1]]);
    } else {
      const clampedValue = Math.max(steppedValue, value[0] + step);
      onValueChange([value[0], Math.min(max, clampedValue)]);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(null);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging || !containerRef.current) return;

    const touch = e.touches[0];
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(touch.clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    const newValue = min + (percent / 100) * (max - min);
    const steppedValue = Math.round(newValue / step) * step;

    if (isDragging === 'min') {
      const clampedValue = Math.min(steppedValue, value[1] - step);
      onValueChange([Math.max(min, clampedValue), value[1]]);
    } else {
      const clampedValue = Math.max(steppedValue, value[0] + step);
      onValueChange([value[0], Math.min(max, clampedValue)]);
    }
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchmove', handleTouchMove);
      document.addEventListener('touchend', handleMouseUp);

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        document.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener('touchend', handleMouseUp);
      };
    }
  }, [isDragging, value]);

  return (
    <div className="relative py-4">
      {/* Towers Container */}
      <div
        ref={containerRef}
        className="relative h-16 cursor-pointer select-none"
        style={{ touchAction: 'none' }}
      >
        {/* Tower Bars */}
        <div className="absolute bottom-0 left-0 right-0 flex h-full">
          {towerHeights.map((height, index) => {
            const towerPercent = (index / (towerCount - 1)) * 100;
            const isActive = towerPercent >= minPercent && towerPercent <= maxPercent;

            return (
              <div
                key={index}
                className="flex-1 transition-colors duration-150"
                style={{
                  height: `${height}%`,
                  backgroundColor: isActive ? '#74006F' : '#E5E7EB',
                  alignSelf: 'flex-end',
                }}
              />
            );
          })}
        </div>

        {/* Min Thumb (Left) */}
        <div
          className="absolute bottom-[-12px] transform -translate-x-1/2 cursor-grab active:cursor-grabbing"
          style={{ left: `${minPercent}%` }}
          onMouseDown={handleMouseDown('min')}
          onTouchStart={(e) => {
            e.preventDefault();
            setIsDragging('min');
          }}
        >
          <div className="w-5 h-5 rounded-full bg-primary-500 shadow-md" />
        </div>

        {/* Max Thumb (Right) */}
        <div
          className="absolute bottom-[-12px] transform -translate-x-1/2 cursor-grab active:cursor-grabbing"
          style={{ left: `${maxPercent}%` }}
          onMouseDown={handleMouseDown('max')}
          onTouchStart={(e) => {
            e.preventDefault();
            setIsDragging('max');
          }}
        >
          <div className="w-5 h-5 rounded-full bg-primary-500 shadow-md" />
        </div>
      </div>
    </div>
  );
}
