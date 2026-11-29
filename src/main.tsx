import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from '../ErrorBoundary';
import './index.css';

// Older or manually edited browser storage can contain a non-array value. The
// app filters these IDs during startup, so normalize the persisted value before
// React initializes the app state.
const orderIdsStorageKey = 'area21_my_order_ids_v1';
try {
  const storedOrderIds = localStorage.getItem(orderIdsStorageKey);
  if (storedOrderIds !== null) {
    const parsedOrderIds: unknown = JSON.parse(storedOrderIds);
    if (!Array.isArray(parsedOrderIds)) {
      localStorage.setItem(orderIdsStorageKey, '[]');
    }
  }
} catch {
  try {
    localStorage.setItem(orderIdsStorageKey, '[]');
  } catch {
    // Storage can be unavailable (for example, in a restricted browser mode).
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
);
