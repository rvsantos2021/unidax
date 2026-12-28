# Design Document — UX, SEO, Performance e Responsividade

## Architecture

As melhorias são distribuídas em quatro camadas do projeto, sem criar novas rotas ou dependências externas:

1. **CSS global** (`app/globals.css`) — tipografia, cores, layouts responsivos e novas classes utilitárias.
2. **Componentes existentes** — ajustes pontuais de acessibilidade, SEO e performance em arquivos já presentes.
3. **Dois novos componentes** — `components/breadcrumb.tsx` (Server) e `components/reading-progress.tsx` (Client).
4. **Configuração** — `next.config.ts` para headers HTTP e cache de assets.

```mermaid
flowchart TD
    A[globals.css] -->|tipografia + responsividade| B[Req 1 + Req 5]
    C[components/site-header.tsx] -->|skip-link, aria-current, focus trap, mobile CTA| D[Req 2 + Req 7]
    E[components/seo/json-ld.tsx] -->|ServiceJsonLd export| F[Req 3]
    G[components/seo/landing-page.tsx] -->|já usa BreadcrumbJsonLd| F
    H[app/insights/slug/page.tsx] -->|Article JSON-LD melhorado + relacionados + progresso| I[Req 3 + Req 7]
    J[app/layout.tsx] -->|preconnect, skip-link render, mobile CTA bar| K[Req 2 + Req 4]
    L[next.config.ts] -->|CSP report-only, COOP, DNS-prefetch, cache assets, HSTS| M[Req 6 + Req 4]
    N[páginas internas] -->|canonical + meta description + BreadcrumbJsonLd| O[Req 3]
    P[components/hero-carousel.tsx] -->|lazy loading slides não-ativos| Q[Req 4]
    R[components/reading-progress.tsx] -->|novo Client Component| S[Req 7]
    T[components/breadcrumb.tsx] -->|novo Server Component| U[Req 7]
```

---

## Components and Interfaces

### Componentes novos

**`components/breadcrumb.tsx`** (Server Component)

```ts
interface BreadcrumbItem { label: string; href?: string }
interface BreadcrumbProps { items: BreadcrumbItem[] }
export function Breadcrumb({ items }: BreadcrumbProps): JSX.Element
```

Renderiza `<nav aria-label="Trilha de navegação">` com `<ol>` de items. O último item recebe `aria-current="page"` sem link. Usa CSS classes `.breadcrumb` definidas em `globals.css`.

**`components/reading-progress.tsx`** (Client Component — requer `window.scrollY`)

```ts
export function ReadingProgress(): JSX.Element
```

Sem props. Mede a posição de scroll relativa ao `.article-content` e renderiza `<div className="reading-progress" aria-hidden="true" />` com largura dinâmica via `style`. Usa `useState` + `useEffect` com listener `scroll` passivo.

### Componentes modificados

**`components/seo/json-ld.tsx`** — adicionar export:

```ts
interface ServiceJsonLdProps { name: string; description: string; url: string }
export function ServiceJsonLd(props: ServiceJsonLdProps): JSX.Element
```

**`components/site-header.tsx`** — interface interna ampliada:

```ts
// useRef adicionado:
const toggleRef = useRef<HTMLButtonElement>(null)
// usePathname adicionado:
const pathname = usePathname()
// links recebem aria-current dinamicamente
```

**`components/contact-form.tsx`** — campos recebem `id` explícito:

```ts
// id adicionados: "field-name", "field-company", "field-email",
// "field-phone", "field-interest", "field-message", "field-consent"
// htmlFor correspondente em cada <label>
// aria-describedby="form-error-message" no <form>
```

---

## Data Models

Nenhum modelo de dados novo é introduzido. As melhorias consomem dados já existentes:

