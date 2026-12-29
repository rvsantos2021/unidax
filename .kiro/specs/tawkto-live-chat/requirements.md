# Requirements Document

## Introduction

O site UNIDAX é um site institucional B2B cujo objetivo principal é geração de leads para os serviços de IA e tecnologia da empresa. Atualmente, o único canal de captura de leads é o formulário em `/contato`, que exige navegação explícita e preenchimento de seis campos antes de qualquer interação com a equipe. Visitantes que chegam nas páginas de serviço com intenção de compra não têm um canal imediato de engajamento.

Esta feature integra o tawk.to — plataforma de chat ao vivo gratuita — ao site UNIDAX, adicionando um widget de chat que aparece em todas as páginas. A integração deve seguir rigorosamente as mesmas restrições de privacidade já aplicadas ao Google Analytics 4: o widget só pode ser ativado após consentimento explícito do usuário, conforme exigido pela LGPD. A política de privacidade e o banner de consentimento existentes devem ser atualizados para refletir o novo processador de dados.

## Glossary

| Termo | Definição |
|---|---|
| **tawk.to** | Plataforma de chat ao vivo gratuita. Fornece um widget JavaScript embutido no site e um painel de gestão de conversas para a equipe. |
| **Widget** | O elemento de interface flutuante do tawk.to que aparece no canto inferior direito das páginas e permite ao visitante iniciar uma conversa. |
| **Property ID** | Identificador único da conta/propriedade no tawk.to, necessário para vincular o widget ao painel correto. |
| **Widget ID** | Identificador do widget específico dentro de uma propriedade tawk.to. |
| **Snippet** | Trecho de código JavaScript fornecido pelo tawk.to que deve ser inserido no site para carregar o widget. |
| **Consentimento LGPD** | Aceite explícito do usuário ao banner de privacidade do site, registrado como `"accepted"` na chave `unidax-analytics-consent` do `localStorage`. |
| **Banner de cookies** | Componente `AnalyticsBanner` em `components/analytics.tsx` que exibe as opções de aceitar ou recusar coleta de dados. |
| **LiveChat** | Nome do componente React a ser criado (`components/live-chat.tsx`) responsável por injetar o widget do tawk.to condicionalmente. |
| **Sistema** | O site UNIDAX, construído em Next.js 15 com App Router. |
| **LGPD** | Lei Geral de Proteção de Dados (Lei nº 13.709/2018), que rege o tratamento de dados pessoais no Brasil. |

## Requirements

---

### Requirement 1: Carregamento condicional do widget por consentimento

**User Story:** Como visitante do site UNIDAX, quero que ferramentas de rastreamento e comunicação só sejam ativadas após eu consentir, para que minha privacidade seja respeitada desde a primeira visita.

#### Acceptance Criteria

1.1 WHEN o usuário visita qualquer página do site sem consentimento registrado no `localStorage`, THE sistema SHALL não carregar nenhum script do tawk.to.

1.2 WHEN o usuário rejeita o banner de cookies, THE sistema SHALL não carregar nenhum script do tawk.to durante toda a sessão.

1.3 WHEN o usuário aceita o banner de cookies, THE sistema SHALL carregar o snippet do tawk.to com `strategy="afterInteractive"` via `next/script`.

1.4 WHILE `NEXT_PUBLIC_TAWKTO_ENABLED` não tiver o valor `"true"`, THE sistema SHALL não carregar nenhum script do tawk.to, independentemente das credenciais ou do consentimento do usuário.

1.5 WHEN o widget é carregado, THE sistema SHALL utilizar exclusivamente os valores das variáveis de ambiente `NEXT_PUBLIC_TAWKTO_PROPERTY_ID` e `NEXT_PUBLIC_TAWKTO_WIDGET_ID` para compor o URL do snippet.

---

### Requirement 2: Componente LiveChat

**User Story:** Como desenvolvedor da UNIDAX, quero um componente isolado e reutilizável para o chat ao vivo, seguindo as convenções do projeto, para que a integração seja fácil de manter e auditar.

#### Acceptance Criteria

2.1 THE sistema SHALL implementar o componente em `components/live-chat.tsx` como Client Component (`"use client"`), com exportação nomeada `LiveChat`.

2.2 THE sistema SHALL nomear o arquivo em kebab-case e exportar o componente em PascalCase, em conformidade com as convenções de nomenclatura do projeto.

2.3 WHEN o componente é renderizado sem consentimento ou sem a variável de ambiente configurada, THE sistema SHALL retornar `null` sem renderizar nenhum elemento no DOM.

2.4 THE sistema SHALL ler a chave de consentimento `"unidax-analytics-consent"` do `localStorage` via `useEffect`, seguindo o mesmo padrão do componente `AnalyticsConsent` existente.

2.5 THE sistema SHALL utilizar `next/script` com `strategy="afterInteractive"` para injetar o snippet do tawk.to, garantindo que o script não bloqueie a renderização da página.

---

### Requirement 3: Integração no layout global

**User Story:** Como visitante, quero que o widget de chat esteja disponível em todas as páginas do site, para que eu possa iniciar uma conversa independentemente de onde estiver navegando.

#### Acceptance Criteria

3.1 THE sistema SHALL montar o componente `LiveChat` no `app/layout.tsx`, tornando o widget disponível em todas as rotas da aplicação.

