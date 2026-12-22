import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/grenze-gotisch/600.css';
import '@fontsource/grenze/400.css';
import '@fontsource-variable/hanken-grotesk';
import './styles/page.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
