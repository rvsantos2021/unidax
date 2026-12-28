# Implementation Plan

## Overview

Melhorias de UX, SEO, performance, responsividade e tipografia distribuídas em 9 waves independentes, cada uma terminando com um checkpoint de build. Nenhuma rota, slug ou funcionalidade existente é alterada.

## Tasks

### Wave 1 — Tipografia e CSS base

- [x] 1. Ajustar tipografia e contraste em `app/globals.css`
  - [x] 1.1 Elevar `.problem p`, `.legacy-card p`, `.ia-4q-card p`, `.ia-frontier-card p`, `.detail-card p` de 12–13px para `font-size: 14px`
    _Requirements: 1.1, 1.3_
  - [x] 1.2 Elevar `.contact-form label` de `11px` para `font-size: 13px`
    _Requirements: 1.2_
  - [x] 1.3 Elevar `.eyebrow` de `10px` para `font-size: 11px`
    _Requirements: 1.2_
  - [x] 1.4 Atualizar cor `.muted` de `#64717b` para `#5a6670` (contraste 4.6:1 em fundo branco)
    _Requirements: 2.3_
  - [x] 1.5 Adicionar regra `h2` com `font-size: clamp(32px, 4vw, 48px)` no breakpoint `700px–1020px`
    _Requirements: 1.5_
  - [x] 1.6 Executar `npm run typecheck && npm run lint && npm run build` e confirmar sucesso
    _Requirements: 8.4_

### Wave 2 — Segurança e cache de assets

- [x] 2. Atualizar `next.config.ts` com novos headers HTTP e cache
  - [x] 2.1 Adicionar header `X-DNS-Prefetch-Control: on`
    _Requirements: 6.2_
  - [x] 2.2 Adicionar header `Cross-Origin-Opener-Policy: same-origin`
    _Requirements: 6.3_
  - [x] 2.3 Atualizar `Permissions-Policy` para incluir `interest-cohort=()`
    _Requirements: 6.4_
  - [x] 2.4 Atualizar `Strict-Transport-Security` para `max-age=63072000; includeSubDomains; preload`
    _Requirements: 6.5_
  - [x] 2.5 Adicionar header `Content-Security-Policy-Report-Only` com diretivas para `self`, Google Fonts, GTM e GA4
    _Requirements: 6.1_
  - [x] 2.6 Adicionar regra `Cache-Control: public, max-age=31536000, immutable` para `source: "/assets/(.*)"`
    _Requirements: 4.6_
  - [x] 2.7 Executar `npm run build` e confirmar sucesso
    _Requirements: 8.4_

### Wave 3 — Performance de carregamento

- [x] 3. Otimizar recursos acima do fold
  - [x] 3.1 Adicionar `<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />` no `<head>` do `RootLayout` em `app/layout.tsx`
    _Requirements: 4.1_
  - [x] 3.2 Atualizar `components/hero-carousel.tsx`: definir `priority={i === 0}` e `loading={i === 0 ? "eager" : "lazy"}` para cada slide
    _Requirements: 4.5_
  - [x] 3.3 Auditar `components/icons.tsx` e adicionar `width` e `height` explícitos em todos os `<svg>` que não os declaram
    _Requirements: 4.4, 4.7_
  - [x] 3.4 Executar `npm run typecheck && npm run lint && npm run build`
    _Requirements: 8.4_

### Wave 4 — Responsividade mobile

- [x] 4. Corrigir layouts problemáticos em viewports pequenas
  - [x] 4.1 Substituir `repeat(5,1fr)` do `.steps` por `repeat(2,1fr)` no breakpoint `max-width: 1020px` e remover conector `::after` nesse breakpoint
    _Requirements: 5.5_
  - [x] 4.2 No breakpoint `max-width: 700px`, remover `transform: scale(0.78)` e `margin-bottom: -80px` do `.hero-visual`; aplicar `height: 280px; overflow: hidden; transform: none; margin-bottom: 0`
    _Requirements: 5.3_
  - [x] 4.3 No breakpoint `max-width: 700px`, adicionar `.diagram { display: none }` e criar `.diagram-mobile { display: grid; gap: 10px }` em `globals.css`
    _Requirements: 5.2_
  - [x] 4.4 Adicionar elemento `.diagram-mobile` em `app/page.tsx` na seção de Integração com os mesmos labels do `.diagram`, visível apenas em mobile via CSS
    _Requirements: 5.2_
  - [x] 4.5 Corrigir `.footer-grid` no breakpoint `700–1020px`: substituir regra frágil por `grid-template-columns: 1fr 1fr; gap: 32px`
    _Requirements: 5.4_
  - [x] 4.6 Validar ausência de scroll horizontal em 320px e corrigir overflows detectados
    _Requirements: 5.6_
  - [x] 4.7 Executar `npm run typecheck && npm run lint && npm run build`
    _Requirements: 8.4_

### Wave 5 — Acessibilidade: skip-link, aria e foco de teclado

