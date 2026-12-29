# Design Document — i18n en-US

## Overview

A internacionalização adiciona rotas em inglês sob o prefixo `/en` ao site Next.js 15 (App Router) da UNIDAX, sem duplicar layouts, estilos ou lógica de negócio. O idioma ativo é determinado pela URL: rotas sem prefixo servem pt-BR, rotas `/en/*` servem en-US. Nenhuma biblioteca de i18n externa é introduzida — a solução usa apenas primitivas do App Router (`[lang]` segment, `generateStaticParams`, `redirect`) e TypeScript puro.

**Decisões-chave:**

| Decisão | Escolha | Motivo |
|---|---|---|
| Estratégia de roteamento | Segmento dinâmico `app/[lang]/` | Padrão App Router; sem nova dependência; SEO independente por URL |
| Fonte das strings de UI | `lib/i18n.ts` — objeto TS tipado | Tipagem end-to-end, zero runtime overhead, fácil diff |
| Fonte do conteúdo estático | `lib/content.ts` / `lib/seo-content.ts` com funções `getContent(lang)` | Dados em pt e en no mesmo arquivo; sem duplicação de arquivo |
| Redirecionamento de preferência | Middleware Next.js lendo `unidax-lang` cookie | Roda no edge antes do render; sem flash de conteúdo errado |
| Persistência da preferência | Cookie `unidax-lang` (HttpOnly=false, SameSite=Lax) + espelho em `localStorage` | Cookie é lido pelo Middleware no servidor; localStorage mantém compatibilidade com código client existente |
| Componentes compartilhados | Recebem `lang: Locale` como prop | Sem Context; compatível com Server Components |

---

## Architecture

```mermaid
flowchart TD
  Browser -->|GET /| Middleware
  Browser -->|GET /en/ai| Middleware
  Middleware -->|lang=pt-BR, sem redirect| AppRouter
  Middleware -->|lang=en-US preference cookie| AppRouter
  Middleware -->|GET / + cookie en-US| Redirect[redirect /en]

  AppRouter --> RootLayout[app/layout.tsx\nlang=pt-BR]
  AppRouter --> EnLayout[app/en/layout.tsx\nlang=en]

  RootLayout --> PTPage[Páginas pt-BR\napp/*.tsx]
  EnLayout --> ENPage[Páginas en-US\napp/en/**/*.tsx]

  PTPage --> SharedComponents[Componentes compartilhados\nrecebem lang prop]
  ENPage --> SharedComponents

  SharedComponents --> I18n[lib/i18n.ts\ndicionário pt-BR + en-US]
  SharedComponents --> Content[lib/content.ts\ngetContent(lang)]
  SharedComponents --> SeoContent[lib/seo-content.ts\ngetSeoContent(lang)]
```

### Estrutura de diretórios nova

```
app/
  layout.tsx              ← root layout (inalterado, lang="pt-BR")
  page.tsx                ← homepage pt-BR (inalterada)
  ia/                     ← rotas pt-BR (inalteradas)
  servicos/
  contato/
  ...
  en/                     ← NOVO: todas as rotas en-US
    layout.tsx            ← layout en-US (lang="en", mesmo RootLayout reutilizado)
    page.tsx              ← homepage en-US
    ai/
      page.tsx
      [slug]/page.tsx
    services/
      page.tsx
      [slug]/page.tsx
    about/page.tsx
    contact/page.tsx
    thank-you/page.tsx
    cases/
      page.tsx
      [slug]/page.tsx
    insights/
      page.tsx
      [slug]/page.tsx
    privacy/page.tsx
    solutions/page.tsx
    not-found.tsx

middleware.ts             ← NOVO: lê cookie, redireciona / → /en se preferência en-US

lib/
  i18n.ts                 ← NOVO: dicionário + mapa de rotas + tipo Locale
  content.ts              ← ATUALIZADO: getContent(lang) exporta dados por locale
  seo-content.ts          ← ATUALIZADO: getSeoContent(lang) + slugs en-US
  metadata.ts             ← ATUALIZADO: buildLandingMetadata aceita lang

components/
  site-header.tsx         ← ATUALIZADO: recebe lang, renderiza LanguageSwitcher
  language-switcher.tsx   ← NOVO: "use client", bandeiras, persiste cookie
  footer.tsx              ← ATUALIZADO: recebe lang, links corretos por locale
  contact-form.tsx        ← ATUALIZADO: recebe lang, strings localizadas
  analytics.tsx           ← ATUALIZADO: banner em inglês quando lang=en
  cta-section.tsx         ← ATUALIZADO: recebe lang prop
  page-hero.tsx           ← sem alteração (já recebe strings como props)
```

