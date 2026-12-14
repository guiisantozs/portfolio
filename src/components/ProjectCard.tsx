import { ArrowUpRight, X } from "lucide-react";
import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import type { Project } from "../data/portfolio";
import { sitePath } from "../routes";
import { useCardExpansion } from "./useCardExpansion";

export default function ProjectCard({ project, index, expanded, onDetails, onClose }: {
  project: Project;
  index: number;
  expanded: boolean;
  onDetails: (project: Project) => void;
  onClose: () => void;
}) {
  const cover = project.cover || project.image;
  const small = project.coverSmall || project.imageSmall;
  const { slot, card, present } = useCardExpansion(expanded, onClose);
  return (
    <>
      <article ref={slot}
        className={`project-card-slot card-layout-${project.layout} card-${project.id}`}
        style={{ "--card-order": index } as CSSProperties}>
        <div ref={card} className="project-card" aria-labelledby={`title-${project.id}`}>
          <div className="project-card-visual" onClick={expanded ? onClose : undefined}>
            <div className="project-card-image">
              {cover && <picture>
                <source type="image/webp"
                  srcSet={project.cover ? cover : small ? `${small} 900w, ${cover} 1900w` : cover}
                  sizes={present ? "(max-width: 884px) 100vw, 860px" : "(max-width: 760px) 100vw, (max-width: 1000px) 50vw, 760px"} />
                <img src={cover} alt={project.imageAlt ?? `Prévia visual do projeto ${project.name}`} loading="lazy" width={1900} height={950} />
              </picture>}
            </div>
            <div className="project-card-shade" aria-hidden="true" />
            <header className="project-card-heading">
              <p className="project-card-category">{project.category}</p>
              <h3 id={`title-${project.id}`}>{project.name}</h3>
            </header>
            <button className="project-card-action" onClick={() => onDetails(project)}
              aria-label={`Ver detalhes de ${project.name}`} aria-expanded={expanded}
              aria-controls={`description-${project.id}`} />
            <div className="project-card-caption">
              <div className="project-card-bottom">
                <span className="project-card-status"><i aria-hidden="true" />Em desenvolvimento</span>
                <span className="project-card-cta" aria-hidden="true">
                  Explorar projeto <span><ArrowUpRight size={19} /></span>
                </span>
              </div>
            </div>
            <button className="project-card-close" onClick={onClose} aria-label={`Fechar ${project.name}`}>
              <X size={19} />
            </button>
          </div>
          <div className="project-card-description" id={`description-${project.id}`}
            role="region" aria-label={`Sobre ${project.name}`} tabIndex={-1}>
            <div className="project-card-copy">
              {project.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {project.featureGroups && (
                <div className="project-card-details">
                  <h4>Principais funcionalidades</h4>
                  {project.featureGroups.map(({ status, features }) => (
                    <div key={status}>
                      <h5>{status}</h5>
                      <ul>
                        {features.map((feature) => <li key={feature}>{feature}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
              {project.technologies.length > 0 && (
                <div className="project-card-details">
                  <h4>Tecnologias</h4>
                  <p>{project.technologies.join(", ")}</p>
                </div>
              )}
              <div className="project-card-meta">
                <span className="project-card-status"><i aria-hidden="true" />Em desenvolvimento.</span>
                <div className="project-card-links">
                  <a href={sitePath(`projetos/${project.id}/`)}>Ler estudo de caso <ArrowUpRight size={14} aria-hidden="true" /></a>
                  {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer">Visitar projeto <ArrowUpRight size={14} /></a>}
                  {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer">Código no GitHub <ArrowUpRight size={14} /></a>}
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
      {present && createPortal(
        <div className={`project-card-backdrop ${expanded ? "is-visible" : "is-leaving"}`} onClick={onClose} aria-hidden="true" />,
        document.body,
      )}
    </>
  );
}