| Fonte | Campo | Uso |
|---|---|---|
| `lib/content.ts` → `site` | `site.url`, `site.name` | JSON-LD de BreadcrumbList, ServiceJsonLd |
| `lib/cms.ts` → `Insight` | `publishedAt`, `tag`, `slug`, `title` | JSON-LD Article + artigos relacionados |
| `lib/seo-content.ts` → `LandingContent` | `title`, `description`, `slug` | Já consumidos pela LandingPage |
| `next/navigation` → `usePathname` | `pathname` | aria-current no menu |

---

## Overview

Este documento descreve as decisões de arquitetura e implementação para as melhorias de UX, SEO, performance, responsividade e tipografia do site UNIDAX. As mudanças são conservadoras: nenhuma rota, slug ou funcionalidade existente é alterada. A maioria das melhorias se concentra em `app/globals.css`, em componentes existentes e em alguns helpers de metadata.

**Princípio guia:** cada melhoria deve ser isolada, reversível e validada por `typecheck` + `lint` + `build` antes de avançar para o próximo grupo.

---

## Arquitetura geral das mudanças

```mermaid
flowchart TD
    A[globals.css] -->|tipografia + responsividade| B[Req 1 + Req 5]
    C[components/site-header.tsx] -->|skip-link, aria-current, focus trap, mobile CTA| D[Req 2 + Req 7]
    E[components/seo/json-ld.tsx] -->|ServiceJsonLd export| F[Req 3]
    G[components/seo/landing-page.tsx] -->|já usa BreadcrumbJsonLd| F
    H[app/insights/slug/page.tsx] -->|Article JSON-LD melhorado + relacionados + progresso| I[Req 3 + Req 7]
    J[app/layout.tsx] -->|preconnect, skip-link render| K[Req 2 + Req 4]
    L[next.config.ts] -->|CSP report-only, COOP, DNS-prefetch, cache assets| M[Req 6 + Req 4]
    N[app/empresa page + contato + obrigado + privacidade] -->|canonical + meta description| O[Req 3]
    P[components/hero-carousel.tsx] -->|lazy loading slides não-ativos| Q[Req 4]
    R[components/reading-progress.tsx] -->|novo Client Component| S[Req 7]
    T[components/breadcrumb.tsx] -->|novo Server Component| U[Req 7]
```

---

## 1. Tipografia e Legibilidade (Req 1)

### Decisão

Todas as alterações ficam em `app/globals.css`. A estratégia é elevar o `font-size` base de parágrafos de card de `12–13px` para `14px`, e usar `clamp()` para os tamanhos de títulos `h2` em breakpoints intermediários.

### Mudanças em `globals.css`

| Seletor atual | Valor atual | Novo valor |
|---|---|---|
| `.problem p` | `font-size: 12px` | `font-size: 14px` |
| `.legacy-card p` | `font-size: 13px` | `font-size: 14px` |
| `.ia-4q-card p` | `font-size: 13px` | `font-size: 14px` |
| `.ia-frontier-card p` | `font-size: 12px` | `font-size: 14px` |
| `.detail-card p` | `font-size: 12px` | `font-size: 14px` |
| `.contact-form label` | `font-size: 11px` | `font-size: 13px` |
| `.eyebrow` | `font-size: 10px` | `font-size: 11px` |
| `.hero-copy p` | `font-size: 16px` ✓ | mantido |
| `.page-hero p` | `font-size: 14px` ✓ | mantido |
| `h2` em breakpoint 700–1020px | sem clamp | `font-size: clamp(32px, 4vw, 48px)` |
| `.muted` (cor) | `#64717b` | `#5a6670` (contraste 4.6:1 em branco) |

**Sem risco de regressivo:** os seletores são folha — não afetam herança em cascata para outros componentes.

---

## 2. Acessibilidade — WCAG 2.1 AA (Req 2)

### 2.1 Skip-to-content link

**Arquivo:** `app/layout.tsx`

Adicionar antes do `<SiteHeader>`:

```tsx
<a href="#main-content" className="skip-link">
  Pular para o conteúdo principal
</a>
```

**CSS em `globals.css`:**

