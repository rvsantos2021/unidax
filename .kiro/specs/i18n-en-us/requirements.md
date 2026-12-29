# Requirements Document

## Introduction

O site da UNIDAX é atualmente servido exclusivamente em português do Brasil (pt-BR). A empresa quer expandir sua presença para o mercado norte-americano oferecendo uma versão completa em inglês (en-US) com **rotas próprias em inglês**.

A estratégia de internacionalização adota o padrão do Next.js App Router com **prefixo de locale na URL**: todas as rotas em inglês ficam sob `/en` (ex.: `/en`, `/en/ai`, `/en/services`, `/en/contact`), enquanto as rotas em português permanecem sem prefixo (ex.: `/`, `/ia`, `/servicos`, `/contato`). Isso garante SEO independente por idioma, sem nenhuma rota duplicada e sem dependência de biblioteca externa de i18n.

O conteúdo em inglês cobre todas as páginas e componentes que expõem texto ao usuário. Layouts, estilos e lógica de negócio não são duplicados: um único conjunto de componentes recebe os textos como props a partir do idioma ativo. O conteúdo estático em `lib/content.ts` e `lib/seo-content.ts` recebe versões em inglês no mesmo arquivo sem remover os dados em português. Strings de UI de navegação, botões e mensagens de sistema são centralizadas em `lib/i18n.ts`.

O seletor de idioma, representado pelas bandeiras do Brasil e dos EUA, é exibido no cabeçalho. Ao clicar, o usuário é navegado para a página equivalente no outro idioma. A preferência é persistida em `localStorage` para que visitas subsequentes à raiz redirecionem para o idioma preferido.

## Glossary

| Termo | Definição |
|---|---|
| **Sistema** | O site Next.js da UNIDAX descrito neste documento |
| **Locale** | Código que identifica idioma e região: `pt-BR` (padrão) ou `en-US` |
| **Idioma ativo** | O locale correspondente à URL que o usuário está visitando |
| **Prefixo de locale** | Segmento `/en` que precede todas as rotas em inglês |
| **Rota equivalente** | URL que representa a mesma página no outro locale (ex.: `/ia` ↔ `/en/ai`) |
| **Dicionário** | Arquivo `lib/i18n.ts` que exporta as strings de UI para `pt-BR` e `en-US` com chaves idênticas |
| **Preferência** | Valor do locale persistido em `localStorage` sob a chave `unidax-lang` |
| **Seletor de idioma** | Componente no `SiteHeader` com as bandeiras do Brasil e dos EUA |
| **Conteúdo localizado** | Texto visível ao usuário (títulos, parágrafos, rótulos, metadata, placeholders, aria-labels) exposto no idioma ativo |
| **Conteúdo estrutural** | Layouts, estilos e lógica de negócio — compartilhados entre os dois locales sem duplicação |
| **Mapa de rotas** | Tabela de correspondência entre cada rota pt-BR e sua rota en-US equivalente |
| **CMS** | Sanity, acessado via `lib/cms.ts`; conteúdo CMS fora do escopo desta spec |

## Requirements

### Requirement 1: Seletor de idioma no cabeçalho

**User Story:** Como visitante do site, quero ver as bandeiras do Brasil e dos EUA no cabeçalho e ao clicar em uma delas ser levado para a versão do site no idioma correspondente, para que eu possa consumir o conteúdo na minha língua preferida.

#### Acceptance Criteria

1.1 THE Sistema SHALL exibir no `SiteHeader` dois controles de alternância de locale, representados visualmente pelas bandeiras do Brasil (pt-BR) e dos EUA (en-US), visíveis tanto no layout desktop quanto no menu mobile.

1.2 WHEN o usuário clica na bandeira de um locale diferente do idioma ativo, THE Sistema SHALL navegar para a rota equivalente no locale selecionado conforme o Mapa de Rotas definido no Requirement 9.

1.3 WHILE um locale está ativo, THE Sistema SHALL exibir a bandeira desse locale com indicador visual de seleção (opacidade plena, borda ou sublinhado) e a bandeira do outro locale com opacidade reduzida.

1.4 THE Sistema SHALL associar `aria-label` em português a cada controle quando o idioma ativo é pt-BR (ex.: "Mudar para inglês") e em inglês quando o idioma ativo é en-US (ex.: "Switch to Portuguese").

1.5 WHEN o usuário acessa a raiz `/` sem preferência armazenada, THE Sistema SHALL exibir o conteúdo em pt-BR por padrão.

1.6 WHEN o usuário acessa a raiz `/` e possui preferência `en-US` armazenada em `localStorage`, THE Sistema SHALL redirecionar para `/en` automaticamente.

---

### Requirement 2: Persistência da preferência de locale

**User Story:** Como visitante recorrente, quero que minha preferência de idioma seja lembrada entre sessões, para não precisar selecionar o idioma a cada visita.

#### Acceptance Criteria

