import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X, Zap } from "lucide-react";
import { resume } from "../data/editorial";
import { profile } from "../data/portfolio";
import { sitePath } from "../routes";

export const navigation = [
  { id:"inicio", label:"Início", path:"", anchor:"#inicio" },
  { id:"sobre", label:"Sobre mim", path:"sobre/", anchor:"#sobre" },
  { id:"projetos", label:"Projetos", path:"projetos/", anchor:"#projetos" },
  { id:"conteudos", label:"Conteúdos", path:"conteudos/", anchor:"#conteudos-recentes" },
  { id:"contato", label:"Contato", path:"#contato", anchor:"#contato" },
];

export function navHref(item: (typeof navigation)[number], home = false) {
  return home ? item.anchor : sitePath(item.path);
}

export default function Header({ path }: { path: string }) {
  const home = path === "";
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(home ? "inicio" : path.split("/")[0]);
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const links = linksRef.current;
    const indicator = indicatorRef.current;
    if (!links || !indicator) return;
    let mounted = true;
    const measure = () => {
      const target = links.querySelector<HTMLAnchorElement>(`[data-nav-id="${hovered ?? focused ?? active}"]`);
      indicator.style.opacity = target ? "1" : "0";
      if (!target) return;
      indicator.style.width = `${target.offsetWidth}px`;
      indicator.style.height = `${target.offsetHeight}px`;
      indicator.style.transform = `translate3d(${target.offsetLeft}px,${target.offsetTop}px,0)`;
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(links);
    document.fonts.ready.then(() => { if (mounted) measure(); });
    return () => { mounted = false; observer.disconnect(); };
  }, [active, hovered, focused, menuOpen]);

  useEffect(() => {
    if (!home) return;
    const sections = navigation.map(({ id, anchor }) => ({
      id,
      section: document.getElementById(anchor.slice(1)),
    })).reverse();
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const threshold = (parseFloat(getComputedStyle(root).scrollPaddingTop) || 0) + 8;
        const current = sections.find(({ section }) => section && section.getBoundingClientRect().top <= threshold);
        const atBottom = window.scrollY + window.innerHeight >= root.scrollHeight - 4;
        setActive(atBottom ? "contato" : current?.id ?? "inicio");
      });
    };
    const onScroll = () => {
      setHovered(null);
      setFocused(null);
      update();
    };
    update();
    window.addEventListener("scroll", onScroll, { passive:true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, [home]);

  useEffect(() => {
    if (!menuOpen) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Element && !event.target.closest(".navbar")) setMenuOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 901px)");
    const onResize = () => { if (desktop.matches) setMenuOpen(false); };
    desktop.addEventListener("change", onResize);
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    return () => {
      desktop.removeEventListener("change", onResize);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
    };
  }, [menuOpen]);

  return (
    <header className="header">
      <nav className="navbar" aria-label="Navegação principal">
        <a className="brand" href={home ? "#inicio" : sitePath()} aria-label="Guilherme Santos — início" onClick={() => setMenuOpen(false)}>
          <span className="brand-symbol" aria-hidden="true"><Zap size={21} fill="currentColor" strokeWidth={1.5} /></span>
          <span>{profile.professionalName}<span className="brand-dot">.</span></span>
        </a>
        <div ref={linksRef} id="nav-menu" className={`nav-links${menuOpen ? " is-open" : ""}`}
          onMouseLeave={() => setHovered(null)} onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node)) setFocused(null);
          }}>
          <span className="nav-pill" ref={indicatorRef} aria-hidden="true" />
          {navigation.map((item) => (
            <a key={item.id} data-nav-id={item.id} href={navHref(item, home)}
              className={active === item.id ? "active" : undefined}
              aria-current={active === item.id ? (home ? "location" : "page") : undefined}
              onClick={() => setMenuOpen(false)} onMouseEnter={() => setHovered(item.id)}
              onFocus={(event) => {
                if (event.currentTarget.matches(":focus-visible")) setFocused(item.id);
              }}>
              {item.label}
            </a>
          ))}
          {resume && <a href={resume} className="nav-resume">Currículo <ArrowUpRight size={13} aria-hidden="true" /></a>}
        </div>
        <div className="nav-actions">
          <a href={home ? "#contato" : sitePath("#contato")} className="nav-contact" onClick={() => setMenuOpen(false)}>
            Falar comigo <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <button type="button" ref={menuButton} className="menu-toggle" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen} aria-controls="nav-menu" onClick={() => setMenuOpen((value) => !value)}>
            {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
          </button>
        </div>
      </nav>
    </header>
  );
}