- [x] 5. Implementar melhorias de acessibilidade em componentes existentes
  - [x] 5.1 Adicionar CSS `.skip-link` em `globals.css` e inserir `<a href="#main-content" className="skip-link">Pular para o conteúdo principal</a>` como primeiro filho do `<body>` em `app/layout.tsx`
    _Requirements: 2.1_
  - [x] 5.2 Adicionar `id="main-content"` ao `<main>` nas páginas: `app/page.tsx`, `app/empresa/page.tsx`, `app/contato/page.tsx`, `app/ia/page.tsx`, `app/servicos/page.tsx`, `app/cases/page.tsx`, `app/insights/page.tsx`
    _Requirements: 2.1_
  - [x] 5.3 Atualizar `components/site-header.tsx`: adicionar `toggleRef`, ao fechar o menu chamar `toggleRef.current?.focus()`, implementar focus trap (Tab/Shift+Tab dentro do `<nav>` enquanto `open === true`)
    _Requirements: 2.2, 2.8_
  - [x] 5.4 Atualizar `components/site-header.tsx`: importar `usePathname`, adicionar `aria-current="page"` ao link ativo e CSS diferenciado em `globals.css`
    _Requirements: 2.5, 7.1_
  - [x] 5.5 Atualizar `components/contact-form.tsx`: adicionar `id` e `htmlFor` explícitos em todos os campos, adicionar `id="form-error-message"` e `role="alert"` na mensagem de erro
    _Requirements: 2.4, 2.6_
  - [x] 5.6 Auditar `components/icons.tsx`: adicionar `aria-hidden="true"` em todos os ícones SVG decorativos
    _Requirements: 2.7_
  - [x] 5.7 Executar `npm run typecheck && npm run lint && npm run build`
    _Requirements: 8.4_

### Wave 6 — CTA mobile e componente de breadcrumb

- [x] 6. Adicionar barra de CTA fixa para mobile e componente de breadcrumb visual
  - [x] 6.1 Adicionar CSS `.mobile-cta-bar` em `globals.css`: `position: fixed; bottom: 0` visível apenas em `max-width: 700px`; oculto com `body.menu-open`
    _Requirements: 5.7, 7.7_
  - [x] 6.2 Inserir `<div className="mobile-cta-bar">` com link para `/contato` em `app/layout.tsx` antes do `<Footer>`
    _Requirements: 5.7_
  - [x] 6.3 Criar `components/breadcrumb.tsx` como Server Component com `BreadcrumbItem { label: string; href?: string }` e renderização `<nav aria-label="Trilha de navegação"><ol>` com `aria-current="page"` no último item
    _Requirements: 7.2_
  - [x] 6.4 Adicionar CSS `.breadcrumb` em `globals.css`: `font-size: 12px`, separador `/` via `li + li::before`, cores com `var(--muted)` e `var(--text)`
    _Requirements: 7.2_
  - [x] 6.5 Executar `npm run typecheck && npm run lint && npm run build`
    _Requirements: 8.4_

### Wave 7 — SEO: metadados e structured data

- [x] 7. Adicionar canonical, meta description e JSON-LD nas páginas sem cobertura
  - [x] 7.1 `app/empresa/page.tsx`: adicionar `alternates.canonical`, `description` e `<BreadcrumbJsonLd>` com crumbs `Início → A UNIDAX`
    _Requirements: 3.1, 3.4, 3.5_
  - [x] 7.2 `app/contato/page.tsx`: adicionar `alternates.canonical`, `description` e `<BreadcrumbJsonLd>` com crumbs `Início → Contato`
    _Requirements: 3.1, 3.4, 3.5_
  - [x] 7.3 `app/obrigado/page.tsx`: adicionar `robots: { index: false, follow: false }` em `metadata`
    _Requirements: 3.4_
  - [x] 7.4 `app/privacidade/page.tsx`: adicionar `alternates.canonical` e `description` em `metadata`
    _Requirements: 3.4, 3.5_
  - [x] 7.5 `app/ia/page.tsx`: inserir `<BreadcrumbJsonLd>` com crumbs `Início → IA & Transformação`
    _Requirements: 3.1_
  - [x] 7.6 `app/servicos/page.tsx`: inserir `<BreadcrumbJsonLd>` com crumbs `Início → Serviços`
    _Requirements: 3.1_
  - [x] 7.7 `app/cases/page.tsx`: inserir `<BreadcrumbJsonLd>` com crumbs `Início → Cases`
    _Requirements: 3.1_
  - [x] 7.8 `app/cases/[slug]/page.tsx`: inserir `<BreadcrumbJsonLd>` com crumbs `Início → Cases → {title}`
    _Requirements: 3.1_
  - [x] 7.9 `app/insights/page.tsx`: inserir `<BreadcrumbJsonLd>` com crumbs `Início → Insights`
    _Requirements: 3.1_
  - [x] 7.10 `app/insights/[slug]/page.tsx`: inserir `<BreadcrumbJsonLd>` e completar JSON-LD Article com `image` e `dateModified`
    _Requirements: 3.1, 3.3, 3.7_
  - [x] 7.11 Adicionar export `ServiceJsonLd` em `components/seo/json-ld.tsx` com props `{ name, description, url }`
    _Requirements: 3.2_
  - [x] 7.12 Atualizar `app/sitemap.ts`: ajustar `priority` de `/contato` para `0.9`, landing pages IA para `0.85`, `/cases/[slug]` para `0.6`
    _Requirements: 3.6_
  - [x] 7.13 Executar `npm run typecheck && npm run lint && npm run build && npm run check:routes`
    _Requirements: 8.4, 8.5_

