/**
 * Home screen: title, primary navigation, juice box easter egg (see JuiceBox).
 */
import { useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { StrikethroughNavLink } from '../components/StrikethroughNavLink';

export function HomePage() {
  const slurpRef = useRef<HTMLAudioElement>(null);

  const onTitleActivate = useCallback(() => {
    const audio = slurpRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    void audio.play().catch(() => undefined);
  }, []);

  return (
    <main id="main-content" className="home">
      <div className="home__intro">
        <button type="button" className="home__title" onClick={onTitleActivate}>
          <span className="display-1">Andy Juice</span>
        </button>
        <audio ref={slurpRef} src="/assets/juice-box.mp3" preload="none" />
      </div>
      <nav className="home__nav" aria-label="Primary">
        <ul className="home__nav-list">
          <li>
            <StrikethroughNavLink to="/about">
              <span className="nav-label">About me</span>
            </StrikethroughNavLink>
          </li>
          <li>
            <StrikethroughNavLink to="/images">
              <span className="nav-label">Images</span>
            </StrikethroughNavLink>
          </li>
          <li>
            <StrikethroughNavLink to="/code">
              <span className="nav-label">Code</span>
            </StrikethroughNavLink>
          </li>
          <li>
            <StrikethroughNavLink to="/cv">
              <span className="nav-label">CV</span>
            </StrikethroughNavLink>
          </li>
        </ul>
      </nav>
      <p className="home__theme-picker">
        <Link to="/themes">Compare font &amp; color combos</Link>
      </p>
    </main>
  );
}