---

## Components and Interfaces

### `lib/i18n.ts` — dicionário central

```typescript
export type Locale = 'pt-BR' | 'en-US';

export const locales: Locale[] = ['pt-BR', 'en-US'];
export const defaultLocale: Locale = 'pt-BR';

// Mapa de rotas: fonte única de verdade para correspondências
export const routeMap: Record<string, Record<Locale, string>> = {
  home:              { 'pt-BR': '/',                                        'en-US': '/en' },
  ia:                { 'pt-BR': '/ia',                                      'en-US': '/en/ai' },
  'ia-dev':          { 'pt-BR': '/ia/desenvolvimento-de-sistemas-de-ia',    'en-US': '/en/ai/custom-ai-development' },
  'ia-consulting':   { 'pt-BR': '/ia/consultoria-estrategica-em-ia',        'en-US': '/en/ai/ai-strategy-consulting' },
  'ia-agents':       { 'pt-BR': '/ia/agentes-de-ia-para-empresas',          'en-US': '/en/ai/enterprise-ai-agents' },
  services:          { 'pt-BR': '/servicos',                                'en-US': '/en/services' },
  'svc-erp':         { 'pt-BR': '/servicos/erp-dynamics',                   'en-US': '/en/services/erp-dynamics' },
  'svc-dev':         { 'pt-BR': '/servicos/desenvolvimento-de-sistemas',    'en-US': '/en/services/custom-software-development' },
  'svc-data':        { 'pt-BR': '/servicos/data-analytics',                 'en-US': '/en/services/data-analytics' },
  'svc-power':       { 'pt-BR': '/servicos/power-platform',                 'en-US': '/en/services/power-platform' },
  'svc-outsourcing': { 'pt-BR': '/servicos/outsourcing-squads',             'en-US': '/en/services/outsourcing-squads' },
  'svc-support':     { 'pt-BR': '/servicos/suporte-sustentacao',            'en-US': '/en/services/support-maintenance' },
  about:             { 'pt-BR': '/empresa',                                 'en-US': '/en/about' },
  contact:           { 'pt-BR': '/contato',                                 'en-US': '/en/contact' },
  'thank-you':       { 'pt-BR': '/obrigado',                                'en-US': '/en/thank-you' },
  cases:             { 'pt-BR': '/cases',                                   'en-US': '/en/cases' },
  insights:          { 'pt-BR': '/insights',                                'en-US': '/en/insights' },
  privacy:           { 'pt-BR': '/privacidade',                             'en-US': '/en/privacy' },
  solutions:         { 'pt-BR': '/solucoes',                                'en-US': '/en/solutions' },
};

// Encontra a rota equivalente no outro locale dado um pathname atual
export function getAlternateRoute(pathname: string, targetLocale: Locale): string { ... }

// Dicionário de strings de UI
export const dict: Record<Locale, UIStrings> = {
  'pt-BR': { nav: { home: 'Home', ia: 'IA & Transformação', ... }, ... },
  'en-US': { nav: { home: 'Home', ia: 'AI & Transformation', ... }, ... },
};

export type UIStrings = {
  nav: { home: string; ia: string; services: string; solutions: string; about: string; cta: string };
  footer: { ia: string; services: string; company: string; rights: string; tagline: string; privacy: string; };
  langSwitcher: { switchToEn: string; switchToPt: string };
  contact: { ... };
  form: { name: string; company: string; email: string; phone: string; interest: string; message: string;
          consent: string; submit: string; submitting: string; errorDefault: string; };
  cookie: { title: string; body: string; learnMore: string; accept: string; reject: string; privacyHref: string; };
  notFound: { eyebrow: string; title: string; body: string; back: string; };
  cta: { label: string };
};
```

