import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/globals.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <div className="p-8">
      <h1 className="text-3xl font-bold text-neutral-900 mb-4">
        Calendar View Component
      </h1>
      <p className="text-neutral-600">
        Run <code className="bg-neutral-200 px-2 py-1 rounded">npm run storybook</code> to view the component library.
      </p>
    </div>
  </React.StrictMode>,
);