2.1 WHEN o usuário navega para uma rota sob `/en`, THE Sistema SHALL gravar `en-US` em `localStorage` sob a chave `unidax-lang`.

2.2 WHEN o usuário navega para uma rota sem o prefixo `/en`, THE Sistema SHALL gravar `pt-BR` em `localStorage` sob a chave `unidax-lang`.

2.3 WHEN o usuário acessa a raiz `/`, THE Sistema SHALL ler `unidax-lang` do `localStorage` e, se o valor for `en-US`, redirecionar para `/en` antes de qualquer renderização visível.

2.4 IF o valor de `unidax-lang` no `localStorage` for inválido ou ausente, THEN THE Sistema SHALL utilizar `pt-BR` sem redirecionar.

2.5 WHERE o navegador bloqueia `localStorage`, THE Sistema SHALL operar em pt-BR sem gerar erros de JavaScript.

---

### Requirement 3: Tradução completa da interface (UI strings)

**User Story:** Como visitante anglófono, quero que todos os textos de navegação, rótulos, botões, mensagens de erro e metadados da página estejam em inglês nas rotas `/en/*`, para uma experiência coesa.

#### Acceptance Criteria

3.1 THE Sistema SHALL centralizar todas as strings de UI visíveis ao usuário em um dicionário (`lib/i18n.ts`) estruturado com chaves idênticas para `pt-BR` e `en-US`.

3.2 WHEN o idioma ativo é en-US, THE Sistema SHALL renderizar todas as strings de UI — incluindo itens de navegação, CTAs, `aria-label`s, placeholders de formulário, mensagens de validação e rótulos de seção — a partir da entrada `en-US` do dicionário.

3.3 WHEN o idioma ativo é pt-BR, THE Sistema SHALL renderizar todas as strings de UI a partir da entrada `pt-BR` do dicionário, mantendo comportamento idêntico ao atual.

3.4 THE Sistema SHALL definir o atributo `lang` do elemento `<html>` como `en` nas rotas `/en/*` e como `pt-BR` nas rotas sem prefixo.

3.5 IF uma chave de string estiver presente em `pt-BR` mas ausente em `en-US`, THEN THE Sistema SHALL exibir o texto em pt-BR como fallback e registrar um aviso em console no ambiente de desenvolvimento.

---

### Requirement 4: Tradução do conteúdo estático (content e seo-content)

**User Story:** Como visitante anglófono, quero que o conteúdo das páginas de serviço, landing pages de SEO, estatísticas e demais seções sejam exibidos em inglês nas rotas `/en/*`, para que eu compreenda a oferta da UNIDAX integralmente.

#### Acceptance Criteria

4.1 THE Sistema SHALL adicionar traduções em inglês para todos os arrays e objetos de conteúdo exportados por `lib/content.ts` (incluindo `site`, `stats`, `aiServices`, `methodology`, `ecosystem`, `enterpriseServices`) sem remover ou alterar os valores em português.

4.2 THE Sistema SHALL adicionar traduções em inglês para todas as entradas de `aiLandingPages` e `enterpriseLandingPages` em `lib/seo-content.ts`, utilizando os slugs em inglês definidos no Mapa de Rotas do Requirement 9.

4.3 WHEN o idioma ativo é en-US, THE Sistema SHALL passar as versões em inglês do conteúdo estático para os componentes de página que os consomem.

4.4 WHEN o idioma ativo é pt-BR, THE Sistema SHALL passar as versões em português do conteúdo estático, preservando o comportamento atual sem regressão.

---

### Requirement 5: Metadados SEO por locale

**User Story:** Como responsável pelo SEO, quero que os metadados `<title>`, `<description>`, `og:locale` e `hreflang` reflitam o locale da rota atual para maximizar o ranqueamento nas buscas em inglês e em português.

#### Acceptance Criteria

5.1 WHEN o idioma ativo é en-US, THE Sistema SHALL gerar metadados `title` e `description` em inglês para todas as páginas que possuem metadados localizáveis.

5.2 WHEN o idioma ativo é en-US, THE Sistema SHALL definir `og:locale` como `en_US` nos metadados OpenGraph.

5.3 THE Sistema SHALL incluir tags `<link rel="alternate" hreflang="pt-BR" href="<url-pt>">` e `<link rel="alternate" hreflang="en-US" href="<url-en>">` em cada página, apontando para a rota equivalente no outro locale.

5.4 THE Sistema SHALL incluir a tag `<link rel="alternate" hreflang="x-default" href="<url-pt>">` apontando para a versão em português como padrão global.

5.5 WHEN o idioma ativo é en-US, THE Sistema SHALL definir o atributo `lang` do elemento raiz `<html>` como `en`.

---

### Requirement 6: Conteúdo CMS (Insights e Cases)

**User Story:** Como gestor de conteúdo, quero clareza sobre o escopo da internacionalização em relação ao conteúdo gerenciado pelo CMS, para planejar a publicação de Insights e Cases em inglês separadamente.

#### Acceptance Criteria

