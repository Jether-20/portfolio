import Image from "next/image";
import type { Project } from "@/content/projects";
import { GitHubIcon, ExternalLinkIcon } from "@/components/ui/Icons";

export function ProjectCard({ project }: { project: Project }) {
  const { title, description, tech, liveUrl, repoUrl, screenshots = [], featured } = project;
  const [main, ...extra] = screenshots;
  return (
    <article className="project-card">
      {main && (
        <div className="project-media">
          <div className="project-image">
            <Image src={main.src} alt={main.alt} fill sizes="(max-width: 767px) 92vw, 40vw" />
          </div>
          {extra.length > 0 && (
            <ul className="project-thumbs" aria-label={`More screenshots of ${title}`}>
              {extra.map((shot) => (
                <li key={shot.alt} className="project-thumb">
                  <Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 767px) 46vw, 20vw" />
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      <div className="project-body">
        <div className="project-label eyebrow">{featured ? "Featured project" : "Project"}</div>
        <h3>{title}</h3>
        <p>{description}</p>
        <ul className="tags" aria-label="Technologies used">{tech.map(t => <li key={t}>{t}</li>)}</ul>
        {(liveUrl || repoUrl) && <div className="project-links">
          {liveUrl && <a href={liveUrl} target="_blank" rel="noopener noreferrer"><ExternalLinkIcon className="h-4 w-4" />Live demo<span className="sr-only"> ({title}, opens in a new tab)</span></a>}
          {repoUrl && <a href={repoUrl} target="_blank" rel="noopener noreferrer"><GitHubIcon className="h-4 w-4" />Source<span className="sr-only"> ({title}, opens in a new tab)</span></a>}
        </div>}
      </div>
    </article>
  );
}
