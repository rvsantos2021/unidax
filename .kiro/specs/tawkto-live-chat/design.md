# Design Document — tawk.to Live Chat Integration

## Overview

A integração adiciona um widget de chat ao vivo ao site UNIDAX usando a plataforma tawk.to. O widget é injetado via componente React client-side seguindo o mesmo padrão de consentimento já aplicado ao Google Analytics 4: nenhum script de terceiro é carregado antes do aceite explícito do usuário no banner de cookies.

As mudanças se distribuem em quatro arquivos existentes e um novo:

| Arquivo | Tipo de mudança |
|---|---|
| `components/live-chat.tsx` | **Novo** — componente Client que injeta o snippet tawk.to |
| `app/layout.tsx` | Montar `<LiveChat />` ao lado de `<AnalyticsConsent />` |
| `components/analytics.tsx` | Atualizar textos do `AnalyticsBanner` |
| `app/privacidade/page.tsx` | Adicionar tawk.to como processador de dados |
| `.env.local` | Adicionar placeholders das três variáveis |

## Decisões-chave

**Interruptor `NEXT_PUBLIC_TAWKTO_ENABLED` como porta de entrada.** A variável funciona como um interruptor de nível de ambiente: apenas `"true"` habilita o widget. Qualquer outro valor — inclusive ausente, vazia ou `"false"` — o mantém desabilitado. Isso permite habilitar ou desabilitar o chat em qualquer ambiente (staging, produção, manutenção) sem nenhuma alteração de código e sem apagar as credenciais configuradas.

**Reutilizar a chave de consentimento existente.** A chave `"unidax-analytics-consent"` já comunica ao usuário que ferramentas opcionais do site serão habilitadas. Criar uma segunda chave exigiria dois banners independentes — experiência pior para o usuário e mais complexidade de manutenção. A solução é atualizar o texto do banner para cobrir explicitamente o chat ao vivo.

**`strategy="afterInteractive"` para o snippet.** O tawk.to recomenda o carregamento assíncrono. `afterInteractive` garante que o script só executa após a hidratação do React, sem bloquear LCP ou FID.

**Sem nova dependência npm.** O snippet do tawk.to é um script externo carregado via `<Script src>` do `next/script`. Nenhum pacote npm é necessário.

**Variáveis `NEXT_PUBLIC_*`.** O snippet tawk.to é montado inteiramente no cliente; os valores precisam estar disponíveis no bundle de browser. `NEXT_PUBLIC_` é o mecanismo correto do Next.js para isso.

## Architecture

```mermaid
graph TD
    A[app/layout.tsx] --> B[AnalyticsBanner]
    A --> C[AnalyticsConsent]
    A --> D[LiveChat]

    B -->|"localStorage\nunidax-analytics-consent"| C
    B -->|mesma chave| D

    C -->|Script condicional| E[GA4 — googletagmanager.com]
    D -->|Script condicional| F[tawk.to — embed.tawk.to]

    G[".env.local\nNEXT_PUBLIC_TAWKTO_ENABLED=true\nNEXT_PUBLIC_TAWKTO_PROPERTY_ID\nNEXT_PUBLIC_TAWKTO_WIDGET_ID"] --> D
```

O fluxo de decisão dentro de `LiveChat` — três guardas em sequência, todas precisam passar:

```
mount
  └─ useEffect
       ├─ ler localStorage["unidax-analytics-consent"]
       └─ setState(value)

render
  ├─ NEXT_PUBLIC_TAWKTO_ENABLED !== "true"  → return null  ← interruptor de ambiente
  ├─ NEXT_PUBLIC_TAWKTO_PROPERTY_ID vazio   → return null  ← credencial ausente
  ├─ consent !== "accepted"                 → return null  ← sem consentimento LGPD
  └─ else → <Script src="embed.tawk.to/{propertyId}/{widgetId}" strategy="afterInteractive" />
```

## Components and Interfaces

### Componente LiveChat

