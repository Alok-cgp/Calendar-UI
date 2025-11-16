import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameDay,
  isSameMonth,
  isToday,
  addMonths,
  subMonths,
  startOfDay,
  endOfDay,
  addWeeks,
  subWeeks,
  startOfWeek as dateFnsStartOfWeek,
} from 'date-fns';

/**
 * Checks if two dates fall on the same day (ignores time)
 */
export const isSameDayUtil = (date1: Date, date2: Date): boolean => {
  return isSameDay(date1, date2);
};

/**
 * Checks if a date is today
 */
export const isTodayUtil = (date: Date): boolean => {
  return isToday(date);
};

/**
 * Checks if a date is in the same month as another date
 */
export const isSameMonthUtil = (date: Date, compareDate: Date): boolean => {
  return isSameMonth(date, compareDate);
};

/**
 * Gets the calendar grid (42 cells) for month view
 * Includes days from previous and next months to fill the grid
 */
export const getCalendarGrid = (date: Date): Date[] => {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 0 }); // Sunday
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 0 });

  const days: Date[] = [];
  let currentDay = startDate;

  while (currentDay <= endDate) {
    days.push(currentDay);
    currentDay = addDays(currentDay, 1);
  }

  // Ensure we always have 42 cells (6 weeks)
  while (days.length < 42) {
    days.push(addDays(days[days.length - 1], 1));
  }

  return days;
};

/**
 * Gets all days in a week starting from the given date
 */
export const getWeekDays = (date: Date): Date[] => {
  const weekStart = dateFnsStartOfWeek(date, { weekStartsOn: 0 });
  const days: Date[] = [];

  for (let i = 0; i < 7; i++) {
    days.push(addDays(weekStart, i));
  }

  return days;
};

/**
 * Formats a date to display format
 */
export const formatDate = (date: Date, formatStr: string = 'MMM d, yyyy'): string => {
  return format(date, formatStr);
};

/**
 * Formats time to display format
 */
export const formatTime = (date: Date): string => {
  return format(date, 'h:mm a');
};

/**
 * Gets the month name
 */
export const getMonthName = (date: Date): string => {
  return format(date, 'MMMM');
};

/**
 * Gets the year
 */
export const getYear = (date: Date): number => {
  return date.getFullYear();
};

/**
 * Gets day of week name
 */
export const getDayName = (date: Date, short: boolean = false): string => {
  return format(date, short ? 'EEE' : 'EEEE');
};

/**
 * Navigates to next month
 */
export const goToNextMonth = (date: Date): Date => {
  return addMonths(date, 1);
};

/**
 * Navigates to previous month
 */
export const goToPreviousMonth = (date: Date): Date => {
  return subMonths(date, 1);
};

/**
 * Navigates to next week
 */
export const goToNextWeek = (date: Date): Date => {
  return addWeeks(date, 1);
};

/**
 * Navigates to previous week
 */
export const goToPreviousWeek = (date: Date): Date => {
  return subWeeks(date, 1);
};

/**
 * Gets start of day
 */
export const getStartOfDay = (date: Date): Date => {
  return startOfDay(date);
};

/**
 * Gets end of day
 */
export const getEndOfDay = (date: Date): Date => {
  return endOfDay(date);
};

/**
 * Creates a date with specific time
 */
export const setDateTime = (date: Date, hours: number, minutes: number = 0): Date => {
  const newDate = new Date(date);
  newDate.setHours(hours, minutes, 0, 0);
  return newDate;
};

/**
 * Gets hours from date
 */
export const getHours = (date: Date): number => {
  return date.getHours();
};

/**
 * Gets minutes from date
 */
export const getMinutes = (date: Date): number => {
  return date.getMinutes();
};

/**
 * Calculates the number of days between two dates
 */
export const daysBetween = (start: Date, end: Date): number => {
  const msPerDay = 1000 * 60 * 60 * 24;
  const startMs = startOfDay(start).getTime();
  const endMs = startOfDay(end).getTime();
  return Math.floor((endMs - startMs) / msPerDay);
};

/**
 * Checks if a date is between two other dates
 */
export const isDateBetween = (date: Date, start: Date, end: Date): boolean => {
  return date >= start && date <= end;
};