# Portfólio — Estêvão Angeluz

Portfólio interativo em 3D: uma ilha flutuante (estilo Pixar / Terra Média) onde cada item do anel é uma parte do portfólio. React 19 + Vite + TypeScript, cena com `three` / `@react-three/fiber` / `drei` e interface de vidro estilo iOS. Interface em português, com tema dia/noite e fallback quando o WebGL não está disponível.

```bash
npm install
npm run dev        # desenvolvimento (http://localhost:5173)
npm run build      # typecheck + build de produção (dist/)
npm run preview    # serve o build localmente
```

## Como a experiência funciona

1. **Apresentação.** Antes da ilha, um mago narra a apresentação num card centralizado (Origem → Experiência → Convite). Dá para pular a qualquer momento.
2. **A ilha desce do topo** e o anel de órbita se abre. O guia **Zulegna** (o hobbit) indica por onde começar.
3. **Cinco itens no anel**, também acessíveis pela dock inferior:

| Item | O que abre |
| --- | --- |
| **Projetos** | Mesa com 5 miniaturas (Gateway, Mobile, TV, Assistente de IA, Estoque). Cada uma foca a câmera e o Zulegna explica o problema, a arquitetura e o resultado. |
| **GitHub** | Modal com os projetos em destaque (`TaskPlus`, `Ignite-teams`, `CompassFlix`, `love-timeline`), lidos ao vivo da API pública do GitHub. |
| **Stack** | Balão "O que sei fazer": tecnologias agrupadas por área, com ícones oficiais. Tocar numa tecnologia mostra em quais projetos ela foi usada. |
| **Contato** | Modal com e-mail, telefone/WhatsApp e formulário. |
| **Sobre mim** | Card com a minha história em 3 passos, o mesmo estilo da apresentação inicial. |

Há também um Gollum escondido na ilha.

## Onde editar o conteúdo

Tudo em `src/data/portfolio.ts`:

- `profile`: nome, e-mail, telefone, links (GitHub, LinkedIn, Lattes), foto (`public/estevao.jpg`) e `formEndpoint` (endpoint do formulário de contato; vazio = o formulário usa o e-mail do cliente).
- `story`: os passos da apresentação / "Sobre mim", incluindo a linha do tempo de experiência.
- `milestones`: os 5 projetos (problema, arquitetura, resultado, stack). Não inclua dados sensíveis (LGPD).
- `skills`, `skillCategories`, `skillAreas`: tecnologias e a descrição de cada área.
- `featuredRepos`: repositórios exibidos no modal do GitHub (nome exato → descrição).

## Estrutura

```
src/
├── App.tsx                 fases (intro → docking → island) e estado da interface
├── data/portfolio.ts       conteúdo
├── hooks/                  tema, foco de câmera, relógio, API do GitHub, Esc
├── components/
│   ├── ui/                 AboutBubble (apresentação e "Sobre mim"), SkillsWidget, Dock,
│   │                       ReposModal, ContactModal, HobbitBubble, Timeline, TechIcon…
│   └── scene3d/            Scene3D, Island, Hubs (itens do anel), ProjectsHub + Milestone3D,
│                           CameraRig, Avatar3D (mago), Hobbit3D, Gollum3D, constants.ts
└── styles/global.css
```

`scene3d/constants.ts` define a escala da ilha, o raio do anel e o ângulo (`SLOTS`) de cada item.

## Mobile

Em telas estreitas a câmera se afasta para enquadrar a ilha, as nuvens somem, a dock encolhe e os cards/balões ocupam a largura da tela.

## Publicação (GitHub Pages)

O workflow `.github/workflows/deploy.yml` faz build e publica a cada push na `main`. O `vite.config.ts` usa `base: './'`, então funciona em qualquer subcaminho.

1. Crie o repositório (sugestão: `portfolio`; o nome `angeluz20.github.io` já está em uso por outro site).
2. Em **Settings → Pages**, selecione **GitHub Actions** como fonte.
3. Faça push na `main`.

A listagem do GitHub usa a API pública sem token (limite de 60 requisições/hora por IP); nenhum segredo é necessário.