### Wave 8 — Funcionalidades de conteúdo

- [x] 8. Enriquecer a experiência de leitura de Insights e Cases
  - [x] 8.1 Criar `components/reading-progress.tsx` como Client Component com `useState` + `useEffect` scroll passivo, cálculo `Math.min(Math.max(...), 1) * 100`, renderizando `<div className="reading-progress" aria-hidden="true" />`
    _Requirements: 7.3_
  - [x] 8.2 Adicionar CSS `.reading-progress` em `globals.css`: `position: fixed; top: 0; left: 0; height: 3px; background: var(--red); z-index: 200; transition: width 0.1s linear`
    _Requirements: 7.3_
  - [x] 8.3 Importar e renderizar `<ReadingProgress>` em `app/insights/[slug]/page.tsx`
    _Requirements: 7.3_
  - [x] 8.4 Implementar bloco de artigos relacionados em `app/insights/[slug]/page.tsx`: filtrar por `tag === item.tag && slug !== item.slug`, slice de 3, renderizar como `insight-grid` antes do `CtaSection`
    _Requirements: 7.4_
  - [x] 8.5 Adicionar bloco "Próximo case" em `app/cases/[slug]/page.tsx`: encontrar índice do case atual e retornar o próximo (circular); renderizar link antes do `CtaSection`
    _Requirements: 7.5_
  - [x] 8.6 Usar `<Breadcrumb>` (do Wave 6) em `app/insights/[slug]/page.tsx` e `app/cases/[slug]/page.tsx`
    _Requirements: 7.2_
  - [x] 8.7 Executar `npm run typecheck && npm run lint && npm run build && npm run check:routes`
    _Requirements: 8.4, 8.5_

### Wave 9 — Validação final

- [x] 9. Verificação final e smoke tests
  - [x] 9.1 Executar sequência completa `npm ci && npm run check:routes && npm run typecheck && npm run lint && npm run build` sem erros
    _Requirements: 8.4, 8.5_
  - [x] 9.2 Verificar ausência de scroll horizontal em viewports 320px, 375px e 768px usando DevTools
    _Requirements: 5.6_
  - [x] 9.3 Navegar por teclado verificando: skip-link funcional, foco retornando ao toggle, `aria-current` no link ativo, focus trap no menu mobile
    _Requirements: 2.1, 2.2, 2.5, 2.8_
  - [x] 9.4 Validar JSON-LD de BreadcrumbList, Article e Service usando Google Rich Results Test em pelo menos uma URL de cada tipo
    _Requirements: 3.1, 3.2, 3.3_
  - [ ]* 9.5 Verificar headers HTTP com DevTools ou `curl -I` confirmando `COOP`, `X-DNS-Prefetch-Control`, `Cache-Control` em assets e `CSP-Report-Only`
    _Requirements: 6.1, 6.2, 6.3, 4.6_

## Notes

- Tasks com `*` são opcionais (marcadas `- [ ]*`).
- Cada wave termina com um checkpoint de build para garantir zero regressivos incrementalmente.
- Waves 2 e 3 podem ser executadas em paralelo (são independentes entre si).
- Waves 4 e 5 podem ser executadas em paralelo (são independentes entre si).
- Waves 7 e 8 podem ser executadas em paralelo após a Wave 6 estar completa.
- O `BreadcrumbJsonLd` já existe em `components/seo/json-ld.tsx` — não criar duplicata.
- O `LandingPage` já gera Service schema e BreadcrumbJsonLd — não alterar essa lógica.
- Todas as strings visíveis ao usuário devem estar em pt-BR.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2", "1.3", "1.4", "1.5", "1.6"] },
    { "id": 1, "tasks": ["2.1", "2.2", "2.3", "2.4", "2.5", "2.6", "2.7", "3.1", "3.2", "3.3", "3.4"] },
    { "id": 2, "tasks": ["4.1", "4.2", "4.3", "4.4", "4.5", "4.6", "4.7", "5.1", "5.2", "5.3", "5.4", "5.5", "5.6", "5.7"] },
    { "id": 3, "tasks": ["6.1", "6.2", "6.3", "6.4", "6.5"] },
    { "id": 4, "tasks": ["7.1", "7.2", "7.3", "7.4", "7.5", "7.6", "7.7", "7.8", "7.9", "7.10", "7.11", "7.12", "7.13", "8.1", "8.2", "8.3", "8.4", "8.5", "8.6", "8.7"] },
    { "id": 5, "tasks": ["9.1", "9.2", "9.3", "9.4", "9.5"] }
  ]
}
```
