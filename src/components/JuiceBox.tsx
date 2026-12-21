/**
 * Decorative juice box on the home screen; plays a sound when activated (optional easter egg).
 */
import { useCallback, useRef, useState } from 'react';

export function JuiceBox() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [wiggle, setWiggle] = useState(false);

  const onActivate = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = 0;
      void audio.play().catch(() => {
        /* Autoplay policies may block until user gesture — click counts. */
      });
    }
    setWiggle(true);
  }, []);

  return (
    <>
      <button
        type="button"
        className={`juicebox${wiggle ? ' juicebox--wiggle' : ''}`}
        onClick={onActivate}
        onAnimationEnd={() => setWiggle(false)}
        aria-label="Juice box (plays a sound)"
      >
        <img src="/assets/juicebox.png" alt="" />
      </button>
      <audio ref={audioRef} src="/assets/juice-box.mp3" preload="none" />
    </>
  );
}