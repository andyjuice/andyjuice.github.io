/**
 * Standard inner page wrapper: landmark main, focusable h1, and optional actions row.
 */
import { useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useRouteAnnouncement } from '../hooks/useRouteAnnouncement';

type Props = {
  title: string;
  titleClassName?: string;
  children: ReactNode;
  actions?: ReactNode;
};

export function PageShell({ title, titleClassName = 'subpage-title', children, actions }: Props) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useRouteAnnouncement(headingRef);

  return (
    <main id="main-content" className="page-shell" tabIndex={-1}>
      <h1 ref={headingRef} className={titleClassName} tabIndex={-1}>
        {title}
      </h1>
      {children}
      <div className="page-shell__actions">
        <Link className="button" to="/">
          Back
        </Link>
        {actions}
      </div>
    </main>
  );
}