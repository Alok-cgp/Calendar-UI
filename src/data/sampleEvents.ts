import { CalendarEvent } from '@/types/calendar.types';

export const sampleEvents: CalendarEvent[] = [
  {
    id: 'evt-1',
    title: 'Team Standup',
    description: 'Daily sync with the team',
    startDate: new Date(2024, 10, 15, 9, 0),
    endDate: new Date(2024, 10, 15, 9, 30),
    color: '#3b82f6',
    category: 'Meeting',
  },
  {
    id: 'evt-2',
    title: 'Design Review',
    description: 'Review new component designs',
    startDate: new Date(2024, 10, 15, 14, 0),
    endDate: new Date(2024, 10, 15, 15, 30),
    color: '#10b981',
    category: 'Design',
  },
  {
    id: 'evt-3',
    title: 'Client Presentation',
    startDate: new Date(2024, 10, 16, 10, 0),
    endDate: new Date(2024, 10, 16, 11, 30),
    color: '#f59e0b',
    category: 'Meeting',
  },
  {
    id: 'evt-4',
    title: 'Development Sprint',
    description: 'Sprint planning and task assignment',
    startDate: new Date(2024, 10, 17, 9, 0),
    endDate: new Date(2024, 10, 17, 17, 0),
    color: '#8b5cf6',
    category: 'Work',
  },
  {
    id: 'evt-5',
    title: 'Lunch Break',
    startDate: new Date(2024, 10, 18, 12, 0),
    endDate: new Date(2024, 10, 18, 13, 0),
    color: '#ec4899',
    category: 'Personal',
  },
  {
    id: 'evt-6',
    title: 'Code Review',
    description: 'Review pull requests',
    startDate: new Date(2024, 10, 18, 15, 0),
    endDate: new Date(2024, 10, 18, 16, 0),
    color: '#6366f1',
    category: 'Development',
  },
  {
    id: 'evt-7',
    title: 'Team Building Event',
    description: 'Monthly team activity',
    startDate: new Date(2024, 10, 20, 16, 0),
    endDate: new Date(2024, 10, 20, 18, 0),
    color: '#14b8a6',
    category: 'Personal',
  },
  {
    id: 'evt-8',
    title: 'Project Deadline',
    description: 'Final submission',
    startDate: new Date(2024, 10, 22, 17, 0),
    endDate: new Date(2024, 10, 22, 18, 0),
    color: '#ef4444',
    category: 'Work',
  },
];

export const generateManyEvents = (count: number = 30): CalendarEvent[] => {
  const events: CalendarEvent[] = [];
  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#ec4899', '#6366f1'];
  const categories = ['Meeting', 'Work', 'Personal', 'Design', 'Development'];
  const titles = [
    'Team Meeting',
    'Client Call',
    'Design Review',
    'Code Review',
    'Sprint Planning',
    'Lunch Break',
    'Workshop',
    'Training Session',
    'One-on-One',
    'Presentation',
  ];

  for (let i = 0; i < count; i++) {
    const day = 10 + Math.floor(i / 3);
    const hour = 9 + (i % 8);
    const duration = Math.floor(Math.random() * 3) + 1;

    events.push({
      id: `evt-generated-${i}`,
      title: titles[Math.floor(Math.random() * titles.length)],
      description: `Auto-generated event ${i + 1}`,
      startDate: new Date(2024, 10, day, hour, 0),
      endDate: new Date(2024, 10, day, hour + duration, 0),
      color: colors[Math.floor(Math.random() * colors.length)],
      category: categories[Math.floor(Math.random() * categories.length)],
    });
  }

  return events;
};