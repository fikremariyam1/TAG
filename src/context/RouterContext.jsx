import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { resolvePageMeta, resolveRoute } from '../utils/seoMeta';

const RouterContext = createContext();

function updateDocumentHead(meta) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = meta.lang || 'en';
  document.title = meta.title;

  const setMeta = (selector, attr, value) => {
    const el = document.querySelector(selector);
    if (el && value !== undefined) {
      el.setAttribute(attr, value);
    }
  };

  setMeta('meta[name="description"]', 'content', meta.description);
  setMeta('meta[name="keywords"]', 'content', meta.keywords || '');
  setMeta('meta[name="robots"]', 'content', meta.robots);
  setMeta('meta[property="og:title"]', 'content', meta.ogTitle || meta.title);
  setMeta('meta[property="og:description"]', 'content', meta.ogDescription || meta.description);
  setMeta('meta[property="og:url"]', 'content', meta.canonical);
  setMeta('meta[property="og:type"]', 'content', meta.ogType);
  setMeta('meta[property="og:image"]', 'content', meta.ogImage);
  setMeta('meta[name="twitter:title"]', 'content', meta.ogTitle || meta.title);
  setMeta('meta[name="twitter:description"]', 'content', meta.ogDescription || meta.description);
  setMeta('meta[name="twitter:image"]', 'content', meta.ogImage);
  setMeta('link[rel="canonical"]', 'href', meta.canonical);
}

export function RouterProvider({ initialPath, children }) {
  const [pathname, setPathname] = useState(() => {
    if (initialPath) return initialPath;
    if (typeof window !== 'undefined') return window.location.pathname;
    return '/';
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const route = resolveRoute(pathname);
  const pageMeta = resolvePageMeta(pathname);

  useEffect(() => {
    updateDocumentHead(pageMeta);
  }, [pathname]);

  const navigate = useCallback((target) => {
    if (typeof window === 'undefined') return;
    const [rawPath, hash] = target.split('#');
    const destPath = rawPath || pathname;

    if (destPath !== window.location.pathname) {
      window.history.pushState({}, '', target);
      setPathname(destPath);
    }

    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          const offset = 80;
          const pos = el.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top: pos, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname]);

  return (
    <RouterContext.Provider value={{ pathname, route, pageMeta, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return ctx;
}