```typescript
// components/live-chat.tsx
"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const KEY = "unidax-analytics-consent";

export function LiveChat() {
  const [consent, setConsent] = useState<string | null>(null);

  useEffect(() => {
    setConsent(window.localStorage.getItem(KEY));
  }, []);

  const enabled    = process.env.NEXT_PUBLIC_TAWKTO_ENABLED === "true";
  const propertyId = process.env.NEXT_PUBLIC_TAWKTO_PROPERTY_ID;
  const widgetId   = process.env.NEXT_PUBLIC_TAWKTO_WIDGET_ID ?? "default";

  if (!enabled || !propertyId || consent !== "accepted") return null;

  return (
    <Script
      id="tawkto"
      src={`https://embed.tawk.to/${propertyId}/${widgetId}`}
      strategy="afterInteractive"
    />
  );
}
```

**Pontos de atenção:**
- `NEXT_PUBLIC_TAWKTO_ENABLED` aceita apenas o valor literal `"true"` para habilitar. Qualquer outra coisa — `undefined`, `""`, `"false"`, `"1"` — desabilita. Sem ambiguidade.
- `NEXT_PUBLIC_TAWKTO_WIDGET_ID` tem fallback `"default"` porque algumas contas tawk.to usam apenas o `propertyId` no URL. Quando configurado, o valor real da variável tem precedência.
- O `id="tawkto"` no `<Script>` é exigido pelo Next.js para evitar warning de hidratação.
- Nenhum `any`, nenhum `@ts-ignore`.

### Integração no layout

```tsx
// app/layout.tsx — trecho relevante (sem outras alterações)
import { LiveChat } from "@/components/live-chat";

