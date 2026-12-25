/**
 * Primary nav control styled with the legacy strikethrough hover effect.
 * Implemented as a router Link (not a clickable heading) for keyboard and SR support.
 */
import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

type Props = {
  to: string;
  children: ReactNode;
  className?: string;
};

export function StrikethroughNavLink({ to, children, className = '' }: Props) {
  return (
    <Link className={`strikethrough nav-link ${className}`.trim()} to={to}>
      {children}
    </Link>
  );
}