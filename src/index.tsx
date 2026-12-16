import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import './index.css';

import App from './App.tsx';

import "./App.css";
import "./index.css";

// if (import.meta.hot) {
//    import.meta.hot.on('vite:beforeFullReload', () => {
//       throw '(skipping full reload)';
//    });
// }

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
