/**
 * Film stills and embedded reels — tab pattern for Moving vs Other.
 */
import { useId, useState } from 'react';
import { MOVING_VIDEOS } from '../data/videos';
import { PageShell } from '../components/PageShell';

type ImagesTab = 'moving' | 'other';

export function ImagesPage() {
  const [tab, setTab] = useState<ImagesTab>('moving');
  const tablistId = useId();
  const movingPanelId = `${tablistId}-moving`;
  const otherPanelId = `${tablistId}-other`;

  return (
    <PageShell title="Images">
      <div
        className="images-tabs"
        role="tablist"
        aria-label="Image galleries"
        id={tablistId}
      >
        <button
          type="button"
          role="tab"
          id={`${tablistId}-moving-tab`}
          aria-selected={tab === 'moving'}
          aria-controls={movingPanelId}
          className={`images-tabs__tab strikethrough-image${tab === 'moving' ? ' is-active' : ''}`}
          onClick={() => setTab('moving')}
        >
          Moving
        </button>
        <button
          type="button"
          role="tab"
          id={`${tablistId}-other-tab`}
          aria-selected={tab === 'other'}
          aria-controls={otherPanelId}
          className={`images-tabs__tab strikethrough-image${tab === 'other' ? ' is-active' : ''}`}
          onClick={() => setTab('other')}
        >
          Other
        </button>
      </div>

      <div
        role="tabpanel"
        id={movingPanelId}
        aria-labelledby={`${tablistId}-moving-tab`}
        hidden={tab !== 'moving'}
        className="video-grid"
      >
        {MOVING_VIDEOS.map((video) => (
          <div className="video-grid__cell" key={video.id}>
            <iframe
              title={video.title}
              src={video.embedUrl}
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ))}
      </div>

      <div
        role="tabpanel"
        id={otherPanelId}
        aria-labelledby={`${tablistId}-other-tab`}
        hidden={tab !== 'other'}
        className="images-other"
      >
        <p className="images-other__banner">This page is still under development.</p>
        <p>
          To view my current portfolio please visit:{' '}
          <a href="https://ndjuice.carbonmade.com" target="_blank" rel="noreferrer">
            https://ndjuice.carbonmade.com
          </a>
        </p>
      </div>
    </PageShell>
  );
}