/**
 * Syncs document.title with the active route for screen readers and browser tabs.
 */
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const TITLES: Record<string, string> = {
  '/': 'Andy Juice',
  '/about': 'About — Andy Juice',
  '/images': 'Images — Andy Juice',
  '/code': 'Code — Andy Juice',
  '/cv': 'CV — Andy Juice',
  '/themes': 'Theme preview — Andy Juice',
};

export function useDocumentTitle(): void {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = TITLES[pathname] ?? 'Andy Juice';
  }, [pathname]);
}