# Guilherme Santos · Portfólio

[Visite o portfólio](https://guiisantozs.vercel.app/) · [Projetos](https://guiisantozs.vercel.app/projetos/) · [Sobre mim](https://guiisantozs.vercel.app/sobre/) · [Contato](https://guiisantozs.vercel.app/#contato)

[![Página inicial do portfólio de Guilherme Santos](public/images/og-portfolio.png)](https://guiisantozs.vercel.app/)

Estudo Sistemas de Informação em Vitória da Conquista, na Bahia. Aqui conto como desenvolvi meus projetos e algumas decisões que precisei tomar pelo caminho.

## Por dentro dos projetos

| Projeto | Uma decisão que explico no site |
| --- | --- |
| [Void](https://guiisantozs.vercel.app/projetos/void/) | Como salvar uma avaliação antes do cadastro e sincronizá-la depois. |
| [Legis Agent](https://guiisantozs.vercel.app/projetos/legis-agent/) | O que a IA pode sugerir e quem confirma uma consulta. |
| [Floresce Conquista](https://guiisantozs.vercel.app/projetos/floresce-conquista/) | Como mostrar um plantio no mapa quando só conheço o bairro. |
| [Dropou](https://guiisantozs.vercel.app/projetos/dropou/) | Como preservar o preço aprovado mesmo que o catálogo mude. |
| [Ares Go](https://guiisantozs.vercel.app/projetos/ares-go/) | Como os erros de um simulado viram um plano de revisão. |

## Como rodar

Uso Node.js 24 e npm. Na raiz do repositório, rode os comandos abaixo e abra [localhost na porta 5173](http://127.0.0.1:5173/).

```sh
npm ci
npm run dev
```

O site usa React, TypeScript, Tailwind CSS e Motion. O Vite gera os arquivos estáticos em `dist/`, incluindo um HTML por página, `404.html` e `sitemap.xml`. O portfólio funciona sem banco de dados, chaves de API ou arquivo `.env`.

### Testes

Com o servidor local aberto, rode em outro terminal os testes de navegação, cartões de projeto e animação do nome.

```sh
npm run check
npm run build
npm run test:ui
npm run test:projects
npm run test:mobile
npm run test:scramble
```

O Playwright usa o Chrome instalado no Windows. Em outros sistemas, indique o executável em `CHROME_PATH`. Para testar outro servidor, defina `PREVIEW_URL` com a URL sem barra final. As capturas e os relatórios ficam em `artifacts/`.

## Onde editar

- [Perfil e projetos](src/data/portfolio.ts) reúne os contatos, as imagens e a ordem dos destaques.
- [Estudos de caso](src/data/caseStudies.ts) detalha os problemas e as escolhas técnicas de cada projeto.
- [Conteúdo](src/data/editorial.ts) inclui a trajetória, os certificados, os posts e a seleção manual de atividades do GitHub.
- [Metadados](src/data/site.ts) define os títulos, as descrições e as rotas do sitemap. Se o domínio mudar, atualize também [o HTML inicial](index.html) e [o redirecionamento do GitHub Pages](docs/index.html).

A Vercel publica a branch `main`. O [aviso de privacidade](https://guiisantozs.vercel.app/privacidade/) explica o que acontece durante a visita e ao entrar em contato.

## Créditos

Os ícones vêm do [Lucide](https://lucide.dev/), [Simple Icons](https://simpleicons.org/) e [Devicon](https://devicon.dev/). As fontes [Inter](public/fonts/Inter-OFL.txt) e [Outfit](public/fonts/Outfit-OFL.txt) são servidas pelo próprio site.
