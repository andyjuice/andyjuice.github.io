/**
 * Side-by-side mockups of all font/color combos at /themes — for picking a direction before applying :root tokens.
 */
import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { SKY_FLAT, THEME_COMBOS, THEME_PREVIEW_FONT_HREF } from '../data/themeCombos';
import './ThemePreviewPage.scss';

const NAV_ITEMS = ['About me', 'Images', 'Code', 'CV'] as const;

function ComboMock({ index, combo }: { index: number; combo: (typeof THEME_COMBOS)[0] }) {
  const style: CSSProperties = {
    '--mock-sky': SKY_FLAT,
    '--mock-title': combo.titleColor,
    '--mock-nav': combo.navColor,
    '--mock-hover': combo.hoverColor,
    '--mock-strike': combo.strikeColor,
    '--mock-display': combo.displayFont,
    '--mock-nav-font': combo.navFont,
    '--mock-accent': combo.accentColor,
  } as CSSProperties;

  return (
    <article className="theme-mock" id={combo.id} style={style}>
      <header className="theme-mock__meta">
        <h2 className="theme-mock__name">
          {index + 1}. {combo.name}
        </h2>
        <p className="theme-mock__tagline">{combo.tagline}</p>
        <ul className="theme-mock__swatches" aria-label="Palette">
          <li>
            <span className="theme-mock__swatch" style={{ background: combo.titleColor }} /> Title
          </li>
          <li>
            <span className="theme-mock__swatch" style={{ background: combo.navColor }} /> Nav
          </li>
          <li>
            <span className="theme-mock__swatch" style={{ background: combo.hoverColor }} /> Hover
          </li>
          <li>
            <span className="theme-mock__swatch" style={{ background: combo.accentColor }} /> Accent
          </li>
        </ul>
      </header>
      <div className="theme-mock__stage" aria-hidden="true">
        <div className="theme-mock__home">
          <p className="theme-mock__display">Andy Juice</p>
          <ul className="theme-mock__menu">
            {NAV_ITEMS.map((label) => (
              <li key={label}>
                <span className="theme-mock__nav-item">{label}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="theme-mock__juice" title="Juice box placeholder" />
      </div>
    </article>
  );
}

export function ThemePreviewPage() {
  return (
    <>
      <link rel="stylesheet" href={THEME_PREVIEW_FONT_HREF} />
      <a className="skip-link" href="#main-content">
        Skip to previews
      </a>
      <main id="main-content" className="theme-preview-page">
        <header className="theme-preview-page__header">
          <h1>Font &amp; color combos</h1>
          <p>
            Flat sky <code>{SKY_FLAT}</code> + cloud tile. Hover a menu row inside each mock to see the strikethrough
            color.
          </p>
          <Link className="button" to="/">
            Back to site
          </Link>
        </header>
        <div className="theme-preview-page__grid">
          {THEME_COMBOS.map((combo, index) => (
            <ComboMock key={combo.id} index={index} combo={combo} />
          ))}
        </div>
      </main>
    </>
  );
}