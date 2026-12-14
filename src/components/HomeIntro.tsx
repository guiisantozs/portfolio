import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Asterisk, Check, Code2, Github, Instagram, Linkedin, Mail, Pause, Play, Quote } from "lucide-react";
import Avatar from "./Avatar";
import ScrambleName from "./ScrambleName";
import ProjectGrid from "./ProjectGrid";
import { SectionMark } from "./Editorial";
import { AboutAccordion, AboutAccordionItem } from "./AboutAccordion";
import { OpenWordReveal, ScrollWordReveal } from "./WordReveal";
import { formatDate, milestones } from "../data/editorial";
import { profile } from "../data/portfolio";
import { sitePath } from "../routes";

const disciplines = [
  "Full Stack",
  "Web Apps",
  "Automação",
  "Aplicativos",
  "Produtos Digitais",
];
const marqueeItems = Array.from({ length: 3 }, () => disciplines).flat();

export function Hero() {
  return (
    <section
      className="hero section-container"
      id="inicio"
      aria-labelledby="hero-title"
    >
      <div className="hero-heading text-center">
        <p className="hero-badge">
          <span>
            <Code2 size={13} />
          </span>
          Desenvolvimento <b>·</b> Automação <b>·</b> IA
        </p>
        <h1 id="hero-title" aria-label="Guilherme Santos">
          <ScrambleName />
          <span className="title-spark" aria-hidden="true">
            <Asterisk size={25} strokeWidth={1.6} />
          </span>
        </h1>
        <p className="hero-role">Desenvolvedor Full Stack & Automação</p>
        <p className="hero-tagline">
          Transformando ideias em produtos digitais reais.
        </p>
      </div>
      <a
        className="availability-seal"
        href="#contato"
        aria-label="Vamos construir algo juntos — entrar em contato"
      >
        <svg className="seal-type" viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <path
              id="seal-circle"
              d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"
            />
          </defs>
          <text>
            <textPath href="#seal-circle" textLength="222">
              VAMOS CONSTRUIR • ALGO JUNTOS •{" "}
            </textPath>
          </text>
        </svg>
        <span className="seal-icon">
          <ArrowUpRight size={23} />
        </span>
      </a>
      <div className="hero-stage">
        <div className="hero-backdrop" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <Avatar
          className="hero-portrait"
          variant="hero"
          priority
          sizes="(max-width: 760px) 90vw, (max-width: 1100px) 48vw, 570px"
        />
        <aside className="hero-left">
          <div className="social-block">
            <p>Vamos nos conectar</p>
            <div className="social-links">
              <a
                href={profile.github}
                title="GitHub"
                aria-label="GitHub de Guilherme"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={19} />
              </a>
              <a
                href={profile.linkedin}
                title="LinkedIn"
                aria-label="LinkedIn de Guilherme"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                title="E-mail"
                aria-label="Enviar e-mail para Guilherme"
              >
                <Mail size={19} />
              </a>
              <a
                href={profile.instagram}
                title="Santos Tech no Instagram"
                aria-label="Instagram profissional Santos Tech, @santozs.tech"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram size={19} />
              </a>
            </div>
          </div>
          <div className="hero-note">
            <span className="mini-orbit" aria-hidden="true">
              <Code2 size={21} />
            </span>
            <p>
              <strong>Ideias. Código. Possibilidades.</strong>
              <br />
              Desenvolvimento com propósito
              <br />e vontade de construir.
            </p>
          </div>
        </aside>
        <aside className="hero-right">
          <div className="hero-quote">
            <Quote size={25} aria-hidden="true" />
            <p>
              Gosto de mergulhar na tecnologia até entender como tudo funciona.
            </p>
          </div>
          <div className="hero-chips">
            <span>Full Stack</span>
            <span>Web Apps</span>
            <span className="chip-star" aria-hidden="true">
              <Asterisk size={21} />
            </span>
            <span>Automação</span>
            <span>Aplicativos</span>
            <span>Produtos Digitais</span>
          </div>
        </aside>
        <div className="hero-buttons">
          <a href="#projetos" className="button button-primary">
            Ver meus projetos{" "}
            <span className="button-icon">
              <ArrowUpRight size={18} />
            </span>
          </a>
          <a href="#contato" className="button button-secondary">
            Vamos conversar <ArrowUpRight size={17} />
          </a>
        </div>
        <a
          href="#projetos"
          className="scroll-hint"
          aria-label="Rolar até projetos"
        >
          <ArrowDown size={16} />
        </a>
      </div>
    </section>
  );
}

