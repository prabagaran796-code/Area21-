import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import 'src/hooks/usePWAInstall';
import App from 'src/App.tsx';
import {  src/components/ErrorBoundary } from './components/ErrorBoundary.tsx';
import 'src/index.css';

registerSW({ immediate: true });

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
