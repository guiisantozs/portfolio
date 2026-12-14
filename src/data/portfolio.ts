export const profile = {
  name: "Guilherme Santos",
  professionalName: "Santos Tech",
  instagram: "https://www.instagram.com/santozs.tech/",
  github: "https://github.com/guiisantozs",
  linkedin:
    "https://www.linkedin.com/in/gui-santos-5489052b6/?skipRedirect=true",
  email: "guiisantozs@gmail.com",
  phone: "+5577988337134",
  location: "Vitória da Conquista, BA",
};

const avatarDirectory = `${import.meta.env.BASE_URL}images/avatars`;
const avatarAsset = (name: string, alt: string) => ({
  original: `${avatarDirectory}/${name}.png`,
  optimized: `${avatarDirectory}/${name}.webp`,
  small: `${avatarDirectory}/${name}-560.webp`,
  alt,
});

export const avatars = {
  hero: avatarAsset(
    "arms-crossed",
    "Avatar 3D de Guilherme Santos com os braços cruzados",
  ),
  about: avatarAsset(
    "pointing",
    "Avatar 3D de Guilherme Santos apontando para a apresentação ao lado",
  ),
  laptop: avatarAsset(
    "laptop",
    "Avatar 3D de Guilherme Santos com um notebook",
  ),
};

export type AvatarVariant = keyof typeof avatars;

export type Project = {
  id: string;
  name: string;
  category: string;
  description: string[];
  scope: string[];
  featureGroups?: { status: string; features: string[] }[];
  technologies: string[];
  layout: "featured" | "large" | "medium";
  catalogOnly?: boolean;
  image?: string;
  imageAlt?: string;
  imageSmall?: string;
  cover?: string;
  coverSmall?: string;
  demo?: string;
  github?: string;
};

// Add technologies, screenshots and public URLs only after confirming them.
export const projects: Project[] = [
  {
    id: "void",
    name: "Void",
    category: "Entretenimento / Plataforma social",
    description: [
      "Criei o Void para guardar os filmes, séries, jogos e animes que já conheço e os que quero descobrir.",
      "Dá para começar uma lista no navegador, sem cadastro. Com uma conta, você sincroniza a biblioteca, segue outras pessoas e escolhe quais avaliações quer publicar.",
    ],
    layout: "featured",
    github: `${profile.github}/voidd`,
    image: `${import.meta.env.BASE_URL}images/projects/void.webp`,
    imageSmall: `${import.meta.env.BASE_URL}images/projects/void-900.webp`,
    scope: [
      "Avaliações de conteúdos",
      "Perfis e funcionalidades sociais",
      "Listas e acompanhamento",
    ],
    technologies: [],
  },
  {
    id: "legis-agent",
    name: "Legis Agent",
    category: "Inteligência Artificial / LegalTech",
    description: [
      "No Legis Agent, a equipe de um escritório de advocacia acompanha as conversas com clientes e a agenda de atendimentos.",
      "A IA consulta os horários livres e sugere uma opção. A reserva só entra na agenda depois que o cliente confirma. A equipe pode assumir a conversa a qualquer momento.",
    ],
    layout: "medium",
    cover: `${import.meta.env.BASE_URL}images/projects/legis-agent.webp`,
    imageAlt: "Dashboard anterior do Legis Agent com indicadores de atendimento, agenda e conversas fictícias",
    scope: [],
    featureGroups: [
      {
        status: "Implementado e validado localmente",
        features: [
          "Atendimento inteligente no laboratório com Hermes Agent e o modelo local Qwen3-4B.",
          "Cadastro de clientes, histórico de conversas e dashboard de acompanhamento operacional.",
          "Agendamento automatizado mediante confirmação explícita do cliente.",
          "Transferência para atendimento humano e controle individual da IA por conversa.",
          "Base de conhecimento aprovada pelo escritório e acervo inicial de fontes jurídicas oficiais.",
        ],
      },
      {
        status: "Em desenvolvimento",
        features: [
          "WhatsApp com entrega simulada no laboratório. O piloto da Cloud API está suspenso devido a um bloqueio de envio da Meta.",
        ],
      },
      {
        status: "Planejado",
        features: [
          "Sincronização com o Google Agenda após a conclusão do fluxo OAuth.",
        ],
      },
    ],
    technologies: [
      "React", "TypeScript", "Vite", "Python", "FastAPI", "PostgreSQL",
      "Hermes Agent", "Qwen3-4B (LLM local)",
    ],
  },
  {
    id: "floresce-conquista",
    name: "Floresce Conquista",
    category: "Meio ambiente / Comunidade",
    demo: "https://floresce-conquista.vercel.app/",
    description: [
      "O mapa do Floresce Conquista mostra onde a comunidade plantou árvores em Vitória da Conquista.",
      "Cada plantio tem um histórico de fotos e cuidados. Quando só sabemos o bairro, o mapa destaca a região para deixar claro que a localização é aproximada.",
    ],
    layout: "medium",
    image: `${import.meta.env.BASE_URL}images/projects/floresce-conquista-home.webp`,
    imageSmall: `${import.meta.env.BASE_URL}images/projects/floresce-conquista-home-900.webp`,
    imageAlt: "Página inicial do Floresce Conquista, com uma cena de convivência em um parque de Vitória da Conquista",
    scope: [
      "Mapa interativo",
      "Registro de árvores",
      "Acompanhamento de plantios",
    ],
    technologies: [],
  },
  {
    id: "dropou",
    name: "Dropou",
    category: "Automação / Gestão de ofertas",
    demo: "https://dropou-automation.vercel.app/",
    description: [
      "Com o Dropou, quem divulga ofertas de afiliados pode revisar o preço, a imagem e a legenda antes de agendar uma publicação.",
      "O agendamento guarda uma cópia da oferta aprovada. Se alguém editar o produto depois, a mensagem que está na fila continua como foi revisada.",
    ],
    layout: "large",
    image: `${import.meta.env.BASE_URL}images/projects/dropou.webp`,
    imageSmall: `${import.meta.env.BASE_URL}images/projects/dropou-900.webp`,
    scope: [
      "Organização por nichos",
      "Curadoria de ofertas",
      "Integrações de distribuição",
    ],
    technologies: [],
  },
  {
    id: "ares-go",
    name: "Ares Go",
    category: "Educação / Concursos",
    demo: "https://ares-go.vercel.app/",
    description: [
      "Criei o Ares Go, uma plataforma de preparação para concursos policiais, para ajudar quem estuda a decidir o que revisar depois de um simulado.",
      "O caderno de erros agrupa as questões por assunto. A partir dele, dá para rever a matéria e fazer outro treino para conferir o que você aprendeu.",
    ],
    layout: "medium",
    catalogOnly: true,
    image: `${import.meta.env.BASE_URL}images/projects/ares-go.webp`,
    imageSmall: `${import.meta.env.BASE_URL}images/projects/ares-go-900.webp`,
    cover: `${import.meta.env.BASE_URL}images/projects/ares-go-cover.webp`,
    coverSmall: `${import.meta.env.BASE_URL}images/projects/ares-go-cover-900.webp`,
    scope: [
      "Dashboard gamificado",
      "Questões e simulados",
      "Organização de estudos",
    ],
    technologies: [],
  },
];

export const featuredProjects = projects.filter((project) => !project.catalogOnly);
