'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';

interface InspectionScheduleProps {
  days: string[];
  time: string;
  onSchedule?: () => void;
}

export default function InspectionSchedule({
  days,
  time,
  onSchedule,
}: InspectionScheduleProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 mt-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">
        Inspection Detail
      </h2>

      {/* Live Inspection */}
      <div className="mb-4">
        <p className="text-sm text-gray-600 mb-3">
          Live inspection only available on:
        </p>
        <div className="flex flex-wrap gap-2 mb-3">
          {days.map((day, index) => (
            <span
              key={index}
              className="px-4 py-2 bg-primary-50 text-primary-600 text-sm font-medium rounded-lg"
            >
              {day}
            </span>
          ))}
        </div>
        <p className="text-gray-700 font-medium">{time}</p>
      </div>

      {/* Schedule Viewing Button */}
      <Button
        onClick={onSchedule}
        className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 mt-2"
      >
        Schedule viewing
      </Button>
    </div>
  );
}
