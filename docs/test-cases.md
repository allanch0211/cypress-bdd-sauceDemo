# 📋 Casos de Teste — SauceDemo

Documentação dos casos de teste funcionais, negativos, de segurança e de regra de negócio da aplicação [SauceDemo](https://www.saucedemo.com/), cobrindo os cenários automatizados em Cypress (BDD) e os cenários manuais validados nas sessões exploratórias.

---

## 📊 Resumo e Matriz de Rastreabilidade

| ID        | Módulo   | Título                                                      | Tipo                        | Prioridade |    Execução     | Status                 |
| :-------- | :------- | :---------------------------------------------------------- | :-------------------------- | :--------: | :-------------: | :--------------------- |
| **SD-1**  | Login    | Validar login com credenciais válidas                       | Positivo (Smoke)            |    Alta    | Automatizado 🤖 | ✅ Passou              |
| **SD-2**  | Login    | Validar erro de login com credenciais inválidas             | Negativo (Regressão)        |    Alta    | Automatizado 🤖 | ✅ Passou              |
| **SD-3**  | Login    | Validar erro de login com usuário bloqueado                 | Negativo (Regressão)        |    Alta    | Automatizado 🤖 | ✅ Passou              |
| **SD-4**  | Carrinho | Adicionar produto ao carrinho e validar exibição            | Positivo (Smoke)            |    Alta    | Automatizado 🤖 | ✅ Passou              |
| **SD-5**  | Checkout | Finalizar compra com dados obrigatórios válidos             | Positivo (Smoke)            |    Alta    | Automatizado 🤖 | ✅ Passou              |
| **SD-6**  | Checkout | Impedir checkout sem informar dados obrigatórios            | Negativo (Regressão)        |    Alta    | Automatizado 🤖 | ✅ Passou              |
| **SD-7**  | Login    | Realizar logout e impedir retorno pelo botão Voltar         | Segurança                   |    Alta    |    Manual 📝    | ✅ Passou              |
| **SD-8**  | Login    | Bloquear acesso direto a URLs internas sem autenticação     | Segurança                   |    Alta    |    Manual 📝    | ✅ Passou              |
| **SD-9**  | Catálogo | Ordenar produtos no catálogo pelos filtros disponíveis      | Funcional                   |   Média    |    Manual 📝    | ⚠️ Parcial (Bug 5)     |
| **SD-10** | Catálogo | Resetar estado da aplicação pelo menu lateral               | Funcional                   |   Média    |    Manual 📝    | ❌ Falhou (Bug 1)      |
| **SD-11** | Checkout | Impedir checkout com o carrinho vazio                       | Negativo / Regra de Negócio |    Alta    |    Manual 📝    | ❌ Falhou (Bug 6)      |
| **SD-12** | Checkout | Validar campos obrigatórios com espaços ou formato inválido | Negativo / Validação        |   Média    |    Manual 📝    | ❌ Falhou (Bugs 7 e 8) |

---

## 🔐 Módulo: Login

### SD-1 — Validar login com credenciais válidas

- **Módulo:** Login
- **Tipo:** Positivo (Smoke)
- **Prioridade:** Alta
- **Execução:** Automatizado 🤖
- **Status da Última Execução:** ✅ Passou

**Pré-condições:**

- Usuário não autenticado na página de login do SauceDemo.

**Dados de Teste:**

- Usuário: `standard_user` | Senha: `secret_sauce`

**Passos:**

1. Acessar a página inicial de login (`/`).
2. Preencher o campo **Username** com `standard_user`.
3. Preencher o campo **Password** com `secret_sauce`.
4. Clicar no botão **Login**.

**Resultado Esperado:**

- O usuário deve ser autenticado com sucesso, redirecionado para `/inventory.html` e visualizar o título **"Products"** visível na tela.

---

### SD-2 — Validar erro de login com credenciais inválidas

- **Módulo:** Login
- **Tipo:** Negativo (Regressão)
- **Prioridade:** Alta
- **Execução:** Automatizado 🤖
- **Status da Última Execução:** ✅ Passou

**Pré-condições:**

- Usuário não autenticado na página de login do SauceDemo.

**Dados de Teste:**

- Usuário: `Allan` | Senha: `Christian`

**Passos:**

1. Acessar a página inicial de login (`/`).
2. Preencher o campo **Username** com `Allan`.
3. Preencher o campo **Password** com `Christian`.
4. Clicar no botão **Login**.

**Resultado Esperado:**

- O sistema deve impedir o acesso, permanecer na página de login e exibir a mensagem de erro contendo _"Username and password do not match"_.

---

### SD-3 — Validar erro de login com usuário bloqueado

- **Módulo:** Login
- **Tipo:** Negativo (Regressão)
- **Prioridade:** Alta
- **Execução:** Automatizado 🤖
- **Status da Última Execução:** ✅ Passou

**Pré-condições:**

- Usuário não autenticado na página de login do SauceDemo.

**Dados de Teste:**

- Usuário: `locked_out_user` | Senha: `secret_sauce`

**Passos:**

1. Acessar a página inicial de login (`/`).
2. Preencher o campo **Username** com `locked_out_user`.
3. Preencher o campo **Password** com `secret_sauce`.
4. Clicar no botão **Login**.

**Resultado Esperado:**

- O sistema deve impedir o acesso, permanecer na página de login e exibir a mensagem de erro informando que o usuário está bloqueado (_"locked out"_).

---

### SD-7 — Realizar logout e impedir retorno pelo botão Voltar

- **Módulo:** Login
- **Tipo:** Segurança
- **Prioridade:** Alta
- **Execução:** Manual 📝
- **Status da Última Execução:** ✅ Passou

**Pré-condições:**

- Usuário autenticado no SauceDemo com `standard_user`.

**Dados de Teste:**

- Usuário: `standard_user` | Senha: `secret_sauce`

**Passos:**

1. Abrir o menu lateral esquerdo (ícone ☰).
2. Clicar na opção **Logout**.
3. Confirmar o redirecionamento para a tela inicial de login.
4. Clicar no botão **Voltar** do navegador.

**Resultado Esperado:**

- O usuário deve ser deslogado corretamente e, ao tentar voltar pelo navegador, o sistema deve impedir o acesso à tela autenticada e exibir mensagem de erro.

---

### SD-8 — Bloquear acesso direto a URLs internas sem autenticação

- **Módulo:** Login
- **Tipo:** Segurança
- **Prioridade:** Alta
- **Execução:** Manual 📝
- **Status da Última Execução:** ✅ Passou

**Pré-condições:**

- Usuário não autenticado (sessão limpa).

**Dados de Teste:**

- URLs: `/inventory.html`, `/cart.html`, `/checkout-step-one.html`

**Passos:**

1. Sem realizar login, acessar diretamente `https://www.saucedemo.com/inventory.html`.
2. Repetir a tentativa para `/cart.html` e `/checkout-step-one.html`.

**Resultado Esperado:**

- O sistema deve bloquear o acesso em todas as rotas internas, redirecionar para a página de login e exibir mensagem de erro informando que é necessário estar autenticado.

---

## 📦 Módulo: Catálogo

### SD-9 — Ordenar produtos no catálogo pelos filtros disponíveis

- **Módulo:** Catálogo
- **Tipo:** Funcional
- **Prioridade:** Média
- **Execução:** Manual 📝
- **Status da Última Execução:** ⚠️ Parcial _(Passou em `standard_user` | Falhou em `problem_user` — Bug 5)_

**Pré-condições:**

- Usuário autenticado na tela de produtos (`/inventory.html`).

**Dados de Teste:**

- Perfis: `standard_user` e `problem_user` | Filtros: `Name (A to Z)`, `Name (Z to A)`, `Price (low to high)`, `Price (high to low)`

**Passos:**

1. Acessar a tela inicial de produtos.
2. Clicar no seletor de ordenação no canto superior direito.
3. Selecionar cada uma das 4 opções de ordenação disponíveis.
4. Conferir a ordem dos produtos exibidos após cada seleção.

**Resultado Esperado:**

- Cada filtro selecionado deve permanecer ativo e reordenar corretamente a lista de produtos conforme o critério escolhido.

---

### SD-10 — Resetar estado da aplicação pelo menu lateral

- **Módulo:** Catálogo
- **Tipo:** Funcional
- **Prioridade:** Média
- **Execução:** Manual 📝
- **Status da Última Execução:** ❌ Falhou _(Bug 1)_

**Pré-condições:**

- Usuário autenticado no SauceDemo com `standard_user`.

**Dados de Teste:**

- Produto: _Sauce Labs Backpack_

**Passos:**

1. Na tela de produtos, clicar em **Add to cart** no produto _Sauce Labs Backpack_.
2. Verificar que o badge do carrinho exibe `1` e o botão muda para **Remove**.
3. Abrir o menu lateral esquerdo e clicar em **Reset App State**.
4. Fechar o menu lateral e observar o ícone do carrinho e o botão do produto.

**Resultado Esperado:**

- O carrinho deve ser esvaziado (badge removido) e o botão do produto deve voltar ao estado inicial **Add to cart**.

---

## 🛒 Módulo: Carrinho e Checkout

### SD-4 — Adicionar produto ao carrinho e validar exibição

- **Módulo:** Carrinho
- **Tipo:** Positivo (Smoke)
- **Prioridade:** Alta
- **Execução:** Automatizado 🤖
- **Status da Última Execução:** ✅ Passou

**Pré-condições:**

- Usuário autenticado no SauceDemo com `standard_user`.

**Dados de Teste:**

- Produto: _Sauce Labs Backpack_

**Passos:**

1. Na tela de produtos, clicar em **Add to cart** no produto _Sauce Labs Backpack_.
2. Clicar no ícone do carrinho no canto superior direito.
3. Validar o título da página, o nome do produto e a quantidade exibida.

**Resultado Esperado:**

- O sistema deve exibir a tela **"Your Cart"** listando o produto _Sauce Labs Backpack_ com quantidade `1`.

---

### SD-5 — Finalizar compra com dados obrigatórios válidos

- **Módulo:** Checkout
- **Tipo:** Positivo (Smoke)
- **Prioridade:** Alta
- **Execução:** Automatizado 🤖
- **Status da Última Execução:** ✅ Passou

**Pré-condições:**

- Usuário autenticado com 1 produto adicionado ao carrinho (_Sauce Labs Backpack_).

**Dados de Teste:**

- First Name: `Allan` | Last Name: `Christian` | Postal Code: `21865410`

**Passos:**

1. Acessar o carrinho e clicar no botão **Checkout**.
2. Preencher os campos **First Name**, **Last Name** e **Postal Code** com dados válidos.
3. Clicar no botão **Continue**.
4. Conferir o resumo do pedido e clicar no botão **Finish**.

**Resultado Esperado:**

- O pedido deve ser concluído com sucesso, exibindo a mensagem de confirmação _"Thank you for your order"_.

---

### SD-6 — Impedir checkout sem informar dados obrigatórios

- **Módulo:** Checkout
- **Tipo:** Negativo (Regressão)
- **Prioridade:** Alta
- **Execução:** Automatizado 🤖
- **Status da Última Execução:** ✅ Passou

**Pré-condições:**

- Usuário autenticado com 1 produto adicionado ao carrinho (_Sauce Labs Backpack_).

**Dados de Teste:**

- Campos _First Name_, _Last Name_ e _Postal Code_ em branco.

**Passos:**

1. Acessar o carrinho e clicar no botão **Checkout**.
2. Manter os campos obrigatórios vazios.
3. Clicar no botão **Continue**.

**Resultado Esperado:**

- O sistema deve permanecer em `/checkout-step-one.html`, impedir o avanço e exibir a mensagem de erro _"Error: First Name is required"_.

---

### SD-11 — Impedir checkout com o carrinho vazio

- **Módulo:** Checkout
- **Tipo:** Negativo / Regra de Negócio
- **Prioridade:** Alta
- **Execução:** Manual 📝
- **Status da Última Execução:** ❌ Falhou _(Bug 6)_

**Pré-condições:**

- Usuário autenticado no SauceDemo com `standard_user` e nenhum produto no carrinho.

**Dados de Teste:**

- Carrinho vazio (0 itens).

**Passos:**

1. Acessar a tela de produtos sem adicionar nenhum item.
2. Clicar no ícone do carrinho no canto superior direito.
3. Verificar o botão **Checkout** e clicar nele caso esteja habilitado.

**Resultado Esperado:**

- O sistema deve desabilitar o botão **Checkout** ou exibir mensagem de erro impedindo avançar para a finalização de compra com o carrinho vazio.

---

### SD-12 — Validar campos obrigatórios com espaços ou formato inválido

- **Módulo:** Checkout
- **Tipo:** Negativo / Validação
- **Prioridade:** Média
- **Execução:** Manual 📝
- **Status da Última Execução:** ❌ Falhou _(Bugs 7 e 8)_

**Pré-condições:**

- Usuário autenticado com 1 produto adicionado ao carrinho (_Sauce Labs Backpack_).

**Dados de Teste:**

- Cenário A: apenas espaços em branco (`"    "`) em todos os campos.
- Cenário B: números nos campos de nome (`12345`) e letras aleatórias no CEP (`abcdef`).

**Passos:**

1. Acessar o carrinho e clicar em **Checkout**.
2. Preencher os campos obrigatórios com os dados do Cenário A e clicar em **Continue**.
3. Repetir o processo utilizando os dados do Cenário B.

**Resultado Esperado:**

- O sistema deve rejeitar entradas apenas com espaços em branco ou formatos inválidos e exibir mensagem de erro antes de permitir avançar no checkout.
