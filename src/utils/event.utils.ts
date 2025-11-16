import { CalendarEvent } from '@/types/calendar.types';
import { isDateBetween, getStartOfDay, getEndOfDay } from './date.utils';

/**
 * Gets events for a specific date
 */
export const getEventsForDate = (events: CalendarEvent[], date: Date): CalendarEvent[] => {
  return events.filter((event) => {
    const eventStart = getStartOfDay(event.startDate);
    const eventEnd = getEndOfDay(event.endDate);
    const targetDate = getStartOfDay(date);

    return isDateBetween(targetDate, eventStart, eventEnd);
  });
};

/**
 * Gets events for a specific week
 */
export const getEventsForWeek = (events: CalendarEvent[], weekDays: Date[]): CalendarEvent[] => {
  const weekStart = getStartOfDay(weekDays[0]);
  const weekEnd = getEndOfDay(weekDays[weekDays.length - 1]);

  return events.filter((event) => {
    const eventStart = event.startDate;
    const eventEnd = event.endDate;

    return (
      isDateBetween(eventStart, weekStart, weekEnd) ||
      isDateBetween(eventEnd, weekStart, weekEnd) ||
      (eventStart <= weekStart && eventEnd >= weekEnd)
    );
  });
};

/**
 * Sorts events by start time
 */
export const sortEventsByStartTime = (events: CalendarEvent[]): CalendarEvent[] => {
  return [...events].sort((a, b) => a.startDate.getTime() - b.startDate.getTime());
};

/**
 * Generates a unique event ID
 */
export const generateEventId = (): string => {
  return `evt-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Validates event data
 */
export const validateEvent = (event: Partial<CalendarEvent>): string[] => {
  const errors: string[] = [];

  if (!event.title || event.title.trim() === '') {
    errors.push('Title is required');
  }

  if (event.title && event.title.length > 100) {
    errors.push('Title must be less than 100 characters');
  }

  if (!event.startDate) {
    errors.push('Start date is required');
  }

  if (!event.endDate) {
    errors.push('End date is required');
  }

  if (event.startDate && event.endDate && event.endDate < event.startDate) {
    errors.push('End date must be after start date');
  }

  if (event.description && event.description.length > 500) {
    errors.push('Description must be less than 500 characters');
  }

  return errors;
};

/**
 * Gets default event colors
 */
export const EVENT_COLORS = [
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Green', value: '#10b981' },
  { name: 'Yellow', value: '#f59e0b' },
  { name: 'Purple', value: '#8b5cf6' },
  { name: 'Red', value: '#ef4444' },
  { name: 'Pink', value: '#ec4899' },
  { name: 'Indigo', value: '#6366f1' },
  { name: 'Teal', value: '#14b8a6' },
];

/**
 * Gets default event categories
 */
export const EVENT_CATEGORIES = [
  'Meeting',
  'Work',
  'Personal',
  'Design',
  'Development',
  'Other',
];

/**
 * Checks if events overlap
 */
export const doEventsOverlap = (event1: CalendarEvent, event2: CalendarEvent): boolean => {
  return (
    (event1.startDate < event2.endDate && event1.endDate > event2.startDate) ||
    (event2.startDate < event1.endDate && event2.endDate > event1.startDate)
  );
};

/**
 * Gets overlapping events for positioning in week view
 */
export const getOverlappingEvents = (
  event: CalendarEvent,
  allEvents: CalendarEvent[]
): CalendarEvent[] => {
  return allEvents.filter((e) => e.id !== event.id && doEventsOverlap(event, e));
};

/**
 * Calculates event position and width for week view (handles overlaps)
 */
export const calculateEventLayout = (
  event: CalendarEvent,
  allEvents: CalendarEvent[]
): { left: number; width: number } => {
  const overlapping = getOverlappingEvents(event, allEvents);
  const totalOverlapping = overlapping.length + 1;

  // Sort all overlapping events by start time to determine position
  const sortedEvents = sortEventsByStartTime([event, ...overlapping]);
  const eventIndex = sortedEvents.findIndex((e) => e.id === event.id);

  const width = 100 / totalOverlapping;
  const left = eventIndex * width;

  return { left, width };
};