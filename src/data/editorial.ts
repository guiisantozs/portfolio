import { profile, projects } from "./portfolio";

const base = import.meta.env.BASE_URL;

export const portrait = {
  source: "",
  alt: "Retrato de Guilherme Santos",
};

export const resume = "" as string;

export const socialLinks = [
  { name: "GitHub", url: profile.github },
  { name: "LinkedIn", url: profile.linkedin },
  { name: "Instagram", url: profile.instagram },
];

export const disciplines = [
  { title: "Desenvolvimento Full Stack", project: "void", description: "Aplicações web, plataformas digitais e APIs que conectam a interface às regras do produto.", example: "No Void, a biblioteca pessoal funciona no navegador e pode ser sincronizada com uma conta." },
  { title: "Inteligência Artificial", project: "legis-agent", description: "Integração de agentes, modelos de linguagem e ferramentas com permissões claras.", example: "No Legis Agent, o agente propõe horários com base na disponibilidade e encaminha conversas para uma pessoa quando necessário." },
  { title: "Automação de processos", project: "dropou", description: "Ferramentas para reduzir o trabalho repetitivo em fluxos de revisão e operação.", example: "No Dropou, o cadastro, a revisão e o agendamento de ofertas acontecem no mesmo fluxo." },
  { title: "Design & UI/UX", project: "floresce-conquista", description: "Interfaces que ajudam as pessoas a entender informações e tomar decisões.", example: "No Floresce Conquista, mapa, filtros e lista acessível oferecem diferentes formas de acompanhar os plantios." },
];

type Technology = { name: string; logo?: string; study?: boolean };
export const stack: { title: string; technologies: Technology[] }[] = [
  { title: "Frontend", technologies: [{name:"HTML",logo:"html5"},{name:"CSS",logo:"css"},{name:"JavaScript",logo:"javascript"},{name:"TypeScript",logo:"typescript"},{name:"React",logo:"react"},{name:"Next.js",logo:"nextdotjs"},{name:"Vite",logo:"vite"},{name:"Tailwind CSS",logo:"tailwindcss"}] },
  { title: "Backend", technologies: [{name:"Python",logo:"python"},{name:"FastAPI",logo:"fastapi"},{name:"APIs REST"},{name:"Java",logo:"java",study:true}] },
  { title: "Banco de dados", technologies: [{name:"SQL"},{name:"PostgreSQL",logo:"postgresql"},{name:"Supabase",logo:"supabase"}] },
  { title: "IA e automação", technologies: [{name:"Modelos de linguagem"},{name:"Agentes de IA"},{name:"Hermes Agent"},{name:"Codex"},{name:"Claude",logo:"claude"},{name:"Ollama",logo:"ollama",study:true}] },
  { title: "Ferramentas e design", technologies: [{name:"Git",logo:"git"},{name:"GitHub",logo:"github"}] },
];

export const milestones = [
  { id:"comeco", title:"Primeiros projetos em programação", detail:"Estudos de HTML, CSS e JavaScript, seguidos pela prática de Java orientado a objetos e pelo projeto de aprendizado do curso.dev." },
  { id:"campneus", title:"Jovem Aprendiz na Campneus Pirelli", detail:"Experiência como Jovem Aprendiz na Campneus Pirelli." },
  { id:"formacao", title:"Sistemas de Informação", note:"Em andamento", detail:"Bacharelado na Unex, com foco em desenvolvimento de software e aplicação dos estudos em projetos próprios." },
  { id:"sondreny", title:"Experiência na Sondreny Advocacia", detail:"Vivência no setor jurídico e desenvolvimento de soluções para rotinas administrativas." },
  { id:"alura", title:"Desenvolvimento Full Stack com IA", date:"2026-11-24", detail:"Conclusão do curso da Alura “Entendendo a carreira Dev Full Stack do futuro: do zero com IA”." },
  { id:"produtos", title:"Criação dos meus produtos digitais", detail:"Construção de produtos próprios, como Void, Floresce Conquista, Legis Agent e Dropou." },
] satisfies { id:string; title:string; detail:string; note?:string; date?:string }[];

export const certificates: { title: string; issuer: string; date: string; href?: string; label?: string }[] = [
  { title: "Entendendo a carreira Dev Full Stack do futuro: do zero com IA", issuer: "Alura", date: "2026-11-24", href: "https://cursos.alura.com.br/certificate/ea71fd60-d530-458a-9864-4836a17e525c", label: "Verificar na Alura" },
  { title: "Letramento Digital", issuer: "Fundação Bradesco · Escola Virtual", date: "2026-01-22", href: `${base}certificados/letramento-digital.pdf` },
  { title: "Fundamentos de TI: Hardware e Software", issuer: "Fundação Bradesco · Escola Virtual", date: "2026-01-21", href: `${base}certificados/fundamentos-de-ti.pdf` },
];

