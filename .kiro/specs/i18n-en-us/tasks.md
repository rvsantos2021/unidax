# Implementation Plan

## Overview

Implementar internacionalização en-US com rotas próprias sob `/en`. A ordem garante que cada camada (dados → infra → páginas → componentes globais → SEO → verificação) esteja pronta antes de ser consumida pela próxima.

## Tasks

- [x] 1. Criar `lib/i18n.ts` — dicionário, mapa de rotas e utilitários
  - [x] 1.1 Definir o tipo `Locale`, as constantes `locales` e `defaultLocale`
    _Requirements: 2.4, 3.1_
  - [x] 1.2 Implementar a constante `routeMap` com todos os 21 pares pt-BR ↔ en-US da tabela do Req 9
    _Requirements: 9.1, 9.2_
  - [x] 1.3 Implementar `getAlternateRoute(pathname, targetLocale)` com suporte a slugs dinâmicos
    _Requirements: 9.2, 1.2_
  - [x] 1.4 Implementar o objeto `dict` com o tipo `UIStrings` e todas as chaves para `pt-BR` e `en-US` (nav, footer, langSwitcher, form, cookie, notFound, cta)
    _Requirements: 3.1, 3.2, 3.3_
  - [x] 1.5 Escrever assertions unitárias para as Propriedades 1–3: bijetividade de `getAlternateRoute`, completude de `routeMap`, cobertura total do dicionário
    _Requirements: 3.5, 9.1, 9.2_

- [x] 2. Atualizar `lib/content.ts` — variantes en-US e `getContent(lang)`
  - [x] 2.1 Adicionar variantes en-US de `site`, `stats`, `aiServices`, `methodology`, `ecosystem`, `enterpriseServices` como constantes separadas no mesmo arquivo
    _Requirements: 4.1_
  - [x] 2.2 Exportar a função `getContent(lang: Locale)` que retorna o objeto com as constantes corretas por locale
    _Requirements: 4.3, 4.4_
  - [x] 2.3 Escrever assertions unitárias para a Propriedade 4: `getContent` retorna as mesmas chaves de nível superior para ambos os locales
    _Requirements: 4.1, 4.4_

- [x] 3. Atualizar `lib/seo-content.ts` — variantes en-US e `getSeoContent(lang)`
  - [x] 3.1 Adicionar `aiLandingPagesEn` com as 3 entradas em inglês e slugs `custom-ai-development`, `ai-strategy-consulting`, `enterprise-ai-agents`
    _Requirements: 4.2, 9.1_
  - [x] 3.2 Adicionar `enterpriseLandingPagesEn` com as 6 entradas em inglês e slugs conforme a tabela do Req 9
    _Requirements: 4.2, 9.1_
  - [x] 3.3 Exportar `getSeoContent(lang: Locale)` que retorna os arrays corretos por locale
    _Requirements: 4.3, 4.4_

- [x] 4. Atualizar `lib/metadata.ts` para suportar locale e hreflang
  - [x] 4.1 Adicionar parâmetros `lang: Locale` e `alternateUrl: string` a `buildLandingMetadata`
    _Requirements: 5.1, 5.2, 5.3_
  - [x] 4.2 Adicionar `alternates.languages` com `pt-BR`, `en-US` e `x-default` apontando para pt-BR
    _Requirements: 5.3, 5.4_
  - [x] 4.3 Definir `openGraph.locale` como `en_US` ou `pt_BR` conforme o locale
    _Requirements: 5.2_

- [x] 5. Criar `middleware.ts` na raiz do projeto
  - [x] 5.1 Implementar leitura do cookie `unidax-lang` e redirecionamento de `/` → `/en` quando o valor for `en-US`
    _Requirements: 1.6, 2.3_
  - [x] 5.2 Configurar `matcher: ['/']` para que o middleware só intercepte a raiz
    _Requirements: 9.3_

- [x] 6. Criar `components/language-switcher.tsx`
  - [x] 6.1 Implementar o componente `"use client"` com as duas bandeiras (emoji ou SVG inline)
    _Requirements: 1.1_
  - [x] 6.2 Ao clicar, chamar `getAlternateRoute(currentPath, targetLocale)`, navegar com `router.push()` e gravar o cookie `unidax-lang`
    _Requirements: 1.2, 2.1, 2.2_
  - [x] 6.3 Espelhar o valor do cookie em `localStorage` sob a chave `unidax-lang`
    _Requirements: 2.1_
  - [x] 6.4 Aplicar indicador visual de seleção (opacidade) na bandeira do locale ativo
    _Requirements: 1.3_
  - [x] 6.5 Definir `aria-label` localizado com base no locale ativo usando `dict[lang].langSwitcher`
    _Requirements: 1.4_
  - [x] 6.6 Envolver o acesso a `localStorage` em `try/catch` para navegadores que bloqueiam storage
    _Requirements: 2.5_