export function Marquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="marquee" aria-label={disciplines.join(", ")}>
      <button type="button" className="marquee-toggle" aria-label={paused ? "Retomar movimento da faixa" : "Pausar movimento da faixa"} onClick={() => setPaused((value) => !value)}>
        {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
      </button>
      <div className="marquee-window">
        <div className="marquee-track" aria-hidden="true" style={paused ? { animationPlayState: "paused" } : undefined}>
          {[0, 1].map((copy) => (
            <div className="marquee-group" key={copy}>
              {marqueeItems.map((item, index) => (
                <span key={`${item}-${index}`}>
                  {item}
                  <i className="marquee-separator" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturedProjects() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  return (
    <section
      className="projects-section section-container"
      id="projetos"
      aria-labelledby="projects-title"
    >
      <p className="eyebrow">
        <SectionMark />
        Meus projetos
      </p>
      <div className="section-heading">
        <h2 id="projects-title">
          Transformando ideias
          <br className="desktop-break" /> em <span>projetos reais.</span>
          <Asterisk className="heading-asterisk" size={24} aria-hidden="true" />
        </h2>
        <a className="pill-link" href={sitePath("projetos/")}>
          Ver todos os projetos
          <span>
            <ArrowRight size={17} />
          </span>
        </a>
      </div>
      <ProjectGrid onDetails={(project) => setExpandedId(project.id)} expandedId={expandedId} onClose={() => setExpandedId(null)} />
      <p className="projects-footnote">
        <span />
        Projetos próprios, em constante construção.
      </p>
    </section>
  );
}

export function About() {
  return (
    <section className="about-section" id="sobre" aria-labelledby="about-title">
      <div className="about-inner section-container">
        <div className="about-visual">
          <div className="about-shape" aria-hidden="true">
            <Asterisk className="about-star" size={54} strokeWidth={1.5} />
            <span className="about-outline" />
          </div>
          <Avatar
            className="about-avatar"
            variant="about"
            sizes="(max-width: 760px) 340px, (max-width: 1100px) 40vw, 425px"
          />
          <div className="about-stickers" aria-hidden="true">
            <span>Desenvolvimento Web</span>
            <span>Automação</span>
            <span>Ideias em movimento</span>
            <span>IA aplicada</span>
            <span>Produtos Digitais</span>
          </div>
        </div>
        <div className="about-copy">
          <p className="eyebrow">
            <SectionMark />
            Sobre mim
          </p>
          <h2 id="about-title">
            Quem é{" "}
            <span>
              Guilherme
              <br className="desktop-break" /> Santos?
            </span>
          </h2>
          <ScrollWordReveal paragraphs={[
            "Estudo Sistemas de Informação em Vitória da Conquista e desenvolvo aplicações web. Nos meus projetos, exploro como usar automação e IA em tarefas do dia a dia, como revisar uma oferta ou marcar uma consulta.",
            "Estou em constante evolução, aprofundando meus conhecimentos técnicos e buscando transformar ideias em soluções práticas.",
          ]} />
          <p className="professional-profile">
            Meu perfil profissional é{" "}
            <a
              href={profile.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              Santos Tech <Instagram size={14} aria-hidden="true" />
            </a>
            , no Instagram.
          </p>
          <div className="about-highlights">
            <span>
              <Check size={13} />
              Desenvolvimento web
            </span>
            <span>
              <Check size={13} />
              Automação e IA
            </span>
            <span>
              <Check size={13} />
              Projetos próprios
            </span>
          </div>
          <div className="about-actions">
            <a
              href={profile.github}
              className="pill-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Conheça meu GitHub
              <span>
                <ArrowUpRight size={17} />
              </span>
            </a>
          </div>
          <AboutAccordion>
            <AboutAccordionItem id="skills" title="Skills & aprendizado">
              {(isOpen) => (
                <OpenWordReveal active={isOpen} text="Uso React, TypeScript, Python, FastAPI e PostgreSQL nos meus projetos. Continuo estudando Java orientado a objetos e ferramentas de IA." />
              )}
            </AboutAccordionItem>
            <AboutAccordionItem id="formacao" title="Sistemas de Informação" status="Em andamento">
              {(isOpen) => (
                <OpenWordReveal active={isOpen} text="Bacharelado em Sistemas de Informação · Unex. Formação em andamento, com cursos introdutórios e aprendizado contínuo na prática." />
              )}
            </AboutAccordionItem>
            <AboutAccordionItem id="trajetoria" title="Minha trajetória">
              <ol className="about-career">
                {milestones.filter(({ id }) => id !== "formacao").map(({ id, title, detail, date }) => (
                  <li key={id}>
                    <strong>{title}</strong>
                    {date && <time dateTime={date}>{formatDate(date)}</time>}
                    <p>{detail}</p>
                  </li>
                ))}
              </ol>
              <a className="about-certificate-link" href={sitePath("sobre/#certificados")}>Ver certificados <ArrowUpRight size={14} aria-hidden="true" /></a>
            </AboutAccordionItem>
          </AboutAccordion>
        </div>
      </div>
    </section>
  );
}