export const currentlyBuilding = [
  { id: "legis-agent", status: "Atendimento local em testes", summary: "Atendimento inteligente e automação administrativa para escritórios de advocacia." },
  { id: "dropou", status: "Em evolução", summary: "Curadoria, gerenciamento e distribuição de ofertas de afiliados." },
].map((item) => ({ ...item, project: projects.find((project) => project.id === item.id)! }));

export const contentCategories = ["Inteligência artificial", "Ferramentas", "Desenvolvimento", "Design & UI/UX", "Produtividade", "Estudos e aprendizados"] as const;
type ContentCategory = (typeof contentCategories)[number];

type Publication = {
  title: string;
  category: ContentCategory;
  description: string;
  cover: string;
  date?: string;
  postUrl?: string;
};

export const publications: Publication[] = [
  { title:"5 skills que deveriam ser ilegais no Claude Code", category:"Ferramentas", description:"Um guia visual de recursos para 3D, animação, microinterações e direção de movimento.", cover:`${base}images/conteudos/cinco-skills.webp` },
  { title:"4 sites para estudar design por partes", category:"Design & UI/UX", description:"Referências para estudar aberturas, páginas de preço, chamadas para ação e layouts.", cover:`${base}images/conteudos/quatro-sites.webp` },
  { title:"10 prompts do Muse", category:"Inteligência artificial", description:"Ideias de prompts para quem empreende, da comparação de preços à criação de conteúdo.", cover:`${base}images/conteudos/muse.webp` },
];

export const repositories = [
  {
    name: "clone-tabnews",
    language: "JavaScript",
    description: "Projeto de estudo do curso.dev, do Filipe Deschamps. Neste repositório, reúno exercícios e registro o que aprendo enquanto recrio o TabNews.",
    url: `${profile.github}/clone-tabnews`,
  },
  {
    name: "voidd",
    language: "JavaScript",
    description: "O Void é um diário digital de filmes, séries, jogos e animes. Você pode descobrir o que assistir ou jogar, organizar sua biblioteca, marcar favoritos e escrever avaliações. As avaliações ficam privadas por padrão, e você escolhe quais quer compartilhar. Desenvolvido com Next.js, React e Supabase.",
    url: `${profile.github}/voidd`,
  },
  {
    name: "floresceconquista_unex",
    language: "Angular · TypeScript",
    description: "Versão reduzida do Floresce Conquista feita em dupla para apresentar um trabalho de faculdade. A aplicação permite cadastrar e acompanhar plantios de árvores e visualizar o progresso de uma meta de arborização. Foi construída com Angular e TypeScript, com os dados salvos no navegador.",
    url: `${profile.github}/floresceconquista_unex`,
  },
  {
    name: "portfolio",
    language: "TypeScript · React",
    description: "Código deste portfólio. Escrevi os estudos de caso em TypeScript e uso o Vite para gerar as páginas que publico na Vercel.",
    url: `${profile.github}/portfolio`,
  },
];

export const githubActivity = [
  { date:"2026-12-02", title:"Adicionei aos favoritos", repo:"stablyai/orca", url:"https://github.com/stablyai/orca" },
  { date:"2026-11-30", title:"Criei o repositório", repo:"floresceconquista_unex", url:`${profile.github}/floresceconquista_unex` },
  { date:"2026-11-27", title:"Tornei público o repositório", repo:"voidd", url:`${profile.github}/voidd` },
];

export const changelog = [
  { date:"2026-12-09", category:"Atualização de produto", title:"Legis Agent · atendimento em laboratório", detail:"O fluxo local passou a usar Hermes e filas simuladas com PostgreSQL.", path:"projetos/legis-agent/" },
  { date:"2026-11-25", category:"Atualização de produto", title:"Floresce Conquista · diário e mudas", detail:"O histórico do projeto registra a implantação das melhorias de interação no diário e na seção Mudas.", path:"projetos/floresce-conquista/" },
  { date:"2026-11-24", category:"Certificação", title:"Curso Full Stack com IA", detail:"Certificado de conclusão do curso introdutório da Alura.", path:"sobre/#certificados" },
  { date:"2026-11-07", category:"Atualização de produto", title:"Ares Go · missões de recuperação", detail:"O projeto ganhou atividades de revisão e reforço a partir dos erros registrados.", path:"projetos/ares-go/" },
] as const;

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(date + "T00:00:00Z"));
}
