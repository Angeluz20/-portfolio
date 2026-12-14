# Portfólio — Estêvão Angeluz

Portfólio interativo em 3D: uma ilha flutuante em estilo low-poly com vidro onde cada item do anel é uma parte do portfólio. React 19 + Vite + TypeScript, cena com `three` / `@react-three/fiber` / `drei` e interface de vidro estilo iOS. Interface em português e inglês (botão de idioma na barra e no menu do celular), com tema dia/noite e fallback quando o WebGL não está disponível.

```bash
npm install
npm run dev        # desenvolvimento (http://localhost:5173)
npm run build      # typecheck + build de produção (dist/)
npm run preview    # serve o build localmente
```

## Como a experiência funciona

1. **Apresentação.** Antes da ilha, o Zulegna (o hobbit) apresenta o Estêvão num card em tela cheia (Origem → Trajetória → Histórias → Convite). Dá para pular a qualquer momento.
2. **A ilha desce do topo** e o anel de órbita se abre. Um aviso "Comece por aqui" leva ao Sobre mim.
3. **Quatro itens no anel**, também acessíveis pela dock inferior:

| Item | O que abre |
| --- | --- |
| **Projetos** | Modal com os repositórios em destaque (`TaskPlus`, `Ignite-teams`, `CompassFlix`, `love-timeline`), com capa, descrição e link. Os dados ficam em `src/data/portfolio.ts`, sem chamar a API do GitHub. |
| **Stack** | Balão "O que sei fazer": tecnologias agrupadas por área, com ícones oficiais. Tocar numa tecnologia mostra em quais projetos ela foi usada. |
| **Contato** | Modal com e-mail, telefone/WhatsApp e formulário. |
| **Sobre mim** | Card em tela cheia com a minha história em 4 passos (Origem, Trajetória, Histórias, Convite). As experiências reais, sob NDA, são contadas em primeira pessoa no passo "Histórias", sem expor os projetos. |

O Zulegna, guia da ilha, anda até onde o mouse aponta (ou onde você toca) e também aparece acenando no card Sobre mim. Há ainda um Gollum escondido na ilha.

**Modo simples:** o botão no topo alterna para uma página linear, com seções (Sobre com as histórias, Stack, Projetos, Contato). Não carrega a cena 3D, então é bem mais leve no celular, e por isso é o modo padrão em telas pequenas. A navegação (Sobre, Stack, Projetos, Contato) fica na barra fixa do topo, junto com localização, hora e tema. A escolha fica salva no navegador.

## Decisões técnicas

- **Duas visões do mesmo conteúdo.** A ilha 3D (`three` + `@react-three/fiber`) e o modo simples (HTML/CSS) leem os mesmos dados (`src/data/portfolio.ts` + `src/i18n`). A ilha abre em desktop; o modo simples abre em telas até 900 px, ponteiro de toque, pouca memória/CPU (≤ 4) ou economia de dados.
- **Carga enxuta.** `three`, `r3f` e React ficam em chunks separados (`advancedChunks` no `vite.config.ts`); o modo simples não depende da cena 3D.
- **Estilo "papel/caderno".** Cantos retos, sombra deslocada e fundo com grão leve; foto com traço no tema claro e aquarela recortada no escuro (troca animada). Animações só com `transform`/`opacity` e desligadas em `prefers-reduced-motion`.
- **SEO e compartilhamento por idioma.** Título, descrição e Open Graph mudam com o idioma (`src/i18n/store.ts`); `public/og.png` e `robots.txt` incluídos.
- **Privacidade.** Analytics só depois do aceite no banner de consentimento.
- **Qualidade medida** (Lighthouse, build de produção, modo desktop): Performance 94, Acessibilidade 100, Boas práticas 100, SEO 92 → `robots.txt` adicionado.

## Onde editar o conteúdo

Idiomas: o conteúdo em português fica em `src/data/portfolio.ts`; a tradução para inglês em `src/i18n/content.en.ts` e os textos da interface em `src/i18n/ui.ts`. O currículo em inglês é `public/resume-estevao-angeluz.pdf`.

Tudo em `src/data/portfolio.ts`:

- `profile`: nome, e-mail, telefone, links (GitHub, LinkedIn, Lattes), foto (`public/estevao.jpg`) `cv` (PDF em `public/curriculo-estevao-angeluz.pdf`) e `formspreeId` (ID do formulário no Formspree, a parte final de `formspree.io/f/<id>`; vazio = o formulário abre o app de e-mail).
- `story`: os passos da apresentação / "Sobre mim", incluindo a linha do tempo de experiência.
- `milestones` e `experienceStories`: as 5 experiências sob NDA (problema, arquitetura, desafios, stack) e o texto em primeira pessoa de cada uma. Não inclua dados sensíveis (LGPD).
- `skills`, `skillCategories`, `skillAreas`: tecnologias e a descrição de cada área.
- `featuredRepos` e `repoPosters`: repositórios exibidos no GitHub (nome, descrição, linguagem, data) e as capas em `public/posters/`.

## Estrutura

```
src/
├── App.tsx                 fases (intro → docking → island) e estado da interface
├── data/portfolio.ts       conteúdo
├── hooks/                  tema, modo de visualização, foco de câmera, relógio, Esc
├── components/
│   ├── ui/                 AboutBubble (apresentação e "Sobre mim"), SkillsWidget, Dock,
│   │                       ReposModal, ContactModal, ExperienceStory, Timeline, TechIcon…
│   └── scene3d/            Scene3D, Island, Hubs (itens do anel), CameraRig,
│                           glass.tsx (kit de vidro low-poly), Zulegna3D, ZulegnaStage, DeveloperDesk, Gollum3D, constants.ts
└── styles/global.css
```

`scene3d/constants.ts` define a escala da ilha, o raio do anel e o ângulo (`SLOTS`) de cada item.

## Mobile

Em telas estreitas a câmera se afasta para enquadrar a ilha, as nuvens somem, a dock encolhe e os cards/balões ocupam a largura da tela.

## Publicação (GitHub Pages)

O workflow `.github/workflows/deploy.yml` faz build e publica a cada push na `main`. O `vite.config.ts` usa `base: './'`, então funciona em qualquer subcaminho.

1. Crie o repositório e faça push da `main`.
2. Em **Settings → Pages**, escolha uma das fontes:
   - **GitHub Actions**: o workflow publica sozinho a cada push na `main`.
   - **Deploy from a branch** → `gh-pages` / `(root)`: rode `npm run build` e envie o conteúdo de `dist/` (mais um arquivo `.nojekyll`) para a branch `gh-pages`.

O site não usa API externa nem segredos.