3.2 WHEN `LiveChat` é adicionado ao layout, THE sistema SHALL posicioná-lo imediatamente após `AnalyticsConsent`, mantendo a coesão dos componentes de terceiros.

3.3 THE sistema SHALL importar `LiveChat` usando o alias `@/components/live-chat`, nunca com caminho relativo.

---

### Requirement 4: Variáveis de ambiente

**User Story:** Como desenvolvedor responsável pelo deploy, quero que o chat ao vivo possa ser habilitado ou desabilitado sem nenhuma alteração de código — apenas mudando variáveis de ambiente — para que seja possível ativar ou desativar o widget em qualquer ambiente sem novo deploy de código.

#### Acceptance Criteria

4.1 THE sistema SHALL ler o identificador da propriedade tawk.to exclusivamente da variável de ambiente `NEXT_PUBLIC_TAWKTO_PROPERTY_ID`.

4.2 THE sistema SHALL ler o identificador do widget tawk.to exclusivamente da variável de ambiente `NEXT_PUBLIC_TAWKTO_WIDGET_ID`.

4.3 THE sistema SHALL ler um interruptor de habilitação exclusivamente da variável de ambiente `NEXT_PUBLIC_TAWKTO_ENABLED`.

4.4 WHEN `NEXT_PUBLIC_TAWKTO_ENABLED` tiver o valor `"true"`, THE sistema SHALL considerar o widget habilitado para fins de carregamento condicional.

4.5 WHEN `NEXT_PUBLIC_TAWKTO_ENABLED` tiver qualquer valor diferente de `"true"` — incluindo ausente, vazia, `"false"` ou qualquer outra string —, THE sistema SHALL considerar o widget desabilitado e não carregar nenhum script do tawk.to, independentemente das credenciais configuradas.

4.6 THE sistema SHALL adicionar as três variáveis ao `.env.local` com valores padrão desabilitado (`NEXT_PUBLIC_TAWKTO_ENABLED=false`) e placeholders vazios para as credenciais, acompanhados de comentário explicativo.

4.7 IF `NEXT_PUBLIC_TAWKTO_PROPERTY_ID` estiver ausente ou vazia mesmo com `NEXT_PUBLIC_TAWKTO_ENABLED=true`, THEN THE sistema SHALL desabilitar silenciosamente o widget sem lançar erros ou warnings.

---

### Requirement 5: Atualização do banner de cookies

**User Story:** Como visitante, quero que o banner de privacidade me informe claramente sobre todas as ferramentas que serão ativadas ao aceitar, para que eu possa fazer uma escolha informada.

#### Acceptance Criteria

5.1 WHEN o banner de cookies é exibido, THE sistema SHALL apresentar um título que reflita tanto analytics quanto chat ao vivo, não apenas métricas.

5.2 WHEN o banner de cookies é exibido, THE sistema SHALL apresentar um texto descritivo que mencione explicitamente o chat ao vivo como uma das ferramentas habilitadas pelo consentimento.

5.3 THE sistema SHALL preservar a chave `"unidax-analytics-consent"`, os botões "Aceitar" e "Recusar", e toda a lógica de estado existente no componente `AnalyticsBanner`, alterando apenas os textos.

5.4 THE sistema SHALL manter todos os textos do banner em português (pt-BR).

---

### Requirement 6: Atualização da política de privacidade

**User Story:** Como titular de dados, quero que a política de privacidade do site liste todos os processadores de dados com quem meus dados são compartilhados, para que eu possa exercer meus direitos conforme a LGPD.

#### Acceptance Criteria

6.1 THE sistema SHALL adicionar o tawk.to na seção "Com quem compartilhamos" da página `/privacidade`, descrevendo finalidade (chat ao vivo e atendimento) e condição de ativação (somente após consentimento).

6.2 THE sistema SHALL adicionar uma subseção dedicada ao tawk.to na seção de coleta de dados, descrevendo que pode coletar mensagens, endereço IP e comportamento de navegação do visitante.

6.3 THE sistema SHALL atualizar a seção de transferência internacional para incluir o tawk.to como serviço com infraestrutura possivelmente fora do Brasil.

6.4 THE sistema SHALL atualizar a data de "Última revisão" no rodapé da página `/privacidade` para refletir a data desta alteração.

6.5 THE sistema SHALL mencionar a base legal aplicável ao processamento pelo tawk.to (consentimento, art. 7º, I da LGPD).

6.6 THE sistema SHALL manter todos os textos da política em português (pt-BR).

---

### Requirement 7: Qualidade e conformidade técnica

**User Story:** Como desenvolvedor, quero que a integração passe em todos os checks de qualidade do projeto, para que o deploy em produção não seja comprometido.

#### Acceptance Criteria

7.1 WHEN a integração é concluída, THE sistema SHALL passar em `npm run typecheck` sem erros de TypeScript.

7.2 WHEN a integração é concluída, THE sistema SHALL passar em `npm run lint` sem erros de ESLint.

7.3 WHEN a integração é concluída, THE sistema SHALL passar em `npm run build` sem erros ou warnings novos.

7.4 WHEN a integração é concluída, THE sistema SHALL passar em `npm run check:routes` sem inconsistências.

7.5 THE sistema SHALL não introduzir nenhuma dependência nova no `package.json`.

7.6 THE sistema SHALL não utilizar `any` nem `@ts-ignore` no código TypeScript do componente `LiveChat`.
