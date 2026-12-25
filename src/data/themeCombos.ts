/**
 * Theme combo definitions for /themes preview and future :root token swaps.
 * Keep in sync with docs/theme-combos.md.
 */
export type ThemeCombo = {
  id: string;
  name: string;
  tagline: string;
  displayFont: string;
  navFont: string;
  titleColor: string;
  navColor: string;
  hoverColor: string;
  strikeColor: string;
  accentColor: string;
};

export const SKY_FLAT = '#9edaf7';

export const THEME_COMBOS: ThemeCombo[] = [
  {
    id: 'sora-pop',
    name: 'Sora Pop',
    tagline: 'Sora + Figtree — muted steel blues (site default).',
    displayFont: "'Sora', system-ui, sans-serif",
    navFont: "'Figtree', system-ui, sans-serif",
    titleColor: '#2F4F63',
    navColor: '#0F172A',
    hoverColor: '#2F4F63',
    strikeColor: '#2F4F63',
    accentColor: '#8FB4CB',
  },
  {
    id: 'fredoka-shelf',
    name: 'Fredoka Shelf',
    tagline: 'Creative / PM — rounded without Cooper bulk.',
    displayFont: "'Fredoka', system-ui, sans-serif",
    navFont: "'DM Sans', system-ui, sans-serif",
    titleColor: '#BE123C',
    navColor: '#1E293B',
    hoverColor: '#BE123C',
    strikeColor: '#BE123C',
    accentColor: '#FBBF24',
  },
  {
    id: 'outfit-arcade',
    name: 'Outfit Arcade',
    tagline: 'Poster-bold; high contrast on bright sky.',
    displayFont: "'Outfit', system-ui, sans-serif",
    navFont: "'Work Sans', system-ui, sans-serif",
    titleColor: '#7C3AED',
    navColor: '#111827',
    hoverColor: '#7C3AED',
    strikeColor: '#7C3AED',
    accentColor: '#22D3EE',
  },
  {
    id: 'lexend-minimal',
    name: 'Lexend Minimal',
    tagline: 'Most professional; readability-first.',
    displayFont: "'Lexend', system-ui, sans-serif",
    navFont: "'Source Sans 3', system-ui, sans-serif",
    titleColor: '#0369A1',
    navColor: '#0C4A6E',
    hoverColor: '#0284C7',
    strikeColor: '#0369A1',
    accentColor: '#F97316',
  },
  {
    id: 'baloo-cloud',
    name: 'Baloo Cloud',
    tagline: 'Andy’s-room nostalgia, softer than Cooper.',
    displayFont: "'Baloo 2', system-ui, sans-serif",
    navFont: "'Nunito Sans', system-ui, sans-serif",
    titleColor: '#2563EB',
    navColor: '#1E3A5F',
    hoverColor: '#2563EB',
    strikeColor: '#2563EB',
    accentColor: '#FACC15',
  },
];

export const THEME_PREVIEW_FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=DM+Sans:wght@600;700&family=Figtree:wght@600;700&family=Fredoka:wght@600;700&family=Lexend:wght@700;800&family=Nunito+Sans:wght@700;800&family=Outfit:wght@700;800&family=Sora:wght@700;800&family=Source+Sans+3:wght@600;700&family=Work+Sans:wght@600;700&display=swap';