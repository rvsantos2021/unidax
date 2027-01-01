# Design Document — Email SMTP Migration

## Overview

Esta feature substitui o transporte de e-mail da rota de contato: o SDK `resend` é removido e substituído por **Nodemailer** com conexão SMTP direta ao servidor de e-mail da UNIDAX (`noreply@unidax.com.br`). Nenhum registro DNS precisa ser alterado porque a conexão usa as credenciais de uma conta de e-mail já configurada no provedor de hospedagem.

A mudança é cirurgicamente isolada no arquivo `app/api/contact/route.ts`. Toda a lógica de validação, rate limiting, honeypot e encaminhamento ao CRM permanece intacta.

### Decisões-chave

| Decisão | Alternativas consideradas | Motivo da escolha |
|---|---|---|
| **Nodemailer** como transporte | Resend, SendGrid, Mailgun, AWS SES | Conecta direto ao SMTP do provedor sem exigir verificação de domínio (sem alteração de DNS) |
| **`runtime = "nodejs"`** mantido | Edge Runtime | Nodemailer usa `node:net` e `node:tls`; incompatível com Edge Runtime |
| **STARTTLS na porta 587 / TLS implícito na 465** | Apenas uma porta | Flexibilidade para o provedor de hospedagem do cliente |
| **`requireTLS: true`** | `secure` apenas | Impede fallback para conexão em texto claro se o STARTTLS falhar |
| **Credenciais via env vars sem prefixo `NEXT_PUBLIC_`** | Hardcode, config file | Nunca expostas ao bundle do cliente; padrão de segurança Next.js |
| **Timeout de 10 s via `connectionTimeout`** | Sem timeout | Evita que a rota fique pendurada indefinidamente em falha de SMTP |

---

## Architecture

O fluxo de dados dentro da rota de contato após a migração:

```mermaid
sequenceDiagram
    participant Browser
    participant Route as app/api/contact/route.ts
    participant NM as Nodemailer Transporter
    participant SMTP as Servidor SMTP<br/>(noreply@unidax.com.br)
    participant CRM as CRM Webhook (opcional)

    Browser->>Route: POST /api/contact (JSON)
    Route->>Route: Verifica tamanho (16 KB)
    Route->>Route: Rate limiting por IP
    Route->>Route: Zod validation
    Route->>Route: Honeypot check
    Route->>Route: Verifica SMTP_HOST / SMTP_USER / SMTP_PASS
    alt Credenciais ausentes
        Route-->>Browser: 503
    else Credenciais presentes
        Route->>NM: createTransport(smtpConfig)
        NM->>SMTP: EHLO + STARTTLS/TLS + AUTH + DATA
        alt SMTP falha ou timeout
            SMTP-->>NM: erro / sem resposta
            NM-->>Route: throw Error
            Route-->>Browser: 502
        else SMTP aceita
            SMTP-->>NM: 250 OK
            NM-->>Route: resolve
            Route->>CRM: POST webhook (se configurado, fire-and-forget)
            Route-->>Browser: 200 { ok: true }
        end
    end
```

---

## Components and Interfaces

### 1. Função `buildSmtpTransport()`

Fábrica que lê as variáveis de ambiente e retorna um `nodemailer.Transporter` configurado ou `null` quando as credenciais obrigatórias estão ausentes.

```typescript
// Dentro de app/api/contact/route.ts

function buildSmtpTransport(): nodemailer.Transporter | null {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;

  const port = Number(process.env.SMTP_PORT ?? 587);
  const secure = port === 465;

  return nodemailer.createTransport({
    host,
    port,
    secure,           // true = TLS implícito (465); false = STARTTLS (587)
    requireTLS: true, // rejeita conexão se TLS não for negociado
    auth: { user, pass },
    connectionTimeout: 10_000, // 10 segundos
    greetingTimeout: 10_000,
    socketTimeout: 10_000,
  });
}
```

### 2. Bloco de envio dentro de `POST()`

Substitui o bloco Resend:

