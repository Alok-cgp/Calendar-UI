import React, { useState, useCallback } from 'react';
import { CalendarViewProps, CalendarEvent } from '@/types/calendar.types';
import { useCalendar } from '@/hooks/useCalendar';
import { CalendarHeader } from './CalendarHeader';
import { MonthView } from './MonthView';
import { WeekView } from './WeekView';
import { EventModal } from './EventModal';
import { setDateTime } from '@/utils/date.utils';

export const CalendarView: React.FC<CalendarViewProps> = ({
  events,
  onEventAdd,
  onEventUpdate,
  onEventDelete,
  initialView = 'month',
  initialDate = new Date(),
}) => {
  const {
    currentDate,
    view,
    selectedDate,
    goToNext,
    goToPrevious,
    goToToday,
    setView,
    setSelectedDate,
    calendarDays,
  } = useCalendar(initialDate, initialView);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [prefilledDate, setPrefilledDate] = useState<Date | null>(null);

  // Handle date click - open create modal
  const handleDateClick = useCallback((date: Date) => {
    setSelectedDate(date);
    setPrefilledDate(date);
    setSelectedEvent(null);
    setIsModalOpen(true);
  }, [setSelectedDate]);

  // Handle event click - open edit modal
  const handleEventClick = useCallback((event: CalendarEvent) => {
    setSelectedEvent(event);
    setPrefilledDate(null);
    setIsModalOpen(true);
  }, []);

  // Handle time slot click in week view
  const handleTimeSlotClick = useCallback((date: Date, hour: number) => {
    const dateWithTime = setDateTime(date, hour);
    setSelectedDate(dateWithTime);
    setPrefilledDate(dateWithTime);
    setSelectedEvent(null);
    setIsModalOpen(true);
  }, [setSelectedDate]);

  // Handle modal close
  const handleModalClose = useCallback(() => {
    setIsModalOpen(false);
    setSelectedEvent(null);
    setPrefilledDate(null);
  }, []);

  // Handle save event
  const handleSaveEvent = useCallback((event: CalendarEvent) => {
    if (selectedEvent) {
      // Update existing event
      onEventUpdate(selectedEvent.id, event);
    } else {
      // Create new event
      onEventAdd(event);
    }
  }, [selectedEvent, onEventAdd, onEventUpdate]);

  // Handle delete event
  const handleDeleteEvent = useCallback((id: string) => {
    onEventDelete(id);
  }, [onEventDelete]);

  return (
    <div className="w-full h-full p-4 md:p-6">
      <CalendarHeader
        currentDate={currentDate}
        view={view}
        onPrevious={goToPrevious}
        onNext={goToNext}
        onToday={goToToday}
        onViewChange={setView}
      />

      {view === 'month' ? (
        <MonthView
          currentDate={currentDate}
          calendarDays={calendarDays}
          events={events}
          selectedDate={selectedDate}
          onDateClick={handleDateClick}
          onEventClick={handleEventClick}
        />
      ) : (
        <WeekView
          calendarDays={calendarDays}
          events={events}
          onEventClick={handleEventClick}
          onTimeSlotClick={handleTimeSlotClick}
        />
      )}

      <EventModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSave={handleSaveEvent}
        onDelete={handleDeleteEvent}
        event={selectedEvent ?? undefined}
        prefilledDate={prefilledDate ?? undefined}
      />
    </div>
  );
};