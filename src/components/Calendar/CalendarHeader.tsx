import React from 'react';
import { Button } from '@/components/primitives';
import { getMonthName, getYear } from '@/utils/date.utils';
import { CalendarView } from '@/types/calendar.types';

interface CalendarHeaderProps {
  currentDate: Date;
  view: CalendarView;
  onPrevious: () => void;
  onNext: () => void;
  onToday: () => void;
  onViewChange: (view: CalendarView) => void;
}

export const CalendarHeader: React.FC<CalendarHeaderProps> = ({
  currentDate,
  view,
  onPrevious,
  onNext,
  onToday,
  onViewChange,
}) => {
  const monthName = getMonthName(currentDate);
  const year = getYear(currentDate);

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
      {/* Title */}
      <div>
        <h2 className="text-2xl font-bold text-neutral-900">
          {monthName} {year}
        </h2>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2 flex-wrap">
        {/* Navigation */}
        <div className="flex items-center gap-1 bg-neutral-100 rounded-lg p-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={onPrevious}
            aria-label="Previous period"
            className="!px-2 !py-1"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M15 19l-7-7 7-7" />
            </svg>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onToday}
            className="!px-3 !py-1"
          >
            Today
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onNext}
            aria-label="Next period"
            className="!px-2 !py-1"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M9 5l7 7-7 7" />
            </svg>
          </Button>
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-1 bg-neutral-100 rounded-lg p-1">
          <Button
            variant={view === 'month' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => onViewChange('month')}
            className="!px-3 !py-1"
          >
            Month
          </Button>
          <Button
            variant={view === 'week' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => onViewChange('week')}
            className="!px-3 !py-1"
          >
            Week
          </Button>
        </div>
      </div>
    </div>
  );
};