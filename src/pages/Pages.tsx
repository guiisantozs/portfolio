import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Action, Contact, PageIntro, ProjectImage } from "../components/Editorial";
import { caseStudies } from "../data/caseStudies";
import { changelog, contentCategories, formatDate, publications } from "../data/editorial";
import { profile, projects } from "../data/portfolio";
import { sitePath } from "../routes";
import { Certificates, PublicationList, Stack } from "./HomeSections";
import { About } from "../components/HomeIntro";

export function AboutPage() {
  return <>
    <PageIntro title="Guilherme Santos" description="Desenvolvedor Full Stack e estudante de Sistemas de Informação em Vitória da Conquista." />
    <About />
    <Certificates />
    <Stack />
    <section className="setup-section section-container editorial-spacing" aria-labelledby="setup-title">
      <h2 className="display-heading" id="setup-title">Meu setup<span>.</span></h2>
      <dl>
        <div><dt>Ambiente de desenvolvimento</dt><dd>Windows, PowerShell e workspaces separados por projeto.</dd></div>
        <div><dt>Implementação e revisão</dt><dd>Git, GitHub, Orca e Codex.</dd></div>
        <div><dt>Validação e movimento</dt><dd>Chrome e Playwright para testes de interface. Remotion e HyperFrames para estudos de animação.</dd></div>
      </dl>
    </section>
    <Contact />
  </>;
}

export function ProjectsPage() {
  return <>
    <PageIntro title="Todos os projetos" description="Produtos que desenvolvo, com os problemas que motivaram cada um e as decisões que fizeram parte do caminho." />
    <section className="section-container catalogue" aria-label="Catálogo de projetos">
      <ul>
        {projects.map((project) => <li key={project.id}>
          <a href={sitePath(`projetos/${project.id}/`)}>
            <div className="catalogue-image"><ProjectImage project={project} /></div>
            <div>
              <p className="section-label">{project.category}</p>
              <h2>{project.name}</h2>
              <p>{project.description[0]}</p>
            </div>
            <span className="catalogue-arrow" aria-hidden="true"><ArrowUpRight size={25} /></span>
          </a>
        </li>)}
      </ul>
    </section>
  </>;
}

