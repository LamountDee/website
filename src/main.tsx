import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/grenze-gotisch/600.css';
import '@fontsource/grenze/400.css';
import '@fontsource-variable/hanken-grotesk';
import './styles/layers.css';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import './theme/vellum.css';
import './styles/page.css';
import { Theme } from '@astryxdesign/core/theme';
import { vellumTheme } from './theme/vellum.js';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Theme theme={vellumTheme} mode="dark">
      <App />
    </Theme>
  </StrictMode>,
);