### `components/language-switcher.tsx` — NOVO (Client Component)

```typescript
'use client';
// Props recebidas do SiteHeader (Server Component pai)
interface Props { currentLang: Locale; currentPath: string; }

export function LanguageSwitcher({ currentLang, currentPath }: Props) {
  // Calcula a rota equivalente usando getAlternateRoute()
  // Ao clicar: router.push(altRoute), define cookie unidax-lang, espelha em localStorage
  // Renderiza dois botões com emoji de bandeira 🇧🇷 / 🇺🇸 ou SVG inline
}
```

**Notas de implementação:**
- Usar `useRouter` + `router.push()` para navegação sem full reload.
- Gravar cookie via `document.cookie = 'unidax-lang=en-US; path=/; max-age=31536000; SameSite=Lax'`.
- O cookie (não HttpOnly) é lido pelo Middleware no servidor e também espelhado em `localStorage` para compatibilidade com o código de analytics existente.
- Bandeiras implementadas como emoji ou SVG inline — sem imagem externa, sem nova dependência.

### `SiteHeader` — atualização

`SiteHeader` passa a receber `lang: Locale` e `pathname: string` como props, vindas do Server Component pai (layout). A lista de links de navegação é derivada do `dict[lang].nav`. O `LanguageSwitcher` é instanciado como filho com as props calculadas no servidor.

Como `SiteHeader` já é `"use client"`, ele pode continuar recebendo props e renderizando `LanguageSwitcher` diretamente.

### `Footer` — atualização

`Footer` recebe `lang: Locale` e usa `dict[lang].footer` para textos e `routeMap` para hrefs. Nenhum link hardcoded.

### `ContactForm` — atualização

Recebe `lang: Locale`. Todas as strings de label, placeholder e mensagem de erro são lidas de `dict[lang].form`. O redirect pós-envio usa `routeMap['thank-you'][lang]`.

### `AnalyticsBanner` — atualização

Recebe `lang: Locale` e usa `dict[lang].cookie` para os textos do banner. O link de privacidade usa `dict[lang].cookie.privacyHref`.

---

## Data Models

### `lib/content.ts` — padrão de localização

A estratégia é adicionar variantes `*En` dos objetos existentes e exportar uma função seletora:

```typescript
// Existente (inalterado)
export const aiServices = [ ... ] as const;         // pt-BR

// Novo
export const aiServicesEn = [ ... ] as const;       // en-US

// Seletor — usado pelas páginas
export function getContent(lang: Locale) {
  return {
    site:               lang === 'en-US' ? siteEn               : site,
    stats:              lang === 'en-US' ? statsEn              : stats,
    aiServices:         lang === 'en-US' ? aiServicesEn         : aiServices,
    methodology:        lang === 'en-US' ? methodologyEn        : methodology,
    ecosystem:          lang === 'en-US' ? ecosystemEn          : ecosystem,
    enterpriseServices: lang === 'en-US' ? enterpriseServicesEn : enterpriseServices,
    clients,            // sem tradução (nomes próprios)
  };
}
```

### `lib/seo-content.ts` — slugs e conteúdo en-US

```typescript
// Slugs en-US definidos como constante para manter sincronia com routeMap
export const aiLandingPagesEn: LandingContent[] = [
  { slug: 'custom-ai-development',   ... },
  { slug: 'ai-strategy-consulting',  ... },
  { slug: 'enterprise-ai-agents',    ... },
];

export const enterpriseLandingPagesEn: LandingContent[] = [
  { slug: 'erp-dynamics',               ... },
  { slug: 'custom-software-development',...},
  { slug: 'data-analytics',             ... },
  { slug: 'power-platform',             ... },
  { slug: 'outsourcing-squads',         ... },
  { slug: 'support-maintenance',        ... },
];

export function getSeoContent(lang: Locale) {
  return {
    aiLandingPages:         lang === 'en-US' ? aiLandingPagesEn         : aiLandingPages,
    enterpriseLandingPages: lang === 'en-US' ? enterpriseLandingPagesEn : enterpriseLandingPages,
  };
}
```

