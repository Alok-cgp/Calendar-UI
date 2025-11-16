import { useState, useCallback, useMemo } from 'react';
import { CalendarView, CalendarState } from '@/types/calendar.types';
import {
  goToNextMonth,
  goToPreviousMonth,
  goToNextWeek,
  goToPreviousWeek,
  getCalendarGrid,
  getWeekDays,
} from '@/utils/date.utils';

interface UseCalendarReturn extends CalendarState {
  goToNext: () => void;
  goToPrevious: () => void;
  goToToday: () => void;
  setView: (view: CalendarView) => void;
  setSelectedDate: (date: Date | null) => void;
  calendarDays: Date[];
}

export const useCalendar = (
  initialDate: Date = new Date(),
  initialView: CalendarView = 'month'
): UseCalendarReturn => {
  const [state, setState] = useState<CalendarState>({
    currentDate: initialDate,
    view: initialView,
    selectedDate: null,
    selectedEvent: null,
  });

  // Navigate to next period (month or week)
  const goToNext = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentDate:
        prev.view === 'month'
          ? goToNextMonth(prev.currentDate)
          : goToNextWeek(prev.currentDate),
    }));
  }, []);

  // Navigate to previous period (month or week)
  const goToPrevious = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentDate:
        prev.view === 'month'
          ? goToPreviousMonth(prev.currentDate)
          : goToPreviousWeek(prev.currentDate),
    }));
  }, []);

  // Jump to today
  const goToToday = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentDate: new Date(),
    }));
  }, []);

  // Change view (month/week)
  const setView = useCallback((view: CalendarView) => {
    setState((prev) => ({
      ...prev,
      view,
    }));
  }, []);

  // Set selected date
  const setSelectedDate = useCallback((date: Date | null) => {
    setState((prev) => ({
      ...prev,
      selectedDate: date,
    }));
  }, []);

  // Get calendar days based on current view
  const calendarDays = useMemo(() => {
    if (state.view === 'month') {
      return getCalendarGrid(state.currentDate);
    } else {
      return getWeekDays(state.currentDate);
    }
  }, [state.currentDate, state.view]);

  return {
    ...state,
    goToNext,
    goToPrevious,
    goToToday,
    setView,
    setSelectedDate,
    calendarDays,
  };
};