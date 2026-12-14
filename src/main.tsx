import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import './styles/global.css';

const rootEl = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>
);

if (rootEl.hasChildNodes() && rootEl.innerHTML.trim() !== '<!--app-html-->') {
  hydrateRoot(rootEl, app);
} else {
  createRoot(rootEl).render(app);
}
