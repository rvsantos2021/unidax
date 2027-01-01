# Requirements Document

## Introduction

O formulário de contato do site UNIDAX hoje utiliza a plataforma Resend para entregar e-mails gerados por leads. Por limitações técnicas de conta, o Resend não pode ser mantido. Esta feature substitui o transporte de e-mail por **Nodemailer** com conexão SMTP direta ao servidor de e-mail da própria UNIDAX (`noreply@unidax.com.br`), sem alterar qualquer registro DNS. A rota de API existente (`app/api/contact/route.ts`) preserva toda a lógica de validação, rate limiting, honeypot e encaminhamento ao CRM — apenas o bloco de envio de e-mail é trocado.

A escolha do Nodemailer se justifica por:

- **Zero alteração de DNS**: conecta-se ao SMTP já configurado no provedor de hospedagem via porta 587 (STARTTLS) ou 465 (TLS implícito), sem precisar de verificação de domínio em serviço externo.
- **Sem novo provedor de SaaS**: elimina a dependência do Resend e de qualquer outro serviço de e-mail transacional pago.
- **Compatibilidade garantida**: a rota já declara `export const runtime = "nodejs"`, resolvendo a incompatibilidade do Nodemailer com o Edge Runtime.
- **Paridade com o site PHP atual**: mesmo paradigma técnico usado pelo PHPMailer (SMTP autenticado).
- **Sem nova dependência de terceiros**: Nodemailer é a única adição; não requer SDK proprietário.

## Glossary

| Termo | Definição |
|---|---|
| **Rota de contato** | `app/api/contact/route.ts` — endpoint Next.js que processa o formulário de contato |
| **Transporte SMTP** | Conexão TCP/TLS com servidor de e-mail usando o protocolo SMTP |
| **Nodemailer** | Biblioteca Node.js para envio de e-mail via SMTP ou outros transportes |
| **STARTTLS** | Mecanismo de upgrade de conexão TCP para TLS, usado na porta 587 |
| **TLS implícito** | Conexão que inicia já cifrada na porta 465 (smtps) |
| **Credenciais SMTP** | Conjunto de `host`, `port`, `user` e `password` do servidor de e-mail |
| **Honeypot** | Campo oculto no formulário; preenchimento indica bot e descarta o envio |
| **Rate limiting** | Limite de 8 tentativas por IP em janela de 10 minutos, já implementado |
| **CRM webhook** | Chamada HTTP opcional para encaminhar o lead ao CRM externo |
| **noreply@unidax.com.br** | Endereço remetente configurado no servidor de e-mail da UNIDAX |

## Requirements

### Requirement 1: Substituição do transporte de e-mail

**User Story:** Como administrador do site, quero que o formulário de contato envie e-mails via SMTP do servidor próprio da UNIDAX, para que não dependamos de um serviço SaaS externo nem precisemos alterar registros DNS.

#### Acceptance Criteria

1.1 THE Sistema SHALL utilizar Nodemailer como único mecanismo de envio de e-mail na rota de contato, removendo completamente o pacote `resend` dessa rota.

1.2 WHEN um formulário de contato válido é submetido, THE Sistema SHALL transmitir o e-mail usando uma conexão SMTP autenticada com as credenciais fornecidas pelas variáveis de ambiente `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER` e `SMTP_PASS`.

1.3 WHEN `SMTP_PORT` é `465`, THE Sistema SHALL estabelecer a conexão com TLS implícito (`secure: true`).

1.4 WHEN `SMTP_PORT` é `587` ou não está definida, THE Sistema SHALL estabelecer a conexão com STARTTLS (`secure: false`), fazendo upgrade automático via `STARTTLS`.

1.5 THE Sistema SHALL configurar o campo `From` com o valor da variável `SMTP_FROM`, com fallback para `UNIDAX Site <noreply@unidax.com.br>`.

1.6 THE Sistema SHALL configurar o campo `Reply-To` com o endereço de e-mail fornecido pelo visitante no formulário.

