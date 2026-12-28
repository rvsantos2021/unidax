# Requirements Document

## Introduction

Este documento descreve os requisitos para melhorias de UX, SEO, performance, responsividade e tipografia no site institucional da UNIDAX (v4.4). O objetivo é elevar a qualidade de navegação, o posicionamento nos mecanismos de busca, a velocidade de carregamento e a acessibilidade em todos os dispositivos, sem introduzir regressivos nas funcionalidades existentes.

A análise do código atual identificou as seguintes áreas de oportunidade:

- **Tipografia**: tamanhos de fonte muito pequenos em componentes-chave (body e labels usando 11–13px; `p` em cards usando 12–13px; labels do formulário em 11px; `article-content` em 18px mas restrito a artigos). Legibilidade comprometida em mobile.
- **SEO técnico**: ausência de breadcrumb JSON-LD, falta de `og:locale:alternate`, meta description ausente em páginas internas como `/empresa`, prioridades de sitemap que podem ser refinadas, e ausência de structured data para `Service` e `Article`.
- **Acessibilidade / WCAG 2.1 AA**: formulário de contato sem `id` explícito nos inputs (vinculação `label`→`for` implícita via nesting, OK, mas sem `aria-describedby` para erros); foco de teclado no menu mobile preso ao primeiro `<a>` sem retorno ao toggle ao fechar; contraste do texto `.muted` (#64717b em fundo branco = ~4.2:1, margem estreita); sem `lang` em citações estrangeiras; imagens decorativas do hero sem `alt=""` explícito correto.
- **Performance / Core Web Vitals**: ausência de `preconnect` para o domínio de fontes Google; hero background carregado via CSS `background-image` (não beneficia LCP do Next.js Image); ausência de `fetchpriority="high"` no logo do header; falta de `width`/`height` declarados nos SVGs inline (causam CLS); `HeroCarousel` carrega todas as imagens ao mesmo tempo.
- **Responsividade**: `.steps` mantém `grid-template-columns: repeat(5,1fr)` até 700px (cada coluna fica com ~56px em telas de 375px); `.diagram` usa `transform: scale(0.8)` com margens negativas em mobile (layout frágil); `.hero-visual` em mobile usa `transform: scale(0.78)` com `margin-bottom: -80px` (risco de sobreposição em viewports intermediárias); `.footer-grid` em 700–1020px usa 3 colunas com colspan manual frágil.
- **Segurança**: ausência do header `Content-Security-Policy` (CSP); `X-DNS-Prefetch-Control` não configurado; sem `cache-control` explícito para assets estáticos.
- **Navegação e conversão**: sem indicador de página ativa no menu; CTA do header some em mobile; sem `skip-to-content` link para acessibilidade de teclado; sem feedback de progresso de scroll em artigos longos; ausência de link canônico per-page nas páginas internas `/empresa`, `/contato`, `/obrigado`.

---

## Glossary

| Termo | Definição |
|---|---|
| **Sistema** | O site institucional UNIDAX, construído em Next.js 15 App Router |
| **Usuário** | Visitante humano do site, em qualquer dispositivo |
| **Leitor de tela** | Tecnologia assistiva que lê o conteúdo da página em voz alta |
| **LCP** | Largest Contentful Paint — métrica de performance do Core Web Vitals |
| **CLS** | Cumulative Layout Shift — métrica de estabilidade visual do Core Web Vitals |
| **INP** | Interaction to Next Paint — métrica de responsividade do Core Web Vitals |
| **WCAG 2.1 AA** | Web Content Accessibility Guidelines nível AA |
| **JSON-LD** | Formato de dados estruturados para SEO (Schema.org) |
| **CSP** | Content Security Policy — cabeçalho HTTP de segurança |
| **CTA** | Call to Action — elemento que direciona o usuário ao `/contato` |
| **Eyebrow** | Rótulo de categoria acima dos títulos de seção |
| **Breadcrumb** | Trilha de navegação hierárquica (também como JSON-LD) |
| **OG** | Open Graph — protocolo de metadados para redes sociais |
| **pt-BR** | Português do Brasil — idioma obrigatório para todo texto visível ao usuário |

---

## Requirements

### Requirement 1: Tipografia e Legibilidade

**User Story:** Como usuário, quero ler o conteúdo do site com conforto em qualquer dispositivo, sem precisar apertar zoom ou forçar a vista.

#### Acceptance Criteria

1.1 THE Sistema SHALL utilizar tamanho mínimo de fonte de 14px para todo texto de parágrafo (`p`) fora de rótulos e badges, em qualquer breakpoint.

1.2 THE Sistema SHALL utilizar tamanho mínimo de 13px para labels de formulário, tags de categoria e textos auxiliares como `.eyebrow`, garantindo legibilidade sem redução de hierarquia visual.

1.3 WHEN o Usuário acessa o site em viewport de até 700px de largura, THE Sistema SHALL exibir o texto de parágrafos de cards (`.problem p`, `.legacy-card p`, `.ia-4q-card p`, `.ia-frontier-card p`) com no mínimo 14px.

1.4 THE Sistema SHALL manter `line-height` entre 1.6 e 1.8 para todos os parágrafos de conteúdo corrido (`.article-content`, `.page-hero p`, `.hero-copy p`).

1.5 WHEN o Usuário acessa o site em viewport entre 700px e 1020px, THE Sistema SHALL ajustar os títulos `h2` de seções para `clamp(32px, 4vw, 48px)` prevenindo overflow horizontal.

1.6 THE Sistema SHALL utilizar `font-size: clamp(14px, 1.5vw, 16px)` para o texto base de parágrafos em seções de conteúdo genéricas, substituindo os valores fixos de 12–13px atualmente usados.

---

### Requirement 2: Acessibilidade (WCAG 2.1 AA)

**User Story:** Como usuário com deficiência visual ou motora, quero navegar pelo site usando teclado ou leitor de tela sem encontrar barreiras.

#### Acceptance Criteria

2.1 THE Sistema SHALL incluir um link "Pular para o conteúdo" (skip-to-content) como primeiro elemento focável da página, visível apenas ao receber foco de teclado, apontando para `#main-content`.

2.2 WHEN o Usuário fecha o menu mobile (via botão ou tecla Escape), THE Sistema SHALL retornar o foco ao botão `.menu-toggle`, evitando que o foco se perca no DOM.

2.3 THE Sistema SHALL garantir que o contraste de cor do texto `.muted` (#64717b) sobre fundo branco atinja mínimo de 4.5:1 conforme WCAG 2.1 AA nível AA para texto normal, ajustando o valor para #5a6670 ou mais escuro.

2.4 THE Sistema SHALL associar cada campo do formulário de contato ao seu `label` por meio de `id`/`htmlFor` explícitos, garantindo compatibilidade plena com leitores de tela.

2.5 THE Sistema SHALL adicionar `aria-current="page"` ao link de navegação correspondente à página ativa no `SiteHeader`.

2.6 IF o formulário de contato resultar em erro de validação ou envio, THEN THE Sistema SHALL exibir a mensagem de erro vinculada ao campo via `aria-describedby`, e mover o foco para o elemento de erro.

2.7 THE Sistema SHALL garantir que todos os ícones SVG decorativos (sem significado semântico próprio) tenham `aria-hidden="true"` e que ícones funcionais tenham `aria-label` em pt-BR.

2.8 WHILE o menu mobile estiver aberto, THE Sistema SHALL prender o foco (focus trap) dentro do elemento `<nav>`, impedindo que o foco avance para elementos ocultos da página.

---

### Requirement 3: SEO Técnico Avançado

**User Story:** Como gestor de marketing, quero que o site apareça bem posicionado nos resultados de busca e que as páginas compartilhadas em redes sociais exibam previews completos e corretos.

#### Acceptance Criteria

3.1 THE Sistema SHALL adicionar dados estruturados JSON-LD do tipo `BreadcrumbList` em todas as páginas internas (rotas além da raiz `/`), refletindo a hierarquia de navegação.

3.2 THE Sistema SHALL adicionar dados estruturados JSON-LD do tipo `Service` nas páginas de landing de serviços (`/ia/[slug]` e `/servicos/[slug]`), incluindo `name`, `description`, `provider` e `url`.

3.3 THE Sistema SHALL adicionar dados estruturados JSON-LD do tipo `Article` nas páginas de Insights (`/insights/[slug]`), incluindo `headline`, `author`, `datePublished` e `image`.

3.4 THE Sistema SHALL incluir `alternates.canonical` em todas as páginas que ainda não possuem (atualmente ausente em `/empresa`, `/contato`, `/obrigado`, `/privacidade`).

3.5 THE Sistema SHALL incluir `meta name="description"` com texto único e relevante em cada página interna, com entre 120 e 160 caracteres.

3.6 THE Sistema SHALL refinar as propriedades do sitemap para que `/contato` tenha `priority: 0.9`, landing pages de IA tenham `priority: 0.85`, e casos (`/cases/[slug]`) tenham `priority: 0.6`.

3.7 WHERE a página `/insights/[slug]` existir, THE Sistema SHALL incluir `datePublished` e `dateModified` corretos no JSON-LD `Article`, derivados do campo `publishedAt` do CMS.

3.8 THE Sistema SHALL adicionar `og:locale` como `pt_BR` e `og:type` como `article` nas páginas de Insights, e `website` nas demais, já no objeto `metadata` do Next.js.

---

### Requirement 4: Performance e Core Web Vitals

**User Story:** Como usuário, quero que as páginas carreguem rapidamente, sem saltos de layout durante o carregamento.

#### Acceptance Criteria

4.1 THE Sistema SHALL adicionar `<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />` no `RootLayout` antes da tag `<body>`, reduzindo o tempo de conexão às fontes Google.

4.2 THE Sistema SHALL converter a imagem de fundo do hero (atualmente usada via CSS `background-image`) para um componente `<Image>` do Next.js com `priority={true}` e `fill`, garantindo que seja tratada como candidata ao LCP.

4.3 THE Sistema SHALL adicionar `fetchPriority="high"` nos logotipos do header (`logo-white` e `logo-dark`), pois são elementos above-the-fold em todos os dispositivos.

4.4 THE Sistema SHALL garantir que todos os componentes `<Image>` com tamanho definido incluam `width` e `height` correspondentes ao tamanho de exibição, eliminando CLS causado por imagens sem dimensões.

4.5 WHEN o `HeroCarousel` estiver ativo, THE Sistema SHALL carregar apenas a imagem da slide ativa com `priority={true}` e as demais com `loading="lazy"`, evitando requisições desnecessárias no carregamento inicial.

4.6 THE Sistema SHALL adicionar `cache-control: public, max-age=31536000, immutable` para todos os assets estáticos sob `/assets/` via configuração de headers no `next.config.ts`.

4.7 THE Sistema SHALL garantir que SVGs inline usados como ícones declarem `width` e `height` explícitos no elemento `<svg>`, prevenindo CLS.

---

### Requirement 5: Responsividade

**User Story:** Como usuário de smartphone, quero navegar pelo site sem precisar fazer scroll horizontal, zoom ou lidar com elementos sobrepostos.

#### Acceptance Criteria

5.1 WHEN o Usuário acessa o site em viewport de até 700px, THE Sistema SHALL exibir o componente `.steps` em layout de coluna única (`grid-template-columns: 1fr`), com cada step ocupando a largura total disponível.

5.2 WHEN o Usuário acessa o site em viewport de até 700px, THE Sistema SHALL substituir o `.diagram` de órbitas por um layout de lista compacta com ícone e texto, eliminando o `transform: scale(0.8)` com margens negativas.

5.3 WHEN o Usuário acessa o site em viewport de até 700px, THE Sistema SHALL remover o `transform: scale(0.78)` do `.hero-visual` e aplicar uma reorganização em coluna com altura reduzida (`height: 280px`), sem `margin-bottom` negativo.

5.4 THE Sistema SHALL refatorar o `.footer-grid` em 700–1020px para usar `grid-template-columns: 1fr 1fr` explicitamente, removendo o `grid-column: 2` manual que é frágil.

5.5 WHEN o Usuário acessa o site em viewport entre 700px e 1020px, THE Sistema SHALL exibir o `.steps` em duas colunas (`grid-template-columns: repeat(2, 1fr)`), não em cinco colunas.

5.6 THE Sistema SHALL garantir que nenhum elemento cause overflow horizontal em viewports de 320px a 1440px, validado pelo ausência de `overflow-x` involuntário.

5.7 WHEN o Usuário acessa o site em viewport de até 700px, THE Sistema SHALL exibir a CTA do header ("Fale com um especialista") como botão fixo na parte inferior da tela, com `position: fixed; bottom: 0`, visível apenas quando o menu estiver fechado.

---

### Requirement 6: Segurança

**User Story:** Como responsável técnico, quero que o site implemente os cabeçalhos de segurança recomendados para reduzir a superfície de ataque e proteger os usuários.

#### Acceptance Criteria

6.1 THE Sistema SHALL adicionar o cabeçalho HTTP `Content-Security-Policy` em modo report-only (`Content-Security-Policy-Report-Only`) no `next.config.ts`, permitindo validação sem bloquear funcionalidades existentes.

6.2 THE Sistema SHALL adicionar o cabeçalho `X-DNS-Prefetch-Control: on` para todos os routes, melhorando a resolução de DNS para recursos externos.

6.3 THE Sistema SHALL adicionar o cabeçalho `Cross-Origin-Opener-Policy: same-origin` para isolar o contexto de navegação e prevenir ataques de side-channel.

6.4 THE Sistema SHALL garantir que a política de `Permissions-Policy` existente inclua `interest-cohort=()` para desabilitar FLoC/Topics API do Chrome.

6.5 WHERE o ambiente for produção (variável `NODE_ENV === "production"`), THE Sistema SHALL ativar o cabeçalho `Strict-Transport-Security` com `max-age=63072000; includeSubDomains; preload` (2 anos).

---

### Requirement 7: Navegação e Conversão

**User Story:** Como usuário, quero saber onde estou no site e encontrar facilmente o caminho para falar com a UNIDAX.

#### Acceptance Criteria

7.1 THE Sistema SHALL exibir um indicador visual de página ativa no menu de navegação, usando `aria-current="page"` e um estilo CSS diferenciado (sublinhado ou cor de destaque), determinado pelo `pathname` atual via `usePathname()`.

7.2 THE Sistema SHALL exibir breadcrumbs visuais em todas as páginas internas (exceto homepage e `/contato`), como `<nav aria-label="Trilha de navegação">`, usando dados consistentes com o JSON-LD de breadcrumb.

7.3 WHEN o Usuário lê um artigo de Insights, THE Sistema SHALL exibir uma barra de progresso de leitura (`position: fixed; top: 0`) indicando o percentual de scroll da `article-content`.

7.4 THE Sistema SHALL incluir um bloco de artigos relacionados ao final de cada `/insights/[slug]`, listando até 3 artigos da mesma tag, antes do `CtaSection`.

7.5 WHEN o Usuário acessa `/cases/[slug]`, THE Sistema SHALL exibir breadcrumbs visuais e um bloco "Próximo case" ao final da página.

7.6 THE Sistema SHALL manter todas as rotas, slugs, estrutura de URLs e funcionalidades existentes intactos (zero regressivos).

7.7 THE Sistema SHALL garantir que cada página interna exiba um CTA primário visível antes do scroll (above-the-fold em desktop) ou dentro do primeiro viewport visível em mobile.

---

### Requirement 8: Qualidade de Código e Manutenibilidade

**User Story:** Como desenvolvedor, quero que as melhorias sejam implementadas seguindo os padrões do projeto, sem criar dependências novas nem degradar o tempo de build.

#### Acceptance Criteria

8.1 THE Sistema SHALL implementar todas as alterações de estilo exclusivamente em `app/globals.css`, sem criar arquivos CSS separados, módulos CSS ou CSS-in-JS.

8.2 THE Sistema SHALL manter todas as strings visíveis ao usuário em pt-BR, incluindo textos de aria-label, breadcrumbs e mensagens de progresso.

8.3 THE Sistema SHALL não adicionar nenhuma dependência nova ao `package.json` sem aprovação explícita.

8.4 THE Sistema SHALL passar sem erros em `npm run typecheck`, `npm run lint` e `npm run build` após cada conjunto de mudanças implementadas.

8.5 THE Sistema SHALL passar sem diferenças no `npm run check:routes` após qualquer alteração de estrutura de páginas.

8.6 THE Sistema SHALL utilizar Server Components como padrão; novos Client Components só serão introduzidos quando exigirem browser APIs (`window`, `document`, `IntersectionObserver`) ou estado React.
