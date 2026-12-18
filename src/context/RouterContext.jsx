import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const RouterContext = createContext(null);

function normalizePathname(raw) {
  if (raw === '/portfolio' || raw === '/portfolio/') return '/portfolio';
  return '/';
}

export function RouterProvider({ children }) {
  const [route, setRoute] = useState(() => {
    if (typeof window === 'undefined') {
      return { pathname: '/', hash: '' };
    }
    return {
      pathname: normalizePathname(window.location.pathname),
      hash: window.location.hash || '',
    };
  });

  const [isMobileViewport, setIsMobileViewport] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768;
  });

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const syncViewport = () => setIsMobileViewport(mq.matches);
    syncViewport();
    mq.addEventListener('change', syncViewport);
    return () => mq.removeEventListener('change', syncViewport);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute({
        pathname: normalizePathname(window.location.pathname),
        hash: window.location.hash || '',
      });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to, options = {}) => {
    const { replace = false } = options;
    const [rawPath, rawHash] = String(to).split('#');
    const pathname = normalizePathname(rawPath || '/');
    const hash = rawHash ? `#${rawHash}` : '';
    const fullUrl = `${pathname}${hash}`;

    if (typeof window !== 'undefined') {
      const currentFull = `${normalizePathname(window.location.pathname)}${window.location.hash || ''}`;
      if (currentFull !== fullUrl) {
        if (replace) {
          window.history.replaceState({}, '', fullUrl);
        } else {
          window.history.pushState({}, '', fullUrl);
        }
      }
      if (!hash) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    }
    setRoute({ pathname, hash });
  }, []);

  return (
    <RouterContext.Provider
      value={{
        pathname: route.pathname,
        hash: route.hash,
        navigate,
        isMobileViewport,
      }}
    >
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