---

### Requirement 2: Degradação graciosa por ausência de configuração

**User Story:** Como desenvolvedor, quero que a rota retorne um erro claro e controlado quando as credenciais SMTP não estiverem configuradas no ambiente, para que problemas de configuração sejam diagnosticáveis sem expor detalhes internos.

#### Acceptance Criteria

2.1 IF `SMTP_HOST` ou `SMTP_USER` ou `SMTP_PASS` não estão definidas no ambiente, THEN THE Sistema SHALL retornar HTTP 503 com a mensagem `"O canal de contato ainda não está configurado no ambiente de produção."`.

2.2 THE Sistema SHALL nunca expor credenciais SMTP, mensagens de erro internas do Nodemailer, ou stack traces na resposta HTTP retornada ao cliente.

---

### Requirement 3: Preservação do comportamento existente

**User Story:** Como usuário do site, quero que o formulário de contato continue funcionando exatamente como antes — com todas as validações, proteções e encaminhamentos — após a mudança de provedor de e-mail.

#### Acceptance Criteria

3.1 THE Sistema SHALL manter a validação Zod de todos os campos (`name`, `company`, `email`, `phone`, `interest`, `message`, `consent`, `website`, UTMs, `gclid`, `fbclid`, `landingPage`, `referrer`, `lang`) sem alteração.

3.2 THE Sistema SHALL manter o rate limiting de 8 requisições por IP em janela de 10 minutos, retornando HTTP 429 quando excedido.

3.3 WHEN o campo honeypot `website` está preenchido, THE Sistema SHALL retornar HTTP 200 com `{ ok: true }` sem enviar e-mail.

3.4 WHEN o encaminhamento ao CRM está habilitado (`CRM_WEBHOOK_URL` definida), THE Sistema SHALL continuar enviando o payload de lead ao webhook após o envio do e-mail, com timeout de 5 segundos e tratamento de erro isolado.

3.5 THE Sistema SHALL manter o limite de tamanho do corpo da requisição em 16 KB, retornando HTTP 413 quando excedido.

3.6 THE Sistema SHALL manter o conteúdo do e-mail em texto simples, incluindo nome, empresa, e-mail, telefone, interesse, idioma, dados de atribuição UTM e mensagem.

---

### Requirement 4: Segurança da conexão SMTP

**User Story:** Como responsável pela segurança do site, quero que as credenciais SMTP nunca trafeguem em claro e que a conexão seja sempre cifrada, para proteger as credenciais e o conteúdo dos e-mails.

#### Acceptance Criteria

4.1 THE Sistema SHALL rejeitar conexões SMTP que não consigam estabelecer TLS (seja STARTTLS ou TLS implícito), impedindo envio em texto claro.

4.2 THE Sistema SHALL armazenar todas as credenciais SMTP exclusivamente em variáveis de ambiente do lado servidor, nunca em código-fonte ou em variáveis prefixadas com `NEXT_PUBLIC_`.

4.3 THE Sistema SHALL definir um timeout de conexão SMTP de no máximo 10 segundos, retornando HTTP 502 ao cliente caso o servidor SMTP não responda dentro desse prazo.

---

### Requirement 5: Atualização de variáveis de ambiente e documentação

**User Story:** Como desenvolvedor que vai fazer o deploy, quero que o `.env.example` reflita as novas variáveis necessárias e que as antigas variáveis do Resend sejam marcadas como obsoletas, para que o processo de configuração seja claro e sem ambiguidade.

#### Acceptance Criteria

5.1 THE Sistema SHALL incluir no `.env.example` as variáveis `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` e `SMTP_FROM` com valores de exemplo comentados.

5.2 THE Sistema SHALL remover ou marcar como `# REMOVIDO` a variável `RESEND_API_KEY` no `.env.example`.

5.3 THE Sistema SHALL atualizar o arquivo de documentação de variáveis de ambiente (`tech` rule) ou o `README` para refletir as novas variáveis SMTP e a remoção do Resend.