```typescript
const transporter = buildSmtpTransport();
if (!transporter) {
  return NextResponse.json(
    { error: "O canal de contato ainda não está configurado no ambiente de produção." },
    { status: 503 }
  );
}

const from = process.env.SMTP_FROM ?? "UNIDAX Site <noreply@unidax.com.br>";
const to   = process.env.CONTACT_TO ?? "contato@unidax.com.br";

try {
  await transporter.sendMail({
    from,
    to,
    replyTo: email,
    subject: `Novo lead pelo site — ${company}`,
    text: buildEmailText(parsed.data, tracking),
  });
} catch {
  return NextResponse.json(
    { error: "Não foi possível enviar a mensagem agora." },
    { status: 502 }
  );
}
```

### 3. Função auxiliar `buildEmailText()`

Extrai a construção do corpo do e-mail em uma função pura para facilitar testes:

```typescript
function buildEmailText(
  data: z.infer<typeof schema>,
  tracking: ReturnType<typeof attribution>
): string {
  return [
    `Nome: ${data.name}`,
    `Empresa: ${data.company}`,
    `E-mail: ${data.email}`,
    `Telefone: ${data.phone || "Não informado"}`,
    `Interesse principal: ${data.interest || "Não informado"}`,
    `Idioma: ${data.lang ?? "pt-BR"}`,
    "",
    "Atribuição:",
    `Origem: ${tracking.source}`,
    `Mídia: ${tracking.medium}`,
    `Campanha: ${tracking.campaign || "—"}`,
    `Conteúdo: ${tracking.content || "—"}`,
    `Termo: ${tracking.term || "—"}`,
    `Landing page: ${tracking.landingPage || "—"}`,
    `Referer: ${tracking.referrer || "—"}`,
    "",
    data.message,
  ].join("\n");
}
```

---

## Data Models

### Variáveis de ambiente SMTP (novas)

| Variável | Obrigatória (prod) | Padrão | Descrição |
|---|---|---|---|
| `SMTP_HOST` | **Sim** | — | Hostname do servidor SMTP (ex: `mail.unidax.com.br`) |
| `SMTP_PORT` | Não | `587` | Porta SMTP; `465` para TLS implícito |
| `SMTP_USER` | **Sim** | — | Usuário SMTP (ex: `noreply@unidax.com.br`) |
| `SMTP_PASS` | **Sim** | — | Senha da conta de e-mail |
| `SMTP_FROM` | Não | `UNIDAX Site <noreply@unidax.com.br>` | Cabeçalho `From` do e-mail |

### Variáveis de ambiente removidas

| Variável | Status |
|---|---|
| `RESEND_API_KEY` | **Removida** — marcada como obsoleta no `.env.example` |
| `CONTACT_FROM` | **Removida** — substituída por `SMTP_FROM` |

A variável `CONTACT_TO` é mantida (destinatário do e-mail; sem relação com o transporte).

---

## Error Handling

| Cenário | Código HTTP | Mensagem retornada ao cliente |
|---|---|---|
| `SMTP_HOST`, `SMTP_USER` ou `SMTP_PASS` ausentes | 503 | `"O canal de contato ainda não está configurado no ambiente de produção."` |
| SMTP não responde dentro de 10 s | 502 | `"Não foi possível enviar a mensagem agora."` |
| SMTP rejeita a mensagem (ex: credenciais inválidas) | 502 | `"Não foi possível enviar a mensagem agora."` |
| TLS não pode ser negociado (`requireTLS: true`) | 502 | `"Não foi possível enviar a mensagem agora."` |

Em todos os casos de erro SMTP, a exceção original é registrada no log do servidor (`console.error`) com o erro completo, mas **nunca** é incluída na resposta HTTP.

---

## Testing Strategy

O comportamento da rota é coberto com **testes de integração** usando o pacote `nodemailer` com um transporter mock (`nodemailer.createTransport({ jsonTransport: true })`), sem conexão real de rede. Isso é mais adequado do que property-based testing para a maioria dos critérios, que verificam mapeamentos determinísticos.

