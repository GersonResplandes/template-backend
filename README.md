# Template Backend – Padrão Profissional

> Template de referência para iniciar APIs Node.js com TypeScript, qualidade automatizada e uma estrutura preparada para crescer.

Template backend em **Node.js + TypeScript** focado em **qualidade, padronização, segurança e escalabilidade**. Este repositório serve como base para iniciar novos projetos já com as melhores práticas aplicadas desde o primeiro commit.

> **Objetivo**: reduzir retrabalho, evitar inconsistências e elevar o nível profissional dos projetos backend.

---

## 🚀 Stack e Tecnologias

* **Node.js** + **TypeScript**
* **Express 5** com **Helmet** (headers de segurança) e **CORS**
* **Zod** (validação de variáveis de ambiente e de dados)
* **Winston** (logger estruturado em JSON)
* **Jest** + **Supertest** (testes unitários e de integração HTTP)
* **ESLint** (configuração rigorosa) + **Prettier**
* **Husky** + **lint-staged** (checagem no pre-commit)
* **GitHub Actions** (lint, typecheck, testes com cobertura e build)

---

## 📁 Estrutura de Pastas

```text
src/
├─ controllers/       # Controllers HTTP (vazio, pronto para uso)
├─ domain/            # Entidades e regras centrais do negócio (vazio)
├─ infra/
│  └─ logger.ts       # Logger estruturado (Winston)
├─ middlewares/
│  └─ errorHandler.ts # Tratamento centralizado de erros (AppError, ZodError, 500)
├─ repositories/      # Acesso a dados (vazio)
├─ services/          # Casos de uso / regras de aplicação (vazio)
├─ utils/
│  └─ AppError.ts     # Erro de aplicação com status HTTP
├─ app.ts             # Instância do Express, middlewares e rotas (GET /health)
├─ env.ts             # Validação de variáveis de ambiente (Zod)
└─ server.ts          # Bootstrap: sobe o servidor e faz graceful shutdown
tests/                # Testes Jest + Supertest
docs/                 # Documentação publicada com Docsify (GitHub Pages)
```

As pastas marcadas como vazias existem só com `.gitkeep` e servem de ponto de partida para o código do projeto.

### Princípios adotados

* Clean Architecture
* SOLID
* Separação clara de responsabilidades
* Regras de negócio independentes de frameworks

---

## ⚙️ Como usar este template

### Opção 1 – Clonar diretamente

```bash
git clone https://github.com/GersonResplandes/template-backend.git
cd template-backend
npm install
```

### Opção 2 – Usar como template

* Clique em **Use this template** no GitHub
* Crie um novo repositório a partir deste

---

## ▶️ Scripts disponíveis

```bash
npm run dev        # Executa em modo desenvolvimento
npm run build      # Build para produção
npm run start      # Executa build
npm run lint       # Verifica padrões de código (com --fix)
npm run format     # Formata o código com Prettier
npm run typecheck  # Checagem de tipos sem gerar build
npm run test       # Executa testes
npm run test:cov   # Testes com cobertura (mínimo de 90%)
```

---

## 🧪 Testes

* **Framework**: Jest + Supertest
* **Cobertura mínima**: 90% (medida sobre todo o `src/`, exceto `server.ts`)
* Testes atuais cobrem: rota `/health`, headers do Helmet e CORS, `errorHandler` (AppError, ZodError e erro genérico), `AppError` e validação de `env.ts`
* Prioridade para:

  * Regras de negócio
  * Casos de erro
  * Fluxos críticos

> Cobertura não substitui qualidade de testes.

---

## ✅ Validação de dados

* **Zod** como única fonte de verdade
* Validação de:

  * Body
  * Params
  * Query
  * Variáveis de ambiente

A aplicação **não inicia** se variáveis obrigatórias não estiverem definidas.

Arquivo obrigatório:

```text
.env.example
```

---

## 📘 Documentação da API

A pasta `docs/` é publicada com Docsify no GitHub Pages.

A geração de Swagger / OpenAPI a partir dos schemas Zod (`zod-to-openapi`) é o próximo passo planejado e ainda não está configurada neste template.

---

## 🪵 Logs & Observabilidade

* Logger estruturado (sem `console.log`)
* Níveis de log:

  * info
  * warn
  * error

Logs devem conter:

* requestId
* módulo ou serviço
* stack trace (quando aplicável)

❌ Nunca expor dados sensíveis.

---

## 🔐 Segurança

* Headers de segurança com Helmet (já configurado)
* Erros 500 não expõem detalhes internos na resposta (já configurado)
* Validação obrigatória de todos os inputs com Zod
* Rate limit para endpoints sensíveis (recomendado, não incluso)
* Nunca versionar secrets ou tokens

---

## 🚦 CI/CD

O workflow `.github/workflows/ci.yml` roda em push e pull request para `main`:

1. Lint
2. Typecheck
3. Testes com cobertura mínima de 90%
4. Build

Falha em qualquer etapa deve bloquear o merge.

---

## 🧭 Boas Práticas

* Conventional Commits
* Semantic Versioning
* `.gitignore` bem configurado
* Evitar código morto

---

## 📌 Quando usar este template

* APIs REST
* Backends corporativos
* Projetos que exigem manutenção e escalabilidade

> Pode ser adaptado conforme o contexto do projeto.

---

## 📈 Evolução

Este template é vivo e deve evoluir conforme a maturidade técnica dos projetos.

Sugestões e melhorias são bem-vindas 🚀
