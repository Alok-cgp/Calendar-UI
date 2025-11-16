import React, { useCallback } from 'react';
import clsx from 'clsx';
import { CalendarCellProps } from '@/types/calendar.types';
import { formatDate } from '@/utils/date.utils';

export const CalendarCell: React.FC<CalendarCellProps> = React.memo(({
  date,
  events,
  isToday,
  isCurrentMonth,
  isSelected,
  onClick,
  onEventClick,
}) => {
  const dayNumber = date.getDate();
  const eventCount = events.length;

  const handleClick = useCallback(() => {
    onClick(date);
  }, [date, onClick]);

  const handleEventClick = useCallback(
    (event: React.MouseEvent, eventData: typeof events[0]) => {
      event.stopPropagation();
      onEventClick(eventData);
    },
    [onEventClick]
  );

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onClick(date);
      }
    },
    [date, onClick]
  );

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${formatDate(date, 'MMMM d, yyyy')}. ${eventCount} events.`}
      aria-pressed={isSelected}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={clsx(
        'border border-neutral-200 min-h-32 p-2 transition-colors cursor-pointer',
        'hover:bg-neutral-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
        isSelected && 'bg-primary-50 border-primary-300',
        !isCurrentMonth && 'bg-neutral-50'
      )}
    >
      <div className="flex justify-between items-start mb-1">
        {isToday ? (
          <span className="w-7 h-7 bg-primary-500 rounded-full text-white text-sm font-semibold flex items-center justify-center">
            {dayNumber}
          </span>
        ) : (
          <span
            className={clsx(
              'text-sm font-medium',
              isCurrentMonth ? 'text-neutral-900' : 'text-neutral-400'
            )}
          >
            {dayNumber}
          </span>
        )}
      </div>

      <div className="space-y-1 overflow-hidden">
        {events.slice(0, 3).map((event) => (
          <button
            key={event.id}
            onClick={(e) => handleEventClick(e, event)}
            className={clsx(
              'w-full text-left text-xs px-2 py-1 rounded truncate transition-opacity',
              'hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-primary-500'
            )}
            style={{ backgroundColor: event.color || '#3b82f6' }}
            title={event.title}
          >
            <span className="text-white font-medium">{event.title}</span>
          </button>
        ))}
        {eventCount > 3 && (
          <button
            onClick={handleClick}
            className="text-xs text-primary-600 hover:underline font-medium"
          >
            +{eventCount - 3} more
          </button>
        )}
      </div>
    </div>
  );
});

CalendarCell.displayName = 'CalendarCell';