6.1 THE Sistema SHALL exibir Insights e Cases no idioma em que foram publicados no CMS, independentemente do locale da rota atual.

6.2 WHERE o conteúdo de Insights e Cases não estiver disponível em inglês no CMS, THE Sistema SHALL exibir o conteúdo em português sem mensagem de erro ao usuário.

6.3 THE Sistema SHALL manter a arquitetura de `lib/cms.ts` inalterada, sem adicionar parâmetro de locale às queries GROQ nesta versão.

---

### Requirement 7: Formulário de contato

**User Story:** Como visitante anglófono que quer entrar em contato, quero preencher o formulário em `/en/contact` com rótulos, placeholders e mensagens de validação em inglês, para uma experiência consistente com o resto do site.

#### Acceptance Criteria

7.1 WHEN o idioma ativo é en-US, THE Sistema SHALL exibir todos os rótulos, placeholders, textos de ajuda e mensagens de erro do formulário de contato em inglês.

7.2 WHEN o usuário envia o formulário com sucesso e o idioma ativo é en-US, THE Sistema SHALL redirecionar para `/en/thank-you` e exibir a mensagem de confirmação em inglês.

7.3 THE Sistema SHALL enviar o e-mail de lead ao time interno com o campo de locale incluído no corpo da mensagem (ex.: `Idioma: en-US`), para rastreabilidade de origem do lead.

7.4 WHEN o idioma ativo é pt-BR, THE Sistema SHALL manter o comportamento atual do formulário sem regressão.

---

### Requirement 8: Rodapé e componentes compartilhados

**User Story:** Como visitante, quero que o rodapé, o banner de cookies e demais componentes compartilhados também sejam exibidos no idioma da rota atual, para uma experiência uniforme em todo o site.

#### Acceptance Criteria

8.1 WHEN o idioma ativo é en-US, THE Sistema SHALL exibir os textos do `Footer` — incluindo links de navegação, copyright e link de política de privacidade — em inglês com os hrefs apontando para as rotas `/en/*` equivalentes.

8.2 WHEN o idioma ativo é en-US, THE Sistema SHALL exibir o banner de consentimento de cookies e o botão de aceite em inglês.

8.3 WHEN o idioma ativo é en-US, THE Sistema SHALL exibir a barra mobile de CTA e demais CTAs globais com texto e links traduzidos para as rotas `/en/*`.

8.4 THE Sistema SHALL manter os textos em pt-BR e os links sem prefixo quando o idioma ativo for pt-BR, sem regressão nos componentes compartilhados.

---

### Requirement 9: Mapa de rotas pt-BR ↔ en-US

**User Story:** Como desenvolvedor e como mecanismo de busca, preciso de uma correspondência explícita e completa entre cada rota em português e sua equivalente em inglês, para que links internos, hreflang e o seletor de idioma funcionem corretamente.

#### Acceptance Criteria

9.1 THE Sistema SHALL implementar as seguintes rotas em inglês sob o prefixo `/en`, cada uma correspondendo à rota em português indicada:

| Rota pt-BR | Rota en-US |
|---|---|
| `/` | `/en` |
| `/ia` | `/en/ai` |
| `/ia/desenvolvimento-de-sistemas-de-ia` | `/en/ai/custom-ai-development` |
| `/ia/consultoria-estrategica-em-ia` | `/en/ai/ai-strategy-consulting` |
| `/ia/agentes-de-ia-para-empresas` | `/en/ai/enterprise-ai-agents` |
| `/servicos` | `/en/services` |
| `/servicos/erp-dynamics` | `/en/services/erp-dynamics` |
| `/servicos/desenvolvimento-de-sistemas` | `/en/services/custom-software-development` |
| `/servicos/data-analytics` | `/en/services/data-analytics` |
| `/servicos/power-platform` | `/en/services/power-platform` |
| `/servicos/outsourcing-squads` | `/en/services/outsourcing-squads` |
| `/servicos/suporte-sustentacao` | `/en/services/support-maintenance` |
| `/empresa` | `/en/about` |
| `/contato` | `/en/contact` |
| `/obrigado` | `/en/thank-you` |
| `/cases` | `/en/cases` |
| `/cases/[slug]` | `/en/cases/[slug]` |
| `/insights` | `/en/insights` |
| `/insights/[slug]` | `/en/insights/[slug]` |
| `/privacidade` | `/en/privacy` |
| `/solucoes` | `/en/solutions` |

9.2 THE Sistema SHALL implementar o Mapa de Rotas como uma constante tipada em `lib/i18n.ts` consumida pelo Seletor de Idioma e pelos componentes de navegação, sendo a única fonte de verdade para correspondências entre rotas.

9.3 WHEN uma rota en-US é acessada diretamente (ex.: via link externo ou busca orgânica), THE Sistema SHALL servir o conteúdo correto em inglês sem depender de `localStorage`.

9.4 IF um usuário acessa uma rota `/en/*` inexistente, THEN THE Sistema SHALL exibir a página 404 com textos em inglês.