export function CaseStudyPage({ projectId }: { projectId: string }) {
  const project = projects.find(({id}) => id === projectId);
  if (!project || !(project.id in caseStudies)) return <NotFoundPage />;
  const study = caseStudies[project.id as keyof typeof caseStudies];
  const next = projects.at((projects.indexOf(project) + 1) % projects.length)!;
  const blocks = [
    ["O problema", study.premise],
    ["A solução", study.solution],
    ["Arquitetura", study.architecture],
    ["Processo de desenvolvimento", study.process],
    ["Desafio técnico", study.challenge],
    ["O que aprendi", study.learning],
  ];

  return <article className={`case-study case-${project.id}`}>
    <PageIntro title={project.name} description={project.category} back={{href:sitePath("projetos/"),label:"Todos os projetos"}} />
    <div className="section-container case-cover"><ProjectImage project={project} /></div>
    <div className="section-container case-layout editorial-spacing">
      <aside className="case-index" aria-label="Navegação do estudo de caso">
        <a href="#visao-geral">Visão geral</a>
        <a href="#funcionalidades">Funcionalidades</a>
        <a href="#decisoes">Decisões técnicas</a>
        <a href="#estado">Estado do projeto</a>
      </aside>
      <div className="case-narrative">
        <section id="visao-geral">
          <h2>Visão geral</h2>
          {project.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>
        <section id="funcionalidades">
          <h2>Principais funcionalidades</h2>
          <ul>{study.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        </section>
        <section id="decisoes">
          <h2>Decisões técnicas</h2>
          {blocks.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}
          <h3>Tecnologias</h3>
          <ul className="case-tools">{study.stack.map((tool) => <li key={tool}>{tool}</li>)}</ul>
        </section>
        {project.featureGroups && <section aria-labelledby="stage-title">
          <h2 id="stage-title">Evolução das funcionalidades</h2>
          {project.featureGroups.map(({status,features}) => <div key={status}><h3>{status}</h3><ul>{features.map((feature) => <li key={feature}>{feature}</li>)}</ul></div>)}
        </section>}
        <section id="estado">
          <h2>Estado do projeto</h2><p>{study.status}</p>
          {(project.demo || project.github) && <div className="case-actions">
            {project.demo && <Action href={project.demo} external primary>Acessar aplicação</Action>}
            {project.github && <Action href={project.github} external>Ver código no GitHub</Action>}
          </div>}
        </section>
      </div>
    </div>
    <div className="section-container case-next"><span>Próximo projeto</span><Action href={sitePath(`projetos/${next.id}/`)}>{next.name}</Action></div>
  </article>;
}

export function ContentsPage() {
  const [filter, setFilter] = useState("Todos");
  const results = filter === "Todos" ? publications : publications.filter(({category}) => category === filter);
  return <>
    <PageIntro title="Conteúdos" description="Carrosséis e guias do Santos Tech sobre ferramentas, desenvolvimento e design." />
    <section className="section-container inner-end" aria-label="Acervo do Santos Tech">
      <div className="filter-row" role="group" aria-label="Filtrar conteúdos por categoria">
        {["Todos", ...contentCategories].map((category) => <button type="button" key={category}
          aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}
      </div>
      {results.length ? <PublicationList items={results} /> : <p className="empty-state" role="status">Ainda não há conteúdos nesta categoria.</p>}
      <div className="content-end"><Action href={profile.instagram} external>Visitar @santozs.tech</Action></div>
    </section>
  </>;
}

export function ChangelogPage() {
  return <>
    <PageIntro title="Changelog" description="Acontecimentos documentados na evolução dos projetos e da minha formação." />
    <ol className="section-container changelog-list inner-end">
      {changelog.map(({date, category, title, detail, path}) => <li key={date + title}>
        <time dateTime={date}>{formatDate(date)}</time>
        <div><p className="section-label">{category}</p><h2>{title}</h2><p>{detail}</p>
          <a className="text-link" href={sitePath(path)}>Explorar <ArrowRight size={15} aria-hidden="true" /></a>
        </div>
      </li>)}
    </ol>
  </>;
}

export function PrivacyPage() {
  return <>
    <PageIntro title="Privacidade" description="Você pode explorar meus projetos sem criar uma conta ou preencher formulários." />
    <div className="section-container case-narrative inner-end">
      <section>
        <h2>Durante a visita</h2>
        <p>O código deste portfólio não grava cookies nem usa ferramentas de análise de audiência. As fontes e imagens ficam hospedadas junto com o site.</p>
        <p>A Vercel hospeda as páginas e pode processar dados técnicos, como seu endereço IP e informações do navegador, para entregar e proteger o site.</p>
        <a className="text-link" href="https://vercel.com/legal/privacy-notice" target="_blank" rel="noopener noreferrer">Aviso de privacidade da Vercel <ArrowUpRight size={15} aria-hidden="true" /></a>
      </section>
      <section>
        <h2>Links e mensagens</h2>
        <p>Os links para redes sociais e outros projetos levam a sites com suas próprias práticas de privacidade. O botão do WhatsApp abre uma sugestão de mensagem. Você decide se quer enviá-la.</p>
        <p>Se me escrever, uso seus dados de contato e o que você me contar para responder à sua mensagem. Para consultar, corrigir ou pedir a exclusão desses dados, escreva para mim, Guilherme Santos.</p>
        <a className="text-link" href={`mailto:${profile.email}`}>{profile.email}</a>
      </section>
    </div>
  </>;
}

export function NotFoundPage() {
  return <div className="not-found">
    <PageIntro title="Página não encontrada" description="O endereço pode ter mudado. Você pode voltar ao início ou abrir o catálogo de projetos." />
    <div className="section-container inner-end not-found-actions">
      <Action href={sitePath()} primary>Voltar ao início</Action>
      <Action href={sitePath("projetos/")}>Ver projetos</Action>
    </div>
  </div>;
}
