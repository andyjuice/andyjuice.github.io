/**
 * Moves keyboard focus to the main page heading when the route changes.
 * Helps screen reader and keyboard users notice navigation.
 */
import { useEffect, type RefObject } from 'react';
import { useLocation } from 'react-router-dom';

export function useRouteAnnouncement(headingRef: RefObject<HTMLElement | null>): void {
  const { pathname } = useLocation();

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const id = window.setTimeout(
      () => {
        headingRef.current?.focus({ preventScroll: reduced });
      },
      reduced ? 0 : 100,
    );

    return () => window.clearTimeout(id);
  }, [pathname, headingRef]);
}