```css
.skip-link {
  position: absolute;
  left: -9999px;
  top: 0;
  z-index: 9999;
  padding: 12px 20px;
  background: var(--red);
  color: #fff;
  font-weight: 800;
  border-radius: 0 0 8px 0;
}
.skip-link:focus {
  left: 0;
}
```

Cada `<main>` nas páginas já existe — adicionar `id="main-content"` no elemento raiz de cada page (wrapper `<main>`).

### 2.2 aria-current no menu + foco de teclado

**Arquivo:** `components/site-header.tsx`

- Importar `usePathname` do `next/navigation`.
- Comparar `pathname` com `href` de cada link; se bater, adicionar `aria-current="page"`.
- CSS diferenciado: adicionar `.nav-links a[aria-current="page"]` com `color: var(--red)` e `border-bottom: 2px solid var(--red)`.

**Focus trap e retorno de foco:**

Atualmente `useEffect` faz `navRef.current?.querySelector<HTMLElement>("a")?.focus()` ao abrir. Para fechar, guardar referência ao `toggleRef` e chamar `toggleRef.current?.focus()` ao fechar. Isso resolve o Req 2.2.

**Focus trap** (Req 2.8): usar `tabIndex` + listener de `keydown` para Tab/Shift+Tab dentro do `<nav>` enquanto `open === true`. Implementação: coletar todos os focusable elements dentro do nav e redirecionar Tab no último para o primeiro e Shift+Tab no primeiro para o último.

### 2.3 Formulário de contato com id/htmlFor explícitos

**Arquivo:** `components/contact-form.tsx`

Atualmente os `<label>` envolvem os `<input>` (padrão implícito, funciona). Porém para `aria-describedby` de erros, adicionar `id` explícitos em cada input e `aria-describedby` apontando para uma `<span id="field-error">` que aparece ao lado do campo em caso de erro. Para manter compatibilidade com o estado atual (sem erro por campo — apenas erro global), o campo de erro global receberá `id="form-error-message"` e `role="alert"`.

### 2.4 aria-hidden em ícones decorativos

**Arquivo:** `components/icons.tsx`

Adicionar `aria-hidden="true"` em todos os componentes de ícone que não carregam significado semântico próprio (todos os ícones usados como decoração inline). Ícones funcionais (dentro de botões com `aria-label`) já estão cobertos pelo label do botão.

### 2.5 CTA mobile fixo

**CSS em `globals.css`:**

```css
@media (max-width: 700px) {
  .mobile-cta-bar {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 90;
    padding: 12px 16px;
    background: rgba(7,17,24,.97);
    border-top: 1px solid rgba(255,255,255,.1);
    display: flex;
  }
  .mobile-cta-bar .btn { flex: 1; justify-content: center; }
  body.menu-open .mobile-cta-bar { display: none; }
}
@media (min-width: 701px) {
  .mobile-cta-bar { display: none; }
}
```

**Arquivo:** `app/layout.tsx` — inserir `<div className="mobile-cta-bar">` com um `<Link>` para `/contato` imediatamente antes do `<Footer>`. Como é um link simples sem estado, pode ser Server Component.

---

## 3. SEO Técnico Avançado (Req 3)

### 3.1 BreadcrumbJsonLd — cobertura de páginas

O componente `BreadcrumbJsonLd` já existe em `components/seo/json-ld.tsx`. O que falta é **usá-lo nas páginas que ainda não o chamam**: `/empresa`, `/contato`, `/cases`, `/ia`, `/servicos`, `/insights` (índices), e `/cases/[slug]`.

As landing pages `/ia/[slug]` e `/servicos/[slug]` já usam `BreadcrumbJsonLd` via `LandingPage`. As páginas de insight `/insights/[slug]` também precisam.

**Padrão de crumbs por página:**

| Página | Crumbs |
|---|---|
| `/empresa` | Início → A UNIDAX |
| `/contato` | Início → Contato |
| `/ia` | Início → IA & Transformação |
| `/servicos` | Início → Serviços |
| `/cases` | Início → Cases |
| `/cases/[slug]` | Início → Cases → {title} |
| `/insights` | Início → Insights |
| `/insights/[slug]` | Início → Insights → {title} |