### Testes de exemplo e integração

| Critério | Tipo | Descrição do teste |
|---|---|---|
| 1.1 — Nodemailer como transporte | Smoke | Verifica que `resend` não é importado e `nodemailer` é usado |
| 1.5 — Campo `From` com fallback | Exemplo | `SMTP_FROM` ausente → `from` é o valor padrão |
| 1.6 — Campo `Reply-To` | Exemplo | `replyTo` no `sendMail` é igual ao `email` do formulário |
| 3.1 — Validação Zod preservada | Exemplo | Payload inválido retorna 400 |
| 3.2 — Rate limiting preservado | Exemplo | 9ª requisição do mesmo IP retorna 429 |
| 3.4 — CRM webhook encaminhado | Exemplo/Integração | Webhook recebe payload de lead após envio do e-mail |
| 3.5 — Limite de 16 KB | Exemplo | Corpo acima de 16 KB retorna 413 |
| 4.1 — `requireTLS` ativo | Exemplo | Transporter criado com `requireTLS: true` |

### Edge cases

| Critério | Tipo | Descrição do teste |
|---|---|---|
| 4.3 — Timeout 10 s → HTTP 502 | Edge case | Mock SMTP que nunca responde; rota deve retornar 502 em ≤ 10 s |

---

## Correctness Properties

### Property 1: Mapeamento porta → modo TLS

Para qualquer valor de porta recebido via `SMTP_PORT`, o transporter é criado com `secure = true` **se e somente se** a porta for `465`; para qualquer outro valor (incluindo `587`, `25`, ou ausente), `secure = false`.

**Validates: Requirements 1.3, 1.4**

```
∀ port ∈ ℕ∪{undefined}:
  buildSmtpTransport(port=465).options.secure === true
  buildSmtpTransport(port≠465).options.secure === false
```

### Property 2: Ausência de credenciais → sempre 503

Para qualquer subconjunto não vazio de `{SMTP_HOST, SMTP_USER, SMTP_PASS}` ausentes, a rota retorna HTTP 503. O comportamento é independente do conteúdo do payload do formulário.

**Validates: Requirements 2.1**

```
∀ payload válido, ∀ combinação onde (HOST ∨ USER ∨ PASS) é undefined:
  POST /api/contact → status 503
```

### Property 3: Conteúdo do e-mail contém todos os campos obrigatórios

Para qualquer payload de formulário válido, o texto do e-mail gerado por `buildEmailText()` contém todas as strings derivadas dos campos do formulário: nome, empresa, e-mail, telefone, interesse, idioma, e os campos de atribuição UTM.

**Validates: Requirements 3.6**

```
∀ data ∈ ValidFormPayload:
  buildEmailText(data, attribution(data)).includes(data.name)
  ∧ buildEmailText(...).includes(data.company)
  ∧ buildEmailText(...).includes(data.email)
  ∧ buildEmailText(...).includes(data.message)
```

### Property 4: Honeypot impede envio do e-mail para qualquer payload

Para qualquer payload onde o campo `website` é uma string não vazia, a rota retorna HTTP 200 com `{ ok: true }` e o transporter SMTP nunca é invocado.

**Validates: Requirements 3.3**

```
∀ payload onde website ≠ "":
  POST /api/contact → status 200, body.ok === true
  ∧ smtpTransporter.sendMail nunca chamado
```

### Property 5: Erro SMTP nunca vaza informação interna

Para qualquer erro lançado pelo Nodemailer (incluindo erros com mensagens contendo as credenciais SMTP), o corpo da resposta HTTP 502 não contém o valor de `SMTP_HOST`, `SMTP_USER` ou `SMTP_PASS`.

**Validates: Requirements 2.2, 4.2**

```
∀ smtpError com message contendo SMTP_USER ou SMTP_PASS:
  POST /api/contact → body não inclui SMTP_USER
  ∧ body não inclui SMTP_PASS
  ∧ body não inclui SMTP_HOST
```
