import { useState, useCallback } from 'react';
import { CalendarEvent } from '@/types/calendar.types';
import { generateEventId, validateEvent } from '@/utils/event.utils';

interface UseEventManagerReturn {
  events: CalendarEvent[];
  selectedEvent: CalendarEvent | null;
  addEvent: (event: Omit<CalendarEvent, 'id'>) => void;
  updateEvent: (id: string, updates: Partial<CalendarEvent>) => void;
  deleteEvent: (id: string) => void;
  selectEvent: (event: CalendarEvent | null) => void;
  validationErrors: string[];
}

export const useEventManager = (
  initialEvents: CalendarEvent[] = []
): UseEventManagerReturn => {
  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  // Add a new event
  const addEvent = useCallback((eventData: Omit<CalendarEvent, 'id'>) => {
    const errors = validateEvent(eventData);
    
    if (errors.length > 0) {
      setValidationErrors(errors);
      return;
    }

    const newEvent: CalendarEvent = {
      ...eventData,
      id: generateEventId(),
    };

    setEvents((prev) => [...prev, newEvent]);
    setValidationErrors([]);
  }, []);

  // Update an existing event
  const updateEvent = useCallback((id: string, updates: Partial<CalendarEvent>) => {
    setEvents((prev) => {
      const eventIndex = prev.findIndex((e) => e.id === id);
      if (eventIndex === -1) return prev;

      const updatedEvent = { ...prev[eventIndex], ...updates };
      const errors = validateEvent(updatedEvent);

      if (errors.length > 0) {
        setValidationErrors(errors);
        return prev;
      }

      const newEvents = [...prev];
      newEvents[eventIndex] = updatedEvent;
      setValidationErrors([]);
      return newEvents;
    });
  }, []);

  // Delete an event
  const deleteEvent = useCallback((id: string) => {
    setEvents((prev) => prev.filter((event) => event.id !== id));
    if (selectedEvent?.id === id) {
      setSelectedEvent(null);
    }
  }, [selectedEvent]);

  // Select an event
  const selectEvent = useCallback((event: CalendarEvent | null) => {
    setSelectedEvent(event);
    setValidationErrors([]);
  }, []);

  return {
    events,
    selectedEvent,
    addEvent,
    updateEvent,
    deleteEvent,
    selectEvent,
    validationErrors,
  };
};