### 3.2 ServiceJsonLd — export novo em json-ld.tsx

As landing pages já geram o schema `Service` inline. Para unificar, extrair para um export reutilizável `ServiceJsonLd` em `components/seo/json-ld.tsx`:

```tsx
export function ServiceJsonLd({ name, description, url }: {
  name: string; description: string; url: string;
}) {
  return <JsonLd data={{
    "@context": "https://schema.org",
    "@type": "Service",
    name, description, url,
    provider: { "@type": "Organization", name: "UNIDAX", url: site.url },
    areaServed: { "@type": "Country", name: "Brasil" },
  }} />;
}
```

A `LandingPage` já gera esse schema inline com `serviceType` vindo do `LandingContent` — manter como está, sem regredir. O novo export é para uso futuro; não substituir o existente neste ciclo.

### 3.3 Article JSON-LD — completar campos ausentes

`/insights/[slug]` já gera um JSON-LD `Article`. Falta adicionar `image` e `dateModified`:

```tsx
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: item.title,
  description: item.excerpt,
  datePublished: item.publishedAt,
  dateModified: item.publishedAt,  // usar mesmo valor — CMS não expõe updatedAt
  image: `${site.url}${OG_IMAGE_PATH}`,
  author: { "@type": "Organization", name: site.name, url: site.url },
  publisher: { "@type": "Organization", name: site.name, url: site.url },
  mainEntityOfPage: `${site.url}/insights/${item.slug}`,
};
```

### 3.4 Canonical + meta description em páginas sem cobertura

**Páginas a corrigir:** `/empresa`, `/contato`, `/obrigado`, `/privacidade`

Padrão: adicionar `alternates: { canonical: "/rota" }` e `description` adequada nos objetos `metadata` exportados de cada `page.tsx`.

| Página | description |
|---|---|
| `/empresa` | "Conheça a UNIDAX: mais de 35 anos de experiência em tecnologia empresarial, dados e IA aplicada à transformação de negócios." |
| `/contato` | "Fale com um especialista da UNIDAX. Conte seu desafio e descubra como IA, ERP e dados podem transformar sua operação." |
| `/obrigado` | Adicionar `robots: { index: false }` — página de agradecimento não deve ser indexada. |
| `/privacidade` | "Política de privacidade da UNIDAX. Saiba como seus dados são tratados em conformidade com a LGPD." |

---

## 4. Performance e Core Web Vitals (Req 4)

### 4.1 Preconnect para Google Fonts

**Arquivo:** `app/layout.tsx`

Adicionar no `<head>` via Next.js metadata ou diretamente no JSX:

```tsx
// No RootLayout, antes de </head>
// Next.js expõe via metadata.other ou via tag direta no <html>
// A forma correta com App Router é via o array em <head> do layout:
```

No App Router, para adicionar `<link>` customizado no `<head>`, usa-se o campo `metadata.other` ou adiciona-se diretamente no JSX do layout como children do `<html>` antes de `<body>`. A abordagem mais limpa é declarar no `metadata` como `links`:

```tsx
// app/layout.tsx — adicionar antes do return
// Next.js 15 suporta metadata.metadataBase; para link preconnect,
// inserir diretamente no JSX do <html>:
export default function RootLayout(...) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body ...>
```

### 4.2 HeroCarousel — lazy loading de slides não-ativos

**Arquivo:** `components/hero-carousel.tsx`

O componente já usa `priority={image.priority === true}`. O problema é que todas as imagens são renderizadas no DOM simultaneamente. A correção é passar `loading="lazy"` explicitamente nos slides não-ativos:

```tsx
<Image
  src={image.src}
  alt={image.alt}
  fill
  sizes="100vw"
  priority={i === 0}
  loading={i === 0 ? "eager" : "lazy"}
  style={{ objectFit: "cover" }}
/>
```

