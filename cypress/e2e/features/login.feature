@login
Feature: Login no SauceDemo

  Background:
    Given que o usuário acessa a página de login do SauceDemo

@smoke
  Scenario: Login com credenciais válidas
    When realiza login com usuário "valido"
    And clica no botão de login
    Then o usuário deve ser autenticado com sucesso

@regressao
  Scenario Outline: Login sem sucesso
    When realiza login com usuário "<tipo>"
    And clica no botão de login
    Then deve exibir a mensagem de erro "<mensagem>"

    Examples:
      | tipo      | mensagem                              |
      | invalido  | Username and password do not match    |
      | bloqueado | locked out                            |