// dentro do <body>, após <AnalyticsConsent />:
<AnalyticsConsent />
<LiveChat />
```

## Atualização do AnalyticsBanner

Apenas os textos mudam; toda a lógica de estado, chave de localStorage e botões permanecem idênticos.

| Campo | Antes | Depois |
|---|---|---|
| `<strong>` (título) | "Privacidade e métricas" | "Privacidade e ferramentas do site" |
| `<p>` (descrição) | "Usamos cookies opcionais de analytics para entender o uso do site e melhorar a experiência. Você pode recusar." | "Usamos cookies opcionais de analytics e chat ao vivo para entender o uso do site, melhorar a experiência e facilitar o atendimento. Você pode recusar." |

## Variáveis de ambiente

Três variáveis novas, todas `NEXT_PUBLIC_` (expostas ao bundle de browser):

| Variável | Valor padrão | Comportamento |
|---|---|---|
| `NEXT_PUBLIC_TAWKTO_ENABLED` | `false` | **Interruptor principal.** Apenas `"true"` ativa o widget. Qualquer outro valor o desabilita. |
| `NEXT_PUBLIC_TAWKTO_PROPERTY_ID` | _(vazio)_ | Credencial obrigatória para o carregamento. Widget desabilitado silenciosamente se vazia mesmo com `ENABLED=true`. |
| `NEXT_PUBLIC_TAWKTO_WIDGET_ID` | _(vazio)_ | Usa fallback `"default"` quando não configurada. |

Placeholder a adicionar no `.env.local`:

```bash
# Chat ao vivo (tawk.to)
# Para habilitar: defina ENABLED=true e preencha as credenciais abaixo.
# Para desabilitar sem apagar as credenciais: defina ENABLED=false.
NEXT_PUBLIC_TAWKTO_ENABLED=false
NEXT_PUBLIC_TAWKTO_PROPERTY_ID=
NEXT_PUBLIC_TAWKTO_WIDGET_ID=
```

## Atualização da política de privacidade

Três seções da página `/privacidade` recebem adições cirúrgicas:

**Seção "Quais dados coletamos" — nova subseção `<h3>`:**
> Chat ao vivo (tawk.to) — Carregado somente após consentimento explícito. Pode coletar o conteúdo das mensagens trocadas no chat, endereço IP, dados de comportamento de navegação na página e informações do dispositivo. Os dados são processados pelo tawk.to conforme sua política de privacidade.

**Seção "Com quem compartilhamos" — novo `<li>`:**
> **tawk.to** — plataforma de chat ao vivo utilizada para atendimento em tempo real aos visitantes do site. Ativada somente após consentimento explícito do usuário. Base legal: consentimento (art. 7º, I da LGPD). Dados processados conforme a [Política de Privacidade do tawk.to](https://www.tawk.to/privacy-policy/).

**Seção "Transferência internacional" — adição ao parágrafo existente:**
> Incluir tawk.to na lista ao lado de Resend e Google Analytics.

**Rodapé:** atualizar data de "Última revisão" para a data do deploy.

## Data Models

O componente `LiveChat` não define modelos de dados próprios. Os únicos dados em jogo são:

| Dado | Origem | Tipo |
|---|---|---|
| `consent` | `localStorage["unidax-analytics-consent"]` | `string \| null` — valores possíveis: `"accepted"`, `"rejected"`, `null` |
| `enabled` | `process.env.NEXT_PUBLIC_TAWKTO_ENABLED` | `string \| undefined` — apenas `"true"` ativa o widget |
| `propertyId` | `process.env.NEXT_PUBLIC_TAWKTO_PROPERTY_ID` | `string \| undefined` |
| `widgetId` | `process.env.NEXT_PUBLIC_TAWKTO_WIDGET_ID` | `string \| undefined` |

Nenhum modelo de banco de dados, API ou schema Zod é necessário. Os dados de visitantes capturados pelo tawk.to (mensagens, IP, comportamento) são processados inteiramente pela infraestrutura do tawk.to — o site UNIDAX não os armazena.

## Error Handling

| Situação | Comportamento |
|---|---|
| `NEXT_PUBLIC_TAWKTO_ENABLED` ausente, vazia ou diferente de `"true"` | `LiveChat` retorna `null` — sem erro, sem warning |
| `NEXT_PUBLIC_TAWKTO_PROPERTY_ID` vazia com `ENABLED=true` | `LiveChat` retorna `null` — sem erro, sem warning |
| `consent` ainda não lido (hydration) | Estado inicial `null` → `LiveChat` retorna `null` até o `useEffect` resolver |
| Script tawk.to falha ao carregar (rede) | Falha silenciosa — `next/script` não propaga o erro para o React tree |
| Usuário bloqueia scripts de terceiros | Idem — widget simplesmente não aparece |

Nenhuma dessas situações afeta o restante do site. O widget é totalmente aditivo.

## Testing Strategy

A integração não tem lógica de transformação de dados nem algoritmos complexos — é roteamento condicional de um script externo. Os testes adequados são de exemplo e integração:

| Critério | Tipo de teste | Como verificar |
|---|---|---|
| Widget não carrega com `ENABLED=false` | Exemplo | Build com `ENABLED=false` + inspeção do DOM |
| Widget não carrega sem consentimento (mesmo com `ENABLED=true`) | Exemplo | DevTools → Network: ausência de `embed.tawk.to` |
| Widget não carrega com consentimento recusado | Exemplo | Idem |
| Widget carrega com `ENABLED=true` + credenciais + consentimento aceito | Exemplo | DevTools → Network: presença de `embed.tawk.to` |
| Widget não carrega com `ENABLED=true` mas sem `PROPERTY_ID` | Exemplo | Build com `PROPERTY_ID` vazio + inspeção do DOM |
| `LiveChat` retorna `null` nos casos de guarda | Exemplo unitário | Render com mocks de `localStorage` e `process.env` |
| Textos do banner em pt-BR | Revisão | Leitura do componente atualizado |
| tawk.to listado na política de privacidade | Revisão | Leitura da página `/privacidade` |
| Checks de CI passam | Smoke | `typecheck`, `lint`, `build`, `check:routes` |

Testes unitários com Jest/Testing Library são opcionais para este componente dado que `next/script` e `localStorage` precisam de ambiente de browser completo (jsdom). O smoke test mais efetivo é o build de produção mais inspeção manual no browser.

## Correctness Properties

### Property 1: Invariante de URL do snippet

Para qualquer combinação válida de `propertyId` e `widgetId` configurados nas variáveis de ambiente, quando o componente `LiveChat` renderiza o `<Script>`, o atributo `src` gerado deve conter exatamente os valores configurados — nem um `propertyId` diferente, nem um `widgetId` diferente.

**Formulação universal:** Para todo `propertyId ∈ string não-vazia` e `widgetId ∈ string não-vazia`, se `NEXT_PUBLIC_TAWKTO_ENABLED === "true"` e `consent === "accepted"`, então `src === "https://embed.tawk.to/{propertyId}/{widgetId}"`.

**Padrão:** Invariante de composição de URL — qualquer entrada válida produz uma saída determinística e sem mutação dos valores.

**Implementação:** Teste parametrizado com múltiplos pares de `(propertyId, widgetId)` usando `@testing-library/react` com mock de `process.env` (incluindo `NEXT_PUBLIC_TAWKTO_ENABLED=true`) e `localStorage`. Mínimo de 100 combinações geradas com strings aleatórias (alfanuméricas, com hifens, com tamanhos variados).

**Validates: Requirements 1.5, 4.1, 4.2, 4.4**