A prop `priority` já implica `loading="eager"` no Next.js, mas ser explícito é mais legível e elimina ambiguidade.

### 4.3 Cache-control para assets estáticos

**Arquivo:** `next.config.ts`

Adicionar no array de headers uma regra para `/assets/(.*)`:

```ts
{
  source: "/assets/(.*)",
  headers: [
    { key: "Cache-Control", value: "public, max-age=31536000, immutable" }
  ]
}
```

### 4.4 SVGs inline com width/height explícitos

**Arquivo:** `components/icons.tsx`

Verificar que todos os `<svg>` retornados incluem `width` e `height` ou `viewBox` + dimensões CSS fixas via classes. Adicionar `width` e `height` onde ausentes para eliminar CLS.

---

## 5. Responsividade (Req 5)

### 5.1 `.steps` — reflow em breakpoints intermediários

**Situação atual:**
- `>1020px`: `repeat(5,1fr)` — OK
- `700–1020px`: ainda `repeat(5,1fr)` — problemático (colunas ~56px em 375px)
- `<700px`: `grid-template-columns: 1fr` com step em 2 colunas — OK

**Correção no breakpoint 1020px:**

```css
@media (max-width: 1020px) {
  .steps { grid-template-columns: repeat(2, 1fr); gap: 16px; }
  .step:not(:last-child):after { display: none; }
}
```

### 5.2 `.hero-visual` — remover transform escala em mobile

**Situação atual:** `transform: scale(0.78); transform-origin: top center; margin-bottom: -80px`

**Correção:**

```css
@media (max-width: 700px) {
  .hero-visual {
    height: 280px;
    transform: none;
    margin-bottom: 0;
    overflow: hidden;
  }
}
```

Os nós `.node` precisarão de ajuste de posicionamento para caber em 280px sem overflow horizontal. Como os nós usam `left`/`right`/`top`/`bottom` percentuais, reduzir a altura já comprime verticalmente; verificar que nenhum nó extravasa com `overflow: hidden` no pai.

### 5.3 `.diagram` — substituir por lista em mobile

**Situação atual:** `transform: scale(0.8); margin: -40px -30px` — cria overflow negativo invisível.

**Correção:**

```css
@media (max-width: 700px) {
  .diagram { display: none; }
  .diagram-mobile { display: grid; }
}
@media (min-width: 701px) {
  .diagram-mobile { display: none; }
}
```

Adicionar em `app/page.tsx` um elemento `.diagram-mobile` com a lista de labels em formato compacto, **somente** na seção de Integração, usando os dados já existentes (`integration-list` ou similar).

### 5.4 `.footer-grid` — corrigir colspan frágil

**Situação atual (700–1020px):**

```css
.footer-grid { grid-template-columns: 1.3fr 1fr 1fr; }
.footer-grid > div:last-child { grid-column: 2; }
```

**Correção:**

```css
@media (max-width: 1020px) {
  .footer-grid { grid-template-columns: 1fr 1fr; gap: 32px; }
}
/* remover .footer-grid > div:last-child { grid-column: 2 } desse breakpoint */
```

Isso requer que `footer.tsx` não dependa da posição do último `div`; verificar antes de aplicar.

---

## 6. Segurança (Req 6)

### Headers adicionais em `next.config.ts`

```ts
{ key: "X-DNS-Prefetch-Control", value: "on" },
{ key: "Cross-Origin-Opener-Policy", value: "same-origin" },
// Atualizar Permissions-Policy existente:
{ key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
// Content-Security-Policy em report-only para validação:
{ key: "Content-Security-Policy-Report-Only", value: "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://www.google-analytics.com;" },
```

**Por que report-only:** o site usa `'unsafe-inline'` em scripts (dataLayer, JSON-LD inline). Um CSP enforced quebraria isso. Report-only permite identificar violações sem bloquear. Migrar para enforced ficará em uma iteração futura após validar os reports.

