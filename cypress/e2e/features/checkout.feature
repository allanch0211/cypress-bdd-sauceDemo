@checkout
Feature: Checkout no SauceDemo

  Background:
    Given que o usuário está autenticado
    And possui um produto adicionado ao carrinho
    And acessa o carrinho
    And o sistema deve exibir o carrinho com o produto adicionado
    And inicia o checkout

@smoke
  Scenario: Checkout válido do usuário
    When informa dados pessoais obrigatórios válidos
    And confirma a finalização da compra
    Then o pedido deve ser concluído com sucesso

@regressao
  Scenario: Checkout inválido sem dados obrigatórios
    When tenta finalizar a compra sem informar os dados pessoais obrigatórios
    Then o sistema deve exibir uma mensagem de erro e impedir a finalização do pedido