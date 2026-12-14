import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { Action, ProjectImage, SectionTitle } from "../components/Editorial";
import { AboutAccordion, AboutAccordionItem } from "../components/AboutAccordion";
import { CarouselControls } from "../components/CarouselControls";
import { OpenWordReveal } from "../components/WordReveal";
import { currentlyBuilding, certificates, disciplines, formatDate, publications, repositories, stack, githubActivity } from "../data/editorial";
import { profile, projects } from "../data/portfolio";
import { sitePath } from "../routes";

export function Capabilities() {
  const [selected, setSelected] = useState<number | null>(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const illustrated = disciplines[hovered ?? selected ?? 0];
  const graphic = projects.find(({ id }) => id === illustrated.project)!;

  return <section className="capabilities" aria-labelledby="capabilities-title">
    <div className="section-container editorial-spacing">
      <SectionTitle id="capabilities-title" label="O que eu faço" title={<>Ideias que <span>ganham vida.</span></>} />
      <div className="capability-layout" onMouseLeave={() => setHovered(null)}>
        <AboutAccordion className="capability-list">
          {disciplines.map((area, index) => (
            <AboutAccordionItem key={area.project} id={`area-${area.project}`} title={area.title}
              open={index === selected} onOpenChange={(isOpen) => { setSelected(isOpen ? index : null); setHovered(null); }}
              onMouseEnter={() => setHovered(index)}
              leading={<span className="capability-index" aria-hidden="true">{String(index + 1).padStart(2,"0")}</span>}>
              {(isOpen) => <div className="capability-panel">
                <OpenWordReveal text={area.description} active={isOpen} />
                <OpenWordReveal text={area.example} active={isOpen} />
                <a href={sitePath(`projetos/${area.project}/`)}>Ver estudo de caso <ArrowUpRight size={15} aria-hidden="true" /></a>
                <div className="capability-mobile-image"><ProjectImage project={projects.find(({id}) => id === area.project)!} /></div>
              </div>}
            </AboutAccordionItem>
          ))}
        </AboutAccordion>
        <figure className="capability-visual" key={graphic.id}>
          <ProjectImage project={graphic} />
          <figcaption>{graphic.name}</figcaption>
        </figure>
      </div>
    </div>
  </section>;
}

export function Stack() {
  return <section className="stack-section light-panel" id="stack" aria-labelledby="stack-title">
    <div className="section-container editorial-spacing">
      <SectionTitle id="stack-title" title={<>Minha <span>stack.</span></>} />
      <div className="stack-layout">
        <p className="stack-note">Tecnologias que uso nos projetos e ferramentas que estudo para ampliar meu repertório.</p>
        <div className="stack-grid">
          {stack.map(({ title, technologies }) => <section key={title} className="stack-group">
            <h3>{title}</h3>
            <ul>{technologies.map(({name, logo, study}) => <li key={name}>
              {logo && <img src={sitePath(`images/stack/${logo}.svg`)} alt="" width={22} height={22} loading="lazy" />}
              <span>{name}{study && <small>Em estudo</small>}</span>
            </li>)}</ul>
          </section>)}
        </div>
      </div>
    </div>
  </section>;
}

export function Certificates() {
  return <section id="certificados" className="section-container editorial-spacing" aria-labelledby="certificates-title">
    <SectionTitle id="certificates-title" title={<>Certificados<span>.</span></>} />
    <ul className="certificate-list">
      {certificates.map(({ title, issuer, date, href, label }) => <li key={title}>
        <div><h3>{title}</h3><p>{issuer} <span aria-hidden="true">·</span> <time dateTime={date}>{formatDate(date)}</time></p></div>
        {href && <Action href={href} external={href.startsWith("https:")}>{label || "Ver certificado"}</Action>}
      </li>)}
    </ul>
  </section>;
}

export function Building() {
  return <section className="building-section" aria-labelledby="building-title">
    <div className="section-container editorial-spacing">
      <SectionTitle id="building-title" label="Atualmente" title={<>O que estou <span>construindo.</span></>} />
      <ul className="building-list">
        {currentlyBuilding.map(({ project, status, summary }) => <li key={project.id}>
          <a href={sitePath(`projetos/${project.id}/`)}>
            <div className="building-thumb"><ProjectImage project={project} /></div>
            <div><span className="build-status">{status}</span><h3>{project.name}</h3><p>{summary}</p></div>
            <span className="building-arrow"><ArrowUpRight size={24} aria-hidden="true" /></span>
          </a>
        </li>)}
      </ul>
    </div>
  </section>;
}

export function PublicationList({ items }: { items: typeof publications }) {
  const grid = useRef<HTMLUListElement>(null);
  return <>
    <ul ref={grid} className={items.length > 1 ? "publication-grid mobile-carousel" : "publication-grid"}>
      {items.map(({ title, category, description, cover, date, postUrl }) => <li key={title}>
        <article>
          <img src={cover} alt={`Capa original de ${title}`} width={720} height={900} loading="lazy" decoding="async" />
          <div className="publication-meta"><span>{category}</span>{date && <time dateTime={date}>{formatDate(date)}</time>}</div>
          <h3>{title}</h3>
          <p>{description}</p>
          <a className="text-link" href={postUrl || profile.instagram} target="_blank" rel="noopener noreferrer">
            {postUrl ? "Ver publicação" : "Ver perfil no Instagram"}<ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </article>
      </li>)}
    </ul>
    <CarouselControls track={grid} count={items.length} label="Navegar pelas publicações" />
  </>;
}

export function ContentPreview() {
  return <section className="section-container editorial-spacing" id="conteudos-recentes" aria-labelledby="content-preview-title">
    <SectionTitle id="content-preview-title" title={<>Compartilhando <span>o que aprendo.</span></>}
      action={<Action href={sitePath("conteudos/")}>Todos os conteúdos</Action>} />
    <PublicationList items={publications.slice(0, 3)} />
    <div className="content-end"><Action href={profile.instagram} external>Visitar @santozs.tech</Action></div>
  </section>;
}

export function GitHubActivity() {
  return <section className="github-section light-panel" aria-labelledby="github-title">
    <div className="section-container editorial-spacing">
      <SectionTitle id="github-title" title={<>No <span>GitHub.</span></>} action={<Action href={profile.github} external icon={Github}>Ver meu perfil</Action>} />
      <div className="github-layout">
        <div>
          <h3>Repositórios públicos</h3>
          <AboutAccordion className="repo-list">
            {repositories.map((repo) => (
              <AboutAccordionItem key={repo.name} id={`repo-${repo.name}`} title={repo.name} status={repo.language} headingLevel={4}>
                {(isOpen) => <>
                  <OpenWordReveal text={repo.description} active={isOpen} />
                  <a className="text-link" href={repo.url} target="_blank" rel="noopener noreferrer">
                    Abrir repositório no GitHub <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </>}
              </AboutAccordionItem>
            ))}
          </AboutAccordion>
        </div>
        <div>
          <h3>Atividade pública recente</h3>
          <ul className="github-activity">
            {githubActivity.map(({date, title, url, repo}) => <li key={url}>
              <time dateTime={date}>{formatDate(date)}</time>
              <a href={url} target="_blank" rel="noopener noreferrer">{title} <strong>{repo}</strong></a>
            </li>)}
          </ul>
          <a className="text-link" href={sitePath("changelog/")}>Acompanhar o changelog <ArrowRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </div>
  </section>;
}