**HSTS:** atualizar de `max-age=31536000` (1 ano) para `max-age=63072000` (2 anos) conforme Req 6.5.

---

## 7. Navegação e Conversão (Req 7)

### 7.1 Breadcrumbs visuais — novo componente

**Arquivo:** `components/breadcrumb.tsx` (Server Component)

```tsx
interface BreadcrumbItem { label: string; href?: string }

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Trilha de navegação" className="breadcrumb">
      <ol>
        {items.map((item, i) => (
          <li key={i}>
            {item.href && i < items.length - 1
              ? <Link href={item.href}>{item.label}</Link>
              : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
```

**CSS em `globals.css`:**

```css
.breadcrumb { padding: 12px 0; }
.breadcrumb ol { list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 6px; align-items: center; font-size: 12px; color: var(--muted); }
.breadcrumb li + li::before { content: "/"; margin-right: 6px; color: var(--line); }
.breadcrumb a { color: var(--muted); }
.breadcrumb a:hover { color: var(--red); }
.breadcrumb [aria-current="page"] { color: var(--text); font-weight: 600; }
```

Uso: posicionar dentro do `<PageHero>` ou logo abaixo do header em cada página interna.

### 7.2 Barra de progresso de leitura

**Arquivo:** `components/reading-progress.tsx` (Client Component — requer `window.scrollY`)

```tsx
"use client";
export function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const el = document.querySelector(".article-content") as HTMLElement | null;
      if (!el) return;
      const { top, height } = el.getBoundingClientRect();
      const visible = Math.min(Math.max(-top / (height - window.innerHeight), 0), 1);
      setProgress(visible * 100);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <div className="reading-progress" style={{ width: `${progress}%` }} aria-hidden="true" />;
}
```

**CSS:**

```css
.reading-progress {
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  background: var(--red);
  z-index: 200;
  transition: width 0.1s linear;
}
```

Uso: importar e renderizar em `/insights/[slug]/page.tsx` dentro do `<main>`.

### 7.3 Artigos relacionados

**Arquivo:** `/app/insights/[slug]/page.tsx`

Buscar todos os insights publicados, filtrar pelo mesmo `tag`, excluir o atual, pegar os 3 primeiros:

```tsx
const related = allInsights
  .filter(a => a.tag === item.tag && a.slug !== item.slug)
  .slice(0, 3);
```

Renderizar acima do `CtaSection` como grid `insight-grid` com até 3 cards usando o mesmo markup de artigo da homepage.

---

## 8. Componentes afetados — resumo

| Arquivo | Tipo de mudança | Risco |
|---|---|---|
| `app/globals.css` | Ajuste de font-size, cores, layouts responsivos, novas classes | Baixo — seletores folha |
| `app/layout.tsx` | Adicionar `<head>` preconnect, skip-link, mobile CTA bar | Baixo |
| `next.config.ts` | Novos headers HTTP, cache assets | Baixo |
| `components/site-header.tsx` | aria-current, focus trap, foco no toggle | Médio — lógica de estado |
| `components/contact-form.tsx` | id/htmlFor explícitos, aria-describedby | Baixo |
| `components/icons.tsx` | aria-hidden="true", width/height no svg | Baixo |
| `components/hero-carousel.tsx` | loading="lazy" nos slides não-ativos | Baixo |
| `components/seo/json-ld.tsx` | Novo export ServiceJsonLd | Baixo |
| `components/breadcrumb.tsx` | **Novo** componente Server | Baixo |
| `components/reading-progress.tsx` | **Novo** componente Client | Baixo |
| `app/empresa/page.tsx` | canonical + description + BreadcrumbJsonLd | Baixo |
| `app/contato/page.tsx` | canonical + description + BreadcrumbJsonLd | Baixo |
| `app/obrigado/page.tsx` | robots noindex | Baixo |
| `app/privacidade/page.tsx` | canonical + description | Baixo |
| `app/ia/page.tsx` | BreadcrumbJsonLd | Baixo |
| `app/servicos/page.tsx` | BreadcrumbJsonLd | Baixo |
| `app/cases/page.tsx` | BreadcrumbJsonLd | Baixo |
| `app/cases/[slug]/page.tsx` | BreadcrumbJsonLd + "Próximo case" | Baixo |
| `app/insights/page.tsx` | BreadcrumbJsonLd | Baixo |
| `app/insights/[slug]/page.tsx` | JSON-LD completo + relacionados + ReadingProgress | Médio |
| `app/page.tsx` | id="main-content" + .diagram-mobile | Baixo |

