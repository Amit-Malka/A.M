// Build-time entry used only by scripts/prerender.js (not shipped to the browser).
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../src/App';
import { ThemeProvider } from '../src/theme/ThemeProvider';

export function render(): string {
  return renderToString(
    <React.StrictMode>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </React.StrictMode>
  );
}
