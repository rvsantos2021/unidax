# Implementation Plan

## Overview

Seis tarefas em sequência, cada uma com incremento demonstrável. As tarefas 1 a 3 formam o núcleo técnico (env → componente → layout). As tarefas 4 e 5 cuidam da conformidade LGPD. A tarefa 6 fecha com verificação de qualidade.

## Tasks

- [x] 1. Adicionar variáveis de ambiente ao `.env.local`
  - Abrir `.env.local` e adicionar ao final o bloco abaixo:
    ```
    # Chat ao vivo (tawk.to)
    # Para habilitar: defina ENABLED=true e preencha as credenciais abaixo.
    # Para desabilitar sem apagar as credenciais: defina ENABLED=false.
    NEXT_PUBLIC_TAWKTO_ENABLED=false
    NEXT_PUBLIC_TAWKTO_PROPERTY_ID=
    NEXT_PUBLIC_TAWKTO_WIDGET_ID=
    ```
  - Confirmar que o build local (`npm run build`) ainda passa com `ENABLED=false` e credenciais vazias.
  - _Requirements: 4.3, 4.4, 4.5, 4.6, 4.7_

- [x] 2. Criar o componente `LiveChat`
  - Criar `components/live-chat.tsx` como Client Component (`"use client"`).
  - Exportar `LiveChat` como exportação nomeada (PascalCase).
  - Implementar leitura de `localStorage["unidax-analytics-consent"]` via `useEffect`, seguindo o padrão de `AnalyticsConsent`.
  - Implementar três guardas em sequência antes de renderizar o `<Script>`:
    1. `process.env.NEXT_PUBLIC_TAWKTO_ENABLED !== "true"` → retornar `null`
    2. `!process.env.NEXT_PUBLIC_TAWKTO_PROPERTY_ID` → retornar `null`
    3. `consent !== "accepted"` → retornar `null`
  - Renderizar `<Script id="tawkto" src={`https://embed.tawk.to/${propertyId}/${widgetId}`} strategy="afterInteractive" />` apenas quando todas as guardas passarem.
  - Usar `widgetId = process.env.NEXT_PUBLIC_TAWKTO_WIDGET_ID ?? "default"` como fallback.
  - Não usar `any` nem `@ts-ignore`.
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 2.1, 2.2, 2.3, 2.4, 2.5, 4.4, 4.5, 4.7_

  - [x] 2.1 Verificar comportamento de guarda (interruptor desabilitado)
    - Confirmar que com `NEXT_PUBLIC_TAWKTO_ENABLED=false` (ou ausente), `LiveChat` retorna `null` independentemente de credenciais ou consentimento.
    - _Requirements: 1.4, 4.5_

  - [x] 2.2 Verificar comportamento de guarda (credencial ausente)
    - Confirmar que com `ENABLED=true` mas `PROPERTY_ID` vazio, `LiveChat` retorna `null`.
    - _Requirements: 4.7, 2.3_

  - [x] 2.3 Verificar comportamento de guarda (consentimento recusado/ausente)
    - Confirmar que com `ENABLED=true`, `PROPERTY_ID` preenchido, mas consent `null` ou `"rejected"`, `LiveChat` retorna `null`.
    - _Requirements: 1.1, 1.2, 2.3_

- [x] 3. Montar `LiveChat` no layout global
  - Em `app/layout.tsx`, importar `LiveChat` de `@/components/live-chat`.
  - Inserir `<LiveChat />` imediatamente após `<AnalyticsConsent />` dentro do `<body>`.
  - Não alterar nenhuma outra parte do layout.
  - Executar `npm run typecheck` e `npm run lint` para confirmar que não há erros.
  - _Requirements: 3.1, 3.2, 3.3, 7.1, 7.2_

