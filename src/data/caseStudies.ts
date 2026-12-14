import { productIds } from "./site";

type ProjectId = (typeof productIds)[number];

type CaseStudy = {
  premise: string;
  solution: string;
  features: string[];
  stack: string[];
  architecture: string;
  process: string;
  challenge: string;
  learning: string;
  status: string;
};

export const caseStudies: Record<ProjectId, CaseStudy> = {
  void: {
    premise: "Eu precisava abrir vários catálogos para lembrar o que tinha visto ou jogado. Queria poder anotar um filme e um jogo na mesma lista.",
    solution: "Separei a busca por tipo de obra e deixei o diário em comum. Quem encontra algo interessante pode salvar na hora e decidir depois se quer criar uma conta.",
    features: ["Exploração por categoria e catálogo de jogos com busca e filtros.", "Avaliações com nota, comentário, aviso de spoiler e opção de publicar.", "Biblioteca, favoritos e lista “Ver depois”.", "Perfil por nome de usuário, convites e seguidores."],
    stack: ["Next.js", "React", "JavaScript", "Supabase", "TMDB", "RAWG"],
    architecture: "Next.js organiza as páginas e as chamadas aos catálogos no servidor. Supabase cuida das contas e da persistência, com políticas por usuário. Uma fila sincroniza avaliações locais com novas tentativas para contas autenticadas.",
    process: "A interface evoluiu da exploração de catálogos para o registro pessoal de obras. As páginas de filmes, séries e jogos receberam fluxos próprios de busca, detalhes e avaliação, com testes para a privacidade e as permissões.",
    challenge: "Se duas pessoas usam o mesmo navegador, os rascunhos de uma podem acabar na biblioteca da outra. Separei os dados por usuário e deixei as avaliações privadas por padrão.",
    learning: "Tive que pensar no que acontece quando a busca falha. Se um catálogo fica fora do ar, o Void avisa e identifica as sugestões que fazem parte da seleção editorial.",
    status: "Em desenvolvimento. A sincronização remota é acionada pela interface, sem atualização em tempo real.",
  },
  "legis-agent": {
    premise: "Para marcar uma consulta, o escritório precisa identificar o cliente, conferir a agenda e esperar a resposta. Nesse intervalo, outra pessoa pode ocupar o horário.",
    solution: "O painel mostra o histórico da conversa ao lado dos dados do cliente. O escritório escolhe em quais conversas a IA pode atuar, e cada proposta de horário tem prazo de validade.",
    features: ["Central de conversas, cadastro de clientes e dashboard operacional.", "Autorização individual da IA por conversa e transferência para uma pessoa.", "Consulta de horários, proposta com validade e confirmação de agendamento.", "Base de conhecimento aprovada pelo escritório e acervo jurídico inicial para pesquisa.", "Laboratório com Hermes Agent e Qwen3-4B local, usando entrega simulada."],
    stack: ["React", "TypeScript", "Vite", "Python", "FastAPI", "PostgreSQL", "Hermes Agent", "Qwen3-4B"],
    architecture: "A interface React consulta a API FastAPI. O PostgreSQL guarda os registros e as filas de atendimento, limitando o acesso por escritório. O runtime Hermes consulta o modelo local e executa ações autorizadas pelo backend.",
    process: "A validação começou com um simulador e dados fictícios. Depois vieram a persistência em PostgreSQL, o fluxo de confirmação por recibos e os ensaios com o Qwen em loopback.",
    challenge: "Uma mensagem pode chegar mais de uma vez, uma autorização pode ser revogada, e uma proposta pode expirar. A API trata esses casos com deduplicação, controles persistentes e confirmação separada da interpretação do modelo.",
    learning: "Uma resposta como “pode ser” depende do contexto da conversa. Deixei a interpretação com o modelo e a conferência final de permissão e disponibilidade com a API.",
    status: "Em desenvolvimento. Atendimento validado em ambiente local com entrega simulada. Piloto WhatsApp Cloud API suspenso por bloqueio de envio da Meta. Sincronização com o Google Agenda segue planejada.",
  },
  "floresce-conquista": {
    premise: "Depois de um plantio, como encontrar a árvore de novo e saber quem cuidou dela? As fotos, a espécie e a localização precisavam acompanhar o mesmo registro.",
    solution: "Quem consulta o mapa pode abrir o diário de cada plantio. Também criei uma lista que permite navegar pelos registros usando o teclado.",
    features: ["Mapa interativo com filtros, agrupamentos e lista alternativa navegável por teclado.", "Registro de plantios, espécies, fotografias e histórico de acompanhamento.", "Diário de campo e fluxo de acompanhamento, adoções e informações sobre mudas."],
    stack: ["HTML", "CSS", "JavaScript", "Leaflet", "OpenStreetMap", "Supabase"],
    architecture: "O site estático usa módulos JavaScript e um núcleo de mapa compartilhado entre a landing e o mapa completo. Supabase provê autenticação, banco e armazenamento de fotos. A consulta pública e a edição administrativa têm permissões próprias.",
    process: "A primeira versão do mapa ganhou filtros e um painel de detalhe. Depois os plantios passaram a aparecer por coordenada confirmada ou área aproximada, com as mesmas regras de apresentação na página inicial e no mapa.",
    challenge: "Alguns plantios tinham apenas o bairro confirmado. O mapa apresenta esses casos como áreas aproximadas, deixando os marcadores individuais para os registros com localização confirmada.",
    learning: "Um ponto no mapa dá a impressão de que alguém conferiu o endereço. Passei a reservar os marcadores para árvores com coordenadas confirmadas.",
    status: "Publicado. A versão de novembro de 2026 inclui mudanças no diário de campo e na seção de mudas.",
  },
  dropou: {
    premise: "Preparar uma oferta exigia copiar o link, conferir o preço, separar uma imagem e escrever a legenda. Era fácil perder de vista o que já estava pronto para publicar.",
    solution: "Organizei as ofertas por canal e separei os rascunhos das mensagens aprovadas. Dá para voltar a uma legenda inacabada sem mexer no que já está agendado.",
    features: ["Cadastro de ofertas por link ou captura, com opção de OCR local.", "Catálogo em lista ou cards e organização por nicho ou canal.", "Editor de legendas, revisão e agendamento.", "Fluxos separados para Telegram e distribuição manual pelo WhatsApp."],
    stack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Supabase", "PostgreSQL", "Tesseract.js"],
    architecture: "O painel usa Next.js e Supabase para sessão, catálogo e histórico. Uma fila e um dispatcher separam a curadoria da entrega. A automação inicial pode ser exercitada em simulação, com canais controlados por configuração.",
    process: "A evolução partiu do cadastro de ofertas e do dashboard. O editor passou a preservar rascunhos e a publicação foi organizada por estados de revisão, agendamento e entrega.",
    challenge: "Evitar que edições posteriores alterem uma publicação já aprovada. O agendamento conserva os dados revisados e a disponibilidade das integrações depende de cada destino configurado.",
    learning: "Ao conferir uma publicação antiga, o preço atual do catálogo diz pouco. O que ajuda é ver exatamente qual preço e qual mensagem saíram naquele dia.",
    status: "Aplicação com acesso autenticado. A automação de ofertas inicia pausada ou em simulação, conforme o ambiente e as integrações.",
  },
  "ares-go": {
    premise: "A nota de um simulado mostra quantas questões o aluno acertou. Para planejar o próximo treino, ele precisa saber em quais assuntos errou mais de uma vez.",
    solution: "Liguei cada questão ao assunto correspondente. Assim, o aluno pode sair do resultado do simulado direto para a revisão daquele tema.",
    features: ["Painel do aluno, disciplinas e radar de concursos.", "Explorador de questões com filtros e caderno de erros.", "Simulados com histórico, progressão e opção de repetir o treino.", "Missões de recuperação com revisão, reforço e teste de domínio."],
    stack: ["HTML", "CSS", "JavaScript", "Vite", "Supabase Auth", "PostgreSQL"],
    architecture: "Frontend multipágina com Vite. Supabase Auth e PostgreSQL cuidam de contas e do acervo, com controles no banco. Etapas e rascunhos de treino podem ser retomados por conta.",
    process: "O catálogo e as rotas iniciais evoluíram para simulados prontos. A dificuldade dos treinos e as missões passaram a considerar o desempenho recente e o assunto em que ocorreu o erro.",
    challenge: "Preservar o histórico e o progresso ao refazer um simulado ou retomar uma missão, sem contabilizar como domínio um treino ainda incompleto.",
    learning: "Um treino interrompido pode parecer concluído se o painel considerar só as respostas já enviadas. Separei o progresso salvo do resultado final.",
    status: "Em desenvolvimento. O catálogo, os simulados e as atividades de recuperação já estão implementados. Ainda preciso testar todos os fluxos de acesso fora do ambiente local.",
  },
};
