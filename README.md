# Calendar View Component

A fully functional, accessible, and performant calendar component built with React, TypeScript, and Tailwind CSS.

## 🚀 Live Demo

[Storybook Deployment URL - Deploy to get this link]

## ✨ Features

- ✅ **Month View** - 42-cell grid showing full weeks
- ✅ **Week View** - Time-slot based view with hourly intervals
- ✅ **Event Management** - Create, edit, and delete events
- ✅ **Responsive Design** - Works on mobile, tablet, and desktop
- ✅ **Keyboard Accessible** - Full keyboard navigation support
- ✅ **Type-Safe** - Built with TypeScript strict mode
- ✅ **Performance Optimized** - React.memo, useMemo, useCallback
- ✅ **Clean Design** - Modern SaaS product aesthetics

## 📦 Installation
```bash
# Clone the repository
git clone [your-repo-url]
cd calendar-view-component

# Install dependencies
npm install

# Run Storybook
npm run storybook

# Run development server
npm run dev
```

## 🏗️ Architecture

### Project Structure
```
src/
├── components/
│   ├── Calendar/
│   │   ├── CalendarView.tsx        # Main component
│   │   ├── MonthView.tsx           # Month grid view
│   │   ├── WeekView.tsx            # Week time-slot view
│   │   ├── CalendarCell.tsx        # Individual day cell
│   │   ├── CalendarHeader.tsx      # Navigation header
│   │   └── EventModal.tsx          # Create/edit modal
│   └── primitives/
│       ├── Button.tsx
│       ├── Modal.tsx
│       ├── Input.tsx
│       ├── Textarea.tsx
│       └── Select.tsx
├── hooks/
│   ├── useCalendar.ts              # Calendar state management
│   └── useEventManager.ts          # Event CRUD operations
├── utils/
│   ├── date.utils.ts               # Date manipulation
│   └── event.utils.ts              # Event helpers
└── types/
    └── calendar.types.ts           # TypeScript definitions
```

### Key Design Decisions

1. **Component Composition** - Small, focused components with single responsibilities
2. **Custom Hooks** - Business logic separated from UI components
3. **Utility Functions** - Pure functions for date/event calculations
4. **Memoization** - Performance optimization for expensive operations
5. **Accessibility First** - ARIA labels, keyboard navigation, focus management

## 📖 Storybook Stories

- **Default** - Current month with sample events
- **Empty** - Empty calendar state
- **Week View** - Week view demonstration
- **With Many Events** - Calendar with 20+ events
- **Interactive Demo** - Fully functional demo
- **Mobile View** - Responsive layout
- **Accessibility Demo** - Keyboard navigation showcase

## 🛠️ Technologies

- **React** ^18.2.0 - Component framework
- **TypeScript** ^5.2.2 - Type safety
- **Tailwind CSS** ^3.3.0 - Utility-first styling
- **Vite** ^5.0.8 - Build tool
- **Storybook** ^7.6.6 - Component documentation
- **date-fns** ^2.30.0 - Date manipulation
- **clsx** ^2.0.0 - Conditional classes

## 🎨 Usage Example
```typescript
import { CalendarView } from '@/components/Calendar';
import { useState } from 'react';

function App() {
  const [events, setEvents] = useState([]);

  const handleEventAdd = (event) => {
    setEvents([...events, event]);
  };

  const handleEventUpdate = (id, updates) => {
    setEvents(events.map(e => e.id === id ? { ...e, ...updates } : e));
  };

  const handleEventDelete = (id) => {
    setEvents(events.filter(e => e.id !== id));
  };

  return (
    <CalendarView
      events={events}
      onEventAdd={handleEventAdd}
      onEventUpdate={handleEventUpdate}
      onEventDelete={handleEventDelete}
    />
  );
}
```

## ♿ Accessibility Features

- WCAG 2.1 AA compliant
- Full keyboard navigation
- Screen reader support with ARIA labels
- Focus indicators on all interactive elements
- Semantic HTML structure
- Color contrast ratios > 4.5:1

## ⚡ Performance

- React.memo for expensive components
- useMemo for computed values
- useCallback for stable function references
- Efficient event filtering and mapping
- Optimized re-renders

## 📱 Responsive Design

- Mobile: Single column, expandable days
- Tablet: 2-column layouts, side panels
- Desktop: Full grid, split views
- Touch-friendly: Adequate tap targets

## 🧪 Testing

Run Storybook to test all interactions:
```bash
npm run storybook
```

## 🚀 Deployment

Build Storybook for deployment:
```bash
npm run build-storybook
```

Deploy the `storybook-static` folder to:
- Vercel
- Netlify
- GitHub Pages
- Chromatic

## 📝 License

This project is created as part of a hiring assignment.

## 👤 Contact

[Your Name]
[Your Email]
[GitHub Profile]