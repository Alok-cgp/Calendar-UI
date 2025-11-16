import type { Meta, StoryObj } from '@storybook/react';
import { CalendarView } from './CalendarView';
import { CalendarEvent } from '@/types/calendar.types';
import { sampleEvents, generateManyEvents } from '@/data/sampleEvents';
import { useState } from 'react';

const meta: Meta<typeof CalendarView> = {
  title: 'Components/CalendarView',
  component: CalendarView,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'A fully interactive calendar component with month and week views, supporting event creation, editing, and deletion.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof CalendarView>;

// Wrapper component with state management
const CalendarWrapper = ({ initialEvents }: { initialEvents: CalendarEvent[] }) => {
  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents);

  const handleEventAdd = (event: CalendarEvent) => {
    setEvents([...events, event]);
  };

  const handleEventUpdate = (id: string, updates: Partial<CalendarEvent>) => {
    setEvents(events.map((event) => (event.id === id ? { ...event, ...updates } : event)));
  };

  const handleEventDelete = (id: string) => {
    setEvents(events.filter((event) => event.id !== id));
  };

  return (
    <div className="min-h-screen bg-neutral-50 p-8">
      <CalendarView
        events={events}
        onEventAdd={handleEventAdd}
        onEventUpdate={handleEventUpdate}
        onEventDelete={handleEventDelete}
        initialDate={new Date(2024, 10, 15)}
      />
    </div>
  );
};

/**
 * Default calendar view with sample events showing typical usage.
 */
export const Default: Story = {
  render: () => <CalendarWrapper initialEvents={sampleEvents} />,
};

/**
 * Empty calendar with no events.
 */
export const Empty: Story = {
  render: () => <CalendarWrapper initialEvents={[]} />,
};

/**
 * Week view showing time slots and events.
 */
export const WeekView: Story = {
  render: () => {
    const [events, setEvents] = useState<CalendarEvent[]>(sampleEvents);

    const handleEventAdd = (event: CalendarEvent) => {
      setEvents([...events, event]);
    };

    const handleEventUpdate = (id: string, updates: Partial<CalendarEvent>) => {
      setEvents(events.map((event) => (event.id === id ? { ...event, ...updates } : event)));
    };

    const handleEventDelete = (id: string) => {
      setEvents(events.filter((event) => event.id !== id));
    };

    return (
      <div className="min-h-screen bg-neutral-50 p-8">
        <CalendarView
          events={events}
          onEventAdd={handleEventAdd}
          onEventUpdate={handleEventUpdate}
          onEventDelete={handleEventDelete}
          initialView="week"
          initialDate={new Date(2024, 10, 15)}
        />
      </div>
    );
  },
};

/**
 * Calendar with many events (20+) to test performance and UI scaling.
 */
export const WithManyEvents: Story = {
  render: () => <CalendarWrapper initialEvents={generateManyEvents(25)} />,
};

/**
 * Fully interactive demo with all features enabled.
 * Try clicking dates, creating events, editing them, and switching views.
 */
export const InteractiveDemo: Story = {
  render: () => <CalendarWrapper initialEvents={sampleEvents} />,
  parameters: {
    docs: {
      description: {
        story: 'Try these interactions:\n- Click any date to create an event\n- Click an event to edit it\n- Switch between month and week views\n- Use navigation controls',
      },
    },
  },
};

/**
 * Mobile-responsive view (resize your browser to see).
 */
export const MobileView: Story = {
  render: () => <CalendarWrapper initialEvents={sampleEvents} />,
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
  },
};

/**
 * Demonstrates keyboard navigation and accessibility features.
 * Use Tab to navigate, Enter/Space to select, Arrow keys to move.
 */
export const AccessibilityDemo: Story = {
  render: () => <CalendarWrapper initialEvents={sampleEvents} />,
  parameters: {
    docs: {
      description: {
        story: 'Keyboard Navigation:\n- Tab: Move between interactive elements\n- Enter/Space: Activate buttons and cells\n- Escape: Close modals\n- Arrow keys: Navigate grid (future enhancement)',
      },
    },
  },
};