- [x] 7. Criar `app/en/layout.tsx` — layout raiz independente para en-US
  - [x] 7.1 Implementar o layout com `<html lang="en">`, fontes e metadados base en-US
    _Requirements: 3.4, 5.5_
  - [x] 7.2 Instanciar `SiteHeader`, `Footer`, `AnalyticsBanner`, `AnalyticsConsent`, `LiveChat` e `BackToTop` passando `lang="en-US"`
    _Requirements: 8.1, 8.2, 8.3_
  - [x] 7.3 Adicionar `hreflang` alternates globais nos metadados do layout
    _Requirements: 5.3, 5.4_

- [x] 8. Atualizar `components/site-header.tsx`
  - [x] 8.1 Adicionar prop `lang: Locale` e derivar os links de navegação de `dict[lang].nav`
    _Requirements: 3.2, 3.3_
  - [x] 8.2 Instanciar `LanguageSwitcher` passando `lang` e o `pathname` atual
    _Requirements: 1.1, 1.2_
  - [x] 8.3 Atualizar o link "Fale com um especialista" para usar `routeMap.contact[lang]`
    _Requirements: 3.2_

- [x] 9. Atualizar `components/footer.tsx`
  - [x] 9.1 Adicionar prop `lang: Locale` e substituir todos os textos hardcoded por `dict[lang].footer`
    _Requirements: 8.1, 8.4_
  - [x] 9.2 Substituir todos os hrefs hardcoded pelos valores correspondentes de `routeMap[key][lang]`
    _Requirements: 8.1_

- [x] 10. Atualizar `components/contact-form.tsx`
  - [x] 10.1 Adicionar prop `lang: Locale` e substituir todas as strings de UI por `dict[lang].form`
    _Requirements: 7.1_
  - [x] 10.2 Incluir o campo `lang` no payload enviado para `/api/contact`
    _Requirements: 7.3_
  - [x] 10.3 Atualizar o redirect pós-envio para `routeMap['thank-you'][lang]`
    _Requirements: 7.2_
  - [x] 10.4 Manter comportamento inalterado quando `lang === 'pt-BR'`
    _Requirements: 7.4_

- [x] 11. Atualizar `components/analytics.tsx`
  - [x] 11.1 Adicionar prop `lang: Locale` a `AnalyticsBanner` e substituir textos por `dict[lang].cookie`
    _Requirements: 8.2_
  - [x] 11.2 Usar `dict[lang].cookie.privacyHref` para o link "Saiba mais" / "Learn more"
    _Requirements: 8.2_

- [x] 12. Atualizar `app/api/contact/route.ts`
  - [x] 12.1 Incluir o campo `lang` no corpo do e-mail enviado via Resend
    _Requirements: 7.3_

- [x] 13. Criar homepage en-US: `app/en/page.tsx`
  - [x] 13.1 Implementar o Server Component análogo a `app/page.tsx` usando `getContent('en-US')` e links apontando para rotas `/en/*`
    _Requirements: 4.3, 9.1_
  - [x] 13.2 Definir metadados `title` e `description` em inglês com `alternates.languages`
    _Requirements: 5.1, 5.3_

- [x] 14. Criar páginas de IA en-US
  - [x] 14.1 Criar `app/en/ai/page.tsx` análogo a `app/ia/page.tsx` com conteúdo em inglês
    _Requirements: 4.3, 9.1_
  - [x] 14.2 Criar `app/en/ai/[slug]/page.tsx` com `generateStaticParams` usando `getSeoContent('en-US').aiLandingPages`
    _Requirements: 4.2, 9.1, 9.3_
  - [x] 14.3 Definir metadados com `buildLandingMetadata(..., 'en-US')` incluindo hreflang para a rota pt-BR equivalente
    _Requirements: 5.1, 5.3_

- [x] 15. Criar páginas de Serviços en-US
  - [x] 15.1 Criar `app/en/services/page.tsx` análogo a `app/servicos/page.tsx`
    _Requirements: 4.3, 9.1_
  - [x] 15.2 Criar `app/en/services/[slug]/page.tsx` com `generateStaticParams` usando `getSeoContent('en-US').enterpriseLandingPages`
    _Requirements: 4.2, 9.1, 9.3_
  - [x] 15.3 Definir metadados com hreflang para a rota pt-BR equivalente
    _Requirements: 5.1, 5.3_

- [x] 16. Criar páginas institucionais e de suporte en-US
  - [x] 16.1 Criar `app/en/about/page.tsx` análogo a `app/empresa/page.tsx`
    _Requirements: 4.3, 9.1_
  - [x] 16.2 Criar `app/en/contact/page.tsx` passando `lang="en-US"` para `ContactForm`
    _Requirements: 7.1, 9.1_
  - [x] 16.3 Criar `app/en/thank-you/page.tsx` em inglês com link de retorno para `/en`
    _Requirements: 7.2, 9.1_
  - [x] 16.4 Criar `app/en/solutions/page.tsx` análogo a `app/solucoes/page.tsx`
    _Requirements: 9.1_
  - [x] 16.5 Criar `app/en/privacy/page.tsx` análogo a `app/privacidade/page.tsx`
    _Requirements: 9.1_

