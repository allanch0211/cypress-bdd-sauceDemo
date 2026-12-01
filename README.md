# 🧪 Automação E2E — SauceDemo (Cypress + BDD)

![Cypress E2E Tests](https://github.com/allanch0211/cypress-bdd-sauceDemo/actions/workflows/cypress.yml/badge.svg)

Projeto de automação de testes End-to-End (E2E) na aplicação [SauceDemo](https://www.saucedemo.com/), utilizando **Cypress**, **Cucumber (BDD)** e **Custom Commands**, com foco em boas práticas de QA, código limpo e integração contínua.

---

## 🚀 Tecnologias e Ferramentas

- **[Cypress](https://www.cypress.io/)** — Framework de testes E2E
- **[Cucumber Preprocessor](https://github.com/badeball/cypress-cucumber-preprocessor)** — Escrita de cenários em BDD (Gherkin)
- **[ESLint](https://eslint.org/)** + **`eslint-plugin-cypress`** — Análise estática e boas práticas
- **[Prettier](https://prettier.io/)** — Padronização automática de formatação
- **[GitHub Actions](https://github.com/features/actions)** — Integração Contínua (CI) com execução automática de lint e testes

---

## 📁 Estrutura do Projeto

```text
cypress-bdd-sauceDemo/
├── .github/workflows/
│   └── cypress.yml                  # Pipeline de CI (lint, format e testes)
├── cypress/
│   ├── e2e/features/                # Cenários escritos em Gherkin (BDD)
│   │   ├── login.feature
│   │   └── checkout.feature
│   ├── fixtures/                    # Massa de dados em JSON
│   │   ├── users.json
│   │   └── checkout.json
│   ├── support/
│   │   ├── commands/SauceDemo/      # Custom Commands organizados por domínio
│   │   │   ├── auth.commands.js
│   │   │   ├── cart.commands.js
│   │   │   └── checkout.commands.js
│   │   └── step_definitions/        # Implementação dos steps BDD
│   │       ├── Auth/auth.steps.js
│   │       ├── Cart/cart.steps.js
│   │       ├── Cart/checkout.steps.js
│   │       └── Login/login.steps.js
│   └── test-case/                   # Documentação dos casos de teste
├── cypress.config.js                # Configuração do Cypress + Cucumber
├── docs/                            # Evidências, casos de teste e testes exploratórios
│   ├── test-cases.md                # 12 casos de teste com matriz de rastreabilidade
│   ├── exploratory-testing.md       # Relatório SBTM com 4 sessões e 10 bug reports
│   └── bugs/                        # Prints destacados dos bugs encontrados
├── eslint.config.mjs                # Regras do ESLint
├── .prettierrc                      # Regras do Prettier
└── package.json
```

---

## ✅ Cenários Cobertos

- **🔐 Login (`login.feature`)**
  - Login com credenciais válidas (`@smoke`)
  - Login com credenciais inválidas (`@regressao`)
  - Login com usuário bloqueado (`@regressao`)
- **🛒 Checkout (`checkout.feature`)**
  - Checkout completo com dados obrigatórios válidos (`@smoke`)
  - Validação de erro ao tentar finalizar compra sem preencher dados obrigatórios (`@regressao`)

---

## ⚙️ Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- npm (instalado junto com o Node.js)

---

## ▶️ Como Executar

1. **Clone o repositório:**

   ```bash
   git clone https://github.com/allanch0211/cypress-bdd-sauceDemo.git
   cd cypress-bdd-sauceDemo
   ```

2. **Instale as dependências:**

   ```bash
   npm install
   ```

3. **Execute os testes:**

   ```bash
   # Modo interativo (abre a interface do Cypress)
   npm run cy:open

   # Modo headless (roda no terminal)
   npm test
   ```

4. **Executar por tags (exemplos):**
   ```bash
   # Apenas testes críticos (Smoke)
   npx cypress run --env tags="@smoke"

   # Apenas testes de regressão
   npx cypress run --env tags="@regressao"
   ```

---

## 🧹 Qualidade de Código

```bash
# Verificar regras do ESLint
npm run lint

# Verificar formatação do Prettier
npm run format:check

# Formatar arquivos automaticamente
npm run format
```

---

## 📊 Relatórios e CI

A cada `push` ou `pull request`, o **GitHub Actions** executa automaticamente:

1. Verificação de lint (`npm run lint`)
2. Verificação de formatação (`npm run format:check`)
3. Execução completa dos testes E2E (`npm test`)
4. Upload do relatório HTML do Cucumber nos **Artifacts** da execução

---

## 📋 Casos de Teste e Testes Exploratórios

- 📋 **[Documentação de Casos de Teste (`SD-1` a `SD-12`)](./docs/test-cases.md)** — 12 casos de teste funcionais, negativos, de segurança e regra de negócio com matriz de rastreabilidade (automatizados vs. manuais).
- 🔍 **[Relatório de Testes Exploratórios (SBTM)](./docs/exploratory-testing.md)** — 4 sessões exploratórias cobrindo `standard_user`, `locked_out_user` e `problem_user`, com **10 bugs documentados** e evidências visuais.

---

## 📸 Evidências de Execução

### Execução no Cypress — Login (`login.feature`)

![Execução dos testes de Login no Cypress](./docs/cypress-login.png)

### Execução no Cypress — Checkout (`checkout.feature`)

![Execução dos testes de Checkout no Cypress](./docs/cypress-checkout.png)

### Relatório HTML (Cucumber) — Login

![Relatório Cucumber de Login](./docs/cucumber-report-login.png)

### Relatório HTML (Cucumber) — Checkout

![Relatório Cucumber de Checkout](./docs/cucumber-report-checkout.png)

---

## 👤 Autor

Desenvolvido por **Allan Christian**

- LinkedIn: [Allan Christian](https://www.linkedin.com/in/allan-christian-382199125/)
- GitHub: [@allanch0211](https://github.com/allanch0211)
