import React, { useMemo } from 'react';
import { CalendarEvent } from '@/types/calendar.types';
import { getDayName, formatDate, getHours, getMinutes, isTodayUtil } from '@/utils/date.utils';
import { getEventsForDate, calculateEventLayout } from '@/utils/event.utils';
import clsx from 'clsx';

interface WeekViewProps {
  calendarDays: Date[];
  events: CalendarEvent[];
  onEventClick: (event: CalendarEvent) => void;
  onTimeSlotClick: (date: Date, hour: number) => void;
}

const HOURS = Array.from({ length: 24 }, (_, i) => i);

export const WeekView: React.FC<WeekViewProps> = ({
  calendarDays,
  events,
  onEventClick,
  onTimeSlotClick,
}) => {
  // Group events by day
  const eventsByDay = useMemo(() => {
    return calendarDays.map((day) => ({
      day,
      events: getEventsForDate(events, day),
    }));
  }, [calendarDays, events]);

  const formatHour = (hour: number): string => {
    if (hour === 0) return '12 AM';
    if (hour < 12) return `${hour} AM`;
    if (hour === 12) return '12 PM';
    return `${hour - 12} PM`;
  };

  const getEventPosition = (event: CalendarEvent) => {
    const startHour = getHours(event.startDate);
    const startMinute = getMinutes(event.startDate);
    const endHour = getHours(event.endDate);
    const endMinute = getMinutes(event.endDate);

    const top = (startHour + startMinute / 60) * 60; // 60px per hour
    const duration = (endHour + endMinute / 60) - (startHour + startMinute / 60);
    const height = Math.max(duration * 60, 30); // Minimum 30px height

    return { top, height };
  };

  return (
    <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
      {/* Header with days */}
      <div className="grid grid-cols-8 border-b border-neutral-200 sticky top-0 bg-white z-10">
        <div className="py-3 px-2 text-sm font-semibold text-neutral-700 border-r border-neutral-200">
          Time
        </div>
        {calendarDays.map((day) => {
          const isToday = isTodayUtil(day);
          return (
            <div
              key={day.toISOString()}
              className={clsx(
                'py-3 px-2 text-center border-r border-neutral-200 last:border-r-0',
                isToday && 'bg-primary-50'
              )}
            >
              <div className="text-xs text-neutral-600">{getDayName(day, true)}</div>
              <div
                className={clsx(
                  'text-lg font-semibold',
                  isToday ? 'text-primary-600' : 'text-neutral-900'
                )}
              >
                {day.getDate()}
              </div>
            </div>
          );
        })}
      </div>

      {/* Time grid */}
      <div className="overflow-auto max-h-[600px]">
        <div className="grid grid-cols-8">
          {/* Time column */}
          <div className="border-r border-neutral-200">
            {HOURS.map((hour) => (
              <div
                key={hour}
                className="h-15 border-b border-neutral-200 px-2 py-1 text-xs text-neutral-600"
              >
                {formatHour(hour)}
              </div>
            ))}
          </div>

          {/* Day columns */}
          {eventsByDay.map(({ day, events: dayEvents }) => (
            <div
              key={day.toISOString()}
              className="border-r border-neutral-200 last:border-r-0 relative"
            >
              {/* Hour slots */}
              {HOURS.map((hour) => (
                <button
                  key={hour}
                  onClick={() => onTimeSlotClick(day, hour)}
                  className="w-full h-15 border-b border-neutral-200 hover:bg-primary-50 transition-colors text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-500"
                  aria-label={`${formatDate(day)} at ${formatHour(hour)}`}
                />
              ))}

              {/* Events overlay */}
              {dayEvents.map((event) => {
                const { top, height } = getEventPosition(event);
                const { left, width } = calculateEventLayout(event, dayEvents);

                return (
                  <button
                    key={event.id}
                    onClick={() => onEventClick(event)}
                    className="absolute rounded px-2 py-1 text-xs text-white font-medium overflow-hidden transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    style={{
                      top: `${top}px`,
                      height: `${height}px`,
                      left: `${left}%`,
                      width: `${width}%`,
                      backgroundColor: event.color || '#3b82f6',
                    }}
                    title={event.title}
                  >
                    <div className="font-semibold truncate">{event.title}</div>
                    {height > 40 && (
                      <div className="text-xs opacity-90 truncate">
                        {formatDate(event.startDate, 'h:mm a')}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};