import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { RouterProvider } from './context/RouterContext.jsx';
import { LanguageProvider } from './context/LanguageContext.jsx';
import { resolvePageMeta, getAllIndexableRoutes } from './utils/seoMeta.js';

export { getAllIndexableRoutes };

export function render(pathname) {
  const meta = resolvePageMeta(pathname);
  const appHtml = renderToString(
    <React.StrictMode>
      <RouterProvider initialPath={pathname}>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </RouterProvider>
    </React.StrictMode>
  );

  return { appHtml, meta };
}
