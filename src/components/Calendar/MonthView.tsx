import React, { useMemo } from 'react';
import { CalendarCell } from './CalendarCell';
import { CalendarEvent } from '@/types/calendar.types';
import { getEventsForDate, isSameDayUtil, isTodayUtil, isSameMonthUtil } from '@/utils';

interface MonthViewProps {
  currentDate: Date;
  calendarDays: Date[];
  events: CalendarEvent[];
  selectedDate: Date | null;
  onDateClick: (date: Date) => void;
  onEventClick: (event: CalendarEvent) => void;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const MonthView: React.FC<MonthViewProps> = ({
  currentDate,
  calendarDays,
  events,
  selectedDate,
  onDateClick,
  onEventClick,
}) => {
  // Memoize events by date for performance
  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    calendarDays.forEach((day) => {
      const dateKey = day.toISOString().split('T')[0];
      map.set(dateKey, getEventsForDate(events, day));
    });
    return map;
  }, [calendarDays, events]);

  return (
    <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden">
      {/* Weekday Headers */}
      <div className="grid grid-cols-7 bg-neutral-100 border-b border-neutral-200">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="py-3 text-center text-sm font-semibold text-neutral-700"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7">
        {calendarDays.map((day, index) => {
          const dateKey = day.toISOString().split('T')[0];
          const dayEvents = eventsByDate.get(dateKey) || [];
          const isToday = isTodayUtil(day);
          const isCurrentMonth = isSameMonthUtil(day, currentDate);
          const isSelected = selectedDate ? isSameDayUtil(day, selectedDate) : false;

          return (
            <CalendarCell
              key={`${dateKey}-${index}`}
              date={day}
              events={dayEvents}
              isToday={isToday}
              isCurrentMonth={isCurrentMonth}
              isSelected={isSelected}
              onClick={onDateClick}
              onEventClick={onEventClick}
            />
          );
        })}
      </div>
    </div>
  );
};