/**
 * Resume picker — three PDF variants with playful audio cue.
 */
import { useRef } from 'react';
import { PageShell } from '../components/PageShell';

const RESUMES = [
  {
    href: '/cv/AndyJuResume_CS.pdf',
    emoji: '💻',
    label: 'Software Engineering resume (PDF)',
    short: 'Software Engineering',
  },
  {
    href: '/cv/andyJuResume_PM2025.pdf',
    emoji: '🏔️',
    label: 'Product Management resume (PDF)',
    short: 'Product Management',
  },
  {
    href: '/cv/andyJuResume_ARTS.pdf',
    emoji: '📹',
    label: 'Film and Creative resume (PDF)',
    short: 'Film & Creative',
  },
] as const;

export function CvPage() {
  const audioRef = useRef<HTMLAudioElement>(null);

  const playFighterSound = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    void audio.play().catch(() => undefined);
  };

  return (
    <PageShell
      title="Choose Your Fighter"
      actions={
        <button type="button" className="button button--secondary" onClick={playFighterSound}>
          Play intro sound
        </button>
      }
    >
      <audio ref={audioRef} src="/assets/choose-your-fighter.mp3" preload="none" />
      <ul className="cv-grid">
        {RESUMES.map((resume) => (
          <li key={resume.href} className="cv-grid__item">
            <a className="cv-grid__link" href={resume.href} target="_blank" rel="noreferrer">
              <span className="cv-grid__emoji" aria-hidden="true">
                {resume.emoji}
              </span>
              <span className="visually-hidden">{resume.label}</span>
            </a>
            <p>{resume.short}</p>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}