---

## Error Handling

As mudanças introduzidas não criam novos caminhos de erro de runtime. As situações a tratar são:

- **`ReadingProgress`**: se `.article-content` não existir no DOM (página sem artigo), o `querySelector` retorna `null` e o `update` retorna sem erro. A barra permanece em 0% (invisível, pois `width: 0%`).
- **`Breadcrumb`**: se `items` for array vazio, o `<ol>` renderiza vazio — sem erro, sem ruído visual. O chamador é responsável por passar ao menos um item.
- **Artigos relacionados em `/insights/[slug]`**: se não houver artigos com a mesma tag, `related` será array vazio — a seção não renderiza (renderização condicional `{related.length > 0 && ...}`).
- **BreadcrumbJsonLd em páginas estáticas**: os dados são strings literais hardcoded por página, sem dependência de CMS — sem risco de falha em runtime.
- **CSP report-only**: em modo report-only, violações são reportadas mas não bloqueiam nada. Nenhum erro de runtime esperado.
- **Cache-Control header**: aplicado via `next.config.ts` — erros de configuração seriam capturados em `npm run build`.

---

## Testing Strategy

Nenhum comportamento de negócio novo é introduzido. A estratégia é baseada em testes de exemplo e smoke tests manuais, não em property-based testing — as mudanças são de estilo CSS, markup HTML, configuração de cabeçalhos HTTP e ajustes de acessibilidade.

**Por categoria:**

| Área | Método |
|---|---|
| Tipografia | Inspeção visual em 375px, 768px e 1440px usando DevTools |
| Acessibilidade | axe-core via extensão de browser + navegação por teclado (Tab, Shift+Tab, Escape) |
| SEO / JSON-LD | Google Rich Results Test para Article, BreadcrumbList em cada template |
| Performance | Lighthouse no branch; metas: LCP < 2.5s, CLS < 0.1, INP < 200ms |
| Responsividade | Verificar ausência de overflow-x em 320px (`document.documentElement.scrollWidth`) |
| Regressão | `npm run typecheck && npm run lint && npm run build && npm run check:routes` sem erros |
| Headers HTTP | `curl -I https://...` ou DevTools Network → Response Headers |

Property-based testing não se aplica: não há funções puras com domínio de entrada amplo, algoritmos com invariantes complexos ou parsers/serializadores nesta feature.

---

## Correctness Properties

### Property 1: Progresso de leitura limitado ao intervalo fechado

A função de cálculo de progresso no `ReadingProgress` deve sempre produzir um valor `p` tal que `0 <= p <= 100` para qualquer posição de scroll, usando `Math.min(Math.max(...), 1) * 100`.

**Validates: Requirements 7.3**

### Property 2: Artigos relacionados excluem sempre o artigo corrente

Para qualquer insight com slug `S`, a lista de relacionados gerada por filtro em `/insights/[slug]` nunca contém um item cujo `slug === S`.

**Validates: Requirements 7.4**

---

## 10. Dependências e constraints

- Nenhuma dependência nova ao `package.json`.
- Todas as strings visíveis ao usuário em pt-BR.
- `app/globals.css` é o único destino para CSS.
- Server Components como padrão; `"use client"` apenas em `ReadingProgress` e nos ajustes ao `SiteHeader` (já Client).
- O `BreadcrumbJsonLd` já existe — reutilizar, não duplicar.
- O `LandingPage` já gera Service schema e BreadcrumbJsonLd — não alterar essa lógica.
