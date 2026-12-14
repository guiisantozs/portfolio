export const productIds = ["void", "legis-agent", "floresce-conquista", "dropou", "ares-go"] as const;

export const siteTitle = "Guilherme Santos — Desenvolvedor Full Stack";
export const siteDescription = "Portfólio de Guilherme Santos, estudante de Sistemas de Informação e desenvolvedor de produtos digitais. Projetos de software, inteligência artificial, automação e design.";
export const siteUrl = "https://guiisantozs.vercel.app/";

export const pageMetadata: Record<string, { title: string; description: string }> = {
  "": { title: siteTitle, description: siteDescription },
  sobre: { title: "Sobre mim", description: "Conheça a trajetória, a formação e as ferramentas de Guilherme Santos." },
  privacidade: { title: "Privacidade", description: "Como funciona a hospedagem do portfólio e o que acontece quando você entra em contato." },
  projetos: { title: "Projetos", description: "Explore os produtos digitais e os estudos de caso de Guilherme Santos." },
  conteudos: { title: "Conteúdos", description: "Carrosséis do Santos Tech sobre desenvolvimento, design, ferramentas e inteligência artificial." },
  changelog: { title: "Changelog", description: "Um registro das mudanças documentadas nos projetos e estudos de Guilherme Santos." },
  "projetos/void": { title: "Void", description: "Um diário de filmes, séries, jogos e animes, com biblioteca pessoal e recursos sociais." },
  "projetos/legis-agent": { title: "Legis Agent", description: "Um ambiente de atendimento administrativo e automação para escritórios de advocacia." },
  "projetos/floresce-conquista": { title: "Floresce Conquista", description: "Uma plataforma comunitária de acompanhamento da arborização urbana em Vitória da Conquista." },
  "projetos/dropou": { title: "Dropou", description: "Uma central para curadoria, agendamento e distribuição de ofertas de afiliados." },
  "projetos/ares-go": { title: "Ares Go", description: "Uma plataforma de preparação para concursos policiais com questões, simulados e trilhas de recuperação." },
  "404": { title: "Página não encontrada", description: "Volte ao portfólio de Guilherme Santos para explorar projetos e conteúdos." },
};

export function pageTitle(path: string) {
  return path ? `${pageMetadata[path]?.title ?? pageMetadata["404"].title} — Guilherme Santos` : siteTitle;
}