- [x] 4. Atualizar textos do `AnalyticsBanner`
  - Em `components/analytics.tsx`, localizar o componente `AnalyticsBanner`.
  - Alterar o título `<strong>` de `"Privacidade e métricas"` para `"Privacidade e ferramentas do site"`.
  - Alterar o parágrafo `<p>` para: `"Usamos cookies opcionais de analytics e chat ao vivo para entender o uso do site, melhorar a experiência e facilitar o atendimento. Você pode recusar."`.
  - Preservar a chave `"unidax-analytics-consent"`, os botões, o `href` para `/privacidade` e toda a lógica de estado existente.
  - _Requirements: 5.1, 5.2, 5.3, 5.4_

- [x] 5. Atualizar a política de privacidade
  - Em `app/privacidade/page.tsx`:
    - Na seção "Quais dados coletamos", adicionar `<h3>` "Chat ao vivo (tawk.to)" com descrição do que é coletado (mensagens, IP, comportamento de navegação) e a condição de ativação (somente após consentimento).
    - Na seção "Com quem compartilhamos", adicionar `<li>` para o tawk.to com finalidade, condição de ativação, base legal (consentimento, art. 7º, I da LGPD) e link para a política de privacidade do tawk.to.
    - Na seção "Transferência internacional", adicionar tawk.to à lista de serviços com infraestrutura possivelmente fora do Brasil.
    - Atualizar a data de "Última revisão" no rodapé da página para a data do deploy.
  - Confirmar que todos os textos estão em português (pt-BR).
  - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 6.6_

- [x] 6. Verificação final pré-deploy
  - No `.env.local` (ou nas variáveis do ambiente de produção): definir `NEXT_PUBLIC_TAWKTO_ENABLED=true`, preencher `NEXT_PUBLIC_TAWKTO_PROPERTY_ID` e `NEXT_PUBLIC_TAWKTO_WIDGET_ID` com os valores reais obtidos no painel do tawk.to.
  - Executar a sequência completa:
    1. `npm run check:routes`
    2. `npm run typecheck`
    3. `npm run lint`
    4. `npm run build`
  - Validar manualmente no browser com `ENABLED=true`:
    - Limpar `localStorage` → recarregar → confirmar que nenhum script `embed.tawk.to` é carregado.
    - Recusar o banner → confirmar que o widget não aparece.
    - Aceitar o banner → confirmar que o widget aparece no canto inferior direito.
    - Abrir uma conversa de teste → confirmar que a mensagem chega no painel do tawk.to.
  - Validar com `ENABLED=false`: mesmo com credenciais preenchidas e consentimento aceito, confirmar que nenhum script `embed.tawk.to` é carregado.
  - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6_

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1"] },
    { "id": 1, "tasks": ["2.1", "2.2", "2.3"] },
    { "id": 2, "tasks": ["3", "4", "5"] },
    { "id": 3, "tasks": ["6"] }
  ]
}
```

## Notes

- Os valores reais de `NEXT_PUBLIC_TAWKTO_PROPERTY_ID` e `NEXT_PUBLIC_TAWKTO_WIDGET_ID` são obtidos no painel tawk.to em **Administration → Property Settings → Embed Code**. O formato do `propertyId` é uma string hexadecimal longa; o `widgetId` costuma ser `"default"` ou um ID secundário para propriedades com múltiplos widgets.
- **Para habilitar o widget:** `NEXT_PUBLIC_TAWKTO_ENABLED=true`. **Para desabilitar sem apagar as credenciais:** `NEXT_PUBLIC_TAWKTO_ENABLED=false`. Nenhuma alteração de código é necessária em nenhum dos casos.
- O widget do tawk.to exibe a marca "Powered by tawk.to" por padrão no plano gratuito. Para removê-la, assinar o add-on de remoção de marca (US$ 29/mês) no painel do tawk.to — sem nenhuma mudança de código no site.
- A política de privacidade do tawk.to está em https://www.tawk.to/privacy-policy/ — usar este URL no link adicionado à página `/privacidade`.
- As tarefas 3, 4 e 5 são independentes entre si (wave 2) e podem ser executadas em paralelo ou em qualquer ordem.