- [x] 17. Criar páginas de Cases e Insights en-US
  - [x] 17.1 Criar `app/en/cases/page.tsx` e `app/en/cases/[slug]/page.tsx` consumindo o mesmo CMS com slugs inalterados
    _Requirements: 6.1, 6.2, 9.1_
  - [x] 17.2 Criar `app/en/insights/page.tsx` e `app/en/insights/[slug]/page.tsx` com mesmo comportamento de fallback
    _Requirements: 6.1, 6.2, 9.1_

- [x] 18. Criar `app/en/not-found.tsx`
  - [x] 18.1 Implementar a página 404 com textos em inglês usando `dict['en-US'].notFound`
    _Requirements: 9.4_

- [x] 19. Adicionar hreflang às páginas pt-BR existentes
  - [x] 19.1 Atualizar metadados de `app/page.tsx`, `app/ia/page.tsx`, `app/servicos/page.tsx`, `app/empresa/page.tsx`, `app/contato/page.tsx` para incluir `alternates.languages`
    _Requirements: 5.3, 5.4_
  - [x] 19.2 Atualizar `app/ia/[slug]/page.tsx` e `app/servicos/[slug]/page.tsx` via `buildLandingMetadata`
    _Requirements: 5.3_

- [x] 20. Atualizar `scripts/check-routes.mjs`
  - [x] 20.1 Estender o script para validar que cada rota en-US definida em `routeMap` tem um arquivo de página correspondente em `app/en/`
    _Requirements: 9.1, 9.2_

- [x] 21. Checklist manual pré-deploy
  - [x] 21.1 Verificar que todas as 21 rotas en-US retornam HTTP 200
    _Requirements: 9.1, 9.3_
  - [x] 21.2 Verificar que `<html lang="en">` está presente em todas as rotas `/en/*` e `<html lang="pt-BR">` nas demais
    _Requirements: 3.4, 5.5_
  - [x] 21.3 Verificar que `<link rel="alternate" hreflang>` está presente no `<head>` de cada página em ambos os locales
    _Requirements: 5.3, 5.4_
  - [x] 21.4 Verificar que o seletor de idioma navega corretamente em todas as rotas e persiste o cookie
    _Requirements: 1.2, 2.1_
  - [x] 21.5 Verificar que `/` redireciona para `/en` quando o cookie `unidax-lang=en-US` está presente
    _Requirements: 1.6, 2.3_
  - [x] 21.6 Executar `npm run check:routes`, `npm run typecheck` e `npm run lint` sem erros
    _Requirements: 4.1, 4.2_

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2", "1.3", "1.4", "1.5"] },
    { "id": 1, "tasks": ["2.1", "2.2", "2.3", "3.1", "3.2", "3.3", "4.1", "4.2", "4.3"] },
    { "id": 2, "tasks": ["5.1", "5.2", "6.1", "6.2", "6.3", "6.4", "6.5", "6.6"] },
    { "id": 3, "tasks": ["7.1", "7.2", "7.3", "8.1", "8.2", "8.3", "9.1", "9.2", "10.1", "10.2", "10.3", "10.4", "11.1", "11.2", "12.1"] },
    { "id": 4, "tasks": ["13.1", "13.2", "14.1", "14.2", "14.3", "15.1", "15.2", "15.3", "16.1", "16.2", "16.3", "16.4", "16.5", "17.1", "17.2", "18.1"] },
    { "id": 5, "tasks": ["19.1", "19.2", "20.1"] },
    { "id": 6, "tasks": ["21.1", "21.2", "21.3", "21.4", "21.5", "21.6"] }
  ]
}
```

## Notes

- As rotas pt-BR existentes não são alteradas; zero risco de regressão nas URLs atuais.
- `app/globals.css` é compartilhado sem nenhuma modificação — os estilos funcionam identicamente em ambos os locales.
- `lib/cms.ts` permanece inalterado; Cases e Insights são servidos no idioma publicado no CMS.
- Nenhuma dependência nova é introduzida — a solução usa apenas primitivas do App Router e TypeScript puro.
- O cookie `unidax-lang` não é HttpOnly para que o `LanguageSwitcher` (client) possa escrevê-lo diretamente via `document.cookie`; o Middleware o lê no servidor para o redirecionamento da raiz.
- As tasks da wave 4 (páginas en-US) são independentes entre si e podem ser executadas em paralelo.
- Para adicionar uma nova página ao site no futuro: (1) criar a página pt-BR normalmente; (2) adicionar a entrada em `routeMap` em `lib/i18n.ts`; (3) criar a página en-US em `app/en/`; (4) adicionar hreflang em ambas. Esse é o único trabalho extra em manutenções futuras.
