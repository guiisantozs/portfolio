import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUp, ArrowUpRight, Check, Copy, type LucideIcon } from "lucide-react";
import { resume, socialLinks } from "../data/editorial";
import { profile, type Project } from "../data/portfolio";
import { sitePath } from "../routes";
import { navigation, navHref } from "./Header";

const contactMessage = "Olá, Guilherme! Vi seu portfólio e gostaria de conversar sobre um projeto.";
const whatsappUrl = `https://wa.me/${profile.phone.replace(/\D/g, "")}?text=${encodeURIComponent(contactMessage)}`;

export function Action({ href, children, primary = false, icon: Icon = ArrowUpRight, external = false }: {
  href: string;
  children: ReactNode;
  primary?: boolean;
  icon?: LucideIcon;
  external?: boolean;
}) {
  return <a href={href} className={`button ${primary ? "button-primary" : "action-outline"}`} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
    {children}<span className="button-icon"><Icon size={16} aria-hidden="true" /></span>
  </a>;
}

export function SectionMark() {
  return <span className="section-mark" aria-hidden="true"><i /><i /><i /></span>;
}

export function SectionTitle({ id, title, action, label }: {
  id: string;
  title: ReactNode;
  action?: ReactNode;
  label?: string;
}) {
  return <div className="section-heading editorial-heading">
    <div>{label && <p className="eyebrow"><SectionMark />{label}</p>}<h2 id={id} className="display-heading">{title}</h2></div>
    {action}
  </div>;
}

export function ProjectImage({ project, className = "" }: { project: Project; className?: string }) {
  const src = project.image || project.cover;
  if (!src) return null;
  return <img className={className} src={src} alt={project.imageAlt ?? `Captura do projeto ${project.name}`} width={1600} height={900} loading="lazy" decoding="async" />;
}

export function PageIntro({ title, description, back }: {
  title: string;
  description?: string;
  back?: { href: string; label: string };
}) {
  return <header className="page-intro section-container">
    {back && <a className="back-link" href={back.href}><ArrowRight size={15} aria-hidden="true" /> {back.label}</a>}
    <h1>{title}<span>.</span></h1>
    {description && <p>{description}</p>}
  </header>;
}

export function Contact() {
  const [copyState, setCopyState] = useState<"idle"|"copied"|"error">("idle");
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(reset.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
    clearTimeout(reset.current);
    reset.current = setTimeout(() => setCopyState("idle"), 3000);
  };

  return <section className="contact-band section-container" id="contato" aria-labelledby="contact-title">
    <div className="contact-inner">
      <div>
        <p className="eyebrow"><SectionMark /> Contato</p>
        <h2 id="contact-title">Vamos construir <span>algo juntos?</span></h2>
        <p>Se você tem uma vaga ou um projeto em mente, me conte um pouco sobre o que precisa.</p>
        <div className="contact-address">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <button className="copy-button" aria-label={copyState === "copied" ? "E-mail copiado" : "Copiar e-mail"} type="button" onClick={copy}>
            {copyState === "copied" ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          </button>
          <p role="status" className={copyState === "error" ? "copy-feedback" : "sr-only"}>
            {copyState === "copied" ? "E-mail copiado." : copyState === "error" ? "Use o endereço de e-mail acima." : ""}
          </p>
        </div>
      </div>
      <div className="contact-actions">
        <a href={whatsappUrl} className="button button-primary" target="_blank" rel="noopener noreferrer">
          Falar pelo WhatsApp
          <span className="button-icon">
            <img src={sitePath("images/whatsapp.svg")} alt="" width={18} height={18} />
          </span>
        </a>
        {resume && <Action href={resume}>Currículo</Action>}
      </div>
    </div>
  </section>;
}

export function Footer() {
  return <footer className="footer section-container portfolio-footer">
    <nav className="footer-navigation" aria-label="Links do rodapé">
      {navigation.map((item) => <a key={item.id} href={navHref(item)}>{item.label}</a>)}
      <a href={sitePath("changelog/")}>Changelog</a>
      <a href={sitePath("privacidade/")}>Privacidade</a>
    </nav>
    <div className="footer-bottom">
      <a className="footer-brand" href={sitePath()}>Santos Tech<span>.</span></a>
      <div className="footer-socials">
        {socialLinks.map(({name,url}) => <a key={name} href={url} target="_blank" rel="noopener noreferrer">{name} <ArrowUpRight size={12} aria-hidden="true" /></a>)}
      </div>
      <span>© {new Date().getFullYear()} Guilherme Santos</span>
      <a href="#main" className="footer-top-link">Voltar ao topo <ArrowUp size={14} aria-hidden="true" /></a>
    </div>
  </footer>;
}