### `lib/metadata.ts` — suporte a locale

```typescript
export function buildLandingMetadata(
  item: LandingMetadataInput,
  url: string,
  alternateUrl: string,
  lang: Locale,
): Metadata {
  return {
    ...existingFields,
    alternates: {
      canonical: url,
      languages: {
        'pt-BR': lang === 'en-US' ? alternateUrl : url,
        'en-US': lang === 'en-US' ? url : alternateUrl,
      },
    },
    openGraph: { locale: lang === 'en-US' ? 'en_US' : 'pt_BR', ... },
  };
}
```

---

## Middleware

```typescript
// middleware.ts (raiz do projeto)
import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Apenas intercepta a raiz exata
  if (pathname !== '/') return NextResponse.next();

  const pref = request.cookies.get('unidax-lang')?.value;
  if (pref === 'en-US') {
    return NextResponse.redirect(new URL('/en', request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ['/'] };
```

O middleware é intencionalmente mínimo: só age na raiz `/`. Usuários que acessam `/en/ai` diretamente (via busca orgânica ou link externo) recebem o conteúdo correto sem passar pelo middleware.

---

## Layouts

### `app/layout.tsx` — inalterado

Mantém `lang="pt-BR"` e serve todas as rotas sem prefixo. Passa `lang="pt-BR"` para `SiteHeader` e `Footer`.

### `app/en/layout.tsx` — NOVO

```typescript
// Server Component — sem "use client"
import { SiteHeader } from '@/components/site-header';
import { Footer } from '@/components/footer';
// ... demais imports do root layout

export const metadata: Metadata = { ... }; // metadados base en-US

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>...</head>
      <body className={`${manrope.variable} ${space.variable}`}>
        <SiteHeader lang="en-US" />
        {children}
        <Footer lang="en-US" />
        {/* demais componentes globais com lang="en-US" */}
      </body>
    </html>
  );
}
```

`EnLayout` **não** envolve o `RootLayout` — é um layout raiz independente para o segmento `app/en/`, o que é o padrão correto do App Router para múltiplos `<html>` com `lang` diferentes.

---

## Routing — Páginas en-US

Cada página en-US é um Server Component análogo à sua contraparte pt-BR. Recebe o `lang` implícito do layout e chama `getContent('en-US')` ou `getSeoContent('en-US')`.

### Landing pages dinâmicas

```typescript
// app/en/ai/[slug]/page.tsx
import { getSeoContent } from '@/lib/seo-content';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return getSeoContent('en-US').aiLandingPages.map(p => ({ slug: p.slug }));
}

export default function AiSlugPage({ params }: { params: { slug: string } }) {
  const page = getSeoContent('en-US').aiLandingPages.find(p => p.slug === params.slug);
  if (!page) notFound();
  return <LandingPageLayout content={page} lang="en-US" />;
}
```

### Cases e Insights en-US

As páginas `/en/cases/[slug]` e `/en/insights/[slug]` consomem o mesmo CMS (slugs inalterados). O conteúdo exibido é o do CMS (pt-BR por ora), conforme Requirement 6.

---

## SEO — hreflang

Cada página, nos dois locales, inclui as tags `alternate` via `alternates.languages` nos metadados Next.js:

```typescript
// Exemplo: /ia e /en/ai
export const metadata: Metadata = {
  alternates: {
    canonical: '/ia',
    languages: {
      'pt-BR': 'https://www.unidax.com.br/ia',
      'en-US': 'https://www.unidax.com.br/en/ai',
      'x-default': 'https://www.unidax.com.br/ia',
    },
  },
};
```

O Next.js serializa isso automaticamente como `<link rel="alternate" hreflang="...">` no `<head>`.

---

## Error Handling

| Cenário | Comportamento |
|---|---|
| Slug en-US inválido (`/en/ai/unknown`) | `notFound()` → `app/en/not-found.tsx` em inglês |
| `localStorage` indisponível | `try/catch` no `LanguageSwitcher`; apenas o cookie é gravado |
| Chave ausente no dicionário en-US | Fallback para pt-BR + `console.warn` em desenvolvimento |
| Cookie `unidax-lang` com valor inválido | Middleware ignora e serve pt-BR |
| Erro de fetch do CMS nas páginas en-US | Mesmo comportamento de fallback existente em `lib/cms.ts` |

