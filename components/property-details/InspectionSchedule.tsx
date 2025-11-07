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
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-4">
        Inspection Details
      </h3>

      {/* Live Inspection */}
      <div className="mb-4">
        <p className="text-sm font-semibold text-gray-700 mb-2">
          Live Inspection
        </p>
        <div className="flex flex-wrap gap-2 mb-3">
          {days.map((day, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-primary-50 text-primary-600 text-sm font-medium rounded"
            >
              {day}
            </span>
          ))}
        </div>
        <p className="text-sm text-gray-600">{time}</p>
      </div>

      {/* Schedule Viewing Button */}
      <Button
        onClick={onSchedule}
        className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-6"
      >
        Schedule a Viewing
      </Button>
    </div>
  );
}
