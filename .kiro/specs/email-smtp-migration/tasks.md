# Implementation Plan

## Overview

Substituição do transporte de e-mail na rota de contato: remove o SDK `resend` e insere Nodemailer com conexão SMTP autenticada. As tarefas seguem a ordem: instalar dependência → refatorar a rota → atualizar configuração → adicionar testes.

## Tasks

- [x] 1. Instalar o pacote Nodemailer e seus tipos
  - [x] 1.1. Executar `npm install nodemailer` e `npm install -D @types/nodemailer` na raiz do projeto
  - [x] 1.2. Verificar que `resend` permanece no `package.json` apenas até ser removido da rota (não remover ainda)
  _Requirements: 1.1_

- [x] 2. Refatorar `app/api/contact/route.ts`
  - [x] 2.1. Remover o import de `resend` e toda a lógica de criação e uso do cliente Resend
  - [x] 2.2. Adicionar o import de `nodemailer`
  - [x] 2.3. Implementar a função `buildSmtpTransport()` que lê `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` e retorna um `Transporter` configurado com `requireTLS: true` e timeouts de 10 s, ou `null` quando credenciais estiverem ausentes
  - [x] 2.4. Implementar a lógica de seleção de modo TLS: `secure = (port === 465)`
  - [x] 2.5. Extrair a construção do corpo do e-mail para a função pura `buildEmailText(data, tracking)`
  - [x] 2.6. Substituir o bloco de envio Resend pelo bloco Nodemailer: verificar `buildSmtpTransport() === null` → 503; `transporter.sendMail()` em try/catch → 502 em caso de erro
  - [x] 2.7. Garantir que o campo `Reply-To` é populado com o e-mail do visitante
  - [x] 2.8. Garantir que `SMTP_FROM` é o campo `from` com fallback para `UNIDAX Site <noreply@unidax.com.br>`
  - [x] 2.9. Garantir que `CONTACT_TO` continua sendo o destinatário; remover a leitura de `CONTACT_FROM`
  _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 2.1, 2.2, 3.6, 4.1, 4.3_

- [x] 3. Remover a dependência do Resend
  - [x] 3.1. Executar `npm uninstall resend` após a rota estar completamente migrada
  - [x] 3.2. Confirmar que nenhum outro arquivo em `app/` ou `components/` importa `resend`
  _Requirements: 1.1_

- [x] 4. Atualizar variáveis de ambiente
  - [x] 4.1. Adicionar ao `.env.example` as variáveis `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` e `SMTP_FROM` com valores comentados de exemplo
  - [x] 4.2. Marcar `RESEND_API_KEY` como `# REMOVIDO — substituído por SMTP_*` no `.env.example`
  - [x] 4.3. Remover ou renomear `CONTACT_FROM` para `SMTP_FROM` no `.env.example`
  - [x] 4.4. Adicionar as variáveis SMTP ao `.env.local` de desenvolvimento com os valores reais do servidor de e-mail da UNIDAX
  - [x] 4.5. Atualizar a tabela de variáveis de ambiente na documentação do projeto (steering `tech.md` ou `README`)
  _Requirements: 5.1, 5.2, 5.3_

- [x] 5. Testes de propriedade e exemplos
  - [x] 5.1. Escrever teste PBT: `buildSmtpTransport` retorna `null` para todas as combinações de credenciais ausentes (Property 2 — Requirements 2.1)
  - [x] 5.2. Escrever teste PBT: `buildSmtpTransport` cria transporter com `secure = true` apenas quando `SMTP_PORT = 465` e `secure = false` para qualquer outro valor (Property 1 — Requirements 1.3, 1.4)
  - [x] 5.3. Escrever teste PBT: `buildEmailText` retorna string contendo `name`, `company`, `email` e `message` para todos os payloads válidos (Property 3 — Requirement 3.6)
  - [x] 5.4. Escrever teste PBT: payloads com `website` não vazio nunca chamam `sendMail` (Property 4 — Requirement 3.3)
  - [x] 5.5. Escrever teste PBT: erros do SMTP nunca expõem `SMTP_HOST`, `SMTP_USER` ou `SMTP_PASS` na resposta (Property 5 — Requirements 2.2, 4.2)
  - [x] 5.6. Escrever testes de exemplo: HTTP 400 em payload inválido (Zod), HTTP 429 na 9ª requisição do mesmo IP, HTTP 413 acima de 16 KB, HTTP 503 sem credenciais, HTTP 200 com honeypot preenchido (Requirements 3.1, 3.2, 3.3, 3.5)
  - [x] 5.7.* Escrever teste de edge case: mock SMTP que nunca responde; rota retorna 502 dentro de 10 s (Requirement 4.3)
  _Requirements: 1.3, 1.4, 2.1, 2.2, 3.1, 3.2, 3.3, 3.5, 3.6, 4.3_

- [x] 6. Verificação de qualidade e deploy
  - [x] 6.1. Executar `npm run typecheck` sem erros
  - [x] 6.2. Executar `npm run lint` sem erros
  - [x] 6.3. Executar `npm run build` para confirmar que o build de produção passa
  - [x] 6.4. Testar o formulário de contato em ambiente de staging com credenciais SMTP reais e confirmar recebimento do e-mail em `CONTACT_TO`
  _Requirements: 1.1, 1.2, 3.1, 3.4_

## Notes

- O arquivo `app/api/contact/route.ts` já declara `export const runtime = "nodejs"`, portanto não há incompatibilidade com o Nodemailer.
- Usar `nodemailer.createTransport({ jsonTransport: true })` nos testes unitários evita conexões reais de rede.
- As credenciais SMTP (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`) devem ser obtidas com o provedor de hospedagem do domínio `unidax.com.br`; geralmente disponíveis no painel de controle de e-mail (cPanel, Plesk, etc.).
- A porta padrão recomendada é 587 com STARTTLS. Use 465 apenas se o provedor exigir TLS implícito.
- O teste 5.7 é opcional (`*`) pois requer um mock de servidor TCP e adiciona complexidade de setup; pode ser substituído por revisão manual em staging.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2"] },
    { "id": 1, "tasks": ["2.1", "2.2", "2.3", "2.4", "2.5"] },
    { "id": 2, "tasks": ["2.6", "2.7", "2.8", "2.9"] },
    { "id": 3, "tasks": ["3.1", "3.2", "4.1", "4.2", "4.3", "4.4", "4.5"] },
    { "id": 4, "tasks": ["5.1", "5.2", "5.3", "5.4", "5.5", "5.6", "5.7"] },
    { "id": 5, "tasks": ["6.1", "6.2", "6.3", "6.4"] }
  ]
}
```
