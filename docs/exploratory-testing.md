# 🔍 Relatório de Testes Exploratórios — SauceDemo

Relatório das sessões de testes exploratórios executadas na aplicação [SauceDemo](https://www.saucedemo.com/), utilizando a abordagem **SBTM (Session-Based Test Management)** para complementar a suíte de automação E2E e identificar falhas funcionais, visuais, de validação e de regra de negócio.

---

## 📊 Resumo Executivo

- **Aplicação testada:** SauceDemo (`https://www.saucedemo.com/`)
- **Ambiente:** Web / Google Chrome
- **Perfis testados:** `standard_user`, `locked_out_user`, `problem_user`
- **Total de sessões:** 4 sessões (1h40min no total)
- **Total de bugs encontrados:** **10 bugs**

| Severidade | Quantidade | Bugs                                     |
| :--------- | :--------: | :--------------------------------------- |
| 🔴 Crítica |     1      | Bug 10                                   |
| 🟠 Alta    |     3      | Bug 3, Bug 4, Bug 6                      |
| 🟡 Média   |     6      | Bug 1, Bug 2, Bug 5, Bug 7, Bug 8, Bug 9 |

---

## 🧭 Sessões Executadas

### Sessão 1 — Autenticação e Acesso (`8 min` / timebox `15 min`)

- ✅ **Login válido:** acesso realizado sem erros, redirecionando normalmente para a tela de produtos.
- ✅ **Login inválido:** acesso com credenciais inválidas bloqueado com exibição de mensagem de erro.
- ✅ **Usuário bloqueado:** acesso com `locked_out_user` bloqueado com exibição de mensagem de erro.
- ✅ **Logout:** botão de logout funcionando normalmente, retornando à tela inicial de login.
- ✅ **Acesso direto a URLs internas sem login:** acesso direto a `/inventory.html`, `/cart.html` e `/checkout-step-one.html` bloqueado corretamente com mensagem de erro.
- ✅ **Botão Voltar após logout:** sistema impede o retorno às páginas autenticadas após logout e exibe erro.

---

### Sessão 2 — Catálogo e Carrinho (`standard_user` — `17 min` / timebox `15 min`)

- ✅ **Ordenação:** filtros de ordenação (`A to Z`, `Z to A`) funcionando conforme esperado.
- ✅ **Detalhes do produto:** informações dos 6 produtos na tela de detalhes conferem com os cards da listagem.
- ✅ **Adicionar e remover produtos:** adição de 2 produtos atualiza o badge do carrinho corretamente; remoção tanto pela tela inicial quanto por dentro do carrinho atualiza e reduz o contador normalmente.
- 🐛 **Reset App State:** inconsistência encontrada no estado do botão `"Remove"` (**Bug 1**).

---

### Sessão 2B — Catálogo e Carrinho (`problem_user` — `30 min`)

- 🐛 Imagens incorretas no catálogo (**Bug 2**).
- 🐛 Botão `"Remove"` não funciona na tela inicial (**Bug 3**).
- 🐛 Botão `"Add to cart"` não funciona em 3 produtos (**Bug 4**).
- 🐛 Filtro de ordenação travado em `A to Z` (**Bug 5**).

---

### Sessão 3 — Checkout e Cálculos (`standard_user` e `problem_user` — `45 min`)

- ✅ **Conferência de valores:** o preço de cada produto no checkout confere com o catálogo e o cálculo do valor total da compra está correto.
- 🐛 Checkout permitido com carrinho vazio (**Bug 6**).
- 🐛 Campos obrigatórios aceitam apenas espaços em branco (**Bug 7**).
- 🐛 Campos obrigatórios aceitam números no nome e texto livre no CEP (**Bug 8**).
- 🐛 Botão Voltar do navegador retorna à tela de resumo após compra finalizada (**Bug 9**).
- 🐛 Campo `"Last Name"` bloqueado e apagando `"First Name"` no `problem_user` (**Bug 10**).

---

## 🐛 Bugs Reportados

### Bug 1 — `[Catálogo]` Botão "Remove" não volta para "Add to cart" após acionar "Reset App State"

- **Severidade:** 🟡 Média
- **Ambiente:** Web / Chrome | **Usuário:** `standard_user`
- **Passos para reproduzir:**
  1. Fazer login com `standard_user`.
  2. Adicionar 1 produto ao carrinho (ex.: _Sauce Labs Backpack_).
  3. Abrir o menu lateral esquerdo e clicar em **"Reset App State"**.
- **Resultado esperado:** O badge do carrinho deve sumir e o botão do produto deve voltar para **"Add to cart"**.
- **Resultado atual:** O badge do carrinho some, mas o botão permanece exibindo **"Remove"** como se o produto ainda estivesse no carrinho.
- **Evidência:**

  ![Bug 1](./bugs/bug-01.png)

---

### Bug 2 — `[Catálogo]` Imagens dos produtos exibidas incorretamente

- **Severidade:** 🟡 Média
- **Ambiente:** Web / Chrome | **Usuário:** `problem_user`
- **Passos para reproduzir:**
  1. Fazer login com `problem_user`.
  2. Observar as imagens exibidas nos cards dos produtos no catálogo.
- **Resultado esperado:** Cada produto deve exibir a imagem correspondente ao item anunciado.
- **Resultado atual:** Os produtos exibem uma imagem diferente do que é anunciado.
- **Evidência:**

  ![Bug 2](./bugs/bug-02.png)

---

### Bug 3 — `[Catálogo]` Botão "Remove" não remove produtos já adicionados na tela inicial

- **Severidade:** 🟠 Alta
- **Ambiente:** Web / Chrome | **Usuário:** `problem_user`
- **Passos para reproduzir:**
  1. Fazer login com `problem_user`.
  2. Adicionar produtos ao carrinho (ex.: _Sauce Labs Backpack_, _Sauce Labs Bike Light_).
  3. Clicar no botão **"Remove"** dos produtos adicionados na tela inicial.
- **Resultado esperado:** O botão deve voltar para **"Add to cart"**, o produto deve ser removido do carrinho e o contador do badge deve diminuir/sumir.
- **Resultado atual:** Ao clicar em **"Remove"**, o botão não volta para **"Add to cart"** e o produto permanece no carrinho.
- **Evidência:**

  ![Bug 3](./bugs/bug-03.png)

---

### Bug 4 — `[Catálogo]` Botão "Add to cart" não funciona em determinados produtos

- **Severidade:** 🟠 Alta
- **Ambiente:** Web / Chrome | **Usuário:** `problem_user`
- **Passos para reproduzir:**
  1. Fazer login com `problem_user`.
  2. Clicar em **"Add to cart"** nos produtos _Sauce Labs Bolt T-Shirt_, _Sauce Labs Fleece Jacket_ e _Test.allTheThings() T-Shirt (Red)_.
- **Resultado esperado:** Os produtos selecionados devem ser adicionados ao carrinho e o badge deve ser atualizado.
- **Resultado atual:** O botão **"Add to cart"** não responde e os produtos não são adicionados ao carrinho.
- **Evidência:**

  ![Bug 4](./bugs/bug-04.png)

---

### Bug 5 — `[Catálogo]` Filtro de ordenação mantém apenas "A to Z" selecionado

- **Severidade:** 🟡 Média
- **Ambiente:** Web / Chrome | **Usuário:** `problem_user`
- **Passos para reproduzir:**
  1. Fazer login com `problem_user`.
  2. Clicar no seletor de ordenação no canto superior direito.
  3. Tentar selecionar as opções `Z to A`, `Price (low to high)` e `Price (high to low)`.
- **Resultado esperado:** Cada opção de filtro selecionada deve ser aplicada e reordenar os produtos exibidos.
- **Resultado atual:** As opções `Z to A`, `Price (low to high)` e `Price (high to low)` não são aplicadas e o filtro permanece em `A to Z`.
- **Evidência:**

  ![Bug 5](./bugs/bug-05.png)

---

### Bug 6 — `[Checkout]` Sistema permite iniciar checkout com o carrinho vazio

- **Severidade:** 🟠 Alta
- **Ambiente:** Web / Chrome | **Usuário:** `standard_user`
- **Passos para reproduzir:**
  1. Fazer login com `standard_user`.
  2. Sem adicionar produtos, clicar no ícone do carrinho.
  3. Clicar no botão **"Checkout"**.
- **Resultado esperado:** O sistema deve impedir o checkout (desabilitar o botão ou exibir mensagem de erro) quando não houver produtos no carrinho.
- **Resultado atual:** O sistema permite clicar em **"Checkout"** e avançar para a finalização da compra mesmo sem nenhum produto no carrinho.
- **Evidência:**

  ![Bug 6](./bugs/bug-06.png)

---

### Bug 7 — `[Checkout]` Campos obrigatórios aceitam preenchimento apenas com espaços em branco

- **Severidade:** 🟡 Média
- **Ambiente:** Web / Chrome | **Usuário:** `standard_user`
- **Passos para reproduzir:**
  1. Fazer login com `standard_user`.
  2. Adicionar 1 produto ao carrinho (_Sauce Labs Backpack_).
  3. Acessar o carrinho e clicar em **"Checkout"**.
  4. Preencher os campos obrigatórios (_First Name_, _Last Name_ e _Postal Code_) apenas com espaços em branco (`"    "`).
  5. Clicar no botão **"Continue"**.
- **Resultado esperado:** O sistema deve exibir uma mensagem de erro informando que os campos obrigatórios não podem ficar em branco.
- **Resultado atual:** O sistema aceita espaços em branco como valores válidos e permite avançar no checkout.
- **Evidência:**

  ![Bug 7](./bugs/bug-07.png)

---

### Bug 8 — `[Checkout]` Campos obrigatórios aceitam números no nome e texto livre no CEP

- **Severidade:** 🟡 Média
- **Ambiente:** Web / Chrome | **Usuário:** `standard_user`
- **Passos para reproduzir:**
  1. Fazer login com `standard_user`.
  2. Adicionar 1 produto ao carrinho (_Sauce Labs Backpack_).
  3. Acessar o carrinho e clicar em **"Checkout"**.
  4. Preencher os campos de nome com números e o campo _Postal Code_ com letras aleatórias.
  5. Clicar no botão **"Continue"**.
- **Resultado esperado:** O sistema deve validar o formato dos campos e exibir erro ao informar caracteres inválidos.
- **Resultado atual:** O sistema aceita números nos campos de nome e letras livres no _Postal Code_ sem validação, permitindo avançar no checkout.
- **Evidência:**

  ![Bug 8](./bugs/bug-08.png)

---

### Bug 9 — `[Checkout]` Botão "Voltar" do navegador retorna à tela de finalização após compra concluída

- **Severidade:** 🟡 Média
- **Ambiente:** Web / Chrome | **Usuário:** `standard_user`
- **Passos para reproduzir:**
  1. Fazer login com `standard_user`.
  2. Adicionar 1 produto ao carrinho (_Sauce Labs Backpack_).
  3. Acessar o carrinho e clicar em **"Checkout"**.
  4. Preencher os campos obrigatórios e clicar em **"Continue"**.
  5. Clicar em **"Finish"** para concluir a compra.
  6. Clicar no botão **"Voltar"** do navegador.
- **Resultado esperado:** Após finalizar o pedido, o sistema deve redirecionar ao catálogo ou impedir o retorno à etapa de finalização já concluída.
- **Resultado atual:** O sistema permite retornar à tela de finalização do pedido após a compra já ter sido concluída.
- **Evidência:**

  ![Bug 9](./bugs/bug-09.png)

---

### Bug 10 — `[Checkout]` Campo "Last Name" não permite digitação e apaga o conteúdo de "First Name"

- **Severidade:** 🔴 Crítica
- **Ambiente:** Web / Chrome | **Usuário:** `problem_user`
- **Passos para reproduzir:**
  1. Fazer login com `problem_user`.
  2. Adicionar 1 produto ao carrinho (_Sauce Labs Backpack_).
  3. Acessar o carrinho e clicar em **"Checkout"**.
  4. Preencher o campo obrigatório **"First Name"**.
  5. Tentar preencher o campo obrigatório **"Last Name"**.
- **Resultado esperado:** O campo **"Last Name"** deve aceitar o texto digitado normalmente sem afetar o campo **"First Name"**.
- **Resultado atual:** O campo **"Last Name"** não aceita digitação e sobrescreve/apaga o que foi digitado em **"First Name"**, impedindo concluir o checkout.
- **Evidência:**

  ![Bug 10](./bugs/bug-10.png)
