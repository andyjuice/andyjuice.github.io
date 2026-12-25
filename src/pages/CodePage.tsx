/**
 * Software projects with accessible disclosure widgets per entry.
 */
import { useId, useState } from 'react';
import { PROJECTS } from '../data/projects';
import { PageShell } from '../components/PageShell';

function ProjectDisclosure({ title, summary, repositoryUrl, repositoryLabel }: (typeof PROJECTS)[0]) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonId = useId();

  return (
    <article className="project">
      <h2 className="project__title">
        <button
          type="button"
          id={buttonId}
          className="strikethrough-cs-project project__toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          {title}
        </button>
      </h2>
      <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!open} className="project__body">
        <p>{summary}</p>
        <a href={repositoryUrl} target="_blank" rel="noreferrer">
          {repositoryLabel}
        </a>
      </div>
    </article>
  );
}

export function CodePage() {
  return (
    <PageShell title="My Projects">
      <p className="code-github">
        <a href="https://github.com/andyjuice" target="_blank" rel="noreferrer">
          View GitHub profile
        </a>
      </p>
      <ProjectList />
    </PageShell>
  );
}

function ProjectList() {
  return (
    <div className="project-list">
      {PROJECTS.map((project) => (
        <ProjectDisclosure key={project.id} {...project} />
      ))}
    </div>
  );
}