---

## Testing Strategy

A feature é predominantemente de UI rendering, roteamento e conteúdo estático — não há algoritmos com propriedades matemáticas relevantes. Property-based testing não se aplica aqui. A estratégia adequada é:

| Tipo | O que cobre |
|---|---|
| **Testes de integração (Playwright ou similar)** | Navegação completa: clicar na bandeira dos EUA navega para `/en`; clicar na bandeira do Brasil volta para `/`; `lang` do `<html>` correto em cada rota |
| **Testes unitários (Jest/Vitest)** | `getAlternateRoute()`: dado um pathname e um locale alvo, retorna a rota correta; `getContent('en-US')` retorna o objeto en-US; fallback de chave ausente no dicionário |
| **Testes de snapshot** | `SiteHeader` com `lang="en-US"` renderiza labels em inglês |
| **Checklist manual pré-deploy** | Todas as rotas da tabela do Req 9 retornam 200; `hreflang` presente no `<head>`; `lang` do `<html>` correto; formulário redireciona para `/en/thank-you`; cookie gravado após troca de idioma |

Dada a ausência de um framework de testes instalado no projeto, as tarefas de implementação priorizarão **checklist manual** e os utilitários puros de `lib/i18n.ts` via testes unitários leves, sem exigir infraestrutura de teste de browser nesta primeira versão.

---

## Implementation Notes

### O que NÃO muda

- Nenhuma rota pt-BR é alterada — zero risco de regressão nas URLs existentes.
- `app/globals.css` não é tocado — estilos são 100% compartilhados.
- `lib/cms.ts` permanece inalterado.
- Nenhuma dependência nova é introduzida.

### Ordem de implementação recomendada

1. `lib/i18n.ts` — dicionário + mapa de rotas + `getAlternateRoute()`
2. `lib/content.ts` — variantes en-US + `getContent()`
3. `lib/seo-content.ts` — variantes en-US + `getSeoContent()`
4. `middleware.ts` — redirecionamento da raiz
5. `app/en/layout.tsx` + `components/language-switcher.tsx`
6. Páginas en-US (começando pela homepage, depois IA, depois Serviços)
7. Atualizar `Footer`, `ContactForm`, `AnalyticsBanner` para aceitar `lang`
8. `lib/metadata.ts` + tags `hreflang` em cada página
9. `app/en/not-found.tsx`
10. Checklist manual + `npm run check:routes` (atualizar o script para validar rotas en-US)

---

## Correctness Properties

A feature envolve roteamento, rendering de UI e persistência de preferência. Property-based testing não se aplica ao núcleo da feature (não há funções com domínio contínuo, parsers ou algoritmos generativos). As propriedades verificáveis como testes unitários determinísticos são:

### Property 1: `getAlternateRoute` é bijetiva

Para qualquer pathname válido `p` em locale `A`, `getAlternateRoute(getAlternateRoute(p, B), A) === p`. A função nunca perde informação ao ir e vir entre locales.

**Validates: Requirements 9.2**

### Property 2: Completude do mapa de rotas

Para cada chave `k` em `routeMap`, `routeMap[k]['pt-BR']` e `routeMap[k]['en-US']` são strings não vazias que começam com `/`. Nenhuma entrada parcial é aceita.

**Validates: Requirements 9.1**

### Property 3: Cobertura total do dicionário

Para cada chave folha presente em `dict['pt-BR']`, a chave correspondente em `dict['en-US']` existe e é uma string não vazia. Nenhuma chave pt-BR fica sem tradução.

**Validates: Requirements 3.5**

### Property 4: `getContent` é exaustivo

O objeto retornado por `getContent('en-US')` e por `getContent('pt-BR')` têm exatamente as mesmas chaves de nível superior; nenhuma chave está presente em um locale e ausente no outro.

**Validates: Requirements 4.1, 4.4**

Estas quatro propriedades são verificáveis como assertions unitárias determinísticas sobre os módulos de `lib/` e não requerem framework de property-based testing.
