/**
 * Shared chrome: skip link, decorative juice box, and routed main content.
 */
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { JuiceBox } from './JuiceBox';

export function SiteLayout() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const onHome = pathname === '/';

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      {onHome ? (
        <JuiceBox />
      ) : (
        <button
          type="button"
          className="back-home-fab"
          onClick={() => navigate('/')}
          aria-label="Back to home"
        >
          Home
        </button>
      )}
      <Outlet />